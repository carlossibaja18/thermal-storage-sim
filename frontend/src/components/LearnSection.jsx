import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const TOPICS = [
  ["what", "What is thermal energy storage?", "It is a way to save heat for later. You heat up a big mass of material when energy is cheap or plentiful (for example sunny or windy hours), keep it warm in an insulated tank, and pull the heat back out when you need it for buildings, industrial processes or even making electricity."],
  ["sensible", "Sensible heat", "Sensible heat is heat you can 'sense' as a temperature change. The material stays solid or liquid and just gets hotter. How much heat it holds depends on how much material you have (mass), how good it is at holding heat (specific heat, cp) and how much you raise its temperature (ΔT)."],
  ["packed", "Packed bed", "A packed bed is a tank filled with rocks, gravel or sand. Air (or another fluid) is blown through the gaps between the particles. The huge contact area lets heat move quickly between the air and the solid, and rocks are cheap and handle very high temperatures."],
  ["void", "Void fraction (ε)", "Void fraction is the share of the tank that is empty space between particles. An ε of 0.35 means 35% is air gaps and 65% is solid. Only the solid stores meaningful heat, so a higher void fraction means less mass and less energy, but easier airflow. Liquids fill the whole tank, so ε does not apply to water or molten salt."],
  ["strat", "Stratification", "Hot fluid is lighter and rises, cold fluid sinks. A good storage tank keeps a hot layer on top and a cold layer at the bottom with a thin transition zone in between, called the thermocline. Keeping layers separated means you get hot output for longer instead of a lukewarm mix."],
  ["insul", "Insulation", "Insulation slows the heat leaking from the hot tank to the cooler surroundings. This tool uses a U-value (W/m²K): heat loss = U × surface area × (average tank temperature − 20 °C ambient). Lower U means better insulation and less energy lost each day."],
  ["charge", "Charge vs discharge", "Charging: hot air comes in at the top and flows down, heating the material layer by layer. Discharging: the flow reverses. Cold air enters at the bottom, warms up as it rises through the hot material, and leaves the top hot, ready to use. Round-trip efficiency covers the losses of putting heat in and getting it back out."],
  ["formula", "The formula Q = m · cp · ΔT", "Q is the heat stored in joules, m is mass in kg, cp is the specific heat in J/kg·K, and ΔT is the temperature swing between hot and cold in kelvin (a 1 °C change is the same as 1 K). Divide joules by 3,600,000 to get kWh. The worked example above shows every step with your current inputs."],
];

export const LearnSection = () => (
  <section id="learn" className="tes-card p-5 sm:p-8" data-testid="learn-section">
    <h2 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-[#F4F5F8] mb-1 font-head">05 / Learn the basics</h2>
    <p className="text-sm text-[#9BA3B5] mb-5">Plain-English notes on the ideas behind this simulator.</p>
    <Accordion type="multiple" defaultValue={["what"]} className="divide-y divide-[#232B3B]">
      {TOPICS.map(([k, t, body]) => (
        <AccordionItem key={k} value={k} className="border-0">
          <AccordionTrigger data-testid={`learn-${k}-trigger`} className="text-left text-[#F4F5F8] hover:text-[#FF8800] hover:no-underline">{t}</AccordionTrigger>
          <AccordionContent className="text-sm text-[#9BA3B5] leading-relaxed max-w-3xl">{body}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  </section>
);
