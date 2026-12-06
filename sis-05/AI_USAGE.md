# AI Usage Disclosure — SIS #05

**Policy:** Level D. ChatGPT was used as an AI assistant. The student must inspect, test and approve every finding and change before submission.

| Tool | Exact model | Use in this assignment | Files or repository content affected |
| --- | --- | --- | --- |
| ChatGPT | GPT-6 | Read the SIS #05 handout/README, inspect the Week 05 Python baseline, propose and assess candidate risks, evaluate Strategy/Adapter, draft AGENTS/README/report content, and suggest regression tests and mitigations. | Drafted `report.md`, `AI_USAGE.md`, `project/AGENTS.md`, `project/README.md`, `project/tools/lint.py`, code/test patch content, and evidence summaries. |
| ChatGPT | GPT-6 | Ran baseline and final commands in a temporary assistant-side Linux workspace; created the GitHub `sis-05` branch and unchanged baseline commit after the read-only review phase. | `sis-05/project/booking.py` and `sis-05/project/test_booking.py` baseline were committed unchanged remotely. The student applied R1/R2 changes in the local Windows clone, committed them in `ed82ad7` and `955a715`, verified 25 tests plus lint and compileall, and pushed the completed branch through `f3c8165`. |

## Read-only review disclosure

The risk-review phase used only read/fetch operations on the original Week 05 source and did not modify repository files. GitHub write capability was available for later workflow steps; no write action was taken during the review phase. The baseline commit was created only after the review. The student later ran `git status --short sis-05`; it returned no remaining changes after the final local commit.

## Verification and review limits

- The assistant independently ran the 24-test baseline suite in Python 3.13.5 and reproduced the two candidate-input behaviours described in the report.
- The assistant added two risk-ID regression tests in a temporary workspace. Each test failed before its corresponding fix; the final 25-test suite, the standard-library lint script and `compileall` passed there.
- The initial 24-test baseline run and direct exploratory reproductions were performed in the assistant-side workspace. The student later reproduced the two risk-specific fail/pass sequences and final 25-test run, lint, compileall, `check_sis.py` (23/23), and `validate_submission.py` (14/14) in Windows PowerShell.
- The assistant initially suggested treating malformed existing-booking tuples as a confirmed risk. That was rejected because the function contract guarantees valid existing tuples; the final R2 concerns Boolean values being accepted as minute values.
- The report's readiness level and risk scores are an AI-assisted draft. The student must inspect the source, decide whether the classifications and scores are defensible, and edit them as needed.
- ChatGPT did not automatically load `AGENTS.md`; its contents were available in the conversation context. For any separate coding-agent session, the student must paste the relevant instructions and disclose that fact.
- ChatGPT drafted the simple-English reflection in `report.md` §10 after the student asked for help. The student must revise it in their own words so it accurately reflects their experience; the AI drafting assistance is disclosed here.

No real credentials, API keys, passwords, private keys, or personal data have been added to `project/`. The student name, ID, group, and GitHub fields in `submission.yml` are filled. The group value is `Individual`; the student should confirm that this matches the official course designation because the validator checks only that the field is non-empty.

**Student review/sign-off:** [STUDENT MUST REVIEW AND SIGN]  
**Date:** 2026-12-06
