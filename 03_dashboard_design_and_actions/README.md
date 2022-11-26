# Dashboard Design, Visual Encoding, and Interactivity

## Chart Selection Patterns (Demonstrated in `workbooks/`)
- **Lollipop Chart** (`01_superstore_forecast_and_maps.twbx`): Dual-axis synchronized bar + circle for clean ranking without heavy visual clutter.
- **Filled & Symbol Maps** (`01_superstore_forecast_and_maps.twbx`, `02_fdic_bank_ratios_geospatial.twbx`): Choropleth region shading vs proportional-symbol circles for state/branch comparisons.
- **Treemap** (`02_fdic_bank_ratios_geospatial.twbx`): Part-to-whole hierarchical sizing + color encoding for bank performance ratios.
- **Exponential Smoothing Forecast** (`01_superstore_forecast_and_maps.twbx`): Built-in time-series trend & prediction intervals for binder sales.

## Interactivity Best Practices
- **Parameters + Dynamic Measures:** Let viewers switch between `Sales`, `Profit`, and `Margin %` or adjust Top-N cutoffs.
- **Dashboard Actions:** Pair *Filter* actions (drill from Region map -> Sub-Category table) with *Highlight* actions instead of cramming 6+ charts onto one unlinked canvas.
- **Layout:** Keep KPI summary cards across the top, primary trend/map in the upper-left F-pattern anchor, and detail tables below.
