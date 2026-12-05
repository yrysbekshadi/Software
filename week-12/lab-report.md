# Week 12 — Lab report

**Name:** Complete before submission  
**Group:** Complete before submission  
**Date:** 5 December 2026

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | `b9a1088` (unchanged Week 11 app copied to week-12/app) |
| Code-based stack (language, framework, test runner) | TypeScript, React 18, Vite, Vitest 3.2.4 |
| Low-code builder | Appsmith (selected; not yet configured) |
| Assistant (tool) | ChatGPT |
| Its exact model (with its version, or `not displayed`) | GPT-6 |
| Where the code build ran (Bolt.new / my computer / Codespace) | ChatGPT-assisted workspace; full app runtime still to verify |

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `b9a1088` |
| The availability function (file and name) | `week-11/app/src/booking.ts` — `availabilityReason` and `canBook` |
| The booking data the page holds now | Room A-101; only B1, 10:00–11:00. Week 11 page has no B2. |
| The behaviour I expect, in one sentence | The old page accepts current time, start and end time, then evaluates availability against B1 only. |

### 2.2 The existing checks

Command attempted from the prepared workspace:

```text
> smart-campus-availability@0.0.0 test
> vitest run

sh: 1: vitest: not found

Command exited with status 127.
```

The original repository has a Vitest suite, but the dependencies were not installed in this workspace and package installation could not be completed because registry access was unavailable. This is not a passing baseline test run.

### 2.3 The baseline screenshot

Not captured. The baseline app dependencies were unavailable, so the app was not launched and no substitute image is presented as a real screenshot. `evidence/baseline.png` remains outstanding.

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

As a campus student, I want to enter a future start time and a whole-minute duration for Room A-101, so that I can see whether the room is available and understand the reason without changing existing bookings.

### 3.2 SC1–SC6, for both builds

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `now` and `start` time controls; `past_time` when start <= now. | Planned: time controls and the same comparison; not configured. |
| SC2 | Duration must be greater than zero and at most 120 minutes. | Numeric duration control; invalid_time for non-whole/zero/negative/end after 24:00, then too_long above 120. | Planned: integer duration control and same validation; not configured. |
| SC3 | Overlapping bookings are unavailable. | Deterministic interval comparison against B1 and B2; `overlap` message names the booking. | Planned: same half-open interval expression; not configured. |
| SC4 | Blocked room is unavailable. | `roomBlocked` checkbox; `room_blocked` before overlap. | Planned: boolean switch; not configured. |
| SC5 | Display a clear decision without changing existing bookings. | UI will display `isAvailable`, `reasonCode`, `message`; fixed bookings are never appended to. | Planned: output fields and read-only booking data; not configured. |
| SC6 | Invalid input receives understandable feedback. | Validation result returns a clear message and reason code. | Planned: validation message and reason-code output; not configured. |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | `HH:MM` | HTML time input | Planned time picker |
| `durationMinutes` | Whole number of minutes | Numeric input, step 1 | Planned integer number input |
| `roomBlocked` | yes / no | Checkbox | Planned switch |
| `now` | `HH:MM` | Time input, default 09:00 | Planned time picker, default 09:00 |
| `bookings` | Fixed, never changed | B1 10:00–11:00; B2 14:00–15:00 | Planned read-only fixed data; not configured |
| `isAvailable` | true / false | Boolean in result object | Planned boolean result binding |
| `reasonCode` | Six exact codes | `ReasonCode` union and result text | Planned text result binding |
| `message` | Clear sentence | Deterministic result message | Planned text result binding |

### T1–T8 frozen before implementation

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

This contract and the expected test inputs are committed before the code-based implementation commit.
