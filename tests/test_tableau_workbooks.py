from pathlib import Path

import pytest
from inspect_twb import inspect_workbook, main

REPO_ROOT = Path(__file__).resolve().parent.parent
WORKBOOKS_DIR = REPO_ROOT / "03_tableau_bi" / "workbooks"


def test_all_packaged_workbooks_parse_cleanly():
    twbx_files = sorted(WORKBOOKS_DIR.glob("*.twbx"))
    assert len(twbx_files) == 3

    summaries = {p.name: inspect_workbook(p) for p in twbx_files}

    wb1 = summaries["01_superstore_forecast_and_maps.twbx"]
    assert "Orders (Sample - Superstore)" in wb1.datasources
    assert "Lollipop_chart" in wb1.worksheets
    assert "Binder_Sales_forecast" in wb1.worksheets

    wb2 = summaries["02_fdic_bank_ratios_geospatial.twbx"]
    assert "20090331_Performance and Condition Ratios" in wb2.datasources
    assert set(wb2.worksheets) == {"Bar chart", "Symbol map", "Tree map"}

    wb3 = summaries["03_superstore_lod_and_table_calcs.twbx"]
    assert "Sample - Superstore" in wb3.datasources
    assert len(wb3.worksheets) == 7
    lod_fields = [cf for cf in wb3.calculated_fields if cf.is_lod]
    assert any("CategoryQuantity" == cf.name and "FIXED" in cf.formula for cf in lod_fields)
    assert any("RANK(SUM([Profit]))" in cf.formula for cf in wb3.calculated_fields)


def test_cli_inspects_all_workbooks(capsys: pytest.CaptureFixture[str]):
    paths = [str(p) for p in sorted(WORKBOOKS_DIR.glob("*.twbx"))]
    rc = main(paths)
    assert rc == 0
    out = capsys.readouterr().out
    assert "CategoryQuantity [LOD]" in out


def test_basics_demo_computes_row_agg_and_fixed_lod():
    import importlib.util

    demo_path = REPO_ROOT / "03_tableau_bi" / "demo_basics.py"
    spec = importlib.util.spec_from_file_location("demo_basics", demo_path)
    assert spec and spec.loader
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)

    res = mod.compute_tableau_patterns()
    assert res["region_fixed_totals"] == {"East": 1600.0, "West": 1400.0}
    assert res["region_aggregate_margins"] == {"East": 0.15, "West": 0.1571}
