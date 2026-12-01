#!/usr/bin/env python3
"""Import the Patrick Voillot gemstone encyclopedia for local, offline use."""

from __future__ import annotations

import concurrent.futures
import json
import re
import sqlite3
import sys
import time
import unicodedata
import urllib.error
import urllib.request
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse


ROOT = Path(__file__).resolve().parents[1]
CDN = "https://site-assets.gemmes-mvg.pages.dev"
SITE = "https://www.patrickvoillot.com"
LOCALIZED_DATA = {language: f"{CDN}/wall-data2-{language}.json" for language in ("de", "en")}
FIELDS = (
    "chemical_formula",
    "hardness",
    "color",
    "other_colors",
    "streak",
    "luster",
    "cleavage",
    "density",
    "fracture",
    "transparency",
    "refractive_index",
    "crystal_system",
    "formation",
)

LABELS = {
    "de": {
        "hauptfarbe": "color",
        "andere farben": "other_colors",
        "strichfarbe": "streak",
        "glanz": "luster",
        "harte": "hardness",
        "dichte": "density",
        "spaltbarkeit": "cleavage",
        "bruch": "fracture",
        "transparenz": "transparency",
        "lichtbrechung": "refractive_index",
        "kristallsystem": "crystal_system",
    },
    "en": {
        "main color": "color",
        "other colors": "other_colors",
        "color of streak": "streak",
        "luster": "luster",
        "hardness": "hardness",
        "density": "density",
        "cleavage": "cleavage",
        "fracture": "fracture",
        "transparency": "transparency",
        "refractive index": "refractive_index",
        "crystal system": "crystal_system",
        "crystals system": "crystal_system",
    },
}


class ParagraphParser(HTMLParser):
    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.in_paragraph = False
        self.current: list[str] = []
        self.paragraphs: list[str] = []

    def handle_starttag(self, tag: str, _attrs: list[tuple[str, str | None]]) -> None:
        if tag == "p":
            self.in_paragraph = True
            self.current = []

    def handle_data(self, data: str) -> None:
        if self.in_paragraph:
            self.current.append(data)

    def handle_endtag(self, tag: str) -> None:
        if tag == "p" and self.in_paragraph:
            text = " ".join("".join(self.current).split())
            self.paragraphs.append(text)
            self.in_paragraph = False


