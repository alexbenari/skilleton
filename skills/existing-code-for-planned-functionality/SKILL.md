---
name: existing-code-for-planned-functionality
description: Check a feature spec against the code that already exists, so that planned functionality that exists already, exactly or as a close variation, is reused instead of written again. Use on a spec that has new code written, after the spec is drafted and before plan-review, and again when a revision adds a job.
---

# Existing code for planned functionality

Checks a spec against the code that already exists, so that planned functionality that exists already,
exactly or as a close variation, is reused instead of written again.

Run it on a spec that has new code written, before `plan-review`. A spec that only changes data,
configuration or documents does not need it.

## Steps

1. Start an agent with a fresh context and give it [searcher-brief.md](searcher-brief.md), filled in with
   the spec's path and the folders to search: the code the spec changes, the code it depends on, and any
   other folder the new code lands in or uses. Where the spec builds on another branch than the one
   checked out, name that branch. It reports; it does not edit. Give it the same model and reasoning
   effort as this session.
2. Check each thing it found in the code before using it: open the file and line. Its descriptions are
   sometimes wrong.
3. For each statement it reports that the code contradicts, check it and correct the spec.
4. Give one outcome to each job where existing code was found and the spec differs from it, and to each
   job where the spec uses existing code but changes it to fit:
   - **Reuse**: the spec uses the existing implementation by calling it. Change the spec. A copy is not
     Reuse.
   - **Follow**: each sibling has its own implementation of the job, and the spec writes its own by the
     same convention: it takes the same things from its caller, gets its values from the same place, and
     returns the same kind of result. Change the spec.
   - **Generalize**: the existing implementation changes so that it serves both the new use the spec
     needs and the existing use that was found. This is the user's decision: list it in the sign-off
     request with the existing code, what would change in it, and who else uses it.
   - **Copy**: the spec takes a copy of the existing implementation and adapts it. Give the reason the
     existing one is not called where it is. List the copies in the sign-off request, with their number.
   - **Separate**: the spec keeps its own implementation. Give the reason. Choose it when the existing
     one only looks alike: it takes different input, answers differently when it cannot do the job, or
     exists for a different purpose, so that using it would mean bending the new code or the old.
5. Record the result in the spec's section `Existing code this builds on`:
   - a table with one row per job from step 4: the job, the existing code (file and line), the outcome
     and the reason;
   - one line naming the jobs that already follow the existing code;
   - one line naming the jobs with nothing found;
   - one line naming any folder the searcher could not read.
6. Run it again when a revision of the spec adds a job.
