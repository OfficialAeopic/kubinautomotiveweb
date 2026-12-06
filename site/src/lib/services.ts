/**
 * The eight services on the live site, in the shop's own words.
 * `items` are the line items listed on each live service page.
 * `signs` are plain-language things a driver notices, taken from the same copy.
 * No tire work: Kubin does not do it. Do not add it.
 */
export type Service = {
  slug: string;
  no: string;
  name: string;
  short: string;
  headline: string;
  lede: string;
  body: string[];
  items: string[];
  signs: string[];
  aside: string;
  image: string;
  alt: string;
  layout: "left" | "right" | "band";
};

export const SERVICES: Service[] = [
  {
    slug: "oil-change",
    no: "01",
    name: "Oil Change & Lube",
    short: "Conventional, synthetic blend or full synthetic",
    headline: "The best thing you can do for your engine",
    lede: "Regular oil changes extend engine life more than any other single service. We do them right, every time, at a fair price.",
    body: [
      "We use quality conventional, synthetic blend, or full synthetic oil based on your vehicle's requirements and your driving habits.",
      "We do not rush it and we do not cut corners. Your engine depends on this service more than any other.",
    ],
    items: [
      "Conventional, synthetic blend, or full synthetic",
      "Oil filter replacement every service",
      "Multi-point visual inspection included",
      "All fluid levels checked and topped off",
      "Reminder sticker placed for next interval",
    ],
    signs: ["The reminder sticker date has passed", "You are not sure when it was last done", "A long drive is coming up"],
    aside: "We do not rush it and we do not cut corners.",
    image: "/shop/service-oil-change.jpg",
    alt: "Fresh oil being poured into an engine during an oil change",
    layout: "right",
  },
  {
    slug: "brakes",
    no: "02",
    name: "Brake Service",
    short: "Pads, rotors, calipers, fluid, ABS",
    headline: "Straight answers on your brakes",
    lede: "We inspect every component and tell you exactly what needs attention now and what can wait. No pressure, no upselling.",
    body: [
      "Your brakes are non-negotiable. We inspect every component of the braking system and give you a straight answer on what needs replacing and what can wait.",
      "We do not guess. We inspect first and show you what we find before any work begins.",
    ],
    items: [
      "Brake pad inspection and replacement",
      "Rotor resurfacing or replacement",
      "Brake caliper service",
      "Brake fluid flush and bleed",
      "ABS system diagnostics",
      "Brake line inspection",
    ],
    signs: ["A squeal or a grinding sound when you stop", "The pedal feels different than it used to", "A brake or ABS warning light"],
    aside: "We inspect first and show you what we find before any work begins.",
    image: "/shop/brakes.jpg",
    alt: "A front disc brake with the wheel removed, rotor and caliper visible",
    layout: "left",
  },
  {
    slug: "engine",
    no: "03",
    name: "Engine Diagnostics & Repair",
    short: "Check engine light, timing, fuel system",
    headline: "We find the root cause, not just the code",
    lede: "A code reader tells you where to look. Our technicians figure out why, so the repair actually sticks.",
    body: [
      "Whether your check engine light just came on or your vehicle has lost power and you need answers, our diagnostic process goes beyond reading codes.",
      "We run full computer diagnostics and explain what it actually means. No jargon, no pressure.",
    ],
    items: [
      "OBD-II diagnostic code scanning",
      "Live data analysis and drivability testing",
      "Timing belt and chain service",
      "Head gasket and valve cover work",
      "Fuel system diagnostics and repair",
      "Engine mounts and accessory belts",
    ],
    signs: ["The check engine light came on", "The vehicle has lost power", "It runs rough or sounds different"],
    aside: "No jargon, no pressure.",
    image: "/shop/engine-diagnostics.jpg",
    alt: "A gloved hand working in an engine bay under a work light",
    layout: "band",
  },
  {
    slug: "ac-heating",
    no: "04",
    name: "A/C & Heating",
    short: "Recharge, compressor, heater core",
    headline: "Stay comfortable in every season",
    lede: "Texas heat is no joke. We diagnose and repair every component of your vehicle's climate control system, from a simple refrigerant recharge to a full compressor or heater core replacement.",
    body: [
      "We service all vehicle types. Whether you drive a domestic truck, a Japanese import, or a European sedan, our technicians understand the climate control systems in the vehicles Bryan and Brazos Valley drivers actually drive.",
      "Heat and defrost matter too. If the heat takes a long time to warm up, or the windshield is slow to clear, give us a call and we will explain what we find.",
    ],
    items: [
      "A/C performance testing and leak detection",
      "Refrigerant recharge (R-134a / R-1234yf)",
      "Compressor replacement and repair",
      "Heater core service",
      "Blend door and actuator repair",
      "Cabin air filter replacement",
    ],
    signs: ["Air blows warm when you want cold", "Heat takes a long time to warm up, or never does", "The windshield is slow to clear on defrost"],
    aside: "Do not wait until summer to find out your A/C is not working.",
    image: "/shop/car-ac-climate-panel.jpg",
    alt: "A car dashboard climate control panel",
    layout: "right",
  },
  {
    slug: "transmission",
    no: "05",
    name: "Transmission Service",
    short: "Fluid, filter, diagnostics, clutch",
    headline: "Keep it shifting smooth",
    lede: "Transmission problems that get ignored turn into transmission replacements. Catch issues early with a proper service and honest diagnosis.",
    body: [
      "Slipping gears, hard shifts, or a transmission warning light all point to a system that needs attention. We service both automatic and manual transmissions and give you a clear picture of what it needs.",
    ],
    items: [
      "Transmission fluid flush and filter replacement",
      "Diagnostic code scanning and live data review",
      "Clutch inspection and replacement",
      "Manual transmission service",
      "Shift solenoid and valve body inspection",
      "Differential and transfer case service",
    ],
    signs: ["Gears slip", "Shifts feel hard", "A transmission warning light"],
    aside: "We help you catch issues early, before they become expensive emergencies.",
    image: "/shop/transmission-service.jpg",
    alt: "An automatic transmission gear selector",
    layout: "left",
  },
  {
    slug: "suspension",
    no: "06",
    name: "Suspension & Steering",
    short: "Shocks, struts, tie rods, ball joints",
    headline: "If it pulls, bounces, or wanders, we find it",
    lede: "We inspect the full system and tell you exactly what is worn and what can wait.",
    body: [
      "If your vehicle pulls to one side, bounces on rough roads, or feels loose through corners, the suspension and steering components need a look. We do a thorough inspection and lay out exactly what needs attention.",
    ],
    items: [
      "Shock and strut inspection and replacement",
      "Ball joint and control arm service",
      "Tie rod end replacement",
      "Alignment inspection",
      "Power steering fluid service and pump repair",
      "Sway bar links and bushings",
    ],
    signs: ["It pulls to one side", "It bounces on rough roads", "It feels loose through corners"],
    aside: "If your vehicle pulls, bounces, or shakes, it is time to come in.",
    image: "/shop/suspension.jpg",
    alt: "A strut, coil spring and control arm inside a wheel well on a shop lift",
    layout: "band",
  },
  {
    slug: "electrical",
    no: "07",
    name: "Electrical & Battery",
    short: "Battery, alternator, starter, wiring",
    headline: "Modern vehicles run on electronics. We understand both.",
    lede: "Electrical gremlins are among the hardest problems to diagnose. Our technicians trace faults systematically so you get a fix, not a guess.",
    body: [
      "From a dead battery to complex wiring faults, we handle the full range of automotive electrical issues. Modern vehicles rely on dozens of modules and sensors, and we have the tools and experience to sort them out properly.",
    ],
    items: [
      "Battery testing, charging, and replacement",
      "Alternator and charging system service",
      "Starter motor diagnosis and replacement",
      "Wiring harness inspection and repair",
      "Fuse box and relay diagnosis",
      "Lighting and accessory electrical repair",
    ],
    signs: ["The engine cranks slower than it used to", "Dashboard lights look dim at startup", "A clicking sound, or nothing, when you turn the key"],
    aside: "You get a fix, not a guess.",
    image: "/shop/service-electrical.jpg",
    alt: "Gloved hands testing an engine's electrical system",
    layout: "right",
  },
  {
    slug: "preventive",
    no: "08",
    name: "Preventive Maintenance",
    short: "Tune-ups, coolant, plugs, belts, hoses",
    headline: "Small services now. Big repairs avoided later.",
    lede: "Staying on top of scheduled maintenance is the cheapest way to keep your vehicle on the road. We make it easy and straightforward.",
    body: [
      "Scheduled maintenance keeps small issues from becoming expensive repairs. We follow manufacturer specifications and give you a clear picture of where your vehicle stands at every interval.",
    ],
    items: [
      "30,000 / 60,000 / 90,000 mile service packages",
      "Coolant system flush and refill",
      "Timing belt replacement (mileage-based)",
      "Spark plug replacement",
      "Air filter and fuel filter replacement",
      "Brake fluid, power steering, and differential service",
    ],
    signs: ["A service interval is coming up", "Belts look cracked, frayed or shiny", "Hoses feel soft, bulging or brittle"],
    aside: "We will help you stick to your manufacturer's schedule so small problems never become big ones.",
    image: "/shop/service-preventive.jpg",
    alt: "A gloved hand checking under the hood of a car",
    layout: "left",
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}
