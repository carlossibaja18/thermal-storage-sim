import { Box, Weight, Flame, Zap, Clock, Layers, ThermometerSnowflake } from "lucide-react";
import { fmt } from "../lib/tes";

const Kpi = ({ id, icon: Icon, label, value, unit, sub, accent = "#F4F5F8", wide, full }) => (
  <div className={`tes-card tes-kpi p-4 ${wide ? "col-span-2" : ""} ${full ? "col-span-2 md:col-span-4" : ""}`} data-testid={`kpi-${id}`}>
    <div className="flex items-center gap-2 tes-h3 mb-3">
      <Icon size={14} style={{ color: accent }} />
      {label}
    </div>
    <div className="flex items-baseline gap-1.5 flex-wrap">
      <span className="text-2xl sm:text-3xl font-black font-mono tracking-tight" style={{ color: accent }} data-testid={`kpi-${id}-value`}>{value}</span>
      <span className="text-xs text-[#9BA3B5] font-mono">{unit}</span>
    </div>
    {sub && <div className="mt-1 text-xs text-[#5C657A] font-mono" data-testid={`kpi-${id}-sub`}>{sub}</div>}
  </div>
);

export const KpiGrid = ({ r, p }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-3" data-testid="kpi-grid">
    <Kpi id="energy" icon={Flame} label="Stored energy" value={fmt(r.energyKWh / 1000, 2)} unit="MWh" sub={`${fmt(r.energyKWh, 0)} kWh`} accent="#FF8800" wide />
    <Kpi id="usable" icon={Zap} label="Usable energy" value={fmt(r.usableKWh / 1000, 2)} unit="MWh" sub={`${fmt(r.usableKWh, 0)} kWh at η = ${p.efficiency}%`} accent="#10B981" wide />
    <Kpi id="volume" icon={Box} label="Tank volume" value={fmt(r.volume, 2)} unit="m³" />
    <Kpi id="mass" icon={Weight} label="Storage mass" value={fmt(r.mass / 1000, 1)} unit="t" sub={`${fmt(r.mass, 0)} kg`} />
    <Kpi id="duration" icon={Clock} label="Discharge time" value={fmt(r.durationH, 1)} unit="h" sub={`at ${fmt(p.power, 0)} kW${r.durationH >= 24 ? ` ≈ ${fmt(r.durationH / 24, 1)} days` : ""}`} />
    <Kpi id="density" icon={Layers} label="Energy density" value={fmt(r.density, 1)} unit="kWh/m³" />
    <Kpi id="heat-loss" icon={ThermometerSnowflake} label="Standing heat loss" value={fmt(r.lossKW, 2)} unit="kW" sub={`${fmt(r.lossKW * 24, 0)} kWh/day · ${r.energyKWh > 0 ? fmt((r.lossKW * 24 * 100) / r.energyKWh, 2) : "–"}%/day`} accent="#F59E0B" full />
  </div>
);
