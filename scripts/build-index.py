#!/usr/bin/env python3
"""Rebuild Screen Help navigation and the prebuilt search index.

Run after adding, removing, retitling or editing any page:

    python scripts/build-index.py

Outputs:
  - docs/context/_sidebar.md   Screen Help sidebar grouped into Screens, Mobile and Reports
  - docs/context/README.md     Screen Help overview directory
  - docs/search-index.json     Prebuilt full-text search index (1 request instead of 240)
  - docs/search-meta.js        Folder routes and cache-busting index version
"""
import hashlib
import html
import json
import re
from pathlib import Path

DOCS = Path(__file__).resolve().parent.parent / "docs"
CONTEXT = DOCS / "context"

CONTEXT_GROUPS = [
    ("screen", "Screens"),
    ("mobile", "Mobile"),
    ("report", "Reports"),
]


def title(page):
    for line in page.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return page.stem


def mnemonic_kind(stem):
    if stem.startswith("M") and stem[1:].isdigit():
        return "mobile"
    if re.fullmatch(r"R\d+|SQL-.+|CUSTREPS|I013", stem):
        return "report"
    return "screen"


def build_context_nav():
    pages = [p for p in CONTEXT.glob("*.md") if not p.name.startswith("_") and p.name != "README.md"]
    grouped = {key: [] for key, _ in CONTEXT_GROUPS}
    for p in pages:
        grouped[mnemonic_kind(p.stem)].append((title(p), p))

    sidebar_lines = [
        "- [Home](../)",
        "- **Screen Help**",
        "  - [Overview](./)",
    ]
    readme_lines = [
        "# Screen Help",
        "",
        "Help for each screen, mobile feature and report in ShipperXL. The **Help** button",
        "on a screen opens its page here. For step-by-step guides, see",
        "[Instructions](../instructions/).",
    ]

    total = 0
    for key, label in CONTEXT_GROUPS:
        items = grouped[key]
        counts = {}
        for t, _ in items:
            counts[t] = counts.get(t, 0) + 1
        rows = []
        for t, p in items:
            display = f"{t} ({p.stem})" if counts[t] > 1 else t
            rows.append((display.lower(), display, p.name))
        rows.sort()
        total += len(rows)

        sidebar_lines.append(f"- **{label}**")
        sidebar_lines += [f"  - [{t}]({name})" for _, t, name in rows]

        readme_lines += ["", f"## {label}", ""]
        readme_lines += [f"- [{t}]({name})" for _, t, name in rows]

    (CONTEXT / "_sidebar.md").write_text("\n".join(sidebar_lines) + "\n", encoding="utf-8")
    (CONTEXT / "README.md").write_text("\n".join(readme_lines) + "\n", encoding="utf-8")
    return total, {label: len(grouped[key]) for key, label in CONTEXT_GROUPS}


def docsify_slug(text):
    t = re.sub(r"`([^`]+)`", r"\1", text)
    t = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", t)
    t = re.sub(r"<[^>]+>", "", t)
    t = html.unescape(t)
    t = re.sub(r"[*_~]", "", t).strip().lower()
    t = re.sub(r"[^\w\s-]", "", t)
    t = re.sub(r"\s+", "-", t)
    t = re.sub(r"-+", "-", t).strip("-")
    if t and t[0].isdigit():
        t = "_" + t
    return t


