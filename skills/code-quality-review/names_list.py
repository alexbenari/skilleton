import argparse
import ast
import io
import re
import subprocess
import sys
import tokenize
from dataclasses import dataclass
from functools import cached_property
from pathlib import Path

try:
    import tree_sitter_c_sharp
    import tree_sitter_typescript
    from tree_sitter import Language, Parser
except ImportError:
    sys.exit("names_list.py needs its parser packages: python -m pip install -r "
             f"{Path(__file__).with_name('requirements.txt')}")

@dataclass(frozen=True)
class Declaration:
    kind: str
    name: str
    container: str
    header: str
    header_lines: range

    @property
    def qualified_name(self):
        return f"{self.container}.{self.name}" if self.container else self.name


@dataclass(frozen=True)
class Occurrence:
    path: str
    line: int
    text: str


@dataclass(frozen=True)
class NamesListEntry:
    path: str
    declaration: Declaration
    call_site: Occurrence | None


class ParsedSource:
    _MAX_HEADER_LENGTH = 200

    def __init__(self, text):
        self._bytes = text.encode("utf-8")
        self._root = self._parsed()

    def declarations(self):
        return list(self._declarations_under(self._root, container=""))

    def _parsed(self):
        raise NotImplementedError

    def _declarations_under(self, node, container):
        raise NotImplementedError

    def _declaration_spanning(self, start, end, kind, name, container, leading_keywords=b""):
        header = self._bytes[start:end].rstrip()
        first_line = self._bytes.count(b"\n", 0, start) + 1
        return Declaration(kind, name, container, self._shortened_to_one_line(leading_keywords + header),
                           range(first_line, first_line + header.count(b"\n") + 1))

    def _shortened_to_one_line(self, header):
        joined = " ".join(header.decode("utf-8").split())
        return joined if len(joined) <= self._MAX_HEADER_LENGTH else joined[:self._MAX_HEADER_LENGTH] + "…"


class TreeSitterSource(ParsedSource):
    _parser = None

    def _parsed(self):
        return self._parser.parse(self._bytes).root_node

    def _name_of(self, node):
        return self._text(node.child_by_field_name("name"))

    def _text(self, node):
        return self._bytes[node.start_byte:node.end_byte].decode("utf-8")


class CSharpSource(TreeSitterSource):
    caller_globs = ("*.cs",)
    _TYPE_KINDS = {
        "class_declaration": "class",
        "interface_declaration": "interface",
        "struct_declaration": "struct",
        "record_declaration": "record",
        "enum_declaration": "enum",
    }
    _MEMBER_KINDS = {
        "method_declaration": "method",
        "property_declaration": "property",
        "enum_member_declaration": "enum member",
        "delegate_declaration": "delegate",
    }
    _FIELD_NODES = {"field_declaration", "event_field_declaration"}
    _BODY_NODES = {"block", "declaration_list", "accessor_list", "arrow_expression_clause",
                   "enum_member_declaration_list"}
    _TEST_ATTRIBUTES = {"Fact", "Theory", "Test", "TestCase", "TestMethod", "DataTestMethod"}
    _parser = Parser(Language(tree_sitter_c_sharp.language()))

    def _declarations_under(self, node, container):
        for child in node.named_children:
            if child.type in self._TYPE_KINDS:
                declaration = self._declaration(child, self._TYPE_KINDS[child.type], self._name_of(child), container)
                yield declaration
                yield from self._declarations_under(child, declaration.qualified_name)
            elif child.type in self._MEMBER_KINDS:
                if self._attribute_names(child).isdisjoint(self._TEST_ATTRIBUTES):
                    yield self._declaration(child, self._MEMBER_KINDS[child.type], self._name_of(child), container)
            elif child.type in self._FIELD_NODES:
                yield from self._field_declarations(child, container)
            elif child.type != "block":
                yield from self._declarations_under(child, container)

    def _field_declarations(self, field, container):
        variables = next(child for child in field.named_children if child.type == "variable_declaration")
        names = [child.child_by_field_name("name") for child in variables.named_children
                 if child.type == "variable_declarator"]
        if "const" in self._modifiers(field):
            return [self._declaration(field, "constant", self._text(name), container) for name in names]
        initializer_start = names[0].end_byte if len(names) == 1 else None
        return [self._declaration(field, "field", self._text(name), container, initializer_start) for name in names]

    def _declaration(self, node, kind, name, container, header_end=None):
        start = next(child for child in node.children if child.type != "attribute_list").start_byte
        body = next((child for child in node.children if child.type in self._BODY_NODES), None)
        end = header_end or (body.start_byte if body else node.end_byte)
        return self._declaration_spanning(start, end, kind, name, container)

    def _attribute_names(self, node):
        lists = [child for child in node.children if child.type == "attribute_list"]
        return {self._name_of(attribute).rpartition(".")[2].removesuffix("Attribute")
                for attributes in lists for attribute in attributes.named_children if attribute.type == "attribute"}

    def _modifiers(self, node):
        return {self._text(child) for child in node.children if child.type == "modifier"}