class GalleryParser(HTMLParser):
    """Collect captioned photographs from the profile body, not site chrome."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.stack: list[tuple[str, str, str | None]] = []
        self.entry_depth = 0
        self.images: list[dict[str, str]] = []
        self.seen: set[str] = set()

    def handle_starttag(self, tag: str, raw_attrs: list[tuple[str, str | None]]) -> None:
        attrs = dict(raw_attrs)
        classes = attrs.get("class") or ""
        if "entry-content" in classes.split():
            self.entry_depth += 1
        if tag == "img" and self.entry_depth:
            self._add_image(attrs)
        if tag not in {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "param", "source", "track", "wbr"}:
            self.stack.append((tag, classes, attrs.get("href")))

    def handle_endtag(self, tag: str) -> None:
        for index in range(len(self.stack) - 1, -1, -1):
            stack_tag, classes, _href = self.stack[index]
            if stack_tag != tag:
                continue
            removed = self.stack[index:]
            self.stack = self.stack[:index]
            self.entry_depth -= sum("entry-content" in item_classes.split() for _item_tag, item_classes, _item_href in removed)
            self.entry_depth = max(0, self.entry_depth)
            return

    def _add_image(self, attrs: dict[str, str | None]) -> None:
        alt = (attrs.get("alt") or "").strip()
        classes = set((attrs.get("class") or "").split())
        if not alt or "wp-post-image" in classes:
            return

        candidates: list[tuple[int, str]] = []
        for item in (attrs.get("srcset") or "").split(","):
            pieces = item.strip().split()
            if not pieces:
                continue
            width = re.search(r"(\d+)w$", pieces[1]) if len(pieces) > 1 else None
            candidates.append((int(width.group(1)) if width else 0, pieces[0]))
        if attrs.get("src"):
            candidates.append((0, attrs["src"] or ""))
        if not candidates:
            return

        anchor = next((href for tag, _classes, href in reversed(self.stack) if tag == "a" and href), None)
        source = anchor if anchor and "wp-content/uploads/" in anchor else max(candidates)[1]
        parsed = urlparse(source)
        if parsed.scheme not in {"http", "https"} or "wp-content/uploads/" not in parsed.path:
            return
        if Path(parsed.path).suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}:
            return
        if "zoom-in" in parsed.path.lower() or source in self.seen:
            return
        self.seen.add(source)
        self.images.append({"source": source, "caption": alt})


def request_bytes(url: str, allow_error_page: bool = False) -> bytes:
    headers = {
        "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 Chrome/131.0 Safari/537.36",
        "Accept-Language": "de,en;q=0.8",
    }
    for attempt in range(4):
        try:
            request = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(request, timeout=45) as response:
                return response.read()
        except urllib.error.HTTPError as error:
            body = error.read()
            if allow_error_page and error.code == 500 and len(body) > 12_000:
                return body
            if attempt == 3:
                raise RuntimeError(f"Could not download {url}: HTTP {error.code}") from error
            time.sleep(attempt + 1)
        except (urllib.error.URLError, TimeoutError) as error:
            if attempt == 3:
                raise RuntimeError(f"Could not download {url}: {error}") from error
            time.sleep(attempt + 1)
    raise AssertionError("unreachable")


def normalize(text: str) -> str:
    decomposed = unicodedata.normalize("NFKD", text.casefold())
    return " ".join("".join(c for c in decomposed if not unicodedata.combining(c)).split())


def parse_properties(page: bytes, language: str) -> dict[str, str | None]:
    parser = ParagraphParser()
    parser.feed(page.decode("utf-8", errors="replace"))
    paragraphs = parser.paragraphs
    labels = LABELS[language]
    normalized_labels = {normalize(label): field for label, field in labels.items()}
    properties: dict[str, str | None] = {field: None for field in FIELDS}

    for index, paragraph in enumerate(paragraphs):
        field = normalized_labels.get(normalize(paragraph))
        if field and index + 1 < len(paragraphs):
            value = paragraphs[index + 1].strip()
            if (
                value
                and normalize(value) not in normalized_labels
                and not re.search(r"critical error|fatal error|website error", value, re.IGNORECASE)
            ):
                properties[field] = value

    first_label = next(
        (i for i, paragraph in enumerate(paragraphs) if normalize(paragraph) in normalized_labels),
        len(paragraphs),
    )
    formula_candidates = [
        paragraph
        for paragraph in paragraphs[:first_label]
        if len(paragraph) <= 100
        and re.search(r"\d", paragraph)
        and re.fullmatch(r"[A-Za-z0-9()\[\]{}.,+·/\- ]+", paragraph)
    ]
    if formula_candidates:
        properties["chemical_formula"] = formula_candidates[-1]

    return properties


def parse_gallery(page: bytes) -> list[dict[str, str]]:
    html = page.decode("utf-8", errors="replace")
    body = html

    images: list[dict[str, str]] = []
    seen: set[str] = set()
    for match in re.finditer(r'<img\b[^>]*>', body, re.IGNORECASE):
        tag = match.group(0)
        if "wp-post-image" in (re.search(r'\bclass=["\']([^"\']*)', tag, re.IGNORECASE).group(1) if re.search(r'\bclass=["\']([^"\']*)', tag, re.IGNORECASE) else ""):
            continue
        alt_match = re.search(r'\balt=["\']([^"\']*)', tag, re.IGNORECASE)
        caption = (alt_match.group(1) if alt_match else "").strip()
        srcset_match = re.search(r'\bsrcset=["\']([^"\']*)', tag, re.IGNORECASE)
        candidates: list[tuple[int, str]] = []
        if srcset_match:
            for item in srcset_match.group(1).split(","):
                pieces = item.strip().split()
                if not pieces:
                    continue
                width_match = re.search(r"(\d+)w$", pieces[1]) if len(pieces) > 1 else None
                candidates.append((int(width_match.group(1)) if width_match else 0, pieces[0]))
        src_match = re.search(r'\bsrc=["\']([^"\']+)', tag, re.IGNORECASE)
        if src_match:
            candidates.append((0, src_match.group(1)))
        if not candidates:
            continue
        source = max(candidates)[1]
        parsed = urlparse(source)
        if (
            not caption
            or parsed.scheme not in {"http", "https"}
            or "wp-content/uploads/" not in parsed.path
            or Path(parsed.path).suffix.lower() not in {".jpg", ".jpeg", ".png", ".webp"}
            or "zoom-in" in parsed.path.lower()
            or "logo" in parsed.path.lower()
            or re.search(r"-\d+x\d+\.", parsed.path)
            or source in seen
        ):
            continue
        seen.add(source)
        images.append({"source": source, "caption": caption})
    return images


def slugify(name: str) -> str:
    value = unicodedata.normalize("NFKD", name.casefold())
    value = "".join(c for c in value if not unicodedata.combining(c))
    value = value.replace("ß", "ss").replace("æ", "ae").replace("œ", "oe")
    return re.sub(r"[^a-z0-9]+", "-", value).strip("-") or "gem"


def load_source_lists() -> tuple[list[dict], list[dict]]:
    source = {
        language: json.loads(request_bytes(url))
        for language, url in LOCALIZED_DATA.items()
    }
    german = source["de"]["stones"]
    english = source["en"]["stones"]
    if len(german) != 281 or len(english) != 281:
        raise RuntimeError(f"Expected 281 entries per language, got DE={len(german)} EN={len(english)}")
    if [stone["ix"] for stone in german] != [stone["ix"] for stone in english]:
        raise RuntimeError("German and English entries no longer share matching source indexes")
    return german, english


def fetch_detail(stone: dict, language: str) -> dict[str, object]:
    url = SITE + stone["u"]
    try:
        page = request_bytes(url, allow_error_page=True)
        details = parse_properties(page, language)
        if language == "de":
            details["_gallery"] = parse_gallery(page)
        return details
    except RuntimeError as error:
        print(f"Profile detail unavailable for {stone['n']} ({language}): {error}", file=sys.stderr, flush=True)
        details = {field: None for field in FIELDS}
        details["_gallery"] = []
        return details


def download_image_url(url: str, relative_path: str) -> bool:
    destination = ROOT / relative_path
    if destination.exists() and destination.stat().st_size:
        return True
    try:
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(request_bytes(url))
        return True
    except (RuntimeError, OSError) as error:
        print(f"Image unavailable ({url}): {error}", file=sys.stderr)
        return False


def download_primary_image(stone: dict, relative_path: str) -> bool:
    return download_image_url(f"{CDN}/gems/{stone['i']}", relative_path)


def import_data() -> None:
    german, english = load_source_lists()
    used_slugs: set[str] = set()
    records: list[dict] = []

    detail_jobs = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
        for language, stones in (("de", german), ("en", english)):
            for stone in stones:
                detail_jobs[executor.submit(fetch_detail, stone, language)] = (language, stone["ix"])
        detail_results: dict[tuple[str, int], dict[str, object]] = {}
        for future in concurrent.futures.as_completed(detail_jobs):
            language, index = detail_jobs[future]
            detail_results[(language, index)] = future.result()
            if len(detail_results) % 50 == 0:
                print(f"Read {len(detail_results)}/562 localized gemstone entries", flush=True)

    for de, en in zip(german, english):
        slug = slugify(de["n"])
        if slug in used_slugs:
            slug = f"{slug}-{de['ix'] + 1}"
        used_slugs.add(slug)
        if not de.get("i"):
            image = None
        else:
            extension = Path(de["i"]).suffix.lower() or ".jpg"
            image = f"assets/gems/{slug}{extension}"

        gallery = [
            {
                "path": None,
                "caption": photo["caption"],
                "source": photo["source"],
                "available": False,
            }
            for photo in detail_results[("de", de["ix"])].get("_gallery", [])
        ]
        properties = {
            field: {
                "de": detail_results[("de", de["ix"])].get(field),
                "en": detail_results[("en", en["ix"])].get(field),
            }
            for field in FIELDS
        }
        records.append(
            {
                "id": f"gem-{de['ix'] + 1:03}",
                "name": {"de": de["n"], "en": en["n"]},
                "family": {"de": de.get("f"), "en": en.get("f")},
                "properties": properties,
                "locations": {"de": de.get("p", []), "en": en.get("p", [])},
                "image": image,
                "gallery": gallery,
                "source": {
                    "de": SITE + de["u"],
                    "en": SITE + en["u"],
                    "image": f"{CDN}/gems/{de['i']}" if de.get("i") else None,
                },
            }
        )

    image_jobs = {}
    gallery_jobs = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
        for stone, record in zip(german, records):
            if record["image"]:
                image_jobs[executor.submit(download_primary_image, stone, record["image"])] = record["name"]["de"]
            slug = Path(record["image"]).stem if record["image"] else slugify(record["name"]["de"])
            for index, photo in enumerate(record["gallery"], start=1):
                extension = Path(urlparse(photo["source"]).path).suffix.lower()
                relative_path = f"assets/gems/{slug}-extra-{index:02d}{extension}"
                photo["path"] = relative_path
                gallery_jobs[executor.submit(download_image_url, photo["source"], relative_path)] = photo
        missing_images = [
            image_jobs[future]
            for future in concurrent.futures.as_completed(image_jobs)
            if not future.result()
        ]
        missing_gallery = 0
        for future in concurrent.futures.as_completed(gallery_jobs):
            photo = gallery_jobs[future]
            photo["available"] = future.result()
            if not photo["available"]:
                photo["path"] = None
                missing_gallery += 1

    data_directory = ROOT / "data"
    data_directory.mkdir(parents=True, exist_ok=True)
    database_path = data_directory / "gemstones.sqlite"
    if database_path.exists():
        database_path.unlink()
    with sqlite3.connect(database_path) as connection:
        connection.executescript(
            """
            CREATE TABLE gemstones (
                id TEXT PRIMARY KEY,
                source_index INTEGER NOT NULL UNIQUE,
                name_de TEXT NOT NULL,
                name_en TEXT NOT NULL,
                family_de TEXT,
                family_en TEXT,
                properties_json TEXT NOT NULL,
                locations_de_json TEXT NOT NULL,
                locations_en_json TEXT NOT NULL,
                image_path TEXT,
                source_de TEXT NOT NULL,
                source_en TEXT NOT NULL,
                source_image TEXT,
                gallery_json TEXT NOT NULL
            );
            CREATE INDEX gemstones_name_de ON gemstones(name_de);
            CREATE INDEX gemstones_name_en ON gemstones(name_en);
            PRAGMA user_version = 2;
            """
        )
        for index, record in enumerate(records):
            connection.execute(
                """
                INSERT INTO gemstones VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    record["id"],
                    index,
                    record["name"]["de"],
                    record["name"]["en"],
                    record["family"]["de"],
                    record["family"]["en"],
                    json.dumps(record["properties"], ensure_ascii=False),
                    json.dumps(record["locations"]["de"], ensure_ascii=False),
                    json.dumps(record["locations"]["en"], ensure_ascii=False),
                    record["image"],
                    record["source"]["de"],
                    record["source"]["en"],
                    record["source"]["image"],
                    json.dumps(record["gallery"], ensure_ascii=False),
                ),
            )

    json_path = data_directory / "gemstones.json"
    json_path.write_text(json.dumps(records, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    coverage = {
        field: sum(record["properties"][field]["de"] is not None for record in records)
        for field in FIELDS
    }
    print(f"Imported {len(records)} stones into SQLite and {json_path.relative_to(ROOT)}", flush=True)
    print(f"Downloaded {len(image_jobs) - len(missing_images)}/{len(image_jobs)} local images", flush=True)
    print(
        "Additional photo coverage: "
        f"{sum(bool(record['gallery']) for record in records)}/{len(records)} profiles; "
        f"{len(gallery_jobs) - missing_gallery}/{len(gallery_jobs)} photos downloaded; "
        f"{missing_gallery} unavailable (kept in metadata without a local path).",
        flush=True,
    )
    print("German source field coverage:", json.dumps(coverage, ensure_ascii=False), flush=True)
    print("Formation: no dedicated formation field is provided by the source; values remain unknown.", flush=True)
    if missing_images:
        print(f"Missing images ({len(missing_images)}): {', '.join(missing_images)}", file=sys.stderr)


if __name__ == "__main__":
    import_data()
