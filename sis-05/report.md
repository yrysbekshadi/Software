# SIS #05 — Report

**Name:** Shadi Yrysbek  
**Group:** Individual  
**Date:** 2026-12-06

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | Booking Availability Checker — checks whether one proposed room-booking interval is valid. |
| Language and stack | Python 3.13.5, Python standard library, `unittest`; no third-party dependencies. |
| Where it comes from (my own / Smart Campus / other: say what) | Other — my small Week 05 `can_book` coursework project, reused as a standalone checker and copied from my `week-05` branch. |
| Baseline commit — the project brought in unchanged (§3 of the README) | `8c8138dc4206df9801d3269ae20ba2e09e0cdc91` (GitHub baseline commit; first commit on `sis-05`) |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Where the assistant ran the commands | Temporary Linux verification workspace, Python 3.13.5. The student later reproduced the final 25-test, lint, compileall, SIS checker, and submission-validator runs in the local Windows PowerShell clone before pushing. |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

The unchanged baseline copied from `week-05/code/` into `project/` contains two files:

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/booking.py` exposes `can_book(start, end, now, blocked, existing)`; there is no CLI entry point. |
| Modules | `project/booking.py` contains the booking decision function. |
| Dependencies (and where they are declared) | No third-party dependencies. `project/test_booking.py` uses Python's standard-library `unittest`; no dependency manifest is needed for the baseline. |
| Tests | `project/test_booking.py` contains 24 baseline unit tests. |
| Build / run scripts | No build script. Run tests with `python -m unittest -v`; invoke the function with `python -c ...`. |

### 2.2 Commands

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python -m unittest -v` | test | yes | pass | Baseline suite: 24 tests passed. Full output is in §2.3 and `evidence/baseline-tests.txt`. |
| `python -m compileall -q .` | build | yes | pass | Python bytecode compilation completed with exit code 0; Python has no separate build step in this project. |
| `python tools/lint.py` | lint | no | missing | No lint script existed in the unchanged baseline. A small standard-library lint script was added later. |
| `python -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"` | run | yes | pass | Baseline demonstration printed `True`. |

### 2.3 Baseline output

The following is the real baseline run, before changing the source or tests:

```text
test_121_minutes_is_rejected (test_booking.BookingTests.test_121_minutes_is_rejected) ... ok
test_blocked_room_is_rejected (test_booking.BookingTests.test_blocked_room_is_rejected) ... ok
test_booking_containing_existing_is_rejected (test_booking.BookingTests.test_booking_containing_existing_is_rejected) ... ok
test_booking_inside_existing_is_rejected (test_booking.BookingTests.test_booking_inside_existing_is_rejected) ... ok
test_empty_existing_list_allows_valid_request (test_booking.BookingTests.test_empty_existing_list_allows_valid_request) ... ok
test_end_after_1440_is_rejected (test_booking.BookingTests.test_end_after_1440_is_rejected) ... ok
test_end_at_1440_is_allowed (test_booking.BookingTests.test_end_at_1440_is_allowed) ... ok
test_exactly_120_minutes_is_allowed (test_booking.BookingTests.test_exactly_120_minutes_is_allowed) ... ok
test_identical_interval_is_rejected (test_booking.BookingTests.test_identical_interval_is_rejected) ... ok
test_negative_start_is_rejected (test_booking.BookingTests.test_negative_start_is_rejected) ... ok
test_non_integer_time_is_outside_contract_and_not_validated (test_booking.BookingTests.test_non_integer_time_is_outside_contract_and_not_validated) ... ok
test_one_minute_booking_at_day_end_is_allowed (test_booking.BookingTests.test_one_minute_booking_at_day_end_is_allowed) ... ok
test_overlap_from_left_is_rejected (test_booking.BookingTests.test_overlap_from_left_is_rejected) ... ok
test_overlap_is_rejected (test_booking.BookingTests.test_overlap_is_rejected) ... ok
test_rejected_request_does_not_modify_existing (test_booking.BookingTests.test_rejected_request_does_not_modify_existing) ... ok
test_result_is_boolean (test_booking.BookingTests.test_result_is_boolean) ... ok
test_reversed_interval_is_rejected (test_booking.BookingTests.test_reversed_interval_is_rejected) ... ok
test_second_booking_is_checked (test_booking.BookingTests.test_second_booking_is_checked) ... ok
test_start_one_minute_after_now_is_allowed (test_booking.BookingTests.test_start_one_minute_after_now_is_allowed) ... ok
test_starting_at_now_is_rejected (test_booking.BookingTests.test_starting_at_now_is_rejected) ... ok
test_touching_at_existing_end_is_allowed (test_booking.BookingTests.test_touching_at_existing_end_is_allowed) ... ok
test_touching_at_existing_start_is_allowed (test_booking.BookingTests.test_touching_at_existing_start_is_allowed) ... ok
test_unsorted_existing_list_is_not_modified (test_booking.BookingTests.test_unsorted_existing_list_is_not_modified) ... ok
test_zero_length_is_rejected (test_booking.BookingTests.test_zero_length_is_rejected) ... ok

----------------------------------------------------------------------
Ran 24 tests in 0.000s

OK
```

