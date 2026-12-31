#!/usr/bin/env python3
"""Validate the JSON-shaped aviation data files used by the static app."""

from __future__ import annotations

import json
import math
import re
import sys
from collections import Counter, defaultdict
from pathlib import Path
from typing import Any


ROOT = Path(__file__).resolve().parents[1]


def load_assignment(path: Path, variable: str) -> Any:
    text = path.read_text(encoding="utf-8")
    match = re.search(rf"window\.{re.escape(variable)}\s*=\s*([\[{{])", text)
    if not match:
        raise ValueError(f"{path.name}: missing window.{variable} assignment")

    start = match.start(1)
    depth = 0
    in_string = False
    escaped = False
    for index in range(start, len(text)):
        char = text[index]
        if in_string:
            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == '"':
                in_string = False
            continue
        if char == '"':
            in_string = True
        elif char in "[{":
            depth += 1
        elif char in "]}":
            depth -= 1
            if depth == 0:
                try:
                    return json.loads(text[start : index + 1])
                except json.JSONDecodeError as error:
                    raise ValueError(f"{path.name}: invalid JSON in {variable}: {error}") from error
    raise ValueError(f"{path.name}: unterminated {variable} assignment")


def load_code_categories(path: Path, variable: str) -> list[dict[str, Any]]:
    """Read category objects whose keys use JavaScript shorthand syntax."""
    text = path.read_text(encoding="utf-8")
    match = re.search(rf"window\.{re.escape(variable)}\s*=\s*\[([\s\S]*?)\n\];", text)
    if not match:
        raise ValueError(f"{path.name}: missing window.{variable} assignment")
    categories = []
    for codes_text in re.findall(r"codes:\s*\[([\s\S]*?)\]", match.group(1)):
        categories.append({"codes": re.findall(r'"([^"\\]*(?:\\.[^"\\]*)*)"', codes_text)})
    return categories


def is_number(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


def validate_record(record: Any, location: str, errors: list[str]) -> None:
    if not isinstance(record, dict):
        errors.append(f"{location}: record must be an object")
        return
    for field in ("code", "name", "detail"):
        if not isinstance(record.get(field), str) or not record[field].strip():
            errors.append(f"{location}: {field} must be a non-empty string")
    for field, minimum, maximum in (("lat", -90, 90), ("lng", -180, 180)):
        value = record.get(field)
        if not is_number(value) or not minimum <= value <= maximum:
            errors.append(f"{location}: {field} must be a finite number from {minimum} to {maximum}")


def main() -> int:
    errors: list[str] = []
    try:
        layers = load_assignment(ROOT / "aviation-airfields.js", "CURATED_AIRFIELD_LAYERS")
        glider_categories = load_code_categories(ROOT / "glider-airfields.js", "GLIDER_AIRFIELD_CATEGORIES")
        gliders = load_assignment(ROOT / "glider-airfields.js", "GLIDER_AIRFIELDS")
    except (OSError, ValueError) as error:
        print(f"ERROR: {error}", file=sys.stderr)
        return 1

    if not isinstance(layers, dict):
        errors.append("CURATED_AIRFIELD_LAYERS must be an object")
        layers = {}
    if not isinstance(glider_categories, list):
        errors.append("GLIDER_AIRFIELD_CATEGORIES must be an array")
        glider_categories = []
    if not isinstance(gliders, list):
        errors.append("GLIDER_AIRFIELDS must be an array")
        gliders = []

    all_records: list[tuple[str, dict[str, Any]]] = []
    for layer_id, layer in layers.items():
        location = f"CURATED_AIRFIELD_LAYERS.{layer_id}"
        if not isinstance(layer, dict):
            errors.append(f"{location}: layer must be an object")
            continue
        records = layer.get("airfields")
        if not isinstance(records, list):
            errors.append(f"{location}.airfields: must be an array")
            continue
        for index, record in enumerate(records):
            validate_record(record, f"{location}.airfields[{index}]", errors)
            if isinstance(record, dict):
                all_records.append((layer_id, record))

        if "categories" not in layer:
            continue
        categories = layer["categories"]
        if not isinstance(categories, list):
            errors.append(f"{location}.categories: must be an array")
            continue
        record_codes = [record.get("code") for record in records if isinstance(record, dict)]
        category_codes = [
            code
            for category in categories if isinstance(category, dict)
            for code in category.get("codes", [])
        ]
        duplicate_codes = sorted(code for code, count in Counter(category_codes).items() if count > 1)
        if duplicate_codes:
            errors.append(f"{location}: duplicate category codes: {', '.join(duplicate_codes)}")
        missing_codes = sorted(set(record_codes) - set(category_codes))
        unknown_codes = sorted(set(category_codes) - set(record_codes))
        if missing_codes:
            errors.append(f"{location}: records missing categories: {', '.join(missing_codes)}")
        if unknown_codes:
            errors.append(f"{location}: categories reference unknown records: {', '.join(unknown_codes)}")

    for index, record in enumerate(gliders):
        validate_record(record, f"GLIDER_AIRFIELDS[{index}]", errors)
        if isinstance(record, dict):
            all_records.append(("glider", record))

    glider_codes = [
        code for category in glider_categories if isinstance(category, dict)
        for code in category.get("codes", [])
    ]
    glider_record_codes = [record.get("code") for record in gliders if isinstance(record, dict)]
    if len(glider_codes) != len(set(glider_codes)):
        errors.append("GLIDER_AIRFIELD_CATEGORIES: duplicate category codes")
    missing_gliders = sorted(set(glider_record_codes) - set(glider_codes))
    unknown_gliders = sorted(set(glider_codes) - set(glider_record_codes))
    if missing_gliders:
        errors.append(f"GLIDER_AIRFIELD_CATEGORIES: records missing categories: {', '.join(missing_gliders)}")
    if unknown_gliders:
        errors.append(f"GLIDER_AIRFIELD_CATEGORIES: categories reference unknown records: {', '.join(unknown_gliders)}")

    by_code: defaultdict[str, list[str]] = defaultdict(list)
    canonical_fields: dict[str, tuple[Any, ...]] = {}
    for layer_id, record in all_records:
        code = str(record.get("code", "")).strip().upper()
        if code:
            by_code[code].append(layer_id)
            fields = (record.get("name"), record.get("lat"), record.get("lng"))
            if code in canonical_fields and canonical_fields[code] != fields:
                errors.append(f"conflicting canonical record for {code}: name/coordinates differ across layers")
            canonical_fields[code] = fields
    shared_codes = {code: owners for code, owners in by_code.items() if len(owners) > 1}

    if errors:
        print("Data validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print(f"Data validation passed: {len(all_records)} records across {len(layers) + 1} datasets.")
    if shared_codes:
        print("Informational: codes shared across layers:")
        for code, owners in sorted(shared_codes.items()):
            print(f"- {code}: {', '.join(owners)}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