class JavaScriptSource(TreeSitterSource):
    caller_globs = ("*.js", "*.jsx", "*.mjs", "*.cjs", "*.tsx", "*.ts", "*.mts", "*.cts", "*.vue")
    _TYPE_KINDS = {
        "class_declaration": "class",
        "abstract_class_declaration": "class",
        "interface_declaration": "interface",
        "enum_declaration": "enum",
        "type_alias_declaration": "type",
    }
    _MEMBER_KINDS = {
        "method_definition": "method",
        "method_signature": "method",
        "abstract_method_signature": "method",
        "public_field_definition": "field",
        "property_signature": "field",
    }
    _FUNCTION_DECLARATIONS = {"function_declaration", "generator_function_declaration"}
    _VARIABLE_STATEMENTS = {"lexical_declaration", "variable_declaration"}
    _FUNCTION_VALUES = {"arrow_function", "function_expression", "generator_function"}
    _LITERAL_VALUES = {"number", "string", "template_string", "true", "false", "null", "undefined", "unary_expression"}
    _NAMES_THE_AUTHOR_DID_NOT_CHOOSE = {
        "constructor", "setup", "render", "beforeCreate", "created", "beforeMount", "mounted", "beforeUpdate",
        "updated", "beforeDestroy", "destroyed", "beforeUnmount", "unmounted", "activated", "deactivated",
    }
    _parser = Parser(Language(tree_sitter_typescript.language_tsx()))

    def _declarations_under(self, node, container):
        for child in node.named_children:
            yield from self._declarations_of_node(child, container)

    def _declarations_of_node(self, node, container):
        if node.type in self._TYPE_KINDS:
            kind = self._TYPE_KINDS[node.type]
            declaration = self._declaration_up_to_its_body(node, kind, self._name_of(node), container)
            yield declaration
            yield from self._declarations_under(node, declaration.qualified_name)
        elif node.type in self._FUNCTION_DECLARATIONS:
            yield self._declaration_up_to_its_body(node, "function", self._name_of(node), container)
        elif node.type in self._VARIABLE_STATEMENTS:
            yield from self._declarations_of_variables(node, container)
        elif node.type in self._MEMBER_KINDS:
            yield from self._declarations_of_member(node, container)
        elif node.type == "enum_body":
            yield from self._declarations_of_enum_members(node, container)
        elif node.type == "pair":
            yield from self._declarations_of_object_entry(node, container)
        elif node.type != "statement_block":
            yield from self._declarations_under(node, container)

    def _declarations_of_variables(self, statement, container):
        declarators = [child for child in statement.named_children if child.type == "variable_declarator"]
        keywords = self._bytes[self._with_its_export_keyword(statement).start_byte:declarators[0].start_byte]
        for declarator in declarators:
            name, value = declarator.child_by_field_name("name"), declarator.child_by_field_name("value")
            if name.type != "identifier":
                continue
            if value is not None and value.type in self._FUNCTION_VALUES:
                yield self._declaration_up_to_its_body(declarator, "function", self._text(name), container,
                                                       keywords)
                continue
            kind = "constant" if keywords.split()[-1] == b"const" else "variable"
            yield self._declaration_showing_only_a_literal_value(declarator, kind, self._text(name), container,
                                                                 keywords)
            if value is not None:
                yield from self._declarations_of_node(value, self._text(name))

    def _declarations_of_member(self, member, container):
        name = self._name_of(member)
        kind = self._MEMBER_KINDS[member.type]
        if name == "data" and member.parent.type == "object":
            yield from self._declarations_of_data_properties(member, self._nested_in(container, name))
        elif kind == "field":
            yield self._declaration_showing_only_a_literal_value(member, kind, name, container)
        elif name not in self._NAMES_THE_AUTHOR_DID_NOT_CHOOSE:
            yield self._declaration_up_to_its_body(member, kind, name, container)

    def _declarations_of_enum_members(self, enum_body, container):
        for member in enum_body.named_children:
            if member.type in ("property_identifier", "enum_assignment"):
                name = self._name_of(member) if member.type == "enum_assignment" else self._text(member)
                yield self._declaration_spanning(member.start_byte, member.end_byte, "enum member", name, container)

    def _declarations_of_object_entry(self, pair, container):
        key, value = pair.child_by_field_name("key"), pair.child_by_field_name("value")
        name = self._text(key).strip("'\"")
        if value.type in self._FUNCTION_VALUES:
            if name not in self._NAMES_THE_AUTHOR_DID_NOT_CHOOSE:
                yield self._declaration_up_to_its_body(pair, "method", name, container)
        elif name == "props":
            yield from self._declarations_of_props(value, self._nested_in(container, name))
        elif name != "watch":
            yield from self._declarations_of_node(value, self._nested_in(container, name))

    def _declarations_of_props(self, props, container):
        for prop in props.named_children:
            if prop.type in ("pair", "string"):
                name = self._text(prop.child_by_field_name("key") or prop).strip("'\"")
                yield self._declaration_spanning(prop.start_byte, prop.end_byte, "prop", name, container)

    @staticmethod
    def _nested_in(container, name):
        return f"{container}.{name}" if container else name

    def _declarations_of_data_properties(self, data_method, container):
        returned = [value for statement in data_method.child_by_field_name("body").named_children
                    if statement.type == "return_statement" for value in statement.named_children]
        for value in returned:
            while value.type == "parenthesized_expression":
                value = value.named_children[0]
            for entry in value.named_children:
                if entry.type == "pair":
                    name = self._text(entry.child_by_field_name("key"))
                    yield self._declaration_showing_only_a_literal_value(entry, "data property", name, container)
                elif entry.type == "shorthand_property_identifier":
                    yield self._declaration_spanning(entry.start_byte, entry.end_byte, "data property",
                                                     self._text(entry), container)

    def _declaration_up_to_its_body(self, node, kind, name, container, leading_keywords=b""):
        function_value = node.child_by_field_name("value")
        body = (function_value or node).child_by_field_name("body")
        end = body.start_byte if body else node.end_byte
        start = self._with_its_export_keyword(node).start_byte
        return self._declaration_spanning(start, end, kind, name, container, leading_keywords)

    @staticmethod
    def _with_its_export_keyword(node):
        return node.parent if node.parent.type == "export_statement" else node

    def _declaration_showing_only_a_literal_value(self, node, kind, name, container, leading_keywords=b""):
        value = node.child_by_field_name("value")
        shows_its_value = value is None or value.type in self._LITERAL_VALUES
        end = node.end_byte if shows_its_value else value.prev_sibling.start_byte
        return self._declaration_spanning(node.start_byte, end, kind, name, container, leading_keywords)