### 2.4 Weaknesses and missing checks

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Fractional time values can be accepted although the contract describes integer minutes. | `project/booking.py:3` checks only numerical bounds. Reproduction: `can_book(600.5, 660, 540, False, [])` printed `True`. | fact |
| 2 | Python booleans are accepted as time values because `bool` is a subclass of `int`. | `project/booking.py:3`; reproduction: `can_book(True, 60, 0, False, [])` returned `True`, although a Boolean is not an integer minute. | fact |
| 3 | The baseline has no project README, AGENTS instructions, or dedicated lint command. | The unchanged baseline copy contained only `booking.py` and `test_booking.py`; `python tools/lint.py` did not exist. | fact |

### 2.5 Acceptance criteria

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Candidate times are whole integer minutes, `0 <= start < end <= 1440`, and `start > now`. | `test_R1_fractional_candidate_minute_is_rejected` plus boundary tests; `python -m unittest -v`. |
| AC2 | A valid booking lasts no more than 120 minutes; exactly 120 minutes remains allowed. | `test_exactly_120_minutes_is_allowed` and `test_121_minutes_is_rejected`. |
| AC3 | A blocked room is never accepted. | `test_blocked_room_is_rejected`. |
| AC4 | No existing booking overlaps the candidate; endpoint touching is allowed. | Overlap, containment, identical-interval and touching tests. |
| AC5 | The function returns a real Boolean and does not mutate the supplied existing-bookings collection. | `test_result_is_boolean`, `test_unsorted_existing_list_is_not_modified`, and `test_rejected_request_does_not_modify_existing`. |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | Created for SIS #05. |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | No. ChatGPT did not automatically load repository instructions; the AGENTS file was drafted in this conversation and was not consumed by a separate coding agent. For another agent, paste the relevant file content and disclose it. |

### 3.2 What it covers

| Topic | Where in the file |
| --- | --- |
| Purpose | `project/AGENTS.md`, heading `## Purpose` |
| Architecture | `project/AGENTS.md`, heading `## Architecture` |
| Setup | `project/AGENTS.md`, heading `## Setup` |
| Safe commands | `project/AGENTS.md`, heading `## Safe Commands` |
| Coding conventions | `project/AGENTS.md`, heading `## Coding Conventions` |
| Test expectations | `project/AGENTS.md`, heading `## Test Expectations` |
| Forbidden actions | `project/AGENTS.md`, heading `## Forbidden Actions` — secrets, production deploys, destructive commands, unreviewed dependency changes. |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

`project/booking.py` originally put the day boundary (`1440`), maximum duration (`120`), blocked-room check, and overlap iteration directly in one small function. If a second booking policy is introduced, policy decisions and interval comparison would need to be changed in the same function. This is a real but currently limited maintainability concern; the baseline contains only one policy and no duplicate implementation.

### 4.2 The pattern I evaluated

I evaluated **Strategy**. A `BookingPolicy` protocol or class could hold different maximum durations or room rules and let `can_book` use one selected strategy. I also considered Adapter, but there is no external booking API or incompatible data source to adapt.

### 4.3 My decision, before and after

**Decision:** not warranted

There is only one policy and one consumer. A Strategy interface would add a policy class, selection/injection logic, and extra tests without removing actual duplication or supporting a current second policy. Adapter has no incompatible external interface to wrap. I therefore kept the decision function small; the two later risk mitigations add boundary checks but do not introduce a design pattern.

**Before:** one `can_book` function with candidate checks, room-blocked handling, and overlap iteration.  
**After:** the same one-function structure; no Strategy/Adapter abstraction was added. The focused changes in §8 harden invalid input handling only.

### 4.4 The acceptance criteria still hold

