import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))

from names_list import (CSharpSource, GitChange, NamesList, JavaScriptSource,  # noqa: E402
                        PythonSource, TypeScriptSource, UnifiedDiff, VueSource)


class ReadsDeclarations:
    source_type = None

    def headers_by_name(self, source):
        return {declaration.qualified_name: declaration.header
                for declaration in self.source_type(source).declarations()}

    def kinds_by_name(self, source):
        return {declaration.qualified_name: declaration.kind
                for declaration in self.source_type(source).declarations()}


class CSharpSourceTests(ReadsDeclarations, unittest.TestCase):
    source_type = CSharpSource

    def test_a_method_is_listed_with_its_parameters_and_without_its_body(self):
        source = "class Invoice {\n    public decimal TotalWith(decimal taxRate) {\n        return 0;\n    }\n}\n"

        self.assertEqual("public decimal TotalWith(decimal taxRate)", self.headers_by_name(source)["Invoice.TotalWith"])

    def test_an_expression_bodied_property_is_listed_without_its_expression(self):
        source = "class Invoice {\n    public bool IsPaid => _paidOn != null;\n}\n"

        self.assertEqual("public bool IsPaid", self.headers_by_name(source)["Invoice.IsPaid"])

    def test_a_constant_is_listed_with_its_value(self):
        source = "class Invoice {\n    private const int MaxLines = 40;\n}\n"

        self.assertEqual("private const int MaxLines = 40;", self.headers_by_name(source)["Invoice.MaxLines"])

    def test_a_const_field_is_a_constant_and_any_other_field_is_a_field(self):
        source = "class Invoice {\n    private const int MaxLines = 40;\n    private int _number;\n}\n"

        kinds = {declaration.name: declaration.kind for declaration in CSharpSource(source).declarations()}

        self.assertEqual({"Invoice": "class", "MaxLines": "constant", "_number": "field"}, kinds)

    def test_a_field_is_listed_without_its_initializer(self):
        source = "class Invoice {\n    private readonly List<string> _lines = new() { \"first\" };\n}\n"

        self.assertEqual("private readonly List<string> _lines", self.headers_by_name(source)["Invoice._lines"])

    def test_a_test_method_is_not_listed_but_its_helpers_are(self):
        source = ("class InvoiceTests {\n    [Fact]\n    public void A_paid_invoice_has_no_balance() { }\n"
                  "    [Theory, InlineData(1)]\n    public void A_line_adds_its_price(int price) { }\n"
                  "    private static Invoice PaidInvoice() => null;\n}\n")

        self.assertEqual(["InvoiceTests", "InvoiceTests.PaidInvoice"], list(self.headers_by_name(source)))

    def test_a_record_is_listed_with_its_primary_constructor(self):
        source = "internal sealed record InvoiceLine(string Item, int Quantity);\n"

        self.assertEqual("internal sealed record InvoiceLine(string Item, int Quantity);",
                         self.headers_by_name(source)["InvoiceLine"])

    def test_an_enum_member_is_listed_under_its_enum(self):
        source = "enum InvoiceState {\n    Draft,\n    Sent,\n}\n"

        self.assertEqual(["InvoiceState", "InvoiceState.Draft", "InvoiceState.Sent"],
                         list(self.headers_by_name(source)))

    def test_a_signature_split_over_lines_is_joined_into_one(self):
        source = "class Invoice {\n    public void Add(string item,\n                    int quantity) { }\n}\n"

        self.assertEqual("public void Add(string item, int quantity)", self.headers_by_name(source)["Invoice.Add"])

    def test_an_attribute_is_left_out_of_the_header(self):
        source = "class Invoice {\n    [Obsolete(\"use TotalWith\")]\n    public decimal Total() => 0;\n}\n"

        self.assertEqual("public decimal Total()", self.headers_by_name(source)["Invoice.Total"])

    def test_a_local_is_not_listed(self):
        source = "class Invoice {\n    public void Close() { int copy = 0; }\n}\n"

        self.assertEqual(["Invoice", "Invoice.Close"], list(self.headers_by_name(source)))

    def test_a_constructor_is_not_listed(self):
        source = "class Invoice {\n    public Invoice(int number) { }\n}\n"

        self.assertEqual(["Invoice"], list(self.headers_by_name(source)))

    def test_a_declaration_knows_the_lines_its_header_spans(self):
        source = "class Invoice {\n    public void Add(string item,\n                    int quantity) { }\n}\n"

        add = next(d for d in CSharpSource(source).declarations() if d.name == "Add")

        self.assertEqual(range(2, 4), add.header_lines)


