# Week 12 — Lab report

**Name:** Shadi Yrysbek
**Group:** KBTU
**Date:** 6 December 2026

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `b9a1088` |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Appsmith Cloud — Free plan (exact plan label still needs confirmation in account settings) |
| Assistant (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Where the code build ran (Bolt.new / my computer / Codespace) | My computer, Windows, local Vite development server (localhost:5173) |

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `b9a1088` |
| The availability function (file and name) | `week-11/app/src/booking.ts` — `availabilityReason` and `canBook` |
| The booking data the page holds now | Room A-101; B1 10:00–11:00 only. There is no B2 in the Week 11 page. |
| The behaviour I expect, in one sentence | The Week 11 page takes current time, start and end time, and checks availability against B1 only. |

### 2.2 The existing checks

Command: `npm test` in the unchanged Week 11 app. Actual attempt in this workspace:

```text
> smart-campus-availability@0.0.0 test
> vitest run

sh: 1: vitest: not found

Command exited with status 127.
```

The GitHub Week 11 project contains a Vitest suite, but dependencies were not installed in this workspace and package installation was unavailable. This is not a passing test run.

### 2.3 The baseline screenshot

The supplied baseline screenshot shows the original Week 11 Room Availability Checker before the Week 12 change: it uses separate Start and End time fields, has the optional explanation control, and shows the original availability result layout. It is saved as `evidence/baseline.png`.

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a campus student, I want to enter a future start time and whole-minute duration for Room A-101, so that I can see if the room is available and understand the reason without changing existing bookings.

### 3.2 SC1–SC6, for both builds

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | The start and now time inputs; past_time if start <= now. | Input1 start and Input3 current-time fields; BookingLogic.checkAvailability() returns past_time if start <= now. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Integer duration input; invalid_time validation first, then too_long if >120. | Input2 has Number data type; JS checks integer, positive value and the 120-minute maximum in the same order. |
| SC3 | Overlapping bookings are unavailable. | start < booking.end && end > booking.start; returns overlap. | BookingLogic uses the same half-open overlap condition over B1 and B2. |
| SC4 | Blocked room is unavailable. | roomBlocked checkbox; room_blocked checked before overlap. | Checkbox1 drives the room_blocked rule before overlap. |
| SC5 | Display a clear decision without changing existing bookings. | Displays isAvailable, reasonCode, message; fixed bookings are not mutated. | Stores the result in availabilityResult, displays decision, reason code and message in Text2–Text4; B1/B2 remain read-only constants in the JS function. |
| SC6 | Invalid input receives understandable feedback. | Validation returns reasonCode and a clear message. | Time parsing and duration checks return invalid_time; the button shows a warning and the text widgets show the reason and message. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `HH:MM` | HTML time input | Input1 — text field, default 11:30 |
| `durationMinutes` | Whole-number minutes | Numeric input, step 1 | Input2 — Number data type, default 60; JS validates whole minutes |
| `roomBlocked` | yes / no | Checkbox | Checkbox1 — default unchecked |
| `now` | `HH:MM` | Time input, default 09:00 | Input3 — text field, default 09:00 |
| `bookings` | Fixed, never changed | Frozen B1 10:00–11:00 and B2 14:00–15:00 | Local JS constant: B1 600–660 and B2 840–900; no booking mutation action exists |
| `isAvailable` | true / false | Boolean in result object and displayed in UI | Returned in the stored availabilityResult; UI renders Available/Unavailable |
| `reasonCode` | Six exact codes | ReasonCode type and displayed text | Displayed by Text3 from appsmith.store.availabilityResult.reasonCode |
| `message` | Clear sentence | Deterministic message returned by checkAvailability | Displayed by Text4 from the stored result |

### Frozen T1–T8 inputs and expected results

| ID | Input | Expected |
| --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` |
| T2 | 10:30, 60 min | Unavailable · `overlap` |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` |
| T4 | 11:30, 0 min | validation error · `invalid_time` |
| T5 | 11:30, 121 min | validation error · `too_long` |
| T6 | 08:00, 30 min | validation error · `past_time` |
| T7 | 13:00, 60 min | Available · `available` |
| T8 | after T1–T7 | B1 and B2 unchanged · `unchanged` |

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/validation.ts` — `parseTime`, `validateRequest` | Parses HH:MM and applies invalid_time, past_time and too_long in order. |
| Availability calculation | `app/src/availability.ts` — `checkAvailability` | Applies room_blocked and overlap; returns isAvailable, reasonCode and message. |
| UI display | `app/src/App.tsx` — `App` | Start/duration/blocked/current-time controls and visible result fields. |

Fixed data is in `app/src/booking.ts` as frozen B1 and B2 bookings. Existing Week 11 explanation files remain in app but are not used for the booking decision.

### 4.2 How to run it

```text
cd week-12/app
npm install
npm test
npm run build
npm run dev
```

The deterministic modules were compiled with global TypeScript and checked using a Node assertion harness. Vitest and the Vite build still need to be run where dependencies can be installed.

### 4.3 The implementation prompt and the answer

Prompt sent, with the environment substituted:

```text
Act as a software engineering assistant. Implement the Smart Campus availability contract in my ChatGPT-assisted TypeScript + React + Vite project. Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

Assistant answer (summary of the generated changes):

```text
Created validation.ts for time parsing and the first three ordered rules; availability.ts for the blocked-room and half-open overlap checks and the isAvailable/reasonCode/message result; booking.ts for frozen B1 and B2; App.tsx for a start-plus-duration React form and result display; index.css for responsive layout; and booking.test.ts for T1–T8 plus edge cases. The deterministic modules compiled with the system TypeScript compiler and a Node assertion harness returned the expected outcomes. Vitest, the Vite production build and browser screenshots were not run because dependencies were unavailable. No successful Vitest or browser result is claimed.
```

### 4.4 Every changed file, decided

**Decision:** accept (source-reviewed at the time of generation; student still needs to inspect each file personally).

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/validation.ts` | Added strict time parsing and ordered validation. | accept | Implements first three contract rules. |
| `app/src/availability.ts` | Added deterministic blocked and overlap checks and output shape. | accept | Uses the exact half-open overlap condition. |
| `app/src/booking.ts` | Added frozen B1 and B2. | accept | Matches the fixed data and prevents accidental mutation. |
| `app/src/App.tsx` | Added start, duration, room-blocked and now controls; shows result. | accept | Matches the UI contract. |
| `app/src/index.css` | Added responsive layout. | accept | Uses one-column controls on narrow widths. |
| `app/src/booking.test.ts` | Added T1–T8 and edge tests. | accept | Expected values match the common contract. |

### 4.5 Desktop and narrow screens

The supplied desktop screenshot shows the Week 12 form using Start time, Duration (minutes), Current time and Room blocked controls. For the 11:30 start and 60-minute duration, the UI displays Available, isAvailable=true, reasonCode=available, and the explanatory message. It is saved as evidence/code-desktop.png. A genuine narrow-screen capture was taken in Edge responsive mode at 390 × 844 px; the one-column controls and result are visible in the mobile viewport. It is saved as evidence/code-narrow.png.

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Appsmith Cloud |
| Plan (must be a free one: say so) | Free plan used; verify the exact plan label in the Appsmith account before final submission. |
| Built-in AI used (no, or yes and for what) | no |
| Export (what is in lowcode/) | The working app is saved in the Appsmith Cloud workspace. A JSON/app export has not yet been downloaded into lowcode/; the export step remains outstanding. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Input1, label Start time (HH:MM), default 11:30. |
| Duration control | Input2, label Duration (minutes), Number data type, default 60. |
| Room-status control | Checkbox1, label Room blocked, default unchecked. |
| Current-time control | Input3, label Current time (HH:MM), default 09:00. |
| Bookings data (where B1 and B2 live) | Local bookings array in JS Object BookingLogic: B1 {start:600,end:660} and B2 {start:840,end:900}. The function does not mutate the array. |
| Availability workflow (the rules, in order) | Implemented in BookingLogic.checkAvailability(): invalid_time (including end > 24:00), past_time, too_long, room_blocked, overlap, available. |
| Expressions or scripts (paste each one) | Button1 calls BookingLogic.checkAvailability(). The overlap predicate is bookings.some(b => start < b.end && end > b.start). The result is stored by storeValue("availabilityResult", result) and displayed by Text2–Text4 using appsmith.store.availabilityResult. |

### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| No contract requirement was found to be impossible in the Appsmith UI or JS Object. | The required controls, ordered decision rules, result fields and fixed booking list are implemented. The app is a single-user demonstration; no database, multi-user booking persistence or external connector was added because the contract does not require them. |
| Export and Git-based versioning have not yet been verified. | The app remains saved in the Appsmith Cloud workspace; the export artifact and Git connection are still outstanding. evidence/lowcode-appsmith.png captures the working editor and visible result. |

### 5.4 Incomplete, mocked or simulated

The visible T1–T7 results were produced by running the Appsmith JS function from the app, not by typing a result into the page. After those checks, the fixed B1 and B2 booking list was still displayed with the original times, supporting T8. No check result was mocked or simulated. The Appsmith JSON export and security probes with hostile inputs remain outstanding.

## 6. Task 5 — the identical tests

Code observations on the code-based side are from a compiled TypeScript module exercised by a Node assertion harness; this is not a Vitest run. Low-code observations below were produced by running BookingLogic.checkAvailability() in the Appsmith app. T8 was checked by looking at the booking list after T1–T7.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · available | Available · available | PASS | Available · available; Appsmith returned the expected success result | PASS |
| T2 | 10:30, 60 min | Unavailable · overlap | Unavailable · overlap, B1 | PASS | Unavailable · overlap; warning reported existing booking overlap | PASS |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · room_blocked | Unavailable · room_blocked | PASS | Unavailable · room_blocked; warning reported Room A-101 is blocked | PASS |
| T4 | 11:30, 0 min | validation error · invalid_time | invalid_time | PASS | Unavailable · invalid_time; warning reported invalid time or duration | PASS |
| T5 | 11:30, 121 min | validation error · too_long | too_long | PASS | Unavailable · too_long; warning reported duration cannot exceed 120 minutes | PASS |
| T6 | 08:00, 30 min | validation error · past_time | past_time | PASS | Unavailable · past_time; warning reported start must be in the future | PASS |
| T7 | 13:00, 60 min | Available · available | Available · available, ends exactly at B2 start | PASS | Available · available; 13:00–14:00 touches B2 start without overlap | PASS |
| T8 | after T1–T7 | B1 and B2 unchanged · unchanged | B1 10:00–11:00 and B2 14:00–15:00 unchanged | PASS | After T1–T7 the app still displayed B1 10:00–11:00 and B2 14:00–15:00; the JS function contains no booking mutation | PASS |

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

These are retrospective estimates, not stopwatch measurements. They are labelled as estimates because the phases were not timed contemporaneously. Whole minutes are used for both builds.

| Phase | Code-based | Low-code |
| --- | ---: | ---: |
| Setup | 10 | 10 |
| Implementation | 40 | 35 |
| Debugging | 15 | 10 |
| Testing | 20 | 15 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (N/8, as in §6) | 8/8 in direct Node harness | 8/8 in Appsmith runtime |
| Unresolved defects (a number) | 0 | 0 |

No functional defect remained in the eight acceptance cases on either build. Verification limitations (Vitest/build, security probes, Appsmith export and plan confirmation) are listed separately and are not counted as confirmed functional defects.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Review git diff, inspect the validation and availability modules, and run the automated test suite; full Vitest verification remains outstanding. | Review widget properties and the BookingLogic JS Object in the Appsmith editor; run the function and inspect its Response/Logs and on-page output for each test. |
| How it is exported | Source files are stored in the Git repository; a production build can be generated with Vite. | App is saved in Appsmith Cloud. A JSON/app export has not yet been downloaded into lowcode/; this remains a submission task. |
| How it is version-controlled | Git commits on branch week-12; changes are submitted through PR #19. | Appsmith Cloud workspace saves the app; the visible Connect Git option has not been configured, so repository-based versioning is not yet established. |

### 7.4 Measured or impression

| Statement | Kind |
| --- | --- |
| The Appsmith runtime returned the expected reason codes for T1–T7; after those tests, B1 and B2 still displayed their original 10:00–11:00 and 14:00–15:00 intervals for T8. | measured |
| The Appsmith widget editor felt quicker for laying out a small form, while keeping the rules in one JS Object made the rule order easy to find but less modular than the code-based files. | impression |

## 8. Task 7 — the security review

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Code: strict time/number validation and JSX text rendering inspected; hostile payloads were not entered. Low-code: Number input plus JS checks for integer/positive duration, valid HH:MM and end <=24:00; T4/T5 tested, but abc, -5 and XSS payload were not tested. | issue | issue | app/src/validation.ts, app/src/App.tsx, Appsmith BookingLogic and T4/T5 runs |
| Permissions and public sharing | No code app deployed publicly. Appsmith Share settings and anonymous/public access were not fully inspected. | n/a | issue | Local Vite app; Appsmith Share settings still need review |
| Secrets | No key or token is included in the code build or Appsmith JS Object; no API key was needed. | ok | ok | app/src/; BookingLogic contains only fictional booking data |
| Connector access | Code app has no database or external connector. Appsmith was built with inline fictional data and no connected data source. | ok | ok | Imports in app/src/; Appsmith Queries/Data Sources not used |
| Dependency and platform updates (SCA) | npm audit has not been run on the final Week 12 app. Appsmith is hosted; its underlying platform updates are provider-managed, but the account plan/update details were not checked. | issue | issue | npm audit outstanding; Appsmith account/platform settings not reviewed |
| Safe manual runtime checks (DAST) | Ordinary functional cases T1–T7 were run. Hostile abc, -5, and `<img src=x onerror=alert(1)>` payloads and browser DAST probes were not run. | issue | issue | §6 test table; hostile-input checks remain outstanding |

**Only my own builds and my own account were tested:** yes. No third-party system or another student's app was scanned.

## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 in direct Node assertion harness | 8/8 in Appsmith runtime | §6 |
| Build and repair time | 55 min (40 implementation + 15 debugging; retrospective estimate) | 45 min (35 implementation + 10 debugging; retrospective estimate) | §7.1 |
| Customization | Separate validation, availability and UI modules; direct source-level changes. | Widgets and one JS Object; quick layout, but rules are more concentrated in one object. | app/src/; Appsmith editor and BookingLogic |
| Security controls | JSX text rendering and no connectors; SCA and hostile-input DAST outstanding. | No connectors or secrets; input/share-permission checks and hostile-input DAST outstanding. | §8 |
| Versioning / portability | Git branch and source files; portable TypeScript/React project. | Saved in Appsmith Cloud; Connect Git not configured and JSON export not yet saved to lowcode/. | Git branch; Appsmith editor; export pending |
| Ongoing cost | Existing open-source project toolchain; no paid service used. | Appsmith Cloud Free plan used; confirm exact plan label in account settings. | package.json; Appsmith account |

### 9.2 The comparison prompt and the answer

Prompt sent exactly as supplied by the deck:

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

Answer:

```text
Both implementations returned the expected outcomes for all eight acceptance cases: the code-based build passed 8/8 in a compiled Node assertion harness, and the Appsmith build passed 8/8 in manual runtime checks. The estimated build-and-repair effort was 55 minutes for code-based (40 implementation + 15 debugging) and 45 minutes for low-code (35 implementation + 10 debugging). These are retrospective estimates, not stopwatch measurements, so the ten-minute difference should be treated cautiously.

The code-based implementation is easier to review and port because validation, availability rules and UI are separate source files tracked in Git. Appsmith made the form layout quick to assemble and its JS Object implemented the same ordered rules, but the app remains in the hosted workspace: Git integration has not been configured and an export has not yet been saved. Neither result proves that one platform is inherently safer. The code app still needs an npm audit and hostile-input checks; Appsmith still needs share-permission review, plan confirmation and hostile-input checks. Both builds use fictional data and no external connectors. The code-based option is recommended for this repository task because its source and change history are portable and directly reviewable, while the Appsmith version is a successful prototype with outstanding export and security evidence.
```

### 9.3 Its claims, checked

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| T7 is available when a 13:00–14:00 request touches B2's 14:00 start. | Entered 13:00, 60 minutes, current time 09:00; Appsmith returned available. | confirmed |
| The Appsmith implementation handles the blocked-room rule before overlap. | Turned on Room blocked for 11:30/60; Appsmith returned room_blocked, even though that request does not overlap B1 or B2. | confirmed |
| Appsmith passed all eight contract cases and left the fixed booking data unchanged. | Ran T1–T7 in the app and checked that B1/B2 still displayed their original times for T8. | confirmed |
| The Appsmith workspace is on the Free plan and supports a portable JSON export. | The app is created in Appsmith Cloud, but the exact plan label and an export file have not yet been verified. | plausible |

### 9.4 My recommendation

**Recommended:** code-based

Both builds passed 8/8 acceptance tests, so the decision is not based on correctness alone. The low-code build-and-repair estimate was 45 minutes, compared with 55 minutes for the code build, but these values were reconstructed afterwards and are only estimates. I recommend code-based for this repository because the validation, availability rules and UI are separate files, changes are reviewable through Git, and the project is portable outside one hosted builder. Appsmith is a working prototype, but Git integration and export evidence are still outstanding.

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E1–E3 | The four required PNGs are prepared locally; they must be committed under week-12/evidence/ and checked in the PR branch before the evidence checks can pass. |
| A3 / L5 | The Appsmith app works in the cloud workspace, but its export has not yet been saved into lowcode/. |
| L8 | Hostile-input DAST, public-sharing permissions and final platform/dependency update checks remain outstanding. |
| D8–D11 | The comparison checker must be run again on the final branch; its current pass/fail/error counts and commit hash have not been verified.

## 10. Reflection

**AI-prepared draft — rewrite this in your own words before submission.** AI helped create the React validation and availability modules, then guided the Appsmith interface and its JavaScript rules. I checked that both builds used the same booking data and the same rule order. In Appsmith, T2 returned overlap, T4 returned invalid_time, and T7 returned available when the request ended exactly at 14:00. I also checked the booking list after the tests: B1 and B2 still had their original times, so T8 passed. One limitation is that I have not yet tested hostile inputs or public sharing permissions. The low-code app still needs an export, and the time comparison is only a retrospective estimate.

