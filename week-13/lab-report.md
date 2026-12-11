# Week 13 — Lab report

**Name:** Shadi Yrysbek  
**Group:** KBTU SITE  
**Date:** 2026-12-11

The worksheet headings are preserved. Missing evidence is marked honestly and is not fabricated.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (week-12, week-11 or new) | week-12 |
| Baseline commit — Part 1, step 5 | e765456 — chore(week-13): bring forward Week 12 app baseline |
| Stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Test command | npx vitest run (the equivalent package script is npm test) |
| My GitHub username | yrysbekshadi |
| My reviewer's GitHub username (reviews my PR) | perizatzhengiskyzy |
| The classmate whose PR I review (GitHub username) | perizatzhengiskyzy |
| AI chat for Parts 7–8 (tool) | ChatGPT |
| Its exact model (with its version, or not displayed) | GPT-6 |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in app/README.md | npm install |
| Test command in app/README.md | npx vitest run |
| What app/.gitignore excludes | node_modules/, dist/, .env, .env.*; it explicitly allows .env.example. |

The output of git check-ignore -v week-13/app/.env week-13/app/node_modules/, from the repository root:

    NOT RUN / output was not captured in the recorded terminal session. Run the command locally and paste its exact output here.

### 2.2 The baseline tests

The baseline branch was run before the feature change. The recorded result summary is below; it is not a verbatim full terminal transcript.

    Command: npm test
    Baseline: 21 passed, 5 failed (26 total).
    The 5 failures were E1–E5 in src/explain.test.ts.
    Failure: TypeError: availabilityReason is not a function.
    The same baseline build also reported missing exports from src/booking:
      availabilityReason
      canBook
      type AvailabilityReason

These failures were reproduced on the feature branch and are pre-existing in the baseline. The original full terminal output still needs to be pasted if it is available.

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #22 | #23 |
| Title | Improve feedback for bookings longer than 120 minutes | Add a C3 regression test for the 121-minute message |
| Current behaviour | C3 returns too_long, but the old message only says: “A booking can last at most 120 minutes.” | Existing tests reject 121 minutes but do not check the complete feedback message. |
| Expected behaviour | The message names the entered duration, the 120-minute limit and a next step. The reason code remains too_long. | Add a dedicated C3 test; preserve C1–C7 reason codes and fixed B1/B2 bookings. |
| Acceptance criteria | AC1 future start; AC2 duration greater than 0 and at most 120 minutes; AC3 overlapping bookings unavailable; AC4 blocked room unavailable; AC5 clear result and unchanged bookings; AC6 understandable invalid-input feedback. | C3 checks too_long and the message; C2 remains available; C1/C4/C5/C6 keep their expected codes; C7 checks B1/B2 unchanged. |
| Owner (assignee) | yrysbekshadi | yrysbekshadi |
| Labels | enhancement | bug |
| Status (board column or open / closed) | Open | Open |
| Linked to | #23; PR #24 | #22; PR #24 |

### 3.2 The board

The two issues are linked to each other and both are linked from PR #24. A screenshot of the GitHub issue list/board has not been saved yet; evidence/issues.png is still missing.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 |

### 4.2 Its commits

