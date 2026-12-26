import { useMemo, useState } from "react";
import "@/App.css";
import { Flame, RotateCcw, AlertTriangle, Download } from "lucide-react";
import { DEFAULTS, PRESETS, compute, warnings } from "./lib/tes";
import { downloadSummary } from "./lib/summary";
import { InputPanel } from "./components/InputPanel";
import { KpiGrid } from "./components/KpiGrid";
import { TankDiagram } from "./components/TankDiagram";
import { MaterialChart, DEFAULT_METRIC } from "./components/MaterialChart";
import { WorkedExample } from "./components/WorkedExample";
import { LearnSection } from "./components/LearnSection";
import { Assumptions } from "./components/Assumptions";

const Header = ({ onReset }) => (
  <header className="sticky top-0 z-40 backdrop-blur-xl bg-[#0B0D11]/85 border-b border-[#232B3B]">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
      <div className="flex items-center gap-3">
        <div className="tes-logo"><Flame size={18} /></div>
        <div>
          <div className="font-head font-black uppercase tracking-tight text-[#F4F5F8] leading-none">TES Simulator</div>
          <div className="text-[10px] font-mono text-[#5C657A] uppercase tracking-wider mt-1">Thermal energy storage · sizing tool</div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <a href="#learn" data-testid="nav-learn-link" className="tes-pill hidden sm:inline-flex">Learn</a>
        <button type="button" data-testid="reset-button" onClick={onReset} className="tes-pill"><RotateCcw size={12} /> Reset</button>
      </div>
    </div>
  </header>
);

const Presets = ({ onPick, active }) => (
  <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1" data-testid="preset-bar">
    {PRESETS.map((pr) => (
      <button key={pr.id} type="button" data-testid={`preset-${pr.id}`} onClick={() => onPick(pr)} className={`tes-preset ${active === pr.id ? "tes-preset-on" : ""}`}>
        <span className="text-[10px] font-mono uppercase text-[#5C657A]">{pr.tag}</span>
        <span className="text-sm text-[#F4F5F8] whitespace-nowrap">{pr.name}</span>
      </button>
    ))}
  </div>
);

export default function App() {
  const [p, setP] = useState(DEFAULTS);
  const [preset, setPreset] = useState(null);
  const [mode, setMode] = useState("charge");
  const [metric, setMetric] = useState(DEFAULT_METRIC);
  const reset = () => { setP(DEFAULTS); setPreset(null); setMode("charge"); setMetric(DEFAULT_METRIC); };
  const set = (k, v) => { setP((s) => ({ ...s, [k]: v })); setPreset(null); };
  const r = useMemo(() => compute(p), [p]);
  const warns = warnings(p);

  return (
    <div className="min-h-screen bg-[#0B0D11] text-[#F4F5F8] tes-grid-bg">
      <Header onReset={reset} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="space-y-3 tes-rise">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#FF6B00]">Interactive engineering model</p>
          <h1 className="font-head text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight uppercase leading-[0.95]">Store heat. <span className="text-[#FF6B00]">Size the tank.</span></h1>
          <p className="text-sm sm:text-base text-[#9BA3B5] max-w-2xl">Change the tank, material and temperatures and watch the stored energy, discharge time and heat loss update live. Everything runs in your browser.</p>
        </div>

        <Presets onPick={(pr) => { const { id, name, tag, ...vals } = pr; setP(vals); setPreset(id); }} active={preset} />

        {warns.length > 0 && (
          <div className="rounded-lg border border-[#F59E0B]/40 bg-[#F59E0B]/10 p-3 space-y-1" data-testid="input-warnings">
            {warns.map((w) => <div key={w} className="flex gap-2 text-xs text-[#F59E0B]"><AlertTriangle size={14} className="shrink-0" />{w}</div>)}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-4"><InputPanel p={p} set={set} /></div>
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <h3 className="tes-h3">Results · live</h3>
              <button type="button" data-testid="download-summary-button" onClick={() => downloadSummary(p, r)} className="tes-pill border-[#323D52]"><Download size={12} /> Download summary</button>
            </div>
            <KpiGrid r={r} p={p} />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <TankDiagram p={p} mode={mode} setMode={setMode} />
              <WorkedExample p={p} r={r} />
            </div>
            <MaterialChart p={p} metric={metric} setMetric={setMetric} />
          </div>
        </div>

        <LearnSection />
        <Assumptions />
      </main>
      <footer className="border-t border-[#232B3B] mt-10" data-testid="site-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <p className="text-sm text-[#9BA3B5]">Built by <span className="text-[#F4F5F8] font-semibold">Carlos Sibaja</span>, mechanical engineering student, learning thermal storage.</p>
          <p className="text-xs font-mono text-[#5C657A]">Static site · no backend · all math in the browser</p>
        </div>
      </footer>
    </div>
  );
}
