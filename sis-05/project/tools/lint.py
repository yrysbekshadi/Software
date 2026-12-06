"""Small standard-library lint checks for this project."""

from __future__ import annotations

import ast
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
MAX_LINE_LENGTH = 100


def lint_file(path: Path) -> list[str]:
    problems: list[str] = []
    source = path.read_text(encoding="utf-8")

    try:
        ast.parse(source, filename=str(path))
    except SyntaxError as exc:
        return [f"{path.relative_to(ROOT)}:{exc.lineno}: syntax error: {exc.msg}"]

    for number, line in enumerate(source.splitlines(), start=1):
        if line.rstrip(" \t") != line:
            problems.append(f"{path.relative_to(ROOT)}:{number}: trailing whitespace")
        if "\t" in line:
            problems.append(f"{path.relative_to(ROOT)}:{number}: tab character")
        if len(line) > MAX_LINE_LENGTH:
            problems.append(
                f"{path.relative_to(ROOT)}:{number}: line is {len(line)} characters "
                f"(limit {MAX_LINE_LENGTH})"
            )

    if source and not source.endswith("\n"):
        problems.append(f"{path.relative_to(ROOT)}: missing final newline")
    return problems


def main() -> int:
    files = sorted(ROOT.rglob("*.py"))
    if not files:
        print("FAIL: no Python files found")
        return 1

    problems: list[str] = []
    for path in files:
        problems.extend(lint_file(path))

    if problems:
        print("LINT FAIL")
        for problem in problems:
            print(f"- {problem}")
        return 1

    print(f"LINT PASS: {len(files)} Python files checked; no syntax or whitespace issues")
    return 0


if __name__ == "__main__":
    sys.exit(main())