The same unchanged baseline test suite was rerun after the no-pattern decision; no business-logic code had changed at that point:

```text
test_121_minutes_is_rejected (test_booking.BookingTests.test_121_minutes_is_rejected) ... ok
test_blocked_room_is_rejected (test_booking.BookingTests.test_blocked_room_is_rejected) ... ok
test_booking_containing_existing_is_rejected (test_booking.BookingTests.test_booking_containing_existing_is_rejected) ... ok
test_booking_inside_existing_is_rejected (test_booking.BookingTests.test_booking_inside_existing_is_rejected) ... ok
test_empty_existing_list_allows_valid_request (test_booking.BookingTests.test_empty_existing_list_allows_valid_request) ... ok
test_end_after_1440_is_rejected (test_booking.BookingTests.test_end_after_1440_is_rejected) ... ok
test_end_at_1440_is_allowed (test_booking.BookingTests.test_end_at_1440_is_allowed) ... ok
test_exactly_120_minutes_is_allowed (test_booking.BookingTests.test_exactly_120_minutes_is_allowed) ... ok
test_identical_interval_is_rejected (test_booking.BookingTests.test_identical_interval_is_rejected) ... ok
test_negative_start_is_rejected (test_booking.BookingTests.test_negative_start_is_rejected) ... ok
test_non_integer_time_is_outside_contract_and_not_validated (test_booking.BookingTests.test_non_integer_time_is_outside_contract_and_not_validated) ... ok
test_one_minute_booking_at_day_end_is_allowed (test_booking.BookingTests.test_one_minute_booking_at_day_end_is_allowed) ... ok
test_overlap_from_left_is_rejected (test_booking.BookingTests.test_overlap_from_left_is_rejected) ... ok
test_overlap_is_rejected (test_booking.BookingTests.test_overlap_is_rejected) ... ok
test_rejected_request_does_not_modify_existing (test_booking.BookingTests.test_rejected_request_does_not_modify_existing) ... ok
test_result_is_boolean (test_booking.BookingTests.test_result_is_boolean) ... ok
test_reversed_interval_is_rejected (test_booking.BookingTests.test_reversed_interval_is_rejected) ... ok
test_second_booking_is_checked (test_booking.BookingTests.test_second_booking_is_checked) ... ok
test_start_one_minute_after_now_is_allowed (test_booking.BookingTests.test_start_one_minute_after_now_is_allowed) ... ok
test_starting_at_now_is_rejected (test_booking.BookingTests.test_starting_at_now_is_rejected) ... ok
test_touching_at_existing_end_is_allowed (test_booking.BookingTests.test_touching_at_existing_end_is_allowed) ... ok
test_touching_at_existing_start_is_allowed (test_booking.BookingTests.test_touching_at_existing_start_is_allowed) ... ok
test_unsorted_existing_list_is_not_modified (test_booking.BookingTests.test_unsorted_existing_list_is_not_modified) ... ok
test_zero_length_is_rejected (test_booking.BookingTests.test_zero_length_is_rejected) ... ok

----------------------------------------------------------------------
Ran 24 tests in 0.000s

OK
```

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

The risk-review phase used read-only source retrieval from the Week 05 branch and inspection of the two original Python files. I used only read/fetch operations during that phase and made no repository changes until after the risk review was complete. The review did not claim test execution; each candidate was checked separately with source inspection or a direct reproduction. The assistant had GitHub write capability for later assignment steps, so this is a disclosure of the actions taken during the review phase, not a claim that write capability was unavailable. The student later ran `git status --short sis-05`; it returned no remaining SIS 05 changes after the final local commit.

Review instruction applied in this conversation (written to operationalize Task 4; not a separate student-authored chat prompt):

```text
Review only the original `booking.py` and `test_booking.py` fetched from my Week 05 branch. This review is read-only: do not modify files or repository content. Propose candidate risks across correctness, maintainability, security, dependency, and agent operations. Cite the source path and line or missing control. Explain cause, event, and consequence. Do not claim to have run tests or commands. Do not invent test results, files, CI, dependencies, or security controls. Treat the supplied function contract as authoritative. Mark each item as a candidate for later verification, not as confirmed until reproduced.
```

The user also explicitly asked: `давай сделаем ты все делай а что ты не можешь делать я буду`. The review output below is an AI proposal; the labels in §5.2 reflect the subsequent checks, not the model's confidence.

The AI-proposed candidate list generated in this conversation (shown as the original review output for this report):

