import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, CartesianGrid } from "recharts";
import { MATERIALS, compute, fmt } from "../lib/tes";

const METRICS = {
  energy: { label: "Stored energy", unit: "MWh", get: (r) => r.energyKWh / 1000 },
  duration: { label: "Discharge time", unit: "h", get: (r) => r.durationH },
  density: { label: "Energy density", unit: "kWh/m³", get: (r) => r.density },
};

export const MaterialChart = ({ p }) => {
  const [metric, setMetric] = useState("energy");
  const M = METRICS[metric];
  const data = Object.keys(MATERIALS).map((k) => ({ key: k, name: MATERIALS[k].name, value: M.get(compute(p, k)) }));

  return (
    <section className="tes-card p-5" data-testid="material-chart">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <h3 className="tes-h3">03 / Material comparison</h3>
        <div className="flex flex-wrap gap-1 p-1 rounded-2xl bg-[#0B0D11] border border-[#232B3B]">
          {Object.entries(METRICS).map(([k, m]) => (
            <button key={k} type="button" data-testid={`chart-metric-${k}`} onClick={() => setMetric(k)} className={`tes-pill ${metric === k ? "tes-pill-on" : ""}`}>{m.label}</button>
          ))}
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#232B3B" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" tick={{ fill: "#9BA3B5", fontSize: 11 }} axisLine={{ stroke: "#323D52" }} tickLine={false} interval={0} />
            <YAxis tick={{ fill: "#5C657A", fontSize: 11, fontFamily: "JetBrains Mono" }} axisLine={false} tickLine={false} width={56} tickFormatter={(v) => fmt(v, v < 10 ? 1 : 0)} />
            <Tooltip
              cursor={{ fill: "rgba(255,107,0,0.06)" }}
              contentStyle={{ background: "#11151D", border: "1px solid #323D52", borderRadius: 8, fontFamily: "JetBrains Mono", fontSize: 12 }}
              labelStyle={{ color: "#F4F5F8" }}
              formatter={(v) => [`${fmt(v, 2)} ${M.unit}`, M.label]}
            />
            <Bar dataKey="value" radius={[4, 4, 0, 0]} isAnimationActive>
              {data.map((d) => <Cell key={d.key} fill={d.key === p.material ? "#FF6B00" : "#323D52"} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-3 text-xs text-[#5C657A]">Same tank size, temperatures, void fraction (solids only), power and efficiency. Selected material in orange. Temperature limits of each material are ignored here.</p>
    </section>
  );
};
