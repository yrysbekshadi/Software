# AI Usage Disclosure — SIS #06

Required by the course academic policy (Generative AI use level **D — AI-integrated**).

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6 | Feature planning, JavaScript implementation, workbook formula, test design and report drafting | `report.md`, `code/`, `lowcode/`, `tests/test_cases.json` |
| ChatGPT | GPT-6 | Read-only review of the initial JavaScript draft | Review only; no file modifications during the review pass |

**The low-code platform's built-in AI:** not used.

**The code review ran in a mode where the assistant could not modify files, and `git status` showed no change afterwards:** yes — review was read-only; implementation edits were made separately afterwards.

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes — findings are based on the initial Node test output and inspection of the listed files.

**The eight test cases in report.md §5 were written and committed before I built either version:** no — the cases were created alongside the initial prototype and were not committed in a separate test-first commit.

**No simulated or mocked result is counted as PASS:** yes.

**I tested only my own application, on my own machine or my own free account:** yes — the generated local app and workbook only; no external target was scanned.

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision and the reflection are my own judgement, written by me:** no — these are AI-assisted draft suggestions and must be personally reviewed and rewritten/approved by the student before submission. The reflection is intentionally left blank.

**Every output in report.md was pasted from a real run, unedited:** no — the test summaries reflect actual runs; other explanatory text is drafted prose.

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes — only fictional request IDs and sample values are used.

**Anything I accepted from the AI without fully understanding it:** none claimed. The student should verify every formula and report statement before submission.

Signed: Shadi Yrysbek  
Date: 11 December 2026
