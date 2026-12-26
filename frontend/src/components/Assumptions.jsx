const ITEMS = [
  "Lumped model: the whole tank is treated as one block that swings evenly between the hot and cold temperatures.",
  "Constant properties: density and specific heat are fixed textbook values and do not change with temperature.",
  "No detailed heat transfer simulation: no airflow pressure drop, particle-to-air heat transfer, thermocline movement or conduction through the walls.",
  "Heat loss uses a simple U × A × ΔT estimate with a 20 °C ambient and the average of hot and cold temperatures.",
  "Round-trip efficiency is one user-entered number that covers all charge and discharge losses.",
  "Only sensible heat is modelled; no phase change, no material limits enforced in the comparison chart.",
  "The tank diagram is illustrative, not a computed temperature profile.",
];

export const Assumptions = () => (
  <section className="tes-card p-5 sm:p-8" data-testid="assumptions-section">
    <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-[#F4F5F8] mb-4 font-head">06 / Assumptions & limitations</h2>
    <ul className="space-y-2.5">
      {ITEMS.map((t, i) => (
        <li key={i} className="flex gap-3 text-sm text-[#9BA3B5]">
          <span className="font-mono text-xs text-[#F59E0B] pt-0.5">{String(i + 1).padStart(2, "0")}</span>
          {t}
        </li>
      ))}
    </ul>
    <p className="mt-5 text-xs text-[#5C657A]">Good for learning and first-order sizing only. Real designs need detailed thermal and structural analysis.</p>
  </section>
);
