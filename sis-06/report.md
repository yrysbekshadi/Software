# SIS #06 — Report

**Name:** Shadi Yrysbek  
**Group:** KBTU  
**Date:** 11 December 2026

> **Draft status:** This report was assembled with AI assistance. The acceptance criteria, security judgement, selection and release decision below are provisional engineering recommendations. The student must inspect the code and workbook, confirm the judgements, replace the time values with personal measurements, capture the code screenshot, and write the reflection independently before treating this as a final submission.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Event Seat Request Validator — checks whether a fictional event seat request can be accepted. |
| The feature (one line) | Validate one request for 1–4 seats against event capacity and reject invalid, duplicate or over-capacity requests. |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | JavaScript ES modules, HTML and CSS; no framework or runtime dependency. |
| Low-code platform and plan | LibreOffice Calc, free desktop edition; spreadsheet formulas. |
| Assistant (tool) | ChatGPT |
| Exact model (with its version, or `not displayed`) | GPT-6 |
| Environment (OS, browser, editor, runtime versions) | Linux x86_64 assistant-run container; Node.js v22.16.0; Python 3.13.5; LibreOffice 25.2.3.2; Chromium 144.0.7559.96 was available but browser navigation was blocked by the managed environment; source files were generated and inspected in the working directory. |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

A volunteer or event organizer needs a quick way to decide whether a small seat request can be accepted without exceeding the event's capacity. During manual registration, it is easy to overlook the number of seats already reserved, accept a request twice, or enter an invalid number of seats. The application checks one request at a time and gives a clear decision that can be compared across two implementations.

The user enters a request ID, the number of seats requested, the event capacity, the number of seats already reserved, and the IDs of earlier requests. The feature accepts a request only when the ID is valid and unused, the requested seat count is a whole number from one through four, the capacity data is internally consistent, and enough seats remain. Otherwise it returns a specific rejection code and a readable message. Duplicate IDs are compared without regard to letter case.

The scope is deliberately small: fictional data, one event per check, one request at a time, local execution, and deterministic rules. The code version is a static browser application; the low-code version is a spreadsheet using formulas. Persistent storage, accounts, real attendee records, online booking, payments, notifications, concurrency control and administrative roles are out of scope. No real personal data or credentials are used. The same contract and eight test inputs are applied to both versions.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A valid unused request with enough remaining capacity returns `ACCEPTED` and the accepted seat count. | normal | Run T1 and inspect the decision. |
| AC2 | Requests for exactly 1 and exactly 4 seats are accepted when capacity permits. | normal | Run T2 and T3. |
| AC3 | Zero, fractional or out-of-range seat counts are rejected as `INVALID_SEATS`; no reservation is made. | invalid input | Run T5 and T6. |
| AC4 | Missing or inconsistent capacity data returns `CAPACITY_DATA_ERROR`, not an acceptance. | failure | Run T8. |
| AC5 | A repeated request ID is rejected even when the letter case differs. | invalid input | Run T7 with `evt-007` and `EVT-007`. |
| AC6 | A request that would exceed the available capacity returns `EVENT_FULL`. | normal | Run T4. |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | `requestId`: trimmed string, 1–20 characters, no whitespace or commas; `seats`: integer 1–4; `capacity`: integer ≥0; `alreadyReserved`: integer ≥0 and ≤ capacity; `existingIds`: list of previously used request IDs. |
| Outputs | One authoritative decision code: `ACCEPTED`, `INVALID_REQUEST_ID`, `INVALID_SEATS`, `CAPACITY_DATA_ERROR`, `DUPLICATE_REQUEST`, or `EVENT_FULL`. The code UI also shows a human-readable explanation; Calc displays the shared decision code. `INVALID_REQUEST_ID`, `INVALID_SEATS`, `CAPACITY_DATA_ERROR`, `DUPLICATE_REQUEST`, or `EVENT_FULL`. |
| Rules | Validate request ID and seat count; validate capacity fields; compare IDs case-insensitively; accept only when `alreadyReserved + seats ≤ capacity`. |
| Error feedback | Invalid seat count: “Choose a whole number from 1 to 4 seats.” Missing/inconsistent capacity: “Capacity data is unavailable or inconsistent. Try again later.” Duplicate and full-event cases have distinct messages. |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | ID `EVT-001`; seats 2; capacity 10; reserved 3; existing IDs empty | `ACCEPTED`; 5 seats remain. |
| 2 | ID `EVT-002`; seats 1; capacity 1; reserved 0; existing IDs empty | `ACCEPTED`; 0 seats remain. |
| 3 | ID `EVT-003`; seats 4; capacity 10; reserved 6; existing IDs empty | `ACCEPTED`; 0 seats remain. |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validate.js` | Checks request ID, integer seat count, capacity fields and input collection types. |
| Core logic | `code/logic.js` | Applies duplicate-ID and remaining-capacity rules; returns a decision object. |
| User-facing output | `code/output.js` and `code/app.js` | Reads the form, calls the pure decision function and renders the result using `textContent`. |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```bash
cd sis-06/code
python3 -m http.server 8000
# open http://localhost:8000 in a browser