class JavaScriptSourceTests(ReadsDeclarations, unittest.TestCase):
    source_type = JavaScriptSource

    def test_a_function_is_listed_with_its_parameters_and_without_its_body(self):
        source = "export function totalWith(taxRate, discount = 0) {\n  return 0\n}\n"

        self.assertEqual({"totalWith": "export function totalWith(taxRate, discount = 0)"},
                         self.headers_by_name(source))

    def test_a_function_kept_in_a_constant_is_a_function_listed_without_its_body(self):
        source = "const totalWith = (taxRate) => {\n  return 0\n}\nconst tax = function (rate) { return 0 }\n"

        self.assertEqual({"totalWith": "const totalWith = (taxRate) =>", "tax": "const tax = function (rate)"},
                         self.headers_by_name(source))
        self.assertEqual({"totalWith": "function", "tax": "function"}, self.kinds_by_name(source))

    def test_a_constant_with_a_simple_value_is_listed_with_it(self):
        source = "export const MAX_LINES = 40\nlet openInvoice = null\n"

        self.assertEqual({"MAX_LINES": "export const MAX_LINES = 40", "openInvoice": "let openInvoice = null"},
                         self.headers_by_name(source))
        self.assertEqual({"MAX_LINES": "constant", "openInvoice": "variable"}, self.kinds_by_name(source))

    def test_a_constant_holding_an_object_is_listed_without_the_object(self):
        source = "const rates = {\n  low: 5,\n  high: 17,\n}\n"

        self.assertEqual({"rates": "const rates"}, self.headers_by_name(source))

    def test_each_name_of_one_statement_is_listed_with_its_own_value(self):
        source = "const LOW = 5, HIGH = 17\n"

        self.assertEqual({"LOW": "const LOW = 5", "HIGH": "const HIGH = 17"}, self.headers_by_name(source))

    def test_a_class_lists_its_methods_and_fields_under_it(self):
        source = ("export class Invoice extends Document {\n  static count = 0\n  lines = []\n"
                  "  get isPaid() { return true }\n  add(item, quantity) { }\n}\n")

        self.assertEqual({"Invoice": "export class Invoice extends Document",
                          "Invoice.count": "static count = 0",
                          "Invoice.lines": "lines",
                          "Invoice.isPaid": "get isPaid()",
                          "Invoice.add": "add(item, quantity)"}, self.headers_by_name(source))
        self.assertEqual({"Invoice": "class", "Invoice.count": "field", "Invoice.lines": "field",
                          "Invoice.isPaid": "method", "Invoice.add": "method"}, self.kinds_by_name(source))

    def test_a_constructor_is_not_listed(self):
        source = "class Invoice {\n  constructor(number) { }\n}\n"

        self.assertEqual(["Invoice"], list(self.headers_by_name(source)))

    def test_a_function_kept_in_an_object_is_a_method_under_the_objects_name(self):
        source = ("const invoices = {\n  find(number) { return null },\n  close: function (invoice) { },\n"
                  "  reopen: async (invoice) => { },\n  pageSize: 20,\n}\n")

        self.assertEqual({"invoices": "const invoices",
                          "invoices.find": "find(number)",
                          "invoices.close": "close: function (invoice)",
                          "invoices.reopen": "reopen: async (invoice) =>"}, self.headers_by_name(source))

    def test_a_name_inside_a_function_body_is_not_listed(self):
        source = ("function close() {\n  const copy = 0\n  function helper() { }\n}\n"
                  "describe('an invoice', () => {\n  const paid = { total() { } }\n})\n")

        self.assertEqual(["close"], list(self.headers_by_name(source)))

    def test_names_taken_apart_from_an_object_are_not_listed(self):
        source = "const { total, tax } = invoice\n"

        self.assertEqual([], list(self.headers_by_name(source)))

    def test_a_signature_split_over_lines_is_joined_and_knows_its_lines(self):
        source = "\nexport function add(item,\n                    quantity) {\n}\n"

        add = self.source_type(source).declarations()[0]

        self.assertEqual(("export function add(item, quantity)", range(2, 4)), (add.header, add.header_lines))

    def test_a_component_lists_its_props_data_computed_values_and_methods(self):
        source = ("export default {\n  name: 'InvoiceRow',\n  props: { invoice: Object, compact: Boolean },\n"
                  "  data() {\n    return {\n      isOpen: false,\n      lines: [],\n    }\n  },\n"
                  "  computed: {\n    total() { return 0 },\n  },\n"
                  "  methods: {\n    toggle() { },\n  },\n}\n")

        self.assertEqual({"props.invoice": "prop", "props.compact": "prop",
                          "data.isOpen": "data property", "data.lines": "data property",
                          "computed.total": "method", "methods.toggle": "method"}, self.kinds_by_name(source))
        self.assertEqual("isOpen: false", self.headers_by_name(source)["data.isOpen"])
        self.assertEqual("lines", self.headers_by_name(source)["data.lines"])

    def test_props_given_as_a_list_of_names_are_listed(self):
        source = "export default {\n  props: ['invoice', 'compact'],\n}\n"

        self.assertEqual({"props.invoice": "'invoice'", "props.compact": "'compact'"}, self.headers_by_name(source))

    def test_a_name_the_framework_chose_is_not_listed(self):
        source = ("export default {\n  created() { },\n  mounted: function () { },\n  beforeDestroy() { },\n"
                  "  watch: {\n    invoice(newValue) { },\n  },\n  methods: {\n    toggle() { },\n  },\n}\n")

        self.assertEqual(["methods.toggle"], list(self.headers_by_name(source)))

    def test_props_and_data_of_a_named_object_are_listed_under_its_name_like_its_methods(self):
        source = ("const InvoiceRow = {\n  props: ['invoice'],\n  data() {\n    return { isOpen: false }\n  },\n"
                  "  methods: {\n    toggle() { },\n  },\n}\n")

        self.assertEqual(["InvoiceRow", "InvoiceRow.props.invoice", "InvoiceRow.data.isOpen",
                          "InvoiceRow.methods.toggle"], list(self.headers_by_name(source)))

    def test_an_object_passed_to_a_call_lists_its_methods(self):
        source = "export default defineComponent({\n  methods: {\n    toggle() { },\n  },\n})\n"

        self.assertEqual(["methods.toggle"], list(self.headers_by_name(source)))


