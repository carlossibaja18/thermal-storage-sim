import { INSULATION, fmt } from "./tes";

export function buildSummary(p, r) {
  const L = (k, v) => `  ${k.padEnd(26)} ${v}`;
  return [
    "THERMAL ENERGY STORAGE SIMULATOR - SUMMARY",
    `Generated: ${new Date().toLocaleString()}`,
    "",
    "INPUTS",
    L("Material", r.m.name),
    L("Density", `${r.m.rho} kg/m3`),
    L("Specific heat (cp)", `${r.m.cp} J/kg.K`),
    L("Tank diameter", `${p.diameter} m`),
    L("Tank height", `${p.height} m`),
    L("Void fraction", r.m.solid ? `${p.voidFraction}` : "N/A (liquid)"),
    L("Hot temperature", `${p.tHot} C`),
    L("Cold temperature", `${p.tCold} C`),
    L("Insulation", `${INSULATION[p.insulation].label} (U = ${r.u} W/m2.K)`),
    L("Usable fraction", `${p.efficiency}% (round-trip efficiency)`),
    L("Discharge power", `${fmt(p.power, 0)} kW`),
    "",
    "RESULTS",
    L("Tank volume", `${fmt(r.volume, 2)} m3`),
    L("Storage mass", `${fmt(r.mass, 0)} kg (${fmt(r.mass / 1000, 1)} t)`),
    L("Stored thermal energy", `${fmt(r.energyKWh, 0)} kWh (${fmt(r.energyKWh / 1000, 2)} MWh)`),
    L("Usable energy", `${fmt(r.usableKWh, 0)} kWh (${fmt(r.usableKWh / 1000, 2)} MWh)`),
    L("Discharge duration", `${fmt(r.durationH, 2)} h`),
    L("Energy density", `${fmt(r.density, 1)} kWh/m3`),
    L("Standing heat loss", `${fmt(r.lossKW, 2)} kW`),
    L("Surface area", `${fmt(r.area, 2)} m2`),
    "",
    "Model: lumped, constant textbook properties, no detailed heat transfer simulation.",
    "Built by Carlos Sibaja, mechanical engineering student, learning thermal storage.",
    "",
  ].join("\n");
}

export function downloadSummary(p, r) {
  const blob = new Blob([buildSummary(p, r)], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `tes-summary-${p.material}.txt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
