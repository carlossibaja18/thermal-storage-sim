import { fmt } from "../lib/tes";

const Step = ({ n, title, children }) => (
  <div className="flex gap-3">
    <span className="font-mono text-xs text-[#FF6B00] pt-0.5">{n}</span>
    <div className="space-y-1 min-w-0">
      <div className="text-sm text-[#F4F5F8]">{title}</div>
      <div className="tes-eq">{children}</div>
    </div>
  </div>
);

export const WorkedExample = ({ p, r }) => (
  <section className="tes-card p-5 space-y-4" data-testid="worked-example">
    <h3 className="tes-h3">04 / Worked example · Q = m · cp · ΔT</h3>
    <Step n="01" title="Tank volume">V = π/4 · D² · H = π/4 · {p.diameter}² · {p.height} = {fmt(r.volume, 2)} m³</Step>
    <Step n="02" title="Storage mass">
      m = ρ · V{r.m.solid ? " · (1 − ε)" : ""} = {r.m.rho} · {fmt(r.volume, 2)}{r.m.solid ? ` · ${fmt(r.solidFraction, 2)}` : ""} = {fmt(r.mass, 0)} kg
    </Step>
    <Step n="03" title="Temperature swing">ΔT = {p.tHot} − {p.tCold} = {r.dT} K</Step>
    <Step n="04" title="Stored heat">
      Q = {fmt(r.mass, 0)} · {r.m.cp} · {r.dT} = {r.energyJ.toExponential(3)} J
    </Step>
    <Step n="05" title="Convert to kWh (÷ 3.6 × 10⁶)">
      Q = {fmt(r.energyKWh, 0)} kWh = {fmt(r.energyKWh / 1000, 2)} MWh
    </Step>
    <Step n="06" title="Usable and duration">
      {fmt(r.energyKWh, 0)} · {p.efficiency}% = {fmt(r.usableKWh, 0)} kWh ÷ {fmt(p.power, 0)} kW = {fmt(r.durationH, 2)} h
    </Step>
    <Step n="07" title="Standing loss">
      U · A · (T̄ − 20) = {r.u} · {fmt(r.area, 1)} · {fmt(r.tMean - 20, 0)} = {fmt(r.lossKW, 2)} kW
    </Step>
  </section>
);