class MarkupInScriptTests(unittest.TestCase):
    def test_markup_in_a_script_file_does_not_stop_the_list(self):
        source = "export function Total({ amount }) {\n  return <b className=\"total\">{amount}</b>\n}\n"

        self.assertEqual(["Total"], [declaration.name for declaration in JavaScriptSource(source).declarations()])


class TypeScriptSourceTests(JavaScriptSourceTests):
    source_type = TypeScriptSource

    def test_a_function_is_listed_with_its_types(self):
        source = "export function totalWith(taxRate: number): Money {\n  return zero\n}\n"

        self.assertEqual({"totalWith": "export function totalWith(taxRate: number): Money"},
                         self.headers_by_name(source))

    def test_an_interface_lists_its_members_under_it(self):
        source = "export interface Invoice {\n  number: string\n  totalWith(taxRate: number): Money\n}\n"

        self.assertEqual({"Invoice": "export interface Invoice",
                          "Invoice.number": "number: string",
                          "Invoice.totalWith": "totalWith(taxRate: number): Money"}, self.headers_by_name(source))
        self.assertEqual({"Invoice": "interface", "Invoice.number": "field", "Invoice.totalWith": "method"},
                         self.kinds_by_name(source))

    def test_a_type_alias_is_listed_with_what_it_stands_for(self):
        source = "type InvoiceState = 'draft' | 'sent'\n"

        self.assertEqual({"InvoiceState": "type InvoiceState = 'draft' | 'sent'"}, self.headers_by_name(source))
        self.assertEqual({"InvoiceState": "type"}, self.kinds_by_name(source))

    def test_an_enum_member_is_listed_under_its_enum(self):
        source = "enum InvoiceState {\n  Draft,\n  Sent = 2,\n}\n"

        self.assertEqual({"InvoiceState": "enum InvoiceState", "InvoiceState.Draft": "Draft",
                          "InvoiceState.Sent": "Sent = 2"}, self.headers_by_name(source))
        self.assertEqual({"InvoiceState": "enum", "InvoiceState.Draft": "enum member",
                          "InvoiceState.Sent": "enum member"}, self.kinds_by_name(source))

    def test_a_field_is_listed_with_its_type_and_without_its_initializer(self):
        source = "class Invoice {\n  private readonly lines: Line[] = []\n}\n"

        self.assertEqual("private readonly lines: Line[]", self.headers_by_name(source)["Invoice.lines"])

    def test_an_old_style_cast_does_not_stop_the_list(self):
        source = "const first = <Invoice>invoices[0]\nexport function close() { }\n"

        self.assertEqual(["first", "close"], list(self.headers_by_name(source)))


