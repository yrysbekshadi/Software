# SIS #06 — final student actions

This package is a working draft, not a submitted PR. Complete these personally:

1. Open `code/index.html` from a local server on your own computer and capture the real working UI as `evidence/code-demo.png`.
2. Write section 10 of `report.md` yourself: 150–200 words about the AI review, the two findings, what you personally checked and what was wrong or incomplete. Do not submit the placeholder.
3. Replace the zeroes in report §8.1 with the actual minutes you spent on setup, implementation, debugging and testing for both approaches.
4. Review and personally approve the provisional acceptance criteria, threat model, selection and release decision in `report.md`.
5. Add your real university student ID to `submission.yml` (the validator expects the shape `00X000000`). Do not guess it.
6. The required test-first commit was not made in this draft. Do not claim it was. Record the gap honestly or rebuild the commit history before submission if you can do so truthfully.
7. From inside `sis-06/`, run `python tests/check_sis.py`, then `python tests/validate_submission.py`. Update `submission.yml` with the latest counts, exact `git rev-parse --short HEAD`, and all remaining checker failures.
8. Copy the folder into the root of your Software repository on branch `sis-06`, make at least three commits authored by you, push, create an open PR titled `SIS 06 - Code-Based vs Low-Code`, and leave it unmerged. Submit the PR URL in Teams, not the repository URL.

The current report checker run was 20 PASS, 2 FAIL, 0 ERROR. The remaining report-checker failures are E1 (missing code screenshot) and L16 (student-written reflection).
