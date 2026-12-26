import { NumberSlider } from "./NumberSlider";
import { MATERIALS, INSULATION } from "../lib/tes";

const Segmented = ({ id, options, value, onChange }) => (
  <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0,1fr))` }}>
    {options.map(([k, label, sub]) => (
      <button
        key={k}
        type="button"
        data-testid={`${id}-${k}`}
        onClick={() => onChange(k)}
        className={`tes-seg ${value === k ? "tes-seg-on" : ""}`}
      >
        <span>{label}</span>
        {sub && <span className="block text-[10px] opacity-70 font-mono">{sub}</span>}
      </button>
    ))}
  </div>
);

export const InputPanel = ({ p, set }) => {
  const m = MATERIALS[p.material];
  return (
    <section className="tes-card p-5 space-y-6" data-testid="input-panel">
      <h3 className="tes-h3">01 / Inputs</h3>
      <NumberSlider id="diameter" label="Tank diameter" unit="m" value={p.diameter} min={0.2} max={25} step={0.1} onChange={(v) => set("diameter", v)} />
      <NumberSlider id="height" label="Tank height" unit="m" value={p.height} min={0.5} max={30} step={0.1} onChange={(v) => set("height", v)} />

      <div className="space-y-2.5">
        <span className="tes-label">Storage material</span>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 gap-1.5">
          {Object.entries(MATERIALS).map(([k, mat]) => (
            <button key={k} type="button" data-testid={`material-${k}`} onClick={() => set("material", k)} className={`tes-seg text-left ${p.material === k ? "tes-seg-on" : ""}`}>
              <span>{mat.name}</span>
              <span className="block text-[10px] opacity-70 font-mono">{mat.solid ? "packed bed" : "liquid"}</span>
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-2 font-mono text-xs" data-testid="material-properties">
          <div className="tes-prop"><span>ρ density</span><b data-testid="prop-density">{m.rho} kg/m³</b></div>
          <div className="tes-prop"><span>cp specific heat</span><b data-testid="prop-cp">{m.cp} J/kg·K</b></div>
        </div>
        <p className="text-[11px] text-[#5C657A]">Approximate textbook values at room temperature; real properties vary with grade and temperature.</p>
      </div>

      <NumberSlider id="t-hot" label="Hot temperature" unit="°C" value={p.tHot} min={0} max={1000} step={1} onChange={(v) => set("tHot", v)} />
      <NumberSlider id="t-cold" label="Cold temperature" unit="°C" value={p.tCold} min={0} max={1000} step={1} onChange={(v) => set("tCold", v)} />
      <NumberSlider
        id="void-fraction" label="Void fraction ε" unit="" value={p.voidFraction} min={0.1} max={0.6} step={0.01}
        onChange={(v) => set("voidFraction", v)} disabled={!m.solid}
        hint={m.solid ? `${Math.round((1 - p.voidFraction) * 100)}% of the tank is solid material` : "Not used for liquids, the tank is 100% fluid"}
      />

      <div className="space-y-2.5">
        <span className="tes-label">Insulation quality</span>
        <Segmented id="insulation" value={p.insulation} onChange={(v) => set("insulation", v)}
          options={Object.entries(INSULATION).map(([k, i]) => [k, i.label, `U=${i.u} W/m²K`])} />
      </div>

      <NumberSlider id="power" label="Discharge power" unit="kW" value={p.power} min={1} max={50000} step={1} onChange={(v) => set("power", v)} />
      <NumberSlider id="efficiency" label="Round-trip efficiency" unit="%" value={p.efficiency} min={10} max={100} step={1} onChange={(v) => set("efficiency", v)} />
    </section>
  );
};