class TypeScriptSource(JavaScriptSource):
    _parser = Parser(Language(tree_sitter_typescript.language_typescript()))


class VueSource:
    _SCRIPT = re.compile(r"(<script\b[^>]*>)(.*?)</script>", re.DOTALL)
    _TYPESCRIPT = re.compile(r"""\blang\s*=\s*["']tsx?["']""")
    caller_globs = JavaScriptSource.caller_globs

    def __init__(self, text):
        self._component_text = text

    def declarations(self):
        found = []
        for script in self._SCRIPT.finditer(self._component_text):
            source_type = TypeScriptSource if self._TYPESCRIPT.search(script[1]) else JavaScriptSource
            lines_above = "\n" * self._component_text.count("\n", 0, script.start(2))
            found.extend(source_type(lines_above + script[2]).declarations())
        return found


class PythonSource(ParsedSource):
    caller_globs = ("*.py",)
    _FUNCTION_NODES = (ast.FunctionDef, ast.AsyncFunctionDef)
    _ASSIGNMENT_NODES = (ast.Assign, ast.AnnAssign)
    _KINDS_ASSIGNED_REPEATEDLY = {"field", "constant", "variable", "enum member"}
    _ENUM_BASES = {"Enum", "IntEnum", "StrEnum", "Flag", "IntFlag"}
    _PROPERTY_DECORATORS = {"property", "cached_property", "setter", "deleter"}
    _NAMES_THE_AUTHOR_DID_NOT_CHOOSE = {
        "setUp", "tearDown", "setUpClass", "tearDownClass", "setUpModule", "tearDownModule", "asyncSetUp",
        "asyncTearDown", "setup_module", "teardown_module", "setup_class", "teardown_class", "setup_method",
        "teardown_method", "setup_function", "teardown_function",
    }

    def declarations(self):
        kept = []
        assigned_names = set()
        for declaration in super().declarations():
            if declaration.kind in self._KINDS_ASSIGNED_REPEATEDLY:
                if declaration.qualified_name in assigned_names:
                    continue
                assigned_names.add(declaration.qualified_name)
            kept.append(declaration)
        return kept

    def _parsed(self):
        return ast.parse(self._bytes)

    @cached_property
    def _line_starts(self):
        return [0, *(newline.end() for newline in re.finditer(rb"\n", self._bytes))]

    def _declarations_under(self, node, container):
        for statement in self._statements_in_the_scope_of(node):
            if isinstance(statement, ast.ClassDef):
                declaration = self._declaration_up_to_its_colon(statement, "class", container)
                yield declaration
                yield from self._declarations_under(statement, declaration.qualified_name)
            elif isinstance(statement, self._FUNCTION_NODES):
                yield from self._declarations_of_function(statement, node, container)
            elif isinstance(statement, self._ASSIGNMENT_NODES):
                yield from self._declarations_of_assignment(statement, node, container)

    def _statements_in_the_scope_of(self, node):
        for child in ast.iter_child_nodes(node):
            if isinstance(child, ast.stmt):
                yield child
            if isinstance(child, (ast.stmt, ast.excepthandler, ast.match_case)) and not self._opens_a_scope(child):
                yield from self._statements_in_the_scope_of(child)

    def _opens_a_scope(self, node):
        return isinstance(node, (ast.ClassDef, *self._FUNCTION_NODES))

    def _declarations_of_function(self, function, owner, container):
        if self._is_chosen_by_the_author(function.name) and not function.name.startswith("test_"):
            yield self._declaration_up_to_its_colon(function, self._function_kind(function, owner), container)
        if isinstance(owner, ast.ClassDef):
            yield from self._declarations_of_fields_set_on_self(function, container)

    def _declarations_of_fields_set_on_self(self, function, container):
        for statement in self._statements_in_the_scope_of(function):
            if isinstance(statement, self._FUNCTION_NODES):
                yield from self._declarations_of_fields_set_on_self(statement, container)
            elif isinstance(statement, self._ASSIGNMENT_NODES):
                for target in self._targets(statement):
                    if self._is_attribute_of_self(target):
                        yield self._declaration_of_target(target, statement, "field", container)

    def _declarations_of_assignment(self, assignment, owner, container):
        for target in self._targets(assignment):
            if isinstance(target, ast.Name) and self._is_chosen_by_the_author(target.id):
                yield self._declaration_of_target(target, assignment, self._variable_kind(target.id, owner), container)

    def _declaration_up_to_its_colon(self, node, kind, container):
        start = self._offset(node.lineno, node.col_offset)
        first_statement = node.body[0]
        end_of_first_statement = self._offset(first_statement.end_lineno, first_statement.end_col_offset)
        header = self._text_before_the_first_open_colon(self._bytes[start:end_of_first_statement].decode("utf-8"))
        return self._declaration_spanning(start, start + len(header.encode("utf-8")), kind, node.name, container)

    def _declaration_of_target(self, target, assignment, kind, container):
        last_shown = getattr(assignment, "annotation", target)
        if self._is_literal(assignment.value) and len(self._targets(assignment)) == 1:
            last_shown = assignment.value
        start = self._offset(target.lineno, target.col_offset)
        end = self._offset(last_shown.end_lineno, last_shown.end_col_offset)
        return self._declaration_spanning(start, end, kind, self._last_name(target), container)

    @staticmethod
    def _text_before_the_first_open_colon(code):
        open_brackets = 0
        for token in tokenize.generate_tokens(io.StringIO(code).readline):
            if token.type != tokenize.OP:
                continue
            if token.string == ":" and not open_brackets:
                row, column = token.start
                lines = code.split("\n")
                return "\n".join([*lines[:row - 1], lines[row - 1][:column]])
            open_brackets += (token.string in "([{") - (token.string in ")]}")
        raise ValueError(f"no colon outside brackets in: {code}")

    def _offset(self, line, column):
        return self._line_starts[line - 1] + column

    def _function_kind(self, function, owner):
        if not isinstance(owner, ast.ClassDef):
            return "function"
        decorators = {self._last_name(decorator) for decorator in function.decorator_list}
        return "method" if decorators.isdisjoint(self._PROPERTY_DECORATORS) else "property"

    def _variable_kind(self, name, owner):
        is_in_class = isinstance(owner, ast.ClassDef)
        if is_in_class and not self._ENUM_BASES.isdisjoint(map(self._last_name, owner.bases)):
            return "enum member"
        if name.isupper():
            return "constant"
        return "field" if is_in_class else "variable"

    def _is_chosen_by_the_author(self, name):
        is_special = name.startswith("__") and name.endswith("__")
        return not is_special and name not in self._NAMES_THE_AUTHOR_DID_NOT_CHOOSE

    def _targets(self, assignment):
        targets = assignment.targets if isinstance(assignment, ast.Assign) else [assignment.target]
        return [name for target in targets for name in self._unpacked(target)]

    def _unpacked(self, target):
        if isinstance(target, ast.Starred):
            return self._unpacked(target.value)
        if isinstance(target, (ast.Tuple, ast.List)):
            return [name for element in target.elts for name in self._unpacked(element)]
        return [target]

    @staticmethod
    def _is_attribute_of_self(target):
        return (isinstance(target, ast.Attribute) and isinstance(target.value, ast.Name)
                and target.value.id == "self")

    @staticmethod
    def _last_name(expression):
        return getattr(expression, "attr", None) or getattr(expression, "id", None)

    @staticmethod
    def _is_literal(value):
        return isinstance(value.operand if isinstance(value, ast.UnaryOp) else value, ast.Constant)


