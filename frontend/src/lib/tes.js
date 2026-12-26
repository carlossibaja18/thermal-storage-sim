export const AMBIENT_C = 20;

export const MATERIALS = {
  basalt: { name: "Basalt rock", rho: 3000, cp: 790, solid: true, maxT: 1000 },
  sand: { name: "Sand", rho: 1600, cp: 830, solid: true, maxT: 1000 },
  concrete: { name: "Concrete", rho: 2400, cp: 880, solid: true, maxT: 500 },
  water: { name: "Water", rho: 1000, cp: 4180, solid: false, maxT: 100 },
  molten_salt: { name: "Molten salt", rho: 1800, cp: 1500, solid: false, minT: 240, maxT: 565 },
};

export const INSULATION = {
  poor: { label: "Poor", u: 1.5 },
  good: { label: "Good", u: 0.45 },
  excellent: { label: "Excellent", u: 0.15 },
};

export const DEFAULTS = {
  diameter: 4, height: 6, material: "sand", tHot: 500, tCold: 100,
  voidFraction: 0.35, insulation: "good", power: 200, efficiency: 85,
};

export const PRESETS = [
  { id: "home-water", name: "Home hot-water tank", tag: "Residential", diameter: 0.6, height: 1.5, material: "water", tHot: 65, tCold: 25, voidFraction: 0.35, insulation: "good", power: 3, efficiency: 90 },
  { id: "district-water", name: "District heating buffer", tag: "Municipal", diameter: 4, height: 8, material: "water", tHot: 90, tCold: 45, voidFraction: 0.35, insulation: "good", power: 300, efficiency: 94 },
  { id: "sand-battery", name: "Sand battery", tag: "Grid-scale", diameter: 4, height: 7, material: "sand", tHot: 500, tCold: 100, voidFraction: 0.35, insulation: "excellent", power: 100, efficiency: 85 },
  { id: "basalt-bed", name: "Basalt packed bed", tag: "Industrial", diameter: 6, height: 10, material: "basalt", tHot: 550, tCold: 120, voidFraction: 0.38, insulation: "excellent", power: 1500, efficiency: 86 },
  { id: "csp-salt", name: "Molten salt (CSP)", tag: "Solar", diameter: 12, height: 14, material: "molten_salt", tHot: 565, tCold: 290, voidFraction: 0.35, insulation: "excellent", power: 12000, efficiency: 92 },
];

export function compute(p, materialKey = p.material) {
  const m = MATERIALS[materialKey];
  const r = p.diameter / 2;
  const volume = Math.PI * r * r * p.height;
  const solidFraction = m.solid ? 1 - p.voidFraction : 1;
  const mass = m.rho * volume * solidFraction;
  const dT = Math.max(p.tHot - p.tCold, 0);
  const energyJ = mass * m.cp * dT;
  const energyKWh = energyJ / 3.6e6;
  const usableKWh = energyKWh * (p.efficiency / 100);
  const durationH = p.power > 0 ? usableKWh / p.power : 0;
  const density = volume > 0 ? energyKWh / volume : 0;
  const area = Math.PI * p.diameter * p.height + 2 * Math.PI * r * r;
  const u = INSULATION[p.insulation].u;
  const tMean = (p.tHot + p.tCold) / 2;
  const lossKW = Math.max((u * area * (tMean - AMBIENT_C)) / 1000, 0);
  return { m, volume, solidFraction, mass, dT, energyJ, energyKWh, usableKWh, durationH, density, area, u, tMean, lossKW };
}

export function warnings(p) {
  const m = MATERIALS[p.material];
  const w = [];
  if (p.tHot <= p.tCold) w.push("Hot temperature must be above cold temperature, so stored energy is zero.");
  if (m.maxT && p.tHot > m.maxT) w.push(`${m.name} above ~${m.maxT} °C is beyond its typical working range${p.material === "water" ? " (it would boil unless pressurised)" : ""}.`);
  if (m.minT && p.tCold < m.minT) w.push(`${m.name} starts to freeze around ${m.minT - 20}–${m.minT} °C; real plants keep the cold tank above ~${m.minT} °C.`);
  return w;
}

export const fmt = (n, d = 1) =>
  Number.isFinite(n) ? n.toLocaleString("en-US", { maximumFractionDigits: d, minimumFractionDigits: d }) : "–";