def clean_markdown(text):
    # Remove Obsidian embeds and markdown images.
    text = re.sub(r"!\[\[[^\]]+\]\]", " ", text)
    text = re.sub(r"!\[([^\]]*)\]\([^)]+\)", " ", text)
    # Keep link text, drop URLs.
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    # Remove fenced code markers while keeping code identifiers searchable.
    text = re.sub(r"^```[^\n]*$", " ", text, flags=re.M)
    # Drop HTML tags and decode entities.
    text = re.sub(r"<[^>]+>", " ", text)
    text = html.unescape(text)
    # Drop markdown table divider rows and formatting characters.
    text = re.sub(r"^\s*\|?(?:\s*:?-+:?\s*\|)+\s*:?-+:?\s*\|?\s*$", " ", text, flags=re.M)
    text = re.sub(r"[|`*_~#>]+", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def section_label(path):
    if path == "/":
        return "Home"
    if path.startswith("/instructions/"):
        return "Instructions"
    if path.startswith("/release-notes/"):
        return "Release Notes"
    if path.startswith("/context/"):
        stem = path.rstrip("/").rsplit("/", 1)[-1]
        if path == "/context/":
            return "Screen Help"
        kind = mnemonic_kind(stem)
        return {"screen": "Screens", "mobile": "Mobile", "report": "Reports"}[kind]
    return ""


def index_page(path, page):
    raw = page.read_text(encoding="utf-8")
    section = section_label(path)
    lines = raw.splitlines()

    # The generated /context/ directory lists all 172 page titles; index only its intro
    # so searching any screen name doesn't add a noisy overview hit.
    if path == "/context/":
        intro = []
        for line in lines:
            if line.startswith("## "):
                break
            intro.append(line)
        lines = intro

    page_title = None
    cur_heading = None
    cur_slug = None
    buf = []
    seen_slugs = {}
    entries = []
    in_code = False

    def flush():
        body = clean_markdown("\n".join(buf))
        if not cur_heading and not body:
            return
        heading = cur_heading or page_title or page.stem
        url = path if not cur_slug else f"{path}?id={cur_slug}"
        entry = {"u": url, "t": heading, "s": section, "b": body}
        if page_title and heading != page_title:
            entry["p"] = page_title
        entries.append(entry)

    for line in lines:
        if line.strip().startswith("```"):
            in_code = not in_code
            buf.append(line)
            continue
        if not in_code:
            m = re.match(r"^(#{1,4})\s+(.+)$", line)
            if m:
                level = len(m.group(1))
                heading_text = clean_markdown(m.group(2))
                if level == 1 and page_title is None:
                    page_title = heading_text
                    cur_heading = heading_text
                    cur_slug = None
                    continue
                flush()
                buf = []
                cur_heading = heading_text
                slug = docsify_slug(m.group(2))
                if slug in seen_slugs:
                    seen_slugs[slug] += 1
                    cur_slug = f"{slug}-{seen_slugs[slug]}"
                else:
                    seen_slugs[slug] = 0
                    cur_slug = slug
                continue
        buf.append(line)

    flush()
    return entries


def collect_sidebar_paths():
    paths = []
    for sidebar in sorted(DOCS.rglob("_sidebar.md")):
        folder = sidebar.parent
        for href in re.findall(r"\]\(([^)\s]+)\)", sidebar.read_text(encoding="utf-8")):
            if re.match(r"[a-z]+:", href):
                continue
            target = (folder / href).resolve()
            rel = target.relative_to(DOCS).as_posix()
            if href.endswith("/") or target.is_dir():
                path = "/" + (rel + "/" if rel != "." else "")
            else:
                path = "/" + re.sub(r"\.md$", "", rel)
            path = path.replace("//", "/")
            if path not in paths:
                paths.append(path)
    return paths


def build_search_index():
    paths = collect_sidebar_paths()
    folders = [p for p in paths if len(p) > 1 and p.endswith("/")]
    entries = []
    for path in paths:
        page = DOCS / (path.lstrip("/") + ("README.md" if path.endswith("/") else ".md"))
        if page.is_file():
            entries.extend(index_page(path, page))

    index_json = json.dumps(entries, ensure_ascii=False, separators=(",", ":"))
    version = hashlib.sha1(index_json.encode("utf-8")).hexdigest()[:12]

    (DOCS / "search-index.json").write_text(index_json, encoding="utf-8")
    folder_list = ", ".join(f"'{f}'" for f in folders)
    (DOCS / "search-meta.js").write_text(
        "// Generated by scripts/build-index.py.\n"
        f"window.SEARCH_FOLDERS = [{folder_list}];\n"
        f"window.SEARCH_VERSION = '{version}';\n",
        encoding="utf-8",
    )
    return len(paths), len(entries), len(index_json.encode("utf-8"))


if __name__ == "__main__":
    ctx_total, ctx_counts = build_context_nav()
    breakdown = ", ".join(f"{k}: {v}" for k, v in ctx_counts.items())
    print(f"context nav: {ctx_total} pages ({breakdown})")
    page_count, entry_count, size_bytes = build_search_index()
    print(f"search index: {page_count} pages, {entry_count} sections, {size_bytes:,} bytes")
