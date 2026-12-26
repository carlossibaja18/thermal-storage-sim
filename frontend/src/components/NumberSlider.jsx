import { useEffect, useState } from "react";
import { Slider } from "./ui/slider";

export const NumberSlider = ({ id, label, unit, value, min, max, step, onChange, disabled, hint }) => {
  const [text, setText] = useState(String(value));
  useEffect(() => setText(String(value)), [value]);

  const commit = (raw) => {
    const n = parseFloat(raw);
    if (Number.isNaN(n)) return setText(String(value));
    const c = Math.min(max, Math.max(min, n));
    onChange(c);
    setText(String(c));
  };

  return (
    <div className={`space-y-2.5 ${disabled ? "opacity-40" : ""}`} data-testid={`${id}-control`}>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={`${id}-input`} className="tes-label">{label}</label>
        <div className="flex items-center gap-1.5">
          <input
            id={`${id}-input`}
            data-testid={`${id}-input`}
            type="number"
            inputMode="decimal"
            className="tes-num"
            value={text}
            min={min}
            max={max}
            step={step}
            disabled={disabled}
            onChange={(e) => {
              setText(e.target.value);
              const n = parseFloat(e.target.value);
              if (!Number.isNaN(n) && n >= min && n <= max) onChange(n);
            }}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && commit(e.currentTarget.value)}
          />
          <span className="w-10 text-xs text-[#5C657A] font-mono">{unit}</span>
        </div>
      </div>
      <Slider
        data-testid={`${id}-slider`}
        value={[value]}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={([v]) => onChange(v)}
        className="tes-slider"
      />
      {hint && <p className="text-[11px] text-[#5C657A] font-mono" data-testid={`${id}-hint`}>{hint}</p>}
    </div>
  );
};
