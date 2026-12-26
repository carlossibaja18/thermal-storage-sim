import { ArrowDown, ArrowUp } from "lucide-react";

const W = 320, H = 380, PAD_X = 70, PAD_Y = 50;

const Flow = ({ x, y1, y2, mode, delay }) => (
  <line x1={x} y1={y1} x2={x} y2={y2} className={`tes-flow ${mode}`} style={{ animationDelay: `${delay}s` }} markerEnd="url(#arrow)" />
);

export const TankDiagram = ({ p, mode, setMode }) => {
  const maxW = W - PAD_X * 2, maxH = H - PAD_Y * 2;
  const ratio = p.diameter / p.height;
  let tw = maxW, th = maxW / ratio;
  if (th > maxH) { th = maxH; tw = maxH * ratio; }
  tw = Math.max(tw, 40);
  const x = (W - tw) / 2, y = (H - th) / 2;
  const charging = mode === "charge";
  const cols = [0.25, 0.5, 0.75].map((f) => x + tw * f);
  const flowDir = charging ? "down" : "up";
  const f = p.material === "water" || p.material === "molten_salt" ? "fluid" : "air";
  const F = f.toUpperCase();

  return (
    <section className="tes-card p-5 flex flex-col" data-testid="tank-diagram">
      <div className="flex items-center justify-between gap-3 mb-3">
        <h3 className="tes-h3">02 / Tank state</h3>
        <div className="flex gap-1 p-1 rounded-full bg-[#0B0D11] border border-[#232B3B]">
          {[["charge", "Charge", ArrowDown], ["discharge", "Discharge", ArrowUp]].map(([k, l, I]) => (
            <button key={k} type="button" data-testid={`mode-${k}`} onClick={() => setMode(k)} className={`tes-pill ${mode === k ? "tes-pill-on" : ""}`}>
              <I size={12} /> {l}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox={`0 0 ${W} ${H}`} className="w-full max-h-[420px]" role="img" aria-label="Thermal storage tank diagram">
        <defs>
          <linearGradient id="thermal" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FF3D00" />
            <stop offset="30%" stopColor="#FF8800" />
            <stop offset="55%" stopColor="#FFB703" stopOpacity="0.85" />
            <stop offset="80%" stopColor="#00B4D8" />
            <stop offset="100%" stopColor="#0077B6" />
          </linearGradient>
          <pattern id="bed" width="10" height="10" patternUnits="userSpaceOnUse">
            <circle cx="5" cy="5" r="3" fill="rgba(0,0,0,0.25)" />
          </pattern>
          <marker id="arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 z" fill="#F4F5F8" />
          </marker>
        </defs>

        <rect x={x - 7} y={y - 7} width={tw + 14} height={th + 14} rx="12" fill="none" stroke="#323D52" strokeWidth={p.insulation === "excellent" ? 7 : p.insulation === "good" ? 4 : 1.5} strokeDasharray={p.insulation === "poor" ? "4 4" : "none"} />
        <rect x={x} y={y} width={tw} height={th} rx="6" fill="url(#thermal)" className="tes-fill" />
        {p.material in { basalt: 1, sand: 1, concrete: 1 } && <rect x={x} y={y} width={tw} height={th} rx="6" fill="url(#bed)" />}

        <g data-testid={`airflow-${flowDir}`}>
          {cols.map((cx, i) =>
            charging
              ? <Flow key={i} x={cx} y1={y + 12} y2={y + th - 12} mode="down" delay={i * 0.3} />
              : <Flow key={i} x={cx} y1={y + th - 12} y2={y + 12} mode="up" delay={i * 0.3} />
          )}
        </g>

        <line x1={W / 2} y1={y - 8} x2={W / 2} y2={14} stroke="#FF6B00" strokeWidth="5" />
        <line x1={W / 2} y1={y + th + 8} x2={W / 2} y2={H - 14} stroke="#00B4D8" strokeWidth="5" />
        <text x={W / 2 + 10} y={24} className="tes-svg-t" fill="#FF8800">{charging ? `HOT ${F} IN` : `HOT ${F} OUT`}</text>
        <text x={W / 2 + 10} y={H - 16} className="tes-svg-t" fill="#00B4D8">{charging ? `COOL ${F} OUT` : `COLD ${F} IN`}</text>

        <text x={x - 14} y={y + 14} textAnchor="end" className="tes-svg-v" fill="#FF8800" data-testid="tank-hot-label">{p.tHot}°C</text>
        <text x={x - 14} y={y + th / 2 + 4} textAnchor="end" className="tes-svg-v" fill="#FFB703">{Math.round((p.tHot + p.tCold) / 2)}°C</text>
        <text x={x - 14} y={y + th - 6} textAnchor="end" className="tes-svg-v" fill="#00B4D8" data-testid="tank-cold-label">{p.tCold}°C</text>
        <text x={x + tw + 14} y={y + th / 2} className="tes-svg-t" fill="#9BA3B5">H {p.height} m</text>
        <text x={x + tw + 14} y={y + th / 2 + 14} className="tes-svg-t" fill="#9BA3B5">Ø {p.diameter} m</text>
      </svg>

      <p className="mt-3 text-xs text-[#9BA3B5] leading-relaxed" data-testid="mode-description">
        {charging
          ? `Charging: hot ${f} enters at the top and flows down, heating the ${f === "air" ? "material" : "tank"}. The hot zone grows downward.`
          : `Discharging: cold ${f} enters at the bottom and flows up, picking up heat. Hot ${f} leaves at the top.`}
      </p>
    </section>
  );
};