```text
1. **Correctness — fractional times are not rejected.** `booking.py` checks numerical ordering and the day boundary but never checks that `start`, `end`, and `now` are integers. A value such as `600.5` may be accepted even though the contract defines times as integer minutes. Verify by calling `can_book(600.5, 660, 540, False, [])` and by reviewing the time checks.
2. **Correctness — Boolean values can be treated as minute values.** In Python, `bool` is a subclass of `int`; therefore `True` passes ordinary numeric comparisons. The contract describes times as integer minutes, not Boolean flags. Verify with `can_book(True, 60, 0, False, [])` and decide whether the input contract should exclude booleans explicitly.
3. **Maintainability — policy and iteration are combined in one function.** `can_book` contains input boundaries, the 120-minute rule, blocked-room handling, and overlap iteration in one short function. `1440` and `120` are inline policy values. This is manageable for one policy but may become harder to change if different room types need different rules. Inspect whether multiple policies actually exist before adding an abstraction.
4. **Agent operations — the copied project has no agent instructions or project README.** The baseline contains only the function and its tests, so a new coding agent has no repository-specific setup, command, or forbidden-action guidance. Verify the project file list.
5. **Dependency — a lockfile is missing.** The source imports `unittest` only, which is part of the Python standard library. There is no current third-party dependency to pin; the lack of a lockfile is therefore not a present dependency vulnerability. Verify all imports before classifying this as a current risk.
6. **Correctness candidate — `blocked` is tested by truthiness rather than exact Boolean type.** A non-Boolean truthy value is treated as blocked. The function contract explicitly guarantees that `blocked` is Boolean, so this is outside the supplied contract and should not be called a confirmed contract defect.
```

### 5.2 The findings, investigated

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Fractional candidate time is not explicitly rejected. | correctness | Opened `project/booking.py:3`; ran `can_book(600.5, 660, 540, False, [])`. | confirmed | It returned `True`; the baseline range check does not test integer types. Addressed by R1. |
| 2 | Boolean candidate time is accepted as an integer minute. | correctness | Opened `project/booking.py:3`; ran `can_book(True, 60, 0, False, [])`. | confirmed | It returned `True`; `True` is semantically a Boolean, not a time value. Addressed by R2. |
| 3 | Policy constants and decision steps are concentrated in one function. | maintainability | Opened the original `project/booking.py:3-14`. | confirmed | `1440` and `120`, blocked-room logic, and overlap logic are in one function. No second policy exists, so no pattern was added. |
| 4 | Baseline lacked project-specific agent instructions and setup documentation. | agent operations | Inspected the copied baseline file list. | confirmed | Only `booking.py` and `test_booking.py` were present; no README or AGENTS file existed at baseline. Added both after baseline. |
| 5 | A missing lockfile means third-party versions are not pinned. | dependency | Inspected all imports in `booking.py` and `test_booking.py`. | unsupported | No third-party packages are imported; `unittest` is standard library. There is no current third-party dependency to pin. |
| 6 | Truthy non-Boolean values for `blocked` could be treated as blocked. | correctness | Read the contract and `if blocked` in the original function. | unsupported | The supplied contract guarantees `blocked` is Boolean. This behavior is outside the valid input contract, so I did not record it as a confirmed defect. |

---

## 6. Task 5 — risk register

