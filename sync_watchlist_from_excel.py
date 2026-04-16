#!/usr/bin/env python3

from __future__ import annotations

import json
import re
import xml.etree.ElementTree as ET
import zipfile
from pathlib import Path


ROOT = Path(__file__).resolve().parent
WORKBOOK_PATH = ROOT / "watchlist.xlsx"
SCRIPT_PATH = ROOT / "script.js"
NS = {"main": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}


def load_shared_strings(workbook: zipfile.ZipFile) -> list[str]:
    try:
        xml_data = workbook.read("xl/sharedStrings.xml")
    except KeyError:
        return []

    root = ET.fromstring(xml_data)
    values: list[str] = []
    for si in root.findall("main:si", NS):
        text = "".join(node.text or "" for node in si.iterfind(".//main:t", NS))
        values.append(text)
    return values


def parse_cell(cell: ET.Element, shared_strings: list[str]):
    cell_type = cell.attrib.get("t")
    value_node = cell.find("main:v", NS)
    if value_node is None or value_node.text is None:
        return None

    raw_value = value_node.text
    if cell_type == "s":
        return shared_strings[int(raw_value)]
    if cell_type == "e":
        return None
    try:
        return float(raw_value)
    except ValueError:
        return raw_value


def parse_sheet_rows() -> tuple[list[dict], dict[str, dict]]:
    rows_out: list[dict] = []
    average_map: dict[str, dict] = {}
    seen_tickers: set[str] = set()

    with zipfile.ZipFile(WORKBOOK_PATH) as workbook:
        shared_strings = load_shared_strings(workbook)
        sheet_xml = workbook.read("xl/worksheets/sheet1.xml")

    root = ET.fromstring(sheet_xml)
    rows = root.findall("main:sheetData/main:row", NS)

    for row in rows:
        row_number = int(row.attrib["r"])
        if row_number < 4:
            continue

        values: dict[str, object] = {}
        for cell in row.findall("main:c", NS):
            ref = cell.attrib.get("r", "")
            column = re.sub(r"\d+", "", ref)
            values[column] = parse_cell(cell, shared_strings)

        ticker = str(values.get("C") or "").strip()
        if not ticker or ticker in seen_tickers:
            continue

        required_columns = ("K", "L", "M", "N", "O", "P", "Q", "R")
        if any(values.get(column) is None for column in required_columns):
            continue

        entry = {
            "ticker": ticker,
            "price": float(values["K"]),
            "pe": float(values["L"]),
            "changePct": float(values["M"]),
            "high": float(values["N"]),
            "dipPct": float(values["O"]),
            "beta": float(values["P"]),
            "low": float(values["Q"]),
            "increasePct": float(values["R"]),
        }

        seen_tickers.add(ticker)
        rows_out.append(entry)

        if values.get("S") is not None and values.get("T") is not None:
            average_map[ticker] = {
                "avg365": float(values["S"]),
                "aboveAvgPct": float(values["T"]),
            }

    return rows_out, average_map


def format_watchlist_block(rows: list[dict]) -> str:
    block = json.dumps(rows, indent=2)
    return f"let spreadsheetWatchlist = {block};"


def format_average_block(average_map: dict[str, dict]) -> str:
    lines = ["let spreadsheetAverageMap = {"]
    for ticker, values in average_map.items():
        key = json.dumps(ticker)
        lines.append(
            f"  {key}: {{ avg365: {repr(values['avg365'])}, aboveAvgPct: {repr(values['aboveAvgPct'])} }},"
        )
    lines.append("};")
    return "\n".join(lines)


def replace_block(source: str, start_token: str, end_token: str, replacement: str) -> str:
    pattern = re.compile(
        rf"{re.escape(start_token)}.*?{re.escape(end_token)}",
        re.DOTALL,
    )
    match = pattern.search(source)
    if not match:
        raise RuntimeError(f"Could not find block starting with {start_token!r}.")
    return source[: match.start()] + replacement + source[match.end() :]


def main() -> None:
    rows, average_map = parse_sheet_rows()
    if not rows:
        raise RuntimeError("No watchlist rows were read from watchlist.xlsx.")

    script_source = SCRIPT_PATH.read_text()
    watchlist_block = format_watchlist_block(rows)
    average_block = format_average_block(average_map)

    updated = replace_block(
        script_source,
        "let spreadsheetWatchlist = [",
        "];",
        watchlist_block,
    )
    updated = replace_block(
        updated,
        "let spreadsheetAverageMap = {",
        "};",
        average_block,
    )

    SCRIPT_PATH.write_text(updated)
    print(f"Synced {len(rows)} watchlist rows from {WORKBOOK_PATH.name} into {SCRIPT_PATH.name}.")


if __name__ == "__main__":
    main()