class UnifiedDiff:
    _HUNK = re.compile(r"^@@ -\S+ \+(\d+)(?:,(\d+))? @@")

    def __init__(self, text):
        self._text = text

    def added_lines(self):
        added = {}
        path = None
        for line in self._text.splitlines():
            if line.startswith("+++ "):
                path = line[6:].rstrip("\t") if line.startswith("+++ b/") else None
            elif path and (hunk := self._HUNK.match(line)):
                first, count = int(hunk[1]), int(hunk[2] or 1)
                if count:
                    added.setdefault(path, set()).update(range(first, first + count))
        return added


class GitChange:
    def __init__(self, repo, base, head=None):
        self._repo = Path(repo)
        self._base = base
        self._head = head

    def added_lines(self):
        if self._head:
            return UnifiedDiff(self._git("diff", "-U0", f"{self._base}...{self._head}")).added_lines()
        added = UnifiedDiff(self._git("diff", "-U0", self._base)).added_lines()
        for path in self._git("ls-files", "--others", "--exclude-standard").splitlines():
            line_count = (self._repo / path).read_bytes().count(b"\n") + 1
            added[path] = set(range(1, line_count + 1))
        return added

    def read(self, path):
        if self._head:
            return self._git("show", f"{self._head}:{path}").removeprefix("\ufeff")
        return (self._repo / path).read_text(encoding="utf-8-sig")

    def occurrences(self, name, globs):
        where = [self._head] if self._head else ["--untracked"]
        found = self._git("grep", "-n", "-w", "-F", "-e", name, *where, "--", *globs)
        leading_keywords = f"{self._head}:" if self._head else ""
        occurrences = []
        for line in found.splitlines():
            path, number, text = line.removeprefix(leading_keywords).split(":", 2)
            occurrences.append(Occurrence(path, int(number), text.strip()))
        return occurrences

    def _git(self, *args):
        finished = subprocess.run(["git", "-C", str(self._repo), "-c", "core.quotepath=off", *args],
                                  capture_output=True, encoding="utf-8")
        if finished.returncode != 0:
            raise RuntimeError(f"git {' '.join(args)} failed: {finished.stderr.strip()}")
        return finished.stdout