class VueSourceTests(unittest.TestCase):
    COMPONENT = ("<template>\n  <div class=\"row\">{{ total }}</div>\n</template>\n\n<script>\n"
                 "const MAX_LINES = 40\nexport default {\n  methods: {\n    toggle() { },\n  },\n}\n</script>\n\n"
                 "<style>\n.row { color: red }\n</style>\n")

    def test_only_the_script_of_a_component_file_is_read(self):
        names = [declaration.qualified_name for declaration in VueSource(self.COMPONENT).declarations()]

        self.assertEqual(["MAX_LINES", "methods.toggle"], names)

    def test_a_declaration_knows_its_line_in_the_whole_file(self):
        toggle = VueSource(self.COMPONENT).declarations()[1]

        self.assertEqual(range(9, 10), toggle.header_lines)

    def test_a_typescript_script_is_read_as_typescript(self):
        source = "<script setup lang=\"ts\">\nconst first = <Invoice>invoices[0]\ninterface Invoice { }\n</script>\n"

        self.assertEqual(["first", "Invoice"],
                         [declaration.qualified_name for declaration in VueSource(source).declarations()])


class PythonSourceTests(ReadsDeclarations, unittest.TestCase):
    source_type = PythonSource

    def test_a_function_is_listed_with_its_signature_and_without_its_body(self):
        source = "async def total_with(tax_rate: float, *, discount=0) -> Money:\n    return zero\n"

        self.assertEqual({"total_with": "async def total_with(tax_rate: float, *, discount=0) -> Money"},
                         self.headers_by_name(source))
        self.assertEqual({"total_with": "function"}, self.kinds_by_name(source))

    def test_a_colon_inside_the_signature_does_not_end_the_header(self):
        source = "def sort(lines, key=lambda line: line[1:], names={'a': 1}): return lines\n"

        self.assertEqual({"sort": "def sort(lines, key=lambda line: line[1:], names={'a': 1})"},
                         self.headers_by_name(source))

    def test_a_class_lists_its_methods_properties_and_fields_under_it(self):
        source = ("class Invoice(Document):\n    MAX_LINES = 40\n    number: str\n    lines: list = field()\n\n"
                  "    @property\n    def is_paid(self):\n        return True\n\n"
                  "    @staticmethod\n    def parse(text):\n        return None\n")

        self.assertEqual({"Invoice": "class Invoice(Document)", "Invoice.MAX_LINES": "MAX_LINES = 40",
                          "Invoice.number": "number: str", "Invoice.lines": "lines: list",
                          "Invoice.is_paid": "def is_paid(self)", "Invoice.parse": "def parse(text)"},
                         self.headers_by_name(source))
        self.assertEqual({"Invoice": "class", "Invoice.MAX_LINES": "constant", "Invoice.number": "field",
                          "Invoice.lines": "field", "Invoice.is_paid": "property", "Invoice.parse": "method"},
                         self.kinds_by_name(source))

    def test_a_field_a_method_sets_on_self_is_listed_once_under_the_class(self):
        source = ("class Invoice:\n    def __init__(self, number):\n        self.number = number\n"
                  "        self._is_open: bool = True\n        if number:\n            self._total = 0\n\n"
                  "    def close(self):\n        self._is_open = False\n")

        self.assertEqual({"Invoice": "class Invoice", "Invoice.number": "self.number",
                          "Invoice._is_open": "self._is_open: bool = True", "Invoice._total": "self._total = 0",
                          "Invoice.close": "def close(self)"}, self.headers_by_name(source))

    def test_a_module_constant_is_listed_with_a_simple_value_and_without_any_other(self):
        source = "MAX_LINES = 40\nLOWEST = -1\nRATES = {'low': 5}\ncurrent_invoice = None\n"

        self.assertEqual({"MAX_LINES": "MAX_LINES = 40", "LOWEST": "LOWEST = -1", "RATES": "RATES",
                          "current_invoice": "current_invoice = None"}, self.headers_by_name(source))
        self.assertEqual({"MAX_LINES": "constant", "LOWEST": "constant", "RATES": "constant",
                          "current_invoice": "variable"}, self.kinds_by_name(source))

    def test_an_enum_member_is_listed_under_its_enum(self):
        source = "class InvoiceState(enum.StrEnum):\n    DRAFT = 'draft'\n    SENT = auto()\n"

        self.assertEqual({"InvoiceState": "class", "InvoiceState.DRAFT": "enum member",
                          "InvoiceState.SENT": "enum member"}, self.kinds_by_name(source))

    def test_a_name_declared_in_a_module_level_except_block_is_listed(self):
        source = "try:\n    import fast\nexcept ImportError:\n    def parse(text):\n        return text\n"

        self.assertEqual(["parse"], list(self.headers_by_name(source)))

    def test_a_method_declared_inside_a_condition_in_a_class_is_still_a_method(self):
        source = "class Invoice:\n    if FAST:\n        def close(self):\n            self.is_open = False\n"

        self.assertEqual({"Invoice": "class", "Invoice.close": "method", "Invoice.is_open": "field"},
                         self.kinds_by_name(source))

    def test_a_local_is_not_listed(self):
        source = "def close():\n    copy = 0\n    def helper():\n        pass\n"

        self.assertEqual(["close"], list(self.headers_by_name(source)))

    def test_a_name_the_language_or_test_framework_chose_is_not_listed(self):
        source = ("__all__ = ['Invoice']\n\nclass InvoiceTests(TestCase):\n    def __repr__(self):\n        return ''\n"
                  "    def setUp(self):\n        pass\n")

        self.assertEqual(["InvoiceTests"], list(self.headers_by_name(source)))

    def test_a_test_is_not_listed_but_its_helpers_are(self):
        source = ("class InvoiceTests(TestCase):\n    def test_a_paid_invoice_has_no_balance(self):\n        pass\n"
                  "    def paid_invoice(self):\n        pass\n\ndef test_a_line_adds_its_price():\n    pass\n")

        self.assertEqual(["InvoiceTests", "InvoiceTests.paid_invoice"], list(self.headers_by_name(source)))

    def test_a_signature_split_over_lines_is_joined_and_knows_its_lines(self):
        source = "@cached\ndef add(item,\n        quantity):\n    pass\n"

        add = PythonSource(source).declarations()[0]

        self.assertEqual(("def add(item, quantity)", range(2, 4)), (add.header, add.header_lines))

    def test_each_name_assigned_by_unpacking_is_listed(self):
        source = ("LOW, HIGH = 5, 17\n\nclass Invoice:\n    def __init__(self, size):\n"
                  "        self.width, self.height = size\n")

        self.assertEqual({"LOW": "LOW", "HIGH": "HIGH", "Invoice": "class Invoice", "Invoice.width": "self.width",
                          "Invoice.height": "self.height"}, self.headers_by_name(source))

    def test_a_property_setter_is_listed_beside_its_getter(self):
        source = ("class Invoice:\n    @property\n    def total(self):\n        return 0\n\n"
                  "    @total.setter\n    def total(self, amount):\n        pass\n")

        self.assertEqual([("class", "class Invoice"), ("property", "def total(self)"),
                          ("property", "def total(self, amount)")],
                         [(found.kind, found.header) for found in PythonSource(source).declarations()])

    def test_a_field_of_a_class_inside_a_method_is_not_credited_to_the_outer_class(self):
        source = ("class Invoice:\n    def close(self):\n        class Lock:\n            def take(self):\n"
                  "                self.is_taken = True\n        other.self.owner = 1\n")

        self.assertEqual(["Invoice", "Invoice.close"], list(self.headers_by_name(source)))

    def test_an_unusual_line_separator_in_a_signature_does_not_cut_the_header_short(self):
        source = "def split(text, separator='\u2028', limit=3):\n    pass\n"

        self.assertTrue(self.headers_by_name(source)["split"].endswith("limit=3)"), self.headers_by_name(source))

    def test_text_outside_ascii_does_not_shift_the_header(self):
        source = "GREETING = 'שלום'; LIMIT = 3\n"

        self.assertEqual({"GREETING": "GREETING = 'שלום'", "LIMIT": "LIMIT = 3"}, self.headers_by_name(source))


