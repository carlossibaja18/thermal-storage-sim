# Thermal Energy Storage Simulator — PRD
## Original problem
Single-page, static, browser-only TES simulator for Carlos Sibaja's ME portfolio (no login/DB/backend/AI). Inputs: diameter, height, material (basalt/sand/concrete/water/molten salt), hot/cold temp, void fraction, insulation, discharge power, efficiency. Live outputs, material comparison chart, tank diagram with gradient + charge/discharge airflow animation, Learn section, worked Q = m·cp·ΔT example, assumptions, footer.
## User choices
- Void fraction only for solids (disabled for liquids)
- Heat loss = U × A × (T_mean − 20 °C); U poor 1.5 / good 0.45 / excellent 0.15 W/m²K
- Preset example tanks
## Implemented (Dec 2026)
- React-only app: lib/tes.js (model), InputPanel, NumberSlider, KpiGrid, TankDiagram, MaterialChart (recharts), WorkedExample, LearnSection, Assumptions
- 5 presets, warnings (hot<=cold, water>100 °C, salt <240 °C), reset, mobile layout
- Tested: 100% frontend pass (iteration_1)
## Backlog
- P1: chart axis contrast, reset also resets mode/chart metric
- P2: CSV/summary export, unit toggle (°F / BTU), thermocline animation, GitHub Pages deploy guide
