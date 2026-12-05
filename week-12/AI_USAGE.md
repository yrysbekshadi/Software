# AI Usage Disclosure — Week 12

AI use level: **D — AI-integrated**. ChatGPT (exact model shown: **GPT-6**) assisted with the code-based implementation, tests, report preparation and comparison analysis.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| ChatGPT | GPT-6 | Code-based build with the deck's implementation prompt | `app/src/validation.ts`, `app/src/availability.ts`, `app/src/booking.ts`, `app/src/App.tsx`, `app/src/index.css`, `app/src/booking.test.ts` |
| Appsmith built-in AI | Not used | No low-code project was configured | None |
| ChatGPT | GPT-6 | Comparison answer and claim-check draft | `lab-report.md` §9.2–9.3 |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it:** no — student review is still required.

**The contract and T1–T8's expected results were committed before either build:** yes.

**No booking rule was changed to make one build pass:** yes.

**No simulated, mocked or hand-typed result is counted as a PASS in §6:** yes. Code results were observed in a compiled TypeScript/Node assertion harness; low-code results are NOT RUN.

**I tested only my own builds and my own account in §8:** yes. No third-party systems were scanned.

**I labelled every claim in §9.3 after checking it myself:** no — reproduce the checks personally before submission.

**I used another assistant as well:** no.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** the npm test failure and Node harness results are real; no Vitest success, production build or browser execution is claimed.

**Anything I accepted from the AI without fully understanding it:** inspect validation ordering, numeric conversion, the half-open overlap predicate and the frozen booking values before signing.

Signed: student review required  
Date: 5 December 2026