class NamesList:
    _SOURCE_TYPE_BY_SUFFIX = {
        ".cs": CSharpSource,
        ".js": JavaScriptSource,
        ".jsx": JavaScriptSource,
        ".mjs": JavaScriptSource,
        ".cjs": JavaScriptSource,
        ".tsx": JavaScriptSource,
        ".ts": TypeScriptSource,
        ".mts": TypeScriptSource,
        ".cts": TypeScriptSource,
        ".vue": VueSource,
        ".py": PythonSource,
    }
    _SUFFIXES_OF_CODE_NOT_READ = {".ps1", ".sh"}

    def __init__(self, change):
        self._change = change
        self._added_lines = change.added_lines()
        self._sources = {}
        self._code_files_not_read = []
        for path in sorted(self._added_lines):
            self._parse_or_report_as_not_read(path)

    def entries(self):
        entries = []
        for path, source in self._sources.items():
            for declaration in source.declarations():
                if self._added_lines[path].intersection(declaration.header_lines):
                    call_site = self._call_site(path, declaration, source.caller_globs)
                    entries.append(NamesListEntry(path, declaration, call_site))
        return entries

    def code_files_not_read(self):
        return list(self._code_files_not_read)

    def render(self):
        lines = []
        for number, entry in enumerate(self.entries(), start=1):
            declaration, call_site = entry.declaration, entry.call_site
            lines.append(f"{number}. `{declaration.qualified_name}` ({declaration.kind}) "
                         f"{entry.path}:{declaration.header_lines.start}")
            lines.append(f"   declaration: {declaration.header}")
            lines.append(f"   call: {call_site.path}:{call_site.line}: {call_site.text}" if call_site
                         else "   call: none found")
        if not_read := self.code_files_not_read():
            lines.append(f"Not covered, list their names by hand: {', '.join(not_read)}")
        return "\n".join(lines) + "\n"

    def _parse_or_report_as_not_read(self, path):
        suffix = Path(path).suffix
        if suffix in self._SUFFIXES_OF_CODE_NOT_READ:
            self._code_files_not_read.append(path)
        elif source_type := self._SOURCE_TYPE_BY_SUFFIX.get(suffix):
            try:
                self._sources[path] = source_type(self._change.read(path))
            except SyntaxError:
                self._code_files_not_read.append(path)

    def _call_site(self, path, declaration, caller_globs):
        uses = [use for use in self._change.occurrences(declaration.name, caller_globs)
                if not (use.path == path and use.line in declaration.header_lines)]
        if declaration.kind in ("method", "function"):
            call_pattern = re.compile(rf"\b{re.escape(declaration.name)}\s*(?:<[^>()]*>)?\(")
            uses = [use for use in uses if call_pattern.search(use.text)] or uses
        owner = declaration.container.rpartition(".")[2]
        qualified = [use for use in uses if owner and f"{owner}.{declaration.name}" in use.text]
        in_same_file = [use for use in uses if use.path == path]
        return next(iter(qualified or in_same_file or uses), None)


def main():
    arguments = argparse.ArgumentParser(
        description="List the names a change adds or alters, each with its declaration and one call site, "
                    "for the reviewer to read before the code.")
    arguments.add_argument("--repo", required=True, help="Path of the repository.")
    arguments.add_argument("--base", required=True, help="The commit the change started from.")
    arguments.add_argument("--head", help="The ref to review. Leave out to review the working tree.")
    options = arguments.parse_args()
    sys.stdout.reconfigure(encoding="utf-8")
    sys.stdout.write(NamesList(GitChange(options.repo, options.base, options.head)).render())


if __name__ == "__main__":
    main()