One row per commit shown in PR #24:

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| 380c875 | Improve guidance for durations over 120 minutes (#22) | #22 |
| 34b44a2 | Add C3 duration-feedback regression test (#23) | #23 |
| 5386ed6 | Fix time parser and keep duration guidance dynamic (#22) | #22 |
| 6639c6c | Test the full C3 duration guidance (#23) | #23 |
| 8e76385 | Merge latest week-13 submission files into feature branch | Branch sync; no new app behaviour |

### 4.3 The changed files

| File in app/ | What changed | Issue |
| --- | --- | --- |
| src/validation.ts | Replaced only the too_long feedback string. The value entered, maximum and next step are now named; decision and validation order remain unchanged. | #22 |
| src/week13.test.ts | Added C3 regression coverage, the C2 boundary check and C7 booking-immutability check. | #23 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less, or split the requested time into bookings of 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.  
**Verdict** (for the branch): PASS, FAIL or NOT RUN.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time — Enter a valid start time and a whole duration that ends by 24:00. | Same invalid_time message | PASS |
| C2 | 11:30, 120 min (ends 13:30) | available | available — Room A-101 is available 11:30–13:30. | Same available message | PASS |
| C3 | 11:30, 121 min | too_long, new message | too_long — A booking can last at most 120 minutes. | too_long — 121 minutes is too long; limit and next step are stated. | PASS |
| C4 | 10:30, 60 min | overlap | overlap — This request overlaps B1 (10:00–11:00). | Same overlap message | PASS |
| C5 | 11:30, 60 min, blocked=yes | room_blocked | room_blocked — Room A-101 is blocked. | Same room_blocked message | PASS |
| C6 | 13:00, 60 min (ends at B2 start) | available | available — Room A-101 is available 13:00–14:00. | Same available message | PASS |
| C7 | Run C1–C6, inspect bookings | unchanged | B1 10:00–11:00 and B2 14:00–15:00 unchanged | Same B1/B2 bookings unchanged | PASS |

The C1–C7 case harness was recorded as 7/7 PASS before and 7/7 PASS after. The reason codes are unchanged; only C3's message differs.

### 5.2 The suite on the branch

The regression test (file and test name):

src/week13.test.ts, “C3: 121 minutes is too_long and explains the limit and next step”. The file also checks C2 and C7.

The test command and its real output on the branch:

    Command: npm test
    Result: 24 passed, 5 failed (29 total).
    - src/week13.test.ts: 3/3 passed.
    - src/booking.test.ts: 12/12 passed.
    - src/explain.test.ts: 9 passed, 5 failed.
    - The five failures are E1–E5: TypeError: availabilityReason is not a function.
    The same five failures occur on the baseline branch (21/26 there), so they are not caused by this change.

    Command: npm run build
    Result: failed with three existing TypeScript export errors:
    - src/explain.test.ts imports missing availabilityReason from ./booking.
    - src/explain.test.ts imports missing canBook from ./booking.
    - src/explain.ts imports missing type AvailabilityReason from ./booking.
    The same diagnostics occur on the baseline branch.

Do not use npm audit fix --force: npm install reported dependency vulnerabilities, and a forced dependency update would be outside this focused task.

### 5.3 Before and after

The actual before/after UI screenshots have not been saved. Add evidence/before.png and evidence/after.png after taking the same C3 request screenshot on baseline and feature branch. Do not substitute generated images.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/yrysbekshadi/Software/pull/24 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Week 13 - Improve 121-minute booking feedback |
| Issues linked | #22 and #23 |

The description as it stands on GitHub, pasted:

## Problem

Practice #13 documents the end-to-end team workflow for the Week 12 Smart Campus Room Availability Checker. The change improves the validation feedback for a 121-minute request while preserving the existing booking decision and B1/B2 data.

## Changed files

- week-13/README.md: assignment handout and workflow instructions.
- week-13/lab-report.md: recorded setup, issues #22/#23, C1–C7 checks, reviews, AI review findings, bounded agent task and NO MERGE decision.
- week-13/AI_USAGE.md: Level D AI disclosure.
- week-13/submission.yml: machine-readable submission declaration; student ID and checker run fields still need the student's local completion.
- week-13/evidence/fix.diff: focused application diff for review.
- week-13/tests/: supplied checker and submission validator.

## Test evidence

- Baseline npm test: 21 passed, 5 failed (26 total).
- Feature npm test: 24 passed, 5 failed (29 total); the 3 new Week 13 tests pass.
- The same five E1–E5 explanation-test failures and the same three missing-export TypeScript diagnostics reproduce on baseline and feature.
- C1–C7 focused cases: 7/7 PASS before and 7/7 PASS after; B1/B2 unchanged.
- Perizat approved feature PR #24 after both review comments were answered.
- The official checker and validator still need a final local run.

## Risks

Feature PR #24 intentionally remains open with NO MERGE because Gate 3 is not satisfied by the full test/build results. Screenshots for the issues, before/after UI and PR conversation still need to be captured.

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | perizatzhengiskyzy |

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | “Clear update to the too_long message: it includes both the entered duration and the 120-minute limit while keeping reasonCode: 'too_long'. Does validateRequest still return invalid_time if startMinutes + duration > 1440 (for example 23:00 with 121 minutes) before reaching line 22?” | “Yes. The end-of-day check runs before the too_long check, so a request that ends after 24:00 still returns invalid_time. I did not change this validation order.” | No code change was needed; the existing validation order was preserved. |
| 2 | “Nice coverage of C3, the C2 120-minute boundary, and C7 BOOKINGS immutability. Should this test also assert the second half of the guidance (split the requested time into bookings of 120 minutes or less) so the full prompt is protected from regressions?” | “Good point. I added an assertion for the split-booking instruction too, so the C3 test now checks the full message, including the next step.” | Yes. Added the split-booking assertion in commit 6639c6c. |

**Decision:** approve

The reviewer's final decision on PR #24 was APPROVED. Her justification: “Approved: the too_long message clearly states the entered duration, the 120-minute limit, and next-step guidance, and the C2/C3/C7 tests pass without changing booking decisions.”

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/perizatzhengiskyzy/se-practice/pull/21 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | “I think the test could be a little stronger. Right now, it only checks if the message contains 120 and 121. Maybe you can also check that it says ‘121 minutes is too long’. This will make sure that the error message is correct and clear.” | “Good catch — strengthened the C3 regression test to assert ‘121 minutes is too long’ along with the 120-minute limit and the updated split-booking guidance, and moved the Week 13 describe block to the top level.” | Yes. The C3 test was strengthened. |
| 2 | “Could you make this message a little clearer? The code can show this message for any booking longer than 120 minutes, not only 121 minutes. Maybe you can say that the user should split the time into smaller bookings, each up to 120 minutes. This would make the message easier to understand.” | “Updated the too_long message to clarify that the user can choose 120 minutes or less or split the time into smaller bookings of up to 120 minutes each. All 29 tests pass.” | Yes. The too_long message was clarified. |

**Decision:** approve after both requested changes were made and the author replied to both comments.

The review comments are present on PR #21. GitHub recorded the original review event as COMMENTED; a separate APPROVE event could not be submitted through the connected GitHub permission.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (diff: the contents of evidence/fix.diff):

    Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

The answer, as produced in this ChatGPT review:

    Security reviewer — No new secrets, credentials, permission changes, or external calls are introduced by the diff. The duration has already been normalized to a finite integer before it is concatenated into the message. The change returns plain feedback data and does not change the validation decision. No security issue was found in the changed lines.

    Performance reviewer — The only extra work is constructing a short message in the existing duration > 120 branch. There are no loops, extra allocations across the normal path, network calls, or changed booking scans. The performance impact is negligible by code inspection; no benchmark was run.

    Test reviewer — The new C3 test checks the false availability result, the too_long reason code, the entered value, the 120-minute limit and both next-step instructions. The additional C2 and C7 tests protect the exact 120-minute boundary and immutable bookings. A remaining coverage gap is that the new file does not add a separate test for another over-limit value or a request that crosses 24:00. The existing end-of-day validation still precedes too_long.

    Test reviewer — The package-level suite is not clean: five explanation tests fail because explain.test.ts imports availabilityReason and canBook, which booking.ts does not export. The TypeScript build also reports missing AvailabilityReason. These failures were reproduced on the baseline, so they are pre-existing and should not be silently repaired in this focused change.

### 8.2 The findings, classified

**Reviewer:** security, performance or tests. **Severity:** high, medium or low.  
**Classification:** confirmed, unverified or unsupported, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | No new secret, permission, or external-call surface is introduced; validated numeric duration is placed in the feedback string. | src/validation.ts:22–25 | low | confirmed | Inspected the complete feature diff; it changes only the over-limit message and adds tests. |
| performance | Message construction occurs only in the existing duration-over-120 branch; no loop or I/O was added. | src/validation.ts:22–25 | low | confirmed | Compared the baseline and feature diff; decision path and booking scan are unchanged. No benchmark was run. |
| tests | C3 checks the reason, entered value, limit and both next-step instructions; C2 and C7 guard the boundary and immutable bookings. | src/week13.test.ts:6–31 | low | confirmed | Inspected the assertions and recorded result: all three new tests pass. |
| tests | Five explanation tests and the build fail because explain modules import exports absent from booking.ts; reproduced on baseline and feature. | src/explain.test.ts:2, src/explain.ts:1, src/booking.ts:1–6 | medium | confirmed | Ran the full suite/build on both branches and compared the same missing-export errors. |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
```

The answer was a proposed specification only: create an isolated branch from week-13, inspect the existing validator and availability modules, and add or verify the C3 regression test using fictional Room A-101 data. Run the local tests and build, return the branch, diff, complete logs and PR description, and stop if the test suite exposes unrelated baseline failures. Human reviewers inspect and approve; the agent never deploys or merges. No background agent was run and no background-agent branch was created.

```text
Allowed source inspection: week-13/app/src/validation.ts, availability.ts and booking.ts.
Allowed edit: week-13/app/src/week13.test.ts only.
Commands: npm test, npx vitest run, npm run build and git diff --check.
Runtime: 10 minutes. Sandbox: temporary clone and isolated feature branch with fictional data only.
Forbidden: secrets, credentials, personal data, production access, destructive commands, dependency upgrades, deployment and direct merges or pushes to main/week-13.
Must return: branch, diff, test/build output, changed files and reviewable PR description.
Approver: yrysbekshadi and a classmate. Rollback: discard isolated branch or revert the agent commit; never merge after a failed gate.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Implement/verify Issue #23: a C3 test for a 121-minute Room A-101 request that returns too_long and asserts the complete feedback. |
| Allowed files | Inspect week-13/app/src/validation.ts, availability.ts, booking.ts; edit only week-13/app/src/week13.test.ts. |
| Allowed commands | npm test, npx vitest run, npm run build, git diff --check; no install or dependency changes without approval. |
| Runtime limit | 10 minutes maximum; stop and return the blocker if exceeded. |
| Sandbox | An isolated temporary clone and feature branch based on week-13; fictional Room A-101 and B1/B2 data only; no production systems or external services. |
| Forbidden | Secrets, credentials, personal data, production access, destructive commands, dependency upgrades, deployment, and direct merge/push to main or week-13. |
| Must return | Feature branch, focused diff, full test output, build output, changed-file list, and a reviewable PR description with risks. |
| Human approval | yrysbekshadi must inspect the diff and test output; a classmate must review and approve before merge. |
| Rollback | Do not merge automatically. Delete the isolated branch or revert the agent commit; keep week-13 untouched if any test or review gate fails. |

### 9.3 The merge gate

**Met:** no.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | Issues #22 and #23 link to each other and are both named in PR #24. |
| Diff is focused; no secrets or unrelated changes | yes | PR #24 changes only validation.ts and week13.test.ts; no booking data or rules were changed. |
| Required tests pass and evidence is visible | no | The new tests pass, but the full branch suite has 5 failures and npm run build has 3 existing TypeScript errors. The same failures are present on baseline. Before/after screenshots are also missing. |
| Reviewer questions are answered | yes | Both Perizat review threads have replies; the second suggestion resulted in an extra C3 assertion. |
| Human reviewer approves before merge | yes | Perizat submitted APPROVED on PR #24. |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | Not merged; leave blank. |
| Blocker and next step (if NO MERGE) | Gate 3 is NO: fix or separately account for the pre-existing explain/booking export mismatch, rerun the complete tests and build, capture the required screenshots, then ask for a fresh review before merging. Do not hide these baseline failures or change unrelated modules in this PR. |

git log --oneline --graph -n 12 on week-13, after the decision:

```text
* 7804a9d docs(week-13): complete fenced evidence and commit trace
* 7cf36eb docs(week-13): record review, test results and no-merge gate
* 825ca2b docs(week-13): add lab worksheet and validators
* 0cfc06b docs(week-13): record the focused fix diff
* e765456 chore(week-13): bring forward Week 12 app baseline
* 23d8110 Merge pull request #7 from yrysbekshadi/week-02
* 864a536 Delete week-02 directory
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #22, #23 |
| Branch | fix/duration-feedback |
| Commit IDs | 380c875, 34b44a2, 5386ed6, 6639c6c, 8e76385 |
| Pull request | https://github.com/yrysbekshadi/Software/pull/24 |
| Reviewer | perizatzhengiskyzy — APPROVED |
| Test result | C1–C7 case checks 7/7; new Week 13 tests 3/3; full Vitest 24/29; build failed on baseline errors |
| Final merge status | NO MERGE; PR #24 remains OPEN |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as known_fails in submission.yml. Write none if the run is clean.

| Check | Why it stays |
| --- | --- |
| E1 | evidence/issues.png has not been captured. |
| E2 | evidence/before.png and evidence/after.png have not been captured. |
| E3 | evidence/pr-review.png / PR conversation screenshot has not been captured. |
| L2 | The exact git check-ignore -v output and the complete unedited baseline terminal log were not saved. |
| L13 | The required 80–150 word reflection must be written by the student in their own words; it is deliberately left for the student. |

---

## 10. Reflection

<!-- Write 80–150 words in your own words, without the assistant. Mention one concrete detail such as Issue #22, C3, Perizat’s review comment, the five baseline failures, or the NO MERGE decision. -->