class UnifiedDiffTests(unittest.TestCase):
    def test_added_lines_are_grouped_by_file(self):
        diff = ("--- a/Invoice.cs\n+++ b/Invoice.cs\n@@ -3,0 +4,2 @@\n+a\n+b\n@@ -9 +11 @@\n-x\n+y\n"
                "--- a/Order.cs\n+++ b/Order.cs\n@@ -1,0 +2 @@\n+c\n")

        self.assertEqual({"Invoice.cs": {4, 5, 11}, "Order.cs": {2}}, UnifiedDiff(diff).added_lines())

    def test_a_hunk_that_only_deletes_adds_no_lines(self):
        diff = "--- a/Invoice.cs\n+++ b/Invoice.cs\n@@ -3,2 +2,0 @@\n-a\n-b\n"

        self.assertEqual({}, UnifiedDiff(diff).added_lines())


class MockRepo:
    def __init__(self, test):
        folder = tempfile.TemporaryDirectory()
        test.addCleanup(folder.cleanup)
        self.path = Path(folder.name)
        self._git("init", "-q")

    def write(self, name, text):
        (self.path / name).write_text(text, encoding="utf-8", newline="")

    def commit(self):
        self._git("add", "-A")
        self._git("-c", "user.name=test", "-c", "user.email=test@example.com", "-c", "commit.gpgsign=false",
                  "-c", "core.hooksPath=", "commit", "-q", "-m", "change")
        return self._git("rev-parse", "HEAD").strip()

    def _git(self, *args):
        return subprocess.run(["git", "-C", str(self.path), *args], check=True, capture_output=True,
                              encoding="utf-8").stdout


