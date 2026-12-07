import { ExplodedView } from "@/components/effects/exploded-view";

/**
 * A front disc brake, drawn as five flat layers that share one frame. As the reader scrolls the
 * layers lift apart (kit: exploded view) and each label is one of the line items from the shop's
 * own brake service list. A simplified drawing, not a repair guide.
 */
const INK = "#111a27";
const frame = { viewBox: "0 0 500 400", fill: "none", stroke: INK, strokeWidth: 3, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const studs = [0, 72, 144, 216, 288].map((a) => {
  const r = (a - 90) * (Math.PI / 180);
  return [250 + Math.cos(r) * 42, 200 + Math.sin(r) * 42] as const;
});

const Hub = () => (
  <svg {...frame} aria-hidden="true">
    <circle cx="250" cy="200" r="66" fill="#d9d5c8" />
    <circle cx="250" cy="200" r="20" fill="#f4f2ec" />
    {studs.map(([x, y]) => (
      <circle key={`${x}`} cx={x} cy={y} r="8" fill="#111a27" />
    ))}
  </svg>
);
const Rotor = () => (
  <svg {...frame} aria-hidden="true">
    <path fillRule="evenodd" fill="#b8c5d1" d="M250 40a160 160 0 1 0 0 320a160 160 0 0 0 0-320zM250 132a68 68 0 1 1 0 136a68 68 0 0 1 0-136z" />
    <circle cx="250" cy="200" r="118" strokeWidth="1.5" strokeDasharray="3 9" />
    {Array.from({ length: 18 }, (_, i) => {
      const r = (i * 20 * Math.PI) / 180;
      return <line key={i} x1={250 + Math.cos(r) * 132} y1={200 + Math.sin(r) * 132} x2={250 + Math.cos(r + 0.16) * 150} y2={200 + Math.sin(r + 0.16) * 150} strokeWidth="2" />;
    })}
  </svg>
);
const Pads = () => (
  <svg {...frame} aria-hidden="true">
    <path fill="#8e2b3a" d="M356 118a150 150 0 0 1 42 82a150 150 0 0 1-42 82l-34-26a108 108 0 0 0 26-56a108 108 0 0 0-26-56z" />
    <path d="M338 154l22-14M346 200h28M338 246l22 14" stroke="#fff" strokeWidth="2.5" />
  </svg>
);
const Caliper = () => (
  <svg {...frame} aria-hidden="true">
    <path fill="#f2c230" d="M330 86c44 22 84 62 84 114s-40 92-84 114l-18-22c10-8 16-18 16-30v-124c0-12-6-22-16-30z" />
    <circle cx="372" cy="150" r="13" fill="#f4f2ec" />
    <circle cx="372" cy="250" r="13" fill="#f4f2ec" />
    <rect x="352" y="186" width="44" height="28" rx="6" fill="#f4f2ec" />
  </svg>
);
const Line = () => (
  <svg {...frame} aria-hidden="true">
    <path d="M396 200c40 0 34-70 62-96s30-52 30-74" stroke="#2c5aa0" strokeWidth="9" />
    <path d="M396 200c40 0 34-70 62-96s30-52 30-74" stroke="#fff" strokeWidth="2" strokeDasharray="2 12" />
    <rect x="384" y="190" width="22" height="20" rx="4" fill="#111a27" />
    <circle cx="488" cy="30" r="9" fill="#111a27" />
  </svg>
);

export function BrakeExploded() {
  return (
    <ExplodedView
      label="Simplified drawing of a front disc brake in five layers: hub, rotor, pads, caliper and brake line"
      caption="A simplified drawing, not to scale and not a repair guide. The labels are the line items from our brake service."
      top="5.5rem"
      length={3}
      style={{ "--ev-badge-ink": "#fff" } as React.CSSProperties}
      layers={[
        { id: "hub", label: "Hub and wheel studs", detail: "Where the wheel bolts on. With the wheel off, we can see every part of the brake.", tint: "#414c5b", art: <Hub /> },
        { id: "rotor", label: "Rotor", detail: "Rotor resurfacing or replacement. We measure it and tell you which one it needs, if either.", tint: "#2c5aa0", art: <Rotor /> },
        { id: "pads", label: "Pads", detail: "Brake pad inspection and replacement. A squeal or a grinding sound usually starts here.", tint: "#8e2b3a", art: <Pads /> },
        { id: "caliper", label: "Caliper", detail: "Brake caliper service. It squeezes the pads against the rotor, so it has to move freely.", tint: "#b58a06", art: <Caliper /> },
        { id: "line", label: "Line and fluid", detail: "Brake line inspection, and a brake fluid flush and bleed when the fluid is due.", tint: "#111a27", art: <Line /> },
      ]}
    />
  );
}
