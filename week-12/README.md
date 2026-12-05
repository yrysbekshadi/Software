# Week 12 — One Contract, Two Builds: Code-Based vs Low-Code

Practice #12 · AI-use Level D · KBTU SITE · Fall 2026

## Deliverables

The branch is `week-12`. This folder contains the unchanged Week 11 application baseline, the shared contract and test cases, a TypeScript code-based implementation, the lab report, AI disclosure, submission declaration, and the supplied checkers.

The low-code builder selected for the experiment is Appsmith (free plan intended). The Appsmith project was not created in this session. Its absence and the NOT RUN verdicts are recorded explicitly in `lowcode/README.md` and `lab-report.md`.

## Common contract

Room: Room A-101 (fictional). Fixed bookings: B1 10:00–11:00 and B2 14:00–15:00. Current time defaults to 09:00. Room blocked defaults to no.

Inputs: `start` (HH:MM), `durationMinutes` (whole minutes), `roomBlocked` (yes/no), `now` (HH:MM), and immutable `bookings`.

Outputs: `isAvailable` (boolean), `reasonCode`, and `message`.

Rules in order:
1. `invalid_time`: duration is not a whole number, is <= 0, or ends after 24:00.
2. `past_time`: start <= now.
3. `too_long`: duration > 120.
4. `room_blocked`.
5. `overlap`: start < booking.end and end > booking.start.
6. `available`.

SC1: start is in the future. SC2: duration is >0 and <=120. SC3: overlap unavailable. SC4: blocked unavailable. SC5: decision is displayed without changing bookings. SC6: invalid input has understandable feedback.

## Frozen T1–T8

| ID | Input | Expected |
| --- | --- | --- |
| T1 | 11:30, 60 | available |
| T2 | 10:30, 60 | overlap |
| T3 | 11:30, 60, blocked=yes | room_blocked |
| T4 | 11:30, 0 | invalid_time |
| T5 | 11:30, 121 | too_long |
| T6 | 08:00, 30 | past_time |
| T7 | 13:00, 60 | available (ends when B2 starts) |
| T8 | After T1–T7 | B1 and B2 unchanged |

## Deck prompts

Implementation prompt (only `[environment]` is replaced):

> Act as a software engineering assistant. Implement the Smart Campus availability contract in [environment]. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.

Comparison prompt:

> Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.

## Run and verify

From this folder:

```bash
python tests/check_comparison.py
python tests/validate_submission.py
```

The TypeScript app can be run with `cd app && npm install && npm test && npm run build && npm run dev`. Do not report a command as passing unless it was actually run.

## Evidence and outstanding work

The code rules were compiled with TypeScript and exercised by a Node assertion harness; the detailed outcomes are in `lab-report.md`. Vitest, browser screenshots, Appsmith, Appsmith T1–T8, phase-time measurements, npm audit and runtime DAST remain outstanding. They are not represented as completed or as PASS.

Deadline from the handout: Sunday 6 December 2026, 23:59 (Almaty). The pull request must remain open and must not be merged.