INVOICE = "class Invoice {\n    public decimal Total() {\n        return 0;\n    }\n}\n"
INVOICE_WITH_TAX = ("class Invoice {\n    public decimal Total() {\n        return 0;\n    }\n"
                    "    public decimal Tax() {\n        return 0;\n    }\n}\n")


class NamesListTests(unittest.TestCase):
    def setUp(self):
        self.repo = MockRepo(self)
        self.repo.write("Invoice.cs", INVOICE)
        self.base = self.repo.commit()

    def names(self, head=None):
        return [entry.declaration.qualified_name for entry in self.entries(head)]

    def entries(self, head=None):
        return self.names_list(head).entries()

    def names_list(self, head=None):
        return NamesList(GitChange(self.repo.path, self.base, head))

    def test_only_a_declaration_the_change_added_is_listed(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)

        self.assertEqual(["Invoice.Tax"], self.names())

    def test_a_method_whose_body_alone_changed_is_not_listed(self):
        self.repo.write("Invoice.cs", INVOICE.replace("return 0;", "return 1;"))

        self.assertEqual([], self.names())

    def test_a_method_with_a_changed_parameter_is_listed(self):
        self.repo.write("Invoice.cs", INVOICE.replace("Total()", "Total(decimal taxRate)"))

        self.assertEqual(["Invoice.Total"], self.names())

    def test_a_new_file_that_is_not_yet_tracked_is_listed(self):
        self.repo.write("Order.cs", "class Order { }\n")

        self.assertEqual(["Order"], self.names())

    def test_an_untracked_file_that_is_not_text_does_not_stop_the_list(self):
        (self.repo.path / "scan.pdf").write_bytes(bytes([0x25, 0x50, 0xD1, 0x0A, 0xFF]))
        self.repo.write("Order.cs", "class Order { }\n")

        self.assertEqual(["Order"], self.names())

    def test_with_a_head_given_uncommitted_work_is_left_out(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)
        head = self.repo.commit()
        self.repo.write("Order.cs", "class Order { }\n")

        self.assertEqual(["Invoice.Tax"], self.names(head))

    def test_the_call_site_is_a_use_of_the_name_not_its_declaration(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)
        self.repo.write("Report.cs", "class Report {\n    decimal Row(Invoice invoice) => invoice.Tax();\n}\n")

        tax = next(entry for entry in self.entries() if entry.declaration.name == "Tax")

        self.assertEqual(("Report.cs", 2, "decimal Row(Invoice invoice) => invoice.Tax();"),
                         (tax.call_site.path, tax.call_site.line, tax.call_site.text))

    def test_the_call_site_of_a_method_is_a_call_not_a_mention_of_its_name(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)
        self.repo.write("Aaa.cs", "class Aaa {\n    string Label() => \"Tax due\";\n}\n")
        self.repo.write("Report.cs", "class Report {\n    decimal Row(Invoice invoice) => invoice.Tax();\n}\n")

        tax = next(entry for entry in self.entries() if entry.declaration.name == "Tax")

        self.assertEqual("Report.cs", tax.call_site.path)

    def test_a_use_qualified_by_the_type_wins_over_a_same_named_method_elsewhere(self):
        self.repo.write("Invoice.cs", "class Invoice {\n    public static Invoice Parse(string text) {\n"
                                      "        return null;\n    }\n}\n")
        self.repo.write("Aaa.cs", "class Aaa {\n    object Read(string text) => Order.Parse(text);\n}\n")
        self.repo.write("Zzz.cs", "class Zzz {\n    object Read(string text) => Invoice.Parse(text);\n}\n")

        parse = next(entry for entry in self.entries() if entry.declaration.name == "Parse")

        self.assertEqual("Zzz.cs", parse.call_site.path)

    def test_a_name_nothing_uses_has_no_call_site(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)

        self.assertIsNone(self.entries()[0].call_site)

    def test_with_a_head_given_the_call_site_is_read_from_that_head(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)
        self.repo.write("Report.cs", "class Report {\n    decimal Row(Invoice invoice) => invoice.Tax();\n}\n")
        head = self.repo.commit()
        self.repo.write("Report.cs", "class Report {\n}\n")

        tax = self.entries(head)[0]

        self.assertEqual(("Report.cs", 2), (tax.call_site.path, tax.call_site.line))

    def test_names_a_script_file_adds_are_listed(self):
        self.repo.write("invoice.js", "export function totalWith(taxRate) {\n  return 0\n}\n")
        self.repo.write("invoice.ts", "export interface Invoice { }\n")
        self.repo.write("InvoiceRow.vue", "<script>\nexport default {\n  methods: {\n    toggle() { },\n  },\n}\n"
                                          "</script>\n")

        self.assertEqual({"methods.toggle", "totalWith", "Invoice"}, set(self.names()))

    def test_a_script_file_is_not_reported_as_not_covered(self):
        self.repo.write("invoice.js", "export function totalWith(taxRate) {\n  return 0\n}\n")
        self.repo.write("invoice.mts", "export interface Invoice { }\n")

        self.assertEqual([], self.names_list().code_files_not_read())

    def test_the_call_site_of_a_script_name_is_found_in_the_other_script_file_types(self):
        self.repo.write("invoice.js", "export function totalWith(taxRate) {\n  return 0\n}\n")
        self.repo.write("Invoice.cs", INVOICE + "// totalWith(1)\n")
        self.repo.write("InvoiceRow.vue", "<template>\n  <b>{{ totalWith(17) }}</b>\n</template>\n")

        total_with = next(entry for entry in self.entries() if entry.declaration.name == "totalWith")

        self.assertEqual(("InvoiceRow.vue", 2), (total_with.call_site.path, total_with.call_site.line))

    def test_the_call_site_of_a_function_is_a_call_not_a_mention_of_its_name(self):
        self.repo.write("invoice.js", "export function totalWith(taxRate) {\n  return 0\n}\n")
        self.repo.write("aaa.js", "// totalWith is exported\n")
        self.repo.write("report.js", "const row = totalWith(17)\n")

        total_with = next(entry for entry in self.entries() if entry.declaration.name == "totalWith")

        self.assertEqual("report.js", total_with.call_site.path)

    def test_a_changed_file_in_another_language_is_reported_as_not_covered(self):
        self.repo.write("report.ps1", "function Get-Total { 0 }\n")

        self.assertEqual("Not covered, list their names by hand: report.ps1\n", self.names_list().render())

    def test_a_python_name_is_listed_with_its_call_site(self):
        self.repo.write("invoice.py", "def total_with(tax_rate):\n    return 0\n")
        self.repo.write("report.py", "from invoice import total_with\n\nprint(total_with(17))\n")

        self.assertEqual("1. `total_with` (function) invoice.py:1\n"
                         "   declaration: def total_with(tax_rate)\n"
                         "   call: report.py:3: print(total_with(17))\n", self.names_list().render())

    def test_a_byte_order_mark_is_not_part_of_the_file_with_or_without_a_head(self):
        self.repo.write("invoice.py", "\ufeffLIMIT = 3\n")
        in_working_tree = self.names_list().render()

        self.assertIn("declaration: LIMIT = 3\n", in_working_tree)
        self.assertEqual(in_working_tree, self.names_list(self.repo.commit()).render())

    def test_a_python_file_that_does_not_parse_is_reported_and_does_not_stop_the_list(self):
        self.repo.write("broken.py", "def total(:\n")
        self.repo.write("invoice.py", "def total_with(tax_rate):\n    return 0\n")

        names_list = self.names_list()

        self.assertEqual((["total_with"], ["broken.py"]),
                         ([entry.declaration.name for entry in names_list.entries()], names_list.code_files_not_read()))

    def test_the_rendered_list_shows_the_declaration_and_the_call_site(self):
        self.repo.write("Invoice.cs", INVOICE_WITH_TAX)
        self.repo.write("Report.cs", "class Report {\n    decimal Row(Invoice invoice) => invoice.Tax();\n}\n")

        rendered = self.names_list().render()

        self.assertIn("1. `Invoice.Tax` (method) Invoice.cs:5\n"
                      "   declaration: public decimal Tax()\n"
                      "   call: Report.cs:2: decimal Row(Invoice invoice) => invoice.Tax();\n", rendered)


if __name__ == "__main__":
    unittest.main()
