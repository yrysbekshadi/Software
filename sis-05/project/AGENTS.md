# Agent Instructions

## Purpose

This project provides a small, deterministic availability check for one proposed room-booking interval. It returns a Boolean decision only; it does not persist, confirm, or send bookings.

## Architecture

- `booking.py`: the `can_book(start, end, now, blocked, existing)` decision function.
- `test_booking.py`: standard-library `unittest` tests for acceptance criteria and regression risks.
- `tools/lint.py`: a small standard-library lint script for syntax, whitespace, tabs, and line length.
- `README.md`: setup, rules, and developer commands.

Keep the decision logic in `booking.py`. Do not add storage, networking, UI, or service integrations without a separately reviewed requirement.

## Setup

Use Python 3.10 or newer. The project uses only the Python standard library, so no package installation is required. Work from the `project/` directory.

## Safe Commands

Run these exact commands from `project/`:

- Tests: `python -m unittest -v`
- Lint: `python tools/lint.py`
- Syntax/build check: `python -m compileall -q .`
- Example run: `python -c "from booking import can_book; print(can_book(660, 720, 540, False, [(600, 660)]))"`

These commands are local checks. Do not substitute a deployment, data migration, or cleanup command.

## Coding Conventions

- Use Python standard library only unless a human approves a dependency change.
- Keep functions small and deterministic; avoid I/O and global mutable state.
- Use descriptive snake_case names and concise docstrings.
- Treat times as integer minutes after midnight; reject fractional values and Boolean values (`bool` is a subclass of `int`); do not silently round or coerce inputs.
- Preserve the half-open interval rule: endpoint-touching bookings do not overlap.
- Do not mutate the caller's `existing` collection.

## Test Expectations

Before proposing a change, inspect the relevant tests. Add a focused regression test for each bug fix. Run `python -m unittest -v`, `python tools/lint.py`, and `python -m compileall -q .` after every code change. Report the actual output and any check that was not run; never claim a pass without running the command.

## Forbidden Actions

- **Secrets:** never add, print, commit, or transmit API keys, passwords, tokens, private keys, or `.env` files. Never use real credentials or personal data in examples.
- **Production deploys:** never deploy this project or trigger a production release. There is no production environment in scope.
- **Destructive commands:** never run destructive commands such as recursive deletion, force resets, hard cleans, or database wipes. Ask the human before any operation that could discard work.
- **Unreviewed dependency changes:** never add, remove, upgrade, or otherwise change dependencies without explaining the reason and receiving human approval. Inspect the diff and pin any approved third-party dependency.

## Human Review Gate

The agent may prepare a branch and proposed diff, but must stop before merging. A human must inspect the complete diff, verify the test logs, and approve the pull request before merge. If a check fails, report it and do not hide or bypass it.
