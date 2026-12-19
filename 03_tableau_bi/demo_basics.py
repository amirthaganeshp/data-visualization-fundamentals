"""Demonstrate Row-Level vs Aggregate vs FIXED LOD calculations on dummy Tableau sample data."""

from __future__ import annotations

import csv
from collections import defaultdict
from pathlib import Path

DEMO_CSV = Path(__file__).resolve().parent / "demo_data" / "sales_sample.csv"


def compute_tableau_patterns(csv_path: Path = DEMO_CSV) -> dict[str, object]:
    """Compute row-level, aggregate, and {FIXED [Region] : SUM([Sales])} examples."""
    with csv_path.open("r", encoding="utf-8", newline="") as handle:
        rows = list(csv.DictReader(handle))

    # 1. Row-level margin per order (Tableau: [Profit] / [Sales])
    row_margins = [
        round(float(r["profit"]) / float(r["sales"]), 4)
        for r in rows
    ]

    # 2. Aggregate margin by region (Tableau: SUM([Profit]) / SUM([Sales]))
    reg_sales: dict[str, float] = defaultdict(float)
    reg_profit: dict[str, float] = defaultdict(float)
    for r in rows:
        reg_sales[r["region"]] += float(r["sales"])
        reg_profit[r["region"]] += float(r["profit"])

    agg_margins = {
        reg: round(reg_profit[reg] / reg_sales[reg], 4)
        for reg in sorted(reg_sales)
    }

    # 3. { FIXED [Region] : SUM([Sales]) } share of region per category row
    fixed_shares = [
        {
            "order_id": r["order_id"],
            "region": r["region"],
            "category": r["category"],
            "pct_of_region_sales": round(float(r["sales"]) / reg_sales[r["region"]], 4),
        }
        for r in rows
    ]

    return {
        "naive_avg_of_row_margins": round(sum(row_margins) / len(row_margins), 4),
        "region_aggregate_margins": agg_margins,
        "region_fixed_totals": dict(sorted(reg_sales.items())),
        "pct_of_region_sales": fixed_shares,
    }


def main() -> int:
    result = compute_tableau_patterns()
    print("1. AVG([Profit]/[Sales]) (Row-level pitfall):", result["naive_avg_of_row_margins"])
    print("2. SUM([Profit])/SUM([Sales]) by Region:", result["region_aggregate_margins"])
    print("3. { FIXED [Region] : SUM([Sales]) }:", result["region_fixed_totals"])
    print("4. Category Share of Region Total:")
    for item in result["pct_of_region_sales"]:  # type: ignore[attr-defined]
        print(" ", item)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
