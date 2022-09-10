# Tableau Prep & Data Modeling

## Data Preparation Checklist
1. **Clean at the earliest step:** Trim whitespace, standardize case, split composite IDs, and parse date strings cleanly in Tableau Prep (`.tfl`) before generating `.hyper` extracts.
2. **Relationships (Logical Layer) vs Physical Joins:**
   - Prefer **Relationships** when combining fact tables at different granularities (e.g., `Orders` vs `Returns` or `Targets`) to avoid row duplication before aggregation.
   - Use **Physical Joins** when row-level filtering or custom SQL requires flattening tables into a single table extract.
3. **Extracts (`.hyper`) vs Live Connections:**
   - Use scheduled `.hyper` extracts for wide analytical tables or CSV/Excel sources; hide unused columns and aggregate extracts to visible dimensions when dashboard latency matters.
