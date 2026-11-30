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


def fetch_detail(stone: dict, language: str) -> dict[str, str | None]:
    url = SITE + stone["u"]
    try:
        return parse_properties(request_bytes(url, allow_error_page=True), language)
    except RuntimeError as error:
        print(f"Profile detail unavailable for {stone['n']} ({language}): {error}", file=sys.stderr, flush=True)
        return {field: None for field in FIELDS}


def download_image(stone: dict, filename: str) -> bool:
    destination = ROOT / "assets" / "gems" / filename
    if destination.exists() and destination.stat().st_size:
        return True
    try:
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(request_bytes(f"{CDN}/gems/{stone['i']}"))
        return True
    except (RuntimeError, OSError) as error:
        print(f"Image unavailable for {stone['n']}: {error}", file=sys.stderr)
        return False


def import_data() -> None:
    german, english = load_source_lists()
    used_slugs: set[str] = set()
    records: list[dict] = []

    detail_jobs = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as executor:
        for language, stones in (("de", german), ("en", english)):
            for stone in stones:
                detail_jobs[executor.submit(fetch_detail, stone, language)] = (language, stone["ix"])
        detail_results: dict[tuple[str, int], dict[str, str | None]] = {}
        for future in concurrent.futures.as_completed(detail_jobs):
            language, index = detail_jobs[future]
            detail_results[(language, index)] = future.result()
            if len(detail_results) % 50 == 0:
                print(f"Read {len(detail_results)}/562 localized gemstone entries", flush=True)

    for de, en in zip(german, english):
        if not de.get("i"):
            image = None
        else:
            slug = slugify(de["n"])
            if slug in used_slugs:
                slug = f"{slug}-{de['ix'] + 1}"
            used_slugs.add(slug)
            extension = Path(de["i"]).suffix.lower() or ".jpg"
            image = f"assets/gems/{slug}{extension}"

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
                "source": {
                    "de": SITE + de["u"],
                    "en": SITE + en["u"],
                    "image": f"{CDN}/gems/{de['i']}" if de.get("i") else None,
                },
            }
        )

    image_jobs = {}
    with concurrent.futures.ThreadPoolExecutor(max_workers=8) as executor:
        for stone, record in zip(german, records):
            if record["image"]:
                filename = Path(record["image"]).name
                image_jobs[executor.submit(download_image, stone, filename)] = record["name"]["de"]
        missing_images = [
            image_jobs[future]
            for future in concurrent.futures.as_completed(image_jobs)
            if not future.result()
        ]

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
                source_image TEXT
            );
            CREATE INDEX gemstones_name_de ON gemstones(name_de);
            CREATE INDEX gemstones_name_en ON gemstones(name_en);
            PRAGMA user_version = 1;
            """
        )
        for index, record in enumerate(records):
            connection.execute(
                """
                INSERT INTO gemstones VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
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
    print("German source field coverage:", json.dumps(coverage, ensure_ascii=False), flush=True)
    print("Formation: no dedicated formation field is provided by the source; values remain unknown.", flush=True)
    if missing_images:
        print(f"Missing images ({len(missing_images)}): {', '.join(missing_images)}", file=sys.stderr)
        raise SystemExit(1)


if __name__ == "__main__":
    import_data()
