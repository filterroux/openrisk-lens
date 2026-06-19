#!/usr/bin/env python3
from __future__ import annotations

import json
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
VALID_STATES = {"covered", "partial", "none", "unknown"}


def load(name: str):
    with (ROOT / "data" / name).open(encoding="utf-8") as handle:
        return json.load(handle)


def main() -> int:
    protocols = load("protocols.json")
    feeds = load("feeds.json")
    coverage = load("coverage.json")

    protocol_ids = {item["id"] for item in protocols}
    feed_ids = {item["id"] for item in feeds}

    errors: list[str] = []
    for item in coverage:
        if item.get("protocol_id") not in protocol_ids:
            errors.append(f"unknown protocol_id: {item.get('protocol_id')}")
        if item.get("feed_id") not in feed_ids:
            errors.append(f"unknown feed_id: {item.get('feed_id')}")
        if item.get("state") not in VALID_STATES:
            errors.append(f"invalid state: {item.get('state')}")
        if not item.get("verbatim"):
            errors.append(f"missing verbatim note: {item}")
        if not item.get("provenance"):
            errors.append(f"missing provenance: {item}")

    if errors:
        for error in errors:
            print(error)
        return 1

    print(f"ok: {len(protocols)} protocols, {len(feeds)} feeds, {len(coverage)} coverage entries")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

