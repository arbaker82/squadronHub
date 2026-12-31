#!/usr/bin/env python3
"""Run cheap repository checks that do not require a browser or npm install."""

from __future__ import annotations

import re
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
HTML = ROOT / "index.html"


def main() -> int:
    text = HTML.read_text(encoding="utf-8")
    errors: list[str] = []

    ids = re.findall(r'\bid=["\']([^"\']+)["\']', text)
    duplicates = sorted({value for value in ids if ids.count(value) > 1})
    if duplicates:
        errors.append(f"duplicate HTML ids: {', '.join(duplicates)}")

    local_sources = re.findall(r'<script[^>]+src=["\']([^"\']+)["\']', text)
    for source in local_sources:
        if "://" not in source and not (ROOT / source).is_file():
            errors.append(f"missing local script: {source}")

    for required in ("scripts/app.js",):
        if required not in local_sources:
            errors.append(f"index.html does not load {required}")

    if not (ROOT / "styles.css").is_file():
        errors.append("missing stylesheet: styles.css")

    if text.count("<script") != text.count("</script>"):
        errors.append("script tag count is unbalanced")
    if text.count("<style") != text.count("</style>"):
        errors.append("style tag count is unbalanced")

    if '<script type="module" src="scripts/app.js"></script>' not in text:
        errors.append("index.html must load scripts/app.js as an ES module")

    if errors:
        print("Static checks failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Static checks passed: {len(ids)} unique HTML ids and {len(local_sources)} script sources.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

