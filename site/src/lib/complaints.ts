/**
 * The hero repair order. `says` is what the customer states, `checks` are
 * line items from the matching live service page. General guidance only:
 * no diagnosis, no price, no turnaround promise.
 */
export type Complaint = {
  id: string;
  chip: string;
  says: string;
  checks: string[];
  service: string;
  serviceName: string;
};

export const COMPLAINTS: Complaint[] = [
  {
    id: "slow-start",
    chip: "Slow to start",
    says: "It's slow to start on cold mornings.",
    checks: ["Battery test", "Alternator and charging system", "Starter", "Wiring and fuses"],
    service: "electrical",
    serviceName: "Electrical & Battery",
  },
  {
    id: "brakes",
    chip: "Squeals when I brake",
    says: "It squeals when I come to a stop.",
    checks: ["Brake pads", "Rotors", "Calipers and hardware", "Brake fluid"],
    service: "brakes",
    serviceName: "Brake Service",
  },
  {
    id: "heat",
    chip: "Heat or A/C is weak",
    says: "The heat takes forever and the defrost is slow.",
    checks: ["Performance test and leak check", "Heater core", "Blend door and actuator", "Cabin air filter"],
    service: "ac-heating",
    serviceName: "A/C & Heating",
  },
  {
    id: "check-engine",
    chip: "Check engine light",
    says: "The check engine light came on.",
    checks: ["Scan the codes", "Live data and a test drive", "Fuel system", "Find the cause, not just the code"],
    service: "engine",
    serviceName: "Engine Diagnostics & Repair",
  },
  {
    id: "pulls",
    chip: "Pulls or bounces",
    says: "It pulls to one side and bounces on rough roads.",
    checks: ["Shocks and struts", "Ball joints and control arms", "Tie rod ends", "Alignment inspection"],
    service: "suspension",
    serviceName: "Suspension & Steering",
  },
  {
    id: "shifting",
    chip: "Shifts hard",
    says: "It slips, or it shifts hard.",
    checks: ["Scan the codes", "Fluid and filter", "Shift solenoids and valve body", "Clutch, if it has one"],
    service: "transmission",
    serviceName: "Transmission Service",
  },
  {
    id: "due",
    chip: "Nothing wrong. Just due.",
    says: "Nothing's wrong. It's just due for service.",
    checks: ["Oil and filter", "Multi-point visual inspection", "All fluids checked and topped off", "Belts, hoses and filters"],
    service: "preventive",
    serviceName: "Preventive Maintenance",
  },
];

export function getComplaint(id: string | null | undefined) {
  return COMPLAINTS.find((c) => c.id === id);
}
