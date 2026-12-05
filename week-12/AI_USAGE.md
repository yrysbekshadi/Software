# AI Usage Disclosure — Week 12

AI-use level: **D — AI-integrated**. ChatGPT (exact model shown in this session: **GPT-6**) assisted with the contract-driven code implementation, test drafting, report preparation and comparison analysis. The student remains responsible for review, verification and defence of the submitted work.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6 | Code-based build; Appsmith UI guidance, JS rule implementation, T1–T8 test walkthrough, report and comparison drafting | `app/src/validation.ts`, `app/src/availability.ts`, `app/src/booking.ts`, `app/src/App.tsx`, `app/src/index.css`, `app/src/booking.test.ts`, `lab-report.md`, `lowcode/README.md`, `submission.yml` |
| Appsmith built-in AI | Not used | Low-code interface and JS Object were configured manually with ChatGPT guidance; Appsmith AI was not used | Appsmith workspace: Input1–Input3, Checkbox1, Button1, Text2–Text4, BookingLogic |
| ChatGPT | GPT-6 | Comparison answer and claim-check draft | `lab-report.md` §9.2–9.3 |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it:** no — the student must review the files personally before submission.

**The contract and T1–T8 expected results were committed before either build:** yes.

**No booking rule was changed to make one build pass:** yes.

**No simulated, mocked or hand-typed result is counted as PASS in §6:** yes. Code results are from a compiled TypeScript/Node assertion harness; low-code T1–T7 were executed in the Appsmith app and T8 was checked by inspecting the unchanged booking list.

**I tested only my own builds and my own account in §8:** yes. No third-party system or another student's app was scanned.

**I labelled every claim in §9.3 after checking it myself:** no — reproduce the checks personally before signing.

**I used another assistant as well:** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** the npm test failure and Node harness outcomes are real. Appsmith outcomes were observed in the running app and described in the test table; no Vitest success or production build is claimed.

**Anything I accepted from AI without fully understanding it:** review the validation order, duration parsing, half-open overlap predicate, and frozen booking data before signing.

Signed: student review required  
Date: 6 December 2026
