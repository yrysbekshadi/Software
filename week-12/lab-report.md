# Week 12 — Lab report

**Name:** Student must fill in
**Group:** Student must fill in
**Date:** 5 December 2026

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `b9a1088` |
| Code-based stack (language, framework, test runner) | TypeScript, React, Vite, Vitest |
| Low-code builder | Appsmith (selected, not configured) |
| Assistant (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Where the code build ran (Bolt.new / my computer / Codespace) | ChatGPT-assisted development workspace; browser runtime not launched |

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
| SC1 | Start time must be in the future. | The `start` and `now` time inputs; `past_time` if start <= now. | Planned time pickers and same comparison; not configured. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Integer duration input; first invalid_time validation, then too_long if >120. | Planned integer input and same validation; not configured. |
| SC3 | Overlapping bookings are unavailable. | `start < booking.end && end > booking.start`; returns overlap. | Planned same half-open interval expression; not configured. |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; room_blocked checked before overlap. | Planned boolean switch; not configured. |
| SC5 | Display a clear decision without changing existing bookings. | Displays `isAvailable`, `reasonCode`, `message`; fixed bookings are not mutated. | Planned read-only B1/B2 data and result fields; not configured. |
| SC6 | Invalid input receives understandable feedback. | Validation returns reasonCode and a clear message. | Planned validation message and reason-code widgets; not configured. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `HH:MM` | HTML time input | Planned time picker |
| `durationMinutes` | Whole-number minutes | Numeric input, step 1 | Planned number input with integer validation |
| `roomBlocked` | yes / no | Checkbox | Planned switch |
| `now` | `HH:MM` | Time input, default 09:00 | Planned time picker, default 09:00 |
| `bookings` | Fixed, never changed | Frozen B1 10:00–11:00 and B2 14:00–15:00 | Planned read-only fixed data; not configured |
| `isAvailable` | true / false | Boolean in result object and displayed in UI | Planned boolean binding |
| `reasonCode` | Six exact codes | ReasonCode type and displayed text | Planned text binding |
| `message` | Clear sentence | Deterministic message returned by checkAvailability | Planned text binding |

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

The supplied desktop screenshot shows the Week 12 form using Start time, Duration (minutes), Current time and Room blocked controls. For the 11:30 start and 60-minute duration, the UI displays Available, `isAvailable: true`, `reasonCode: available`, and the explanatory message. It is saved as `evidence/code-desktop.png`. Responsive CSS uses a one-column form below 560px, but a genuine narrow-screen screenshot is still outstanding.

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Appsmith (selected; no project created) |
| Plan (must be a free one: say so) | Intended free/Community plan; account and plan not verified |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | README explains no export is available because a project was not created. |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Not configured; planned time picker bound to start. |
| Duration control | Not configured; planned whole-number input bound to durationMinutes. |
| Room-status control | Not configured; planned boolean switch bound to roomBlocked. |
| Current-time control | Not configured; planned time picker, default 09:00, bound to now. |
| Bookings data (where B1 and B2 live) | Not configured; planned immutable local data B1 600–660 and B2 840–900. |
| Availability workflow (the rules, in order) | Not configured; required sequence invalid_time, past_time, too_long, room_blocked, overlap, available. |
| Expressions or scripts (paste each one) | No expression was entered in the builder. Required overlap expression: `startMinutes < booking.end && endMinutes > booking.start`. |

### 5.3 What the builder cannot implement

| Requirement | What I did instead |
| --- | --- |
| I could not create or configure an Appsmith project in a signed-in free account in this session. | No substitute implementation was claimed. Low-code work and tests remain NOT RUN. |

### 5.4 Incomplete, mocked or simulated

The entire low-code implementation is incomplete. No Appsmith app, controls, expressions, export or runtime screenshot was created. All low-code test verdicts are NOT RUN, not PASS or SIMULATED.

## 6. Task 5 — the identical tests

Code observations below are from a compiled TypeScript module exercised by a Node assertion harness. This is not a Vitest run and not a browser test. T8 compares fixed booking values before and after all seven decisions.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · `available` | PASS | App not built | NOT RUN |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · `overlap`, B1 | PASS | App not built | NOT RUN |
| T3 | 11:30, 60 min, blocked=yes | Unavailable · `room_blocked` | Unavailable · `room_blocked` | PASS | App not built | NOT RUN |
| T4 | 11:30, 0 min | validation error · `invalid_time` | `invalid_time` | PASS | App not built | NOT RUN |
| T5 | 11:30, 121 min | validation error · `too_long` | `too_long` | PASS | App not built | NOT RUN |
| T6 | 08:00, 30 min | validation error · `past_time` | `past_time` | PASS | App not built | NOT RUN |
| T7 | 13:00, 60 min | Available · `available` | Available · `available`, ends exactly at B2 start | PASS | App not built | NOT RUN |
| T8 | after T1–T7 | B1 and B2 unchanged · `unchanged` | B1 10:00–11:00 and B2 14:00–15:00 unchanged | PASS | App not built | NOT RUN |

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

The code-based figures below are **retrospective estimates**, not stopwatch measurements. Low-code shows `0` because no Appsmith setup, implementation, debugging or testing phase was performed; it does not mean a working low-code app was completed in zero minutes.

| Phase | Code-based | Low-code |
| --- | ---: | ---: |
| Setup | 10 | 0 |
| Implementation | 40 | 0 |
| Debugging | 15 | 0 |
| Testing | 20 | 0 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 in direct Node harness | 0/8; all NOT RUN |
| Unresolved defects (a number) | 2 | 1 |

The code-based count of 2 represents outstanding verification items (full Vitest/build verification and narrow-screen/browser verification), not two confirmed functional defects. The low-code count of 1 represents the blocking incomplete implementation: no Appsmith project exists yet.

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | Inspect source changes with `git diff` and review the GitHub pull request; automated Vitest verification remains outstanding. | Not reviewed: no Appsmith project or configured workflow exists. |
| How it is exported | The source is available as TypeScript/React files in the Git repository; no verified production bundle is claimed. | No export: no Appsmith project was created. |
| How it is version-controlled | Git commits on branch `week-12`; changes are submitted through PR #19. | Not version-controlled: no project export or builder history was created. |

### 7.4 Measured or impression

| Statement | Kind |
| --- | --- |
| The compiled Node assertion harness recorded 8/8 expected code-based outcomes; the low-code side has 0/8 because all eight cases are NOT RUN. | measured |
| Separating validation, availability rules and UI into three files makes the code-based implementation easier to inspect and change. | impression |

## 8. Task 7 — the security review

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | Inspected strict time/number validation and JSX text rendering; no innerHTML. No live XSS payload was entered. | ok | n/a | `app/src/validation.ts`, `app/src/App.tsx`; low-code app absent. |
| Permissions and public sharing | No code app deployed or shared; no builder app exists to inspect. | n/a | n/a | No deployment or sharing configuration. |
| Secrets | Inspected the new app source; no key or token is needed or included. | ok | n/a | `app/src/`; no low-code project. |
| Connector access | Code app uses no database or external connector. | ok | n/a | Imports and source files in `app/src/`. |
| Dependency and platform updates (SCA) | npm audit not run because dependencies and registry access were unavailable; platform not configured. | issue | n/a | `npm audit` outstanding; no builder settings. |
| Safe manual runtime checks (DAST) | Function harness exercised ordinary inputs; hostile inputs and browser DAST were not run. | issue | n/a | §6 harness; no live app or low-code runtime. |

**Only my own builds and my own account were tested:** yes.

## 9. Comparison and recommendation

### 9.1 The comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | 8/8 direct Node harness | 0/8, NOT RUN | §6; no builder project |
| Build and repair time | 55 min (40 implementation + 15 debugging; retrospective estimate) | 0 min (not started) | §7.1 |
| Customization | Separate validation, logic and UI modules | Not evaluated | Files in `app/src/`; no low-code build |
| Security controls | JSX text output; no connectors; SCA and DAST outstanding | Not evaluated | §8 |
| Versioning / portability | Git branch and source files | No project export or version history | Git branch; lowcode/README.md |
| Ongoing cost | Existing open-source project toolchain; no paid service used | Intended free plan, not verified | `package.json`; no Appsmith account evidence |

### 9.2 The comparison prompt and the answer

Prompt sent exactly as supplied by the deck:

```text
Compare these code-based and low-code implementations against the same requirements and test evidence. Assess correctness, maintainability, portability, cost, and security. Identify unsupported assumptions. For each risk, provide the observable evidence needed to verify it. Do not treat a platform as secure merely because it is low-code.
```

Answer:

```text
The code-based implementation has direct evidence for the deterministic contract: T1–T8 returned the expected outcomes in a compiled Node assertion harness, including the endpoint-touching case T7 and the immutable-data case T8. The implementation is split into validation, decision logic and UI, which makes the rule order inspectable. However, the full Vitest suite, production build, browser screenshots, dependency audit and runtime XSS probes remain outstanding. The low-code implementation cannot be judged for correctness, maintainability, portability, cost or security because an Appsmith project was not created. Therefore it would be unsupported to claim that low-code was faster, safer, less portable or more expensive in this comparison. Evidence still needed includes an Appsmith export or configuration capture, T1–T8 runtime results, free-plan and sharing settings, connector permissions, and platform update documentation. The code-based option is the only currently tested implementation, but this is not a balanced comparison of two completed builds.
```

### 9.3 Its claims, checked

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| T7 ends exactly at B2's start and is available. | Ran start 13:00, duration 60, with B2 at 14:00; function returned available. | confirmed |
| React UI uses text interpolation, not innerHTML. | Inspected App.tsx; result message is rendered as JSX text. Runtime XSS test is still outstanding. | confirmed |
| Appsmith was faster, safer or less portable than the code build. | No Appsmith project, export, time record or sharing settings were observed. | unsupported |
| T8 does not modify the fixed bookings. | Compared frozen booking values before and after seven decision calls. | confirmed |

### 9.4 My recommendation

**Recommended:** code-based

For the current evidence, I recommend the code-based approach. It produced 8/8 expected results in the compiled Node harness, including T7's endpoint-touching case and T8's unchanged bookings. The code also separates validation, availability logic and UI, and it is versioned in Git. This is only a provisional choice: low-code was not built, no fair time comparison was measured, and the code still needs a full Vitest run, browser checks, SCA and DAST.

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| E2 | The desktop screenshot is present, but a genuine narrow-screen screenshot is still missing. |
| E3 | No low-code app or working screenshot exists. |
| L7 | Phase values are retrospective estimates for code-based work; low-code phases were not performed and are recorded as zero. |

## 10. Reflection

**AI-prepared reflection draft — student must rewrite in their own words before submission.** The AI generated the TypeScript validation, decision function, fixed B1/B2 data, React controls and contract tests. One important detail was preserving the specified rule order: invalid input must be checked before past time, and too_long comes after past_time. I verified the compiled functions with a Node assertion harness. T7 was useful because a request that ends at 14:00 must not overlap B2, which starts at 14:00. T8 checked that no decision changed the booking data. I did not run Vitest, the browser UI, or the low-code build, so those parts remain unverified and must not be described as completed.
