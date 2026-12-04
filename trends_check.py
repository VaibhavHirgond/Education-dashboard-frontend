#!/usr/bin/env python3
"""Part 3 dashboard sparkline verification (no dummy data, tokens in both themes, no forbidden patterns)."""

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SRC = ROOT / "frontend" / "src"
SPARKLINE = SRC / "components" / "Sparkline.vue"
INDEX_CSS = SRC / "index.css"

FORBIDDEN = [
    "!important",
    "[class*=",
    ":deep",
    "transition: all",
    'html[data-theme="dark"] #app',
    "html[data-theme='dark'] #app",
]

failures = []


def check(condition, message):
    if condition:
        print("PASS " + message)
    else:
        failures.append(message)
        print("FAIL " + message)


def main():
    sparkline_text = SPARKLINE.read_text(encoding="utf-8") if SPARKLINE.exists() else ""
    css_text = INDEX_CSS.read_text(encoding="utf-8") if INDEX_CSS.exists() else ""

    check(SPARKLINE.exists(), "Sparkline.vue exists at " + str(SPARKLINE))
    check("viewBox" in sparkline_text, "Sparkline uses an SVG viewBox")
    check("preserveAspectRatio" in sparkline_text, "Sparkline sets preserveAspectRatio")
    check("max-width: 100%" in sparkline_text, "Sparkline is bounded to its container")
    check("aria-label" in sparkline_text, "Sparkline exposes aria-label")
    check("--qb-sparkline" in sparkline_text, "Sparkline uses qb-sparkline theme tokens")
    check("vector-effect=\"non-scaling-stroke\"" in sparkline_text, "Sparkline keeps stroke width stable")

    for pattern in FORBIDDEN:
        check(pattern not in sparkline_text, "Sparkline has no forbidden pattern: " + pattern)

    check(
        'html[data-theme="dark"] #app' not in css_text
        and "html[data-theme='dark'] #app" not in css_text,
        "index.css has no global dark app override",
    )

    light_root = re.search(r":root\s*\{(.*?)\}", css_text, re.S)
    dark_root = re.search(r'html\[data-theme="dark"\]\s*\{(.*?)\}', css_text, re.S)

    check(bool(light_root), "light :root block found")
    check(bool(dark_root), "dark html[data-theme=\"dark\"] block found")

    light_block = light_root.group(1) if light_root else ""
    dark_block = dark_root.group(1) if dark_root else ""

    for token in ("--qb-sparkline-color", "--qb-sparkline-color-alt"):
        check(token + ":" in light_block, token + " defined in light block")
        check(token + ":" in dark_block, token + " defined in dark block")

    # Backend trends keys that the dashboards consume.
    backend_dashboard = (
        ROOT.parent / "backend_custom_app" / "backend_custom_app" / "api" / "dashboard.py"
    )
    backend_education = (
        ROOT.parent / "backend_custom_app" / "backend_custom_app" / "api" / "education.py"
    )

    if backend_dashboard.exists():
        text = backend_dashboard.read_text(encoding="utf-8")
        check("def _admin_trends" in text, "backend _admin_trends present")
        for key in ("students", "teachers", "fees", "attendance"):
            check('"' + key + '":' in text, "admin trends series key " + key)

    if backend_education.exists():
        text = backend_education.read_text(encoding="utf-8")
        check("def _instructor_trends" in text, "backend _instructor_trends present")
        check("def _student_trends" in text, "backend _student_trends present")
        check('"trends": _instructor_trends' in text, "instructor payload includes trends")
        check('"trends": _student_trends' in text, "student payload includes trends")

    if failures:
        print("trends_check FAILED: " + str(len(failures)) + " issue(s)")
        return 1

    print("trends_check PASSED")
    return 0


if __name__ == "__main__":
    sys.exit(main())
