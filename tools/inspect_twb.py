"""Inspect Tableau .twb and packaged .twbx workbooks to extract XML metadata."""

from __future__ import annotations

import argparse
import re
import xml.etree.ElementTree as ET
import zipfile
from collections.abc import Sequence
from dataclasses import dataclass
from pathlib import Path

LOD_RE = re.compile(r"\{\s*(FIXED|INCLUDE|EXCLUDE)\b", re.IGNORECASE)


@dataclass(frozen=True, slots=True)
class CalculatedField:
    """Calculated field extracted from a Tableau datasource."""

    name: str
    formula: str
    is_lod: bool


@dataclass(frozen=True, slots=True)
class WorkbookSummary:
    """Structured metadata extracted from a Tableau workbook."""

    file_name: str
    datasources: tuple[str, ...]
    worksheets: tuple[str, ...]
    dashboards: tuple[str, ...]
    calculated_fields: tuple[CalculatedField, ...]


def _read_twb_bytes(path: Path) -> bytes:
    suffix = path.suffix.lower()
    if suffix == ".twb":
        return path.read_bytes()
    if suffix == ".twbx":
        with zipfile.ZipFile(path, "r") as zf:
            twb_names = [n for n in zf.namelist() if n.lower().endswith(".twb")]
            if not twb_names:
                raise ValueError(f"No .twb XML entry found inside {path.name}")
            return zf.read(twb_names[0])
    raise ValueError(f"Unsupported Tableau file extension: {path.suffix}")


def inspect_workbook(path: Path) -> WorkbookSummary:
    """Parse a .twb or .twbx workbook and return datasources, sheets, dashboards, and calcs."""
    xml_bytes = _read_twb_bytes(path)
    root = ET.fromstring(xml_bytes)

    datasources: list[str] = []
    calcs: list[CalculatedField] = []
    seen_calcs: set[tuple[str, str]] = set()

    for ds in root.findall("./datasources/datasource"):
        ds_name = ds.get("caption") or ds.get("name") or ""
        if ds_name and ds.get("name") != "Parameters":
            datasources.append(ds_name)
        for col in ds.findall("column"):
            calc_el = col.find("calculation")
            if calc_el is None:
                continue
            formula = (calc_el.get("formula") or "").strip()
            if not formula:
                continue
            field_name = (col.get("caption") or col.get("name") or "").strip()
            key = (field_name, formula)
            if key not in seen_calcs:
                seen_calcs.add(key)
                calcs.append(
                    CalculatedField(
                        name=field_name,
                        formula=formula,
                        is_lod=bool(LOD_RE.search(formula)),
                    )
                )

    worksheets = tuple(
        w.get("name", "") for w in root.findall("./worksheets/worksheet") if w.get("name")
    )
    dashboards = tuple(
        d.get("name", "") for d in root.findall("./dashboards/dashboard") if d.get("name")
    )

    return WorkbookSummary(
        file_name=path.name,
        datasources=tuple(datasources),
        worksheets=worksheets,
        dashboards=dashboards,
        calculated_fields=tuple(calcs),
    )


def format_summary(summary: WorkbookSummary) -> str:
    """Render a concise human-readable report for a WorkbookSummary."""
    lines = [
        f"Workbook: {summary.file_name}",
        f"  Datasources ({len(summary.datasources)}): {', '.join(summary.datasources) or 'none'}",
        f"  Worksheets ({len(summary.worksheets)}): {', '.join(summary.worksheets) or 'none'}",
        f"  Dashboards ({len(summary.dashboards)}): {', '.join(summary.dashboards) or 'none'}",
    ]
    if summary.calculated_fields:
        lines.append(f"  Calculated fields ({len(summary.calculated_fields)}):")
        for cf in summary.calculated_fields:
            tag = " [LOD]" if cf.is_lod else ""
            lines.append(f"    - {cf.name}{tag}: {cf.formula}")
    return "\n".join(lines)


def main(argv: Sequence[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Inspect Tableau .twb/.twbx workbook XML metadata."
    )
    parser.add_argument("files", nargs="+", type=Path, help="Paths to .twb or .twbx files")
    args = parser.parse_args(argv)
    for wb_path in args.files:
        summary = inspect_workbook(wb_path)
        print(format_summary(summary))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