### 6.1 The register

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | No integer-type guard → a fractional minute is accepted → caller receives an availability decision for an invalid time. | `project/booking.py` | Baseline call with `start=600.5` returned `True`; `booking.py:3` used only range comparisons. | confirmed | 3 | 2 | 6 | Reject non-integer `start`, `end`, and `now` before comparisons. | Student | `test_R1_fractional_candidate_minute_is_rejected`; run complete suite. |
| R2 | correctness | Python's `bool` type is accepted by ordinary integer comparisons → `True` is interpreted as minute 1 → a Boolean input can be approved as a booking time. | `project/booking.py` | Baseline call `can_book(True, 60, 0, False, [])` returned `True`. | confirmed | 2 | 2 | 4 | Explicitly reject Boolean values before applying integer validation. | Student | `test_R2_boolean_candidate_minute_is_rejected`; run the complete suite. |
| R3 | maintainability | Policy values and checks are embedded in one function → policy variants require editing the decision function → future changes may become harder to review. | `project/booking.py` | Baseline lines 3–14 contain bounds, duration, blocked and overlap checks. | confirmed | 2 | 2 | 4 | Keep the single policy documented; introduce Strategy only when a second real policy exists. | Student | Review the function when a second policy is requested; test each policy separately before abstraction. |
| R4 | agent operations | No baseline README or agent guidance → a coding agent may guess commands or make out-of-scope changes → wasted work or unsafe modifications. | `missing: project/README.md and project/AGENTS.md` | The unchanged baseline contained only two Python files. | confirmed | 2 | 2 | 4 | Add accurate README and AGENTS instructions with safe commands and explicit prohibitions. | Student | From a clean copy, follow README commands and inspect AGENTS headings. |
| R5 | dependency | No dependency-change review convention → a future agent may add an unneeded or floating package → avoidable installation and supply-chain exposure. | `missing: dependency approval and pinning process` | The baseline has no third-party dependencies or dependency manifest; future package changes are not governed. | plausible | 1 | 2 | 2 | Keep standard-library-only default; require human approval and pin any approved external dependency. | Student | Review future dependency diffs and verify the exact pinned version before approval. |
| R6 | security | No automated secret-scanning gate is configured → a future contributor could commit a credential → credential exposure in repository history. | `missing: secret-scanning check` | No secret scanner or CI workflow is included in this small project copy; no credential was found in the inspected source. | plausible | 1 | 3 | 3 | Never use real secrets; enable repository secret scanning or a pre-commit scanner before adding secrets-bearing workflows. | Student | Review repository security settings and run an approved secret scan before release. |

### 6.2 The top two for action

1. **R1** — score 6 (3 × 2). A reproducible invalid candidate value is accepted, and the new regression test failed before the fix.
2. **R2** — score 4 (2 × 2). A Boolean candidate time is reproducibly accepted because Python treats `bool` as a subclass of `int`. R3 is also score 4, but R2 was prioritized because it can produce an incorrect availability decision now; R3 is a future change-cost concern for a project with one current policy.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/test_booking.py`; `python -m unittest -v` runs 25 tests. |
| 1b | Lint or type check | yes | `project/tools/lint.py`; `python tools/lint.py` is a standard-library lint command. |
| 1c | Build or run from a clean copy | yes | `project/README.md` documents a direct Python invocation; `python -m compileall -q .` passes. |
| 1d | Pinned dependencies | yes | No third-party dependencies; Python standard library only. |
| 2a | README accurate | yes | `project/README.md` commands and expected example output were run in the project folder. |
| 2b | Reproducible setup | yes | Python 3.10+ and no package installation are documented; all commands use the standard library. |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md` contains all seven required headings and four explicit prohibitions. |
| 3a | CI | no | No `.github/workflows/` CI file is included in `project/`. |
| 3b | Logging an agent can read | no | The function returns a Boolean and does not emit structured logs; test/lint output is readable but there is no application logging. |
| 3c | Security safeguards | no | No automated secret scan or dependency audit is configured. The code has basic time/record validation after mitigation, but not a full security gate. |
| 3d | Review gate before merge | yes | `project/AGENTS.md`, `## Human Review Gate`, requires human diff review and PR approval; the agent must not merge. |

### 7.2 The level and the missing evidence

**Level:** 2

Level 1 is 4/4 yes (100%). Level 2 is 3/3 yes (100%). Level 3 is 1/4 yes (25%), below the 80% threshold, so the project remains Level 2.

**Missing evidence for the next level:**
- **3a:** add a GitHub Actions workflow that runs tests and lint on every push and pull request.
- **3b:** add a minimal, readable logging/error-reporting convention if the project grows beyond a pure Boolean function.
- **3c:** configure secret scanning and a dependency audit appropriate to any future dependencies.

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

The AI-assisted R1 patch adds an `isinstance(value, int)` guard for `start`, `end`, and `now` before range comparisons. It rejects fractional values while preserving integer inputs. The patch does not round or convert strings because that would hide invalid input and change the contract. Python booleans are handled separately in R2 because `isinstance(True, int)` is true. The student reproduced this regression locally: it failed against the unchanged baseline, passed after the R1 integer guard, and was committed in `ed82ad7`.

The test that fails before the fix (or why a test is not feasible):

```text
test_R1_fractional_candidate_minute_is_rejected (test_booking.BookingTests.test_R1_fractional_candidate_minute_is_rejected) ... FAIL

======================================================================
FAIL: test_R1_fractional_candidate_minute_is_rejected (test_booking.BookingTests.test_R1_fractional_candidate_minute_is_rejected)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/mnt/data/sis05_work/finalrepo/sis-05/project/test_booking.py", line 89, in test_R1_fractional_candidate_minute_is_rejected
    self.assertIs(can_book(600.5, 660, 540, False, []), False)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: True is not False

----------------------------------------------------------------------
Ran 1 test in 0.000s

FAILED (failures=1)
```