# in a second terminal, run the test suite
cd sis-06/code
node --test
```

### 3.3 Demonstration

The code demonstration screenshot is **not captured**. A headless Chromium attempt was blocked by the managed execution environment (`ERR_BLOCKED_BY_ADMINISTRATOR`), so no screenshot is claimed. The code-based test output is available from `node --test`; the student must open the app on their own computer and add `evidence/code-demo.png` before final submission.

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked ChatGPT to define one small event-seat feature and keep the input/output contract identical across JavaScript and a free spreadsheet builder. | To keep the comparison focused on one deterministic feature. |
| 2 | edit | Changed the first draft's numeric check from finite-number validation to integer validation and normalized IDs to uppercase before duplicate comparison. | The first draft failed T5 and T7. |
| 3 | decision | Used plain JavaScript modules and LibreOffice Calc instead of a framework or paid app builder. | Both implementations can be inspected offline and use no paid plan. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | LibreOffice Calc (spreadsheet-based low-code implementation). |
| Plan (`free` and its name) | free — LibreOffice Community desktop edition. |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `EventSeatValidator.xlsx`, `sample-inputs.csv`, `README.md`. |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | Columns A–E contain request ID, seats, capacity, already reserved and comma-separated existing IDs. |
| Rules | Column F has a formula that checks ID shape, whole-number seats, capacity consistency, duplicates and remaining capacity. |
| Outputs | Column F returns the same decision codes as the JavaScript implementation; the JavaScript UI shows the same code with an additional explanation. |
| Sample data | Eight fictional input rows correspond to T1–T8. |
| Expressions | Nested `IF`, `OR`, `AND`, `ISNUMBER`, `INT`, `TRIM`, `SEARCH`, `SUBSTITUTE` and `UPPER` formulas; input validation is also configured for integer and non-negative cells. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| A spreadsheet is not a multi-user booking service and does not provide transactional locking. | Treat it as a single-user decision prototype; concurrent or persistent reservations are explicitly out of scope. |
| Formula cells are less readable than named application functions. | Keep the feature contract and rule explanation on a separate `Rules` sheet and document the formula in `lowcode/README.md`. |
| The duplicate list is represented as comma-separated text. | Request IDs containing commas are rejected by the code version and by the spreadsheet input formula. |

### 4.4 Incomplete, mocked or simulated

The `evidence/lowcode-calc.png` file is a print-rendered view of the recalculated Calc sheet, not a direct desktop screenshot. No decision output in the workbook is typed by hand: the eight `Decision` cells are formulas recalculated by LibreOffice Calc and the cached results were checked after recalculation. The workbook is an offline, single-user spreadsheet; there is no hosted form, shared database, identity management or persistent reservation service. Those capabilities are not simulated as if they existed.

---

## 5. Task 4 — common test suite

These cases are the common suite used for both implementations. They were prepared alongside the initial prototype, not committed before either implementation was built; therefore the brief’s required test-first commit order was not achieved. The initial JavaScript draft produced two failures (T5 and T7); after the two fixes, the JavaScript suite passed 8/8. The Calc formulas returned the expected result for all eight rows after recalculation.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | `EVT-001`, seats 2, cap 10, reserved 3, existing `[]` | `ACCEPTED` | `ACCEPTED` | PASS | `ACCEPTED` | PASS |
| T2 | boundary | `EVT-002`, seats 1, cap 1, reserved 0, existing `[]` | `ACCEPTED` | `ACCEPTED` | PASS | `ACCEPTED` | PASS |
| T3 | boundary | `EVT-003`, seats 4, cap 10, reserved 6, existing `[]` | `ACCEPTED` | `ACCEPTED` | PASS | `ACCEPTED` | PASS |
| T4 | boundary | `EVT-004`, seats 1, cap 10, reserved 10, existing `[]` | `EVENT_FULL` | `EVENT_FULL` | PASS | `EVENT_FULL` | PASS |
| T5 | invalid | `EVT-005`, seats 2.5, cap 10, reserved 0, existing `[]` | `INVALID_SEATS` | `INVALID_SEATS` after fix; initial draft returned `ACCEPTED` | PASS | `INVALID_SEATS` | PASS |
| T6 | invalid | `EVT-006`, seats 0, cap 10, reserved 0, existing `[]` | `INVALID_SEATS` | `INVALID_SEATS` | PASS | `INVALID_SEATS` | PASS |
| T7 | repeated | ID `evt-007`, seats 2, cap 10, reserved 0, existing [`EVT-007`] | `DUPLICATE_REQUEST` | `DUPLICATE_REQUEST` after fix; initial draft returned `ACCEPTED` | PASS | `DUPLICATE_REQUEST` | PASS |
| T8 | error | `EVT-008`, seats 1, capacity missing (`null`), reserved 0, existing `[]` | `CAPACITY_DATA_ERROR` | `CAPACITY_DATA_ERROR` | PASS | `CAPACITY_DATA_ERROR` | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

The review was read-only: the assistant was asked to inspect the initial source snapshot and test output, not to modify files. The review was conducted separately from the later code edits. The initial draft and the test output were the review inputs.

What you sent, exactly:

```text
Perform a read-only review of this JavaScript event-seat request validator. Do not modify, write, edit or change any files. Review correctness, security, maintainability, testing, and failure handling. Identify concrete defects only when supported by the source or tests. Label each finding confirmed, plausible or unsupported, cite the relevant file or test, and recommend the smallest safe fix. Check whether fractional seat counts are accepted and whether duplicate IDs are compared case-insensitively. Do not run scans against any system except this local project.
```

The answer, pasted unedited:

```text
The initial draft has two reproducible correctness defects. First, validate.js uses Number.isFinite for the requested seat count, so 2.5 passes validation even though the contract requires an integer; the T5 test reproduced this as ACCEPTED instead of INVALID_SEATS. Second, the initial normalization retained the original letter case, so an existing EVT-007 did not match a new evt-007; T7 reproduced this as ACCEPTED instead of DUPLICATE_REQUEST. These are confirmed because both failures appeared in the Node test output. The output module uses textContent, not innerHTML, so a claim that user input is parsed as HTML is unsupported by the inspected code. The app is a local prototype with no persistence, which is a stated scope limitation rather than a reason to add an unrequested backend. The spreadsheet's nested formula is more difficult to maintain than named functions; that is a plausible maintainability concern, not a functional test failure. No source changes were made during this review.
```

### 6.2 The findings, investigated

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Initial validation accepted fractional seat counts. | correctness | Ran the initial Node suite before fixes. | confirmed | T5 failed: initial result `ACCEPTED`; expected `INVALID_SEATS`. Fixed in `code/validate.js`. |
| 2 | Initial duplicate check was case-sensitive. | correctness | Ran the initial Node suite with `evt-007` and existing `EVT-007`. | confirmed | T7 failed: initial result `ACCEPTED`; expected `DUPLICATE_REQUEST`. Fixed in `code/validate.js` and `code/logic.js`. |
| 3 | User-controlled IDs might be rendered as active HTML. | security | Opened `code/output.js` and checked its DOM sink. | unsupported | The code uses `textContent`; it does not parse the ID as HTML. |
| 4 | The local prototype does not persist prior requests after a page reload. | failure handling | Opened `code/app.js`; no storage or server API exists. | confirmed | This is a documented scope limitation, not a defect against the one-request contract (`code/app.js` has no persistence call). |
| 5 | The spreadsheet's nested decision formula is harder to maintain than named functions. | maintainability | Opened the `Requests` formula and `Rules` sheet in `lowcode/EventSeatValidator.xlsx`. | plausible | The formula is longer than the JavaScript rule function, but the workbook still expresses the same tested decisions. |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:** Changed the seat-count check from finite-number validation to integer validation. This rejects fractional values at the validation boundary, before the decision logic runs.

The diff (`git diff`), or `not feasible` and why:

```diff
-  if (!Number.isFinite(input.seats) || input.seats < 1 || input.seats > 4) {
+  if (!Number.isInteger(input.seats) || input.seats < 1 || input.seats > 4) {
```

The re-test (the real output, or the T-cases run again and their results):

```text
T5 fractional seats are rejected: ok
Node test summary after both fixes: 8 tests, 8 pass, 0 fail.
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:** Normalized the incoming request ID and all stored IDs to uppercase before checking duplicates. This makes the duplicate rule independent of letter case.

The diff (`git diff`), or `not feasible` and why:

```diff
-    requestId, normalizedId: requestId, seats: input.seats,
+    requestId, normalizedId: requestId.toUpperCase(), seats: input.seats,
-    existingIds: input.existingIds.map(id => id.trim())
+    existingIds: input.existingIds.map(id => id.trim().toUpperCase())
```

The re-test (the real output, or the T-cases run again and their results):

```text
T7 case-insensitive duplicate request is rejected: ok
Node test summary after both fixes: 8 tests, 8 pass, 0 fail.
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Fictional request IDs, the capacity value and the correctness of the accept/reject decision. |
| Trust boundaries | Browser form or spreadsheet input crosses into validation and decision formulas. |
| Attack surfaces | User-entered request ID, numeric cells, existing-ID text and the displayed decision message. |
| Likely misuse | Fractional or negative values, duplicate IDs, manipulated capacity, copied formula cells or accidental public sharing of real attendee data. |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Checked type, range and capacity validation, and DOM output rendering. | ok | `code/validate.js`; `code/output.js` uses `textContent`. |
| Injection or XSS | Checked whether user-controlled strings enter an HTML parsing sink. | ok | No `innerHTML`, `eval` or dynamic script construction in `code/`. |
| Permissions | Checked whether the app requests accounts, privileged browser APIs or external services. | n/a | Static local app; no server, login or privileged browser API. |
| Public sharing | Checked sample data and repository files for real attendee details. | ok | All test IDs are fictional; no real booking records are included. |
| Secrets | Checked the source package for keys, passwords and environment files. | ok | No `.env`, API key or credential is required; no external service is called. |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Static analysis inspects source code without executing the application. | Read-only source inspection of the validators, decision function and output sink; no dedicated SAST scanner was installed. | Manual review found the two correctness issues in the initial draft; no dangerous HTML sink was found. This is not a formal scanner result. |
| DAST | Dynamic analysis tests a running application from its exposed interface. | Browser-based DAST was not completed because Chromium navigation was blocked in the managed environment. Node unit tests exercise the pure decision function but are not a substitute for DAST. | NOT RUN; verify in a local browser before release. |
| SCA | Composition analysis checks third-party packages for known dependency risks. | Inspected `code/package.json`: no third-party runtime or test dependencies are declared; no package lock or dependency tree exists. | No third-party packages to inventory; a dedicated SCA scanner was not run. |

### 7.4 Agent tool permissions and prompt-injection exposure

The application does not call an AI model and does not accept prompts, so it has no LLM prompt-injection path in its runtime. The review request explicitly prohibited file modification and restricted analysis to this project. The app is static and makes no network requests; there is no agent with write permissions or access to production data. The spreadsheet contains formulas, not executable macros. If an AI assistant reviews future versions, source comments and sample IDs must be treated as untrusted data, the review must remain read-only, and a human must inspect and run every suggested change. No external system was scanned.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes, per phase and per version

| Phase | Code-based | Low-code |
| --- | ---: | ---: |
| Setup | 0 | 0 |
| Implementation | 0 | 0 |
| Debugging | 0 | 0 |
| Testing | 0 | 0 |

**Timing note:** phase timers were not recorded while the work was performed. The zeroes above mean “not measured”, not zero minutes spent. Replace them with actual personal measurements; this criterion is incomplete until then.

### 8.2 Comparison matrix

Evidence, not opinions. Test pass count as `N/M`, exactly as in section 5.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | Node `node --test` output and recalculated `Requests!F2:F9` formula results. |
| Customization | Validation and rules can be changed in separate JS modules. | Rules are edited in a nested spreadsheet formula and cell validation. | `code/validate.js`, `code/logic.js`, `lowcode/EventSeatValidator.xlsx`. |
| Maintainability | Named functions split validation, decision and output. | Inputs and outputs are visible in cells, but the formula is more difficult to extend. | Three code modules versus the `Requests` and `Rules` sheets. |
| Security controls | Explicit input checks and `textContent`; no credentials or external API. | Cell validation and formula checks; no roles or transaction control. | `code/validate.js`, `code/output.js`, Calc validation settings. |
| Portability / versioning | Plain text files produce readable Git diffs. | XLSX is portable but binary diffs are less readable; CSV sample data is text. | File layout under `code/` and `lowcode/`. |
| Cost | Free browser, Python static server and Node runtime. | Free LibreOffice Calc desktop application. | No paid plan or third-party package is used. |

### 8.3 My selection

**Selected:** code-based

This is a provisional recommendation for the feature, not a statement that the student has approved it. The two implementations returned the expected result for all eight recorded inputs. The code version separates validation, business rules and output into named modules, and its changes can be reviewed as text diffs. The spreadsheet is easy to inspect for a small sample but its nested formula is harder to extend, and it does not provide transaction handling. Review and confirm this selection personally before submission.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | The initial draft accepted 2.5 seats and did not detect duplicate IDs with different letter case. |
| Fixes | Integer-only seat validation and case-insensitive ID normalization; both were re-tested. |
| Remaining limitations | No persistent storage, login, multi-user locking, deployment or code demonstration screenshot; DAST was not run. |
| Residual security risks | The prototype is client-side and has no authorization or server-side state; it must not be used for real reservations. |

### 9.2 Release decision

**Decision:** Ready with conditions

The pure decision function and the spreadsheet formula both passed all eight shared cases, and the two defects found in the initial JavaScript draft were corrected and re-tested. This is not a production release: the browser demonstration still needs a screenshot from the student's machine, DAST remains unrun, and persistent storage, authorization and concurrency controls are outside this prototype. Keep the decision conditional until those checks are completed or explicitly excluded from the intended use.

---

## 10. Reflection

Developing an equivalent seat-request feature in JavaScript and in the spreadsheet demonstrated to me a different approach of code-based and low-code software to similar problem solving. In particular, JavaScript separates input validation, decision making, and output of a program, so the code becomes more testable. At the same time, the rules of the spreadsheet are visible through cells and formulas, which is convenient for testing on sample requests. Test of both versions on eight cases resulted in the correct output of all types of requests – normal, boundary, invalid, duplicate, and error cases. Nevertheless, the equivalence of the results does not imply that both solutions have equal simplicity of maintenance or limitations. It will be much easier to develop additional functions in the browser app while spreadsheet requires correct formulas and proper data entry. Besides, since this project deals with fictional data, does not provide authentication, database, and deployment mechanisms, it can only serve as classroom prototype and not as a booking system in practice. Finally, the review showed that AI-generated suggestions should be always tested to ensure their validity. My future actions will include implementation of persistent storage and additional tests followed by security assessment.

**Next improvement:** Add a browser-level integration test and capture a genuine screenshot from the local application.

---

## 11. AI evidence appendix

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | ChatGPT, 11 December 2026 (Almaty). |
| Exact model | GPT-6 |
| Prompt (summary) | The user supplied the SIS #06 assignment brief and agreed to the proposed Event Seat Request Validator. The task was to prepare one contract and implement it in JavaScript and a free spreadsheet builder. |
| Output I used | A one-feature contract, modular JavaScript implementation, Calc workbook formula, and eight shared test cases. |
| Problems I found in it | The first code draft accepted fractional seats and compared duplicate IDs case-sensitively; T5 and T7 reproduced both issues. |
| Changes I made | Changed fractional validation to `Number.isInteger` and normalized IDs before duplicate comparison. |
| Verification sources | SIS #06 README sections 5–8; Node built-in test runner; Calc-recalculated workbook cells F2:F9. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | ChatGPT, 11 December 2026 (Almaty). |
| Exact model | GPT-6 |
| Prompt (summary) | Read-only review request: inspect correctness, security, maintainability, testing and failure handling; do not edit files; identify concrete issues and cite code or test evidence. |
| Output I used | Review identified two reproducible correctness defects, verified the `textContent` output sink, and noted that persistence is outside the one-request prototype scope. |
| Problems I found in it | The review's observations needed independent verification; findings were checked against the initial test failures and source modules. |
| Changes I made | Applied two fixes separately and re-ran the complete eight-test code suite. |
| Verification sources | `code/validate.js`, `code/logic.js`, `code/output.js`, Node test output for T5 and T7, and the final 8/8 run. |

### 11.3 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E1 | `evidence/code-demo.png` is missing because browser navigation was blocked in the managed environment; the student must capture the real local demonstration. |
| L16 | Reflection is intentionally blank for the student to write independently in 150–200 words. |