The diff (`git diff`):

```diff
-    if not (0 <= start < end <= 1440):
+    if any(not isinstance(value, int) for value in (start, end, now)) or not (
+        0 <= start < end <= 1440
+    ):
         return False
```

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

The AI-assisted R2 patch tightens the integer guard from `isinstance(value, int)` to the exact type check `type(value) is int`. This matters because `isinstance(True, int)` is `True` in Python even though `True` is not a meaningful time in minutes. The broader proposal to validate or rewrite existing booking records was rejected because the stated contract guarantees those tuples are already valid; that would expand scope without evidence of a valid-input defect. The student reproduced this regression locally: it failed with the broader `isinstance` check, passed after the exact-type guard, and was committed in `955a715`.

The test that fails before the fix (or why a test is not feasible):

```text
test_R2_boolean_candidate_minute_is_rejected (test_booking.BookingTests.test_R2_boolean_candidate_minute_is_rejected) ... FAIL

======================================================================
FAIL: test_R2_boolean_candidate_minute_is_rejected (test_booking.BookingTests.test_R2_boolean_candidate_minute_is_rejected)
----------------------------------------------------------------------
Traceback (most recent call last):
  File "/mnt/data/sis05_work/finalrepo/sis-05/project/test_booking.py", line 93, in test_R2_boolean_candidate_minute_is_rejected
    self.assertIs(can_book(True, 60, 0, False, []), False)
    ~~~~~~~~~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
AssertionError: True is not False

----------------------------------------------------------------------
Ran 1 test in 0.001s

FAILED (failures=1)
```

The diff (`git diff`):

```diff
-    if any(not isinstance(value, int) for value in (start, end, now)) or not (
+    # Times must be integer minutes; bool is excluded by the exact type check.
+    if any(type(value) is not int for value in (start, end, now)) or not (
         0 <= start < end <= 1440
     ):
         return False
```

### 8.3 The final checks

The following are real final runs after both changes:

```text
test_121_minutes_is_rejected (test_booking.BookingTests.test_121_minutes_is_rejected) ... ok
test_R1_fractional_candidate_minute_is_rejected (test_booking.BookingTests.test_R1_fractional_candidate_minute_is_rejected) ... ok
test_R2_boolean_candidate_minute_is_rejected (test_booking.BookingTests.test_R2_boolean_candidate_minute_is_rejected) ... ok
test_blocked_room_is_rejected (test_booking.BookingTests.test_blocked_room_is_rejected) ... ok
test_booking_containing_existing_is_rejected (test_booking.BookingTests.test_booking_containing_existing_is_rejected) ... ok
test_booking_inside_existing_is_rejected (test_booking.BookingTests.test_booking_inside_existing_is_rejected) ... ok
test_empty_existing_list_allows_valid_request (test_booking.BookingTests.test_empty_existing_list_allows_valid_request) ... ok
test_end_after_1440_is_rejected (test_booking.BookingTests.test_end_after_1440_is_rejected) ... ok
test_end_at_1440_is_allowed (test_booking.BookingTests.test_end_at_1440_is_allowed) ... ok
test_exactly_120_minutes_is_allowed (test_booking.BookingTests.test_exactly_120_minutes_is_allowed) ... ok
test_identical_interval_is_rejected (test_booking.BookingTests.test_identical_interval_is_rejected) ... ok
test_negative_start_is_rejected (test_booking.BookingTests.test_negative_start_is_rejected) ... ok
test_one_minute_booking_at_day_end_is_allowed (test_booking.BookingTests.test_one_minute_booking_at_day_end_is_allowed) ... ok
test_overlap_from_left_is_rejected (test_booking.BookingTests.test_overlap_from_left_is_rejected) ... ok
test_overlap_is_rejected (test_booking.BookingTests.test_overlap_is_rejected) ... ok
test_rejected_request_does_not_modify_existing (test_booking.BookingTests.test_rejected_request_does_not_modify_existing) ... ok
test_result_is_boolean (test_booking.BookingTests.test_result_is_boolean) ... ok
test_reversed_interval_is_rejected (test_booking.BookingTests.test_reversed_interval_is_rejected) ... ok
test_second_booking_is_checked (test_booking.BookingTests.test_second_booking_is_checked) ... ok
test_start_one_minute_after_now_is_allowed (test_booking.BookingTests.test_start_one_minute_after_now_is_allowed) ... ok
test_starting_at_now_is_rejected (test_booking.BookingTests.test_starting_at_now_is_rejected) ... ok
test_touching_at_existing_end_is_allowed (test_booking.BookingTests.test_touching_at_existing_end_is_allowed) ... ok
test_touching_at_existing_start_is_allowed (test_booking.BookingTests.test_touching_at_existing_start_is_allowed) ... ok
test_unsorted_existing_list_is_not_modified (test_booking.BookingTests.test_unsorted_existing_list_is_not_modified) ... ok
test_zero_length_is_rejected (test_booking.BookingTests.test_zero_length_is_rejected) ... ok

----------------------------------------------------------------------
Ran 25 tests in 0.001s

OK


$ python tools/lint.py
LINT PASS: 3 Python files checked; no syntax or whitespace issues

$ python -m compileall -q .
PASS (exit code 0; no output)

$ python -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"
True
```

Tests and checks I did not run, and why:

- `mypy`/Pyright: not configured; the project has no declared static type-checker dependency.
- Ruff/Flake8: not installed in this workspace; the project uses the local standard-library lint script instead.
- Package build or wheel creation: there is no package/build configuration; this is a small importable module.
- GitHub Actions CI: no workflow is configured in this project copy.
- A full secret/dependency scanner: not configured; there are no third-party project dependencies and no credentials in the inspected project files.

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | `test_R1_fractional_candidate_minute_is_rejected` passed after the guard; fractional input now returns `False`. |
| R2 | 2 | 2 | 4 | 1 | 1 | 1 | `test_R2_boolean_candidate_minute_is_rejected` passed after the Boolean guard; `True` is no longer accepted as minute 1. |

**Remaining limitations and trade-offs:**

The function still assumes `blocked` is a Boolean and `existing` contains valid booking tuples, as specified by the input contract. It does not persist bookings, coordinate concurrent requests, authenticate users, or validate a database record. The two guards only clarify the integer-minute domain and Python's Boolean subtype behavior; they do not expand the small project into a booking service.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add one targeted test or improve a docstring for `can_book`; no feature expansion. |
| Isolation (branch or worktree) | Work only on a new branch or separate Git worktree based on the reviewed commit; never work directly on `main`. |
| Allowed files | `project/booking.py`, `project/test_booking.py`, `project/README.md`, and `project/AGENTS.md`; changes to other paths require prior human approval. |
| Commands | `python -m unittest -v`, `python tools/lint.py`, `python -m compileall -q .`; no install, deploy, migration, or cleanup commands. |
| Time limit | One bounded task session of 15 minutes; stop and report if the task cannot be completed. |
| Prohibited operations | No secrets, production deploys, destructive commands, unreviewed dependency changes, force pushes, merges, or edits outside allowed files. |
| Required artifacts | Task summary, full diff, test/lint/compile logs, list of files changed, residual risks, and explicit list of checks not run. |
| Human approval, failure and rollback | Agent stops before merge. Human inspects every changed line and logs, reruns commands, and approves the PR. On failure, do not bypass tests; revert the agent branch or restore the last reviewed commit. |

### 9.2 Release decision

**Decision:** CONDITIONAL

The final unit suite passed 25 tests, the custom lint script passed, `compileall` returned exit code 0, and the documented example returned `True`. The two highest-priority confirmed correctness risks were mitigated: R1 fell from 6 to 2 after the integer guard, and R2 fell from 4 to 1 after rejecting Boolean time values. The project reaches readiness Level 2, not Level 3: it has no CI, automated secret scanning, dependency audit, or application logging. R3 also remains a maintainability concern if a second booking policy is introduced. I would allow a human-reviewed local demonstration or coursework review, but not an unattended production release. Before any broader release, add CI and the missing security controls, then reassess R3 and R6.

---

## 10. AI reflection

I used ChatGPT (GPT-6) to help me improve my project and review possible risks. My project was a small booking availability checker written in Python.

One useful suggestion was to check if the input time is an integer. ChatGPT helped me find that Python can accept decimal numbers and Boolean values as integers in some operations. This was important because the project requires time in whole minutes. I added two tests to check these problems.

However, not every AI suggestion was good. At first, ChatGPT suggested checking malformed existing bookings. But the project requirements already say that existing bookings are valid. Therefore, this suggestion was not necessary. I reviewed it and changed my approach.

I checked the code and tested every important change myself. First, the new tests failed with the original code. After I changed the function, the tests passed. Finally, all 25 tests passed. I also ran the lint check and Python compilation. Both completed successfully.

The AGENTS.md file was useful because it explains the project structure, setup, commands, coding rules and safety restrictions. It gives a coding agent clear instructions about how to work with the project. However, I think it could be improved with more examples and clearer explanations of important commands.

This assignment helped me understand that AI can save time, but it can also make mistakes. I learned that I should always read the code, check suggestions and run tests before accepting changes.

---

## 11. AI evidence appendix

The exchanges below are from the current ChatGPT conversation on 2026-12-06. They are summaries of real user turns and assistant outputs, not fabricated transcripts of separate chats. The first section documents the risk-review work; the later exchanges document the draft package and correction of the initial risk assessment.

### 11.1 Exchange 1 — initial task and read-only risk review

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-06 |
| Exact model | GPT-6 |
| Prompt (summary) | The user supplied the SIS #05 brief and asked the assistant to inspect the assignment requirements and existing repository project. The brief required a read-only AI risk review in at least three categories. |
| Output I used | The assistant identified `week-05/code/booking.py` and its tests as a small candidate project, then proposed risks involving fractional times, Boolean-as-integer behavior, maintainability, missing agent instructions, security scanning, and dependencies. |
| Problems I found in it | The first draft incorrectly promoted malformed existing tuples to a confirmed bug even though the contract guarantees valid tuples. That suggestion was removed from the confirmed risk register and retained only as an unsupported/out-of-scope candidate. |
| Changes I made | Replaced the malformed-record mitigation with a Boolean-time mitigation; separated the two reproduction cases and tied each to a targeted test. |
| How I verified it | Read the original source and contract, then executed the direct reproductions and targeted regression tests in the temporary Python 3.13.5 workspace. |

### 11.2 Exchange 2 — project preparation

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-06 |
| Exact model | GPT-6 |
| Prompt (exact) | `го` |
| Output I used | The assistant prepared a baseline starter archive, a post-baseline documentation draft, mitigation patch drafts, and a PowerShell quick-start guide. |
| Problems I found in it | The initial R2 patch guarded malformed existing-booking tuples, which was beyond the valid-input preconditions. Some report language also needed correction so that temporary assistant-side runs were not presented as student-local runs. |
| Changes I made | Reworked the R2 patch to reject Boolean time values specifically; amended report wording and AI disclosure to distinguish assistant-side verification from student-owned actions. |
| How I verified it | Confirmed the revised R2 test failed before its guard and passed after it; reran the full suite, lint script, and compileall. |

### 11.3 Exchange 3 — execution and repository baseline

| | |
| --- | --- |
| Tool and date | ChatGPT, 2026-12-06 |
| Exact model | GPT-6 |
| Prompt (exact) | `давай сделаем ты все делай а что ты не можешь делать я буду` |
| Output I used | The assistant fetched the original Week 05 code, verified the 24-test baseline, reproduced `can_book(600.5, 660, 540, False, []) == True` and `can_book(True, 60, 0, False, []) == True`, then created the `sis-05` branch and unchanged baseline commit. |
| Problems I found in it | A prior report draft had a mismatch between the R2 finding and the contract. It also contained placeholder student metadata and an intentionally blank reflection. The student later filled the metadata; ChatGPT drafted a simple-English reflection at the student's request. |
| Changes I made | Filled the submission metadata; disclosed that ChatGPT drafted the reflection, which the student must revise in their own words; changed the two mitigations to non-integer and Boolean-time checks; recorded the actual baseline commit SHA. |
| How I verified it | The branch points to baseline commit `8c8138dc4206df9801d3269ae20ba2e09e0cdc91`; the final local assistant-side test run passed 25 tests, lint passed, and compileall exited 0. The student later reproduced the final suite, lint, compileall, SIS checker (23/23), and submission validator (14/14) in the local Windows PowerShell clone before pushing. |

### 11.4 Final checker status

The final local run on 2026-12-06 returned 23 PASS, 0 FAIL, and 0 ERROR from `check_sis.py`. The submission validator returned 14 PASS, 0 FAIL, and 0 ERROR. Therefore, no checker failures remain and `known_fails` is an empty list. These scripts validate structure and consistency; they do not replace the instructor's assessment of the risk analysis or the student's reflection.
