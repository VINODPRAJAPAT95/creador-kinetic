import { motion } from "framer-motion";
import Layout from "../components/layout/Layout";
import PageHero from "../components/ui/PageHero";

const HYUNDAI_LIFT_CATEGORIES = [
  "Passenger & service elevators",
  "Observation elevators (capsule lifts / wall climbers)",
  "Hospital bed elevators (stretcher lifts)",
  "Freight or goods elevators",
  "Automobile elevators (car lifts)",
];

const HYUNDAI_SPEEDS = [
  { drive: "Traction drive", speed: "1.0 & 1.5 MPS" },
  { drive: "MRL (gearless)", speed: "1.0, 1.5 & 1.75 MPS" },
  { drive: "Gearless overhead", speed: "1.75 to 6.0 MPS (also at 1.0 & 1.5 MPS)" },
];

const HYUNDAI_CAPACITIES = [
  { type: "Passenger / service (incl. MRL)", capacity: "Up to 24 persons / 1,600 KG" },
  { type: "Observation elevators", capacity: "Up to 20 persons / 1,350 KG" },
  { type: "Freight / goods elevators", capacity: "Up to 5,000 KG" },
  { type: "Hospital bed elevators", capacity: "Up to 26 persons / 1,768 KG" },
  { type: "Automobile elevators", capacity: "Up to 2,500 KG" },
];

const HYUNDAI_FINISHES = [
  "MS powder coated (oven baked at high temperature)",
  "SS hairline finish",
  "SS mirror finish",
  "SS hairline / mirror finish with etching patterns (scratch concealment)",
  "Any SS finish with titanium coating (brass-like appearance)",
];

const KPARK_TYPES = [
  {
    name: "Jack Type",
    desc:
      "Simple, low-investment system for valet parking or one-owner two-car homes. One car sits on a raised steel pallet, the other directly below on the ground. Doubles on-ground capacity and can be installed at any angle to the driveway.",
    specs: ["4-column hydraulic drive", "4-column or 2-column (cantilever) traction motor drive"],
  },
  {
    name: "Rotary Type",
    desc:
      "Works like a mini merry-go-round — an empty or loaded pallet is brought to ground level at the touch of a button. 5 to 12 cars fit in the footprint of just two.",
    specs: [
      "12 cars in ~30 sqM at 14M height",
      "Retrieval time: 2–2.5 minutes",
      "Energy cost: under ₹1 per operation @ ₹5/unit",
      "Surface-mounted on 16 foundation bolts",
    ],
  },
  {
    name: "Puzzle Type",
    desc:
      "A modular, 2–4 level system that slots into basements, under stilts, open ground, or terraces. Ordered and installed in phases to match column grid spacing.",
    specs: [
      "2x capacity at ~12 ft clear height",
      "3x capacity at ~18 ft height (or 12 ft + ~7 ft pit)",
      "4x capacity at ~24 ft clear height",
      "Low-wattage, high-gearing motors — nominal running cost",
      "Manual pallet retrieval possible during breakdown",
    ],
  },
  {
    name: "Elevator Type",
    desc:
      "Combines an automated storage system with an automobile elevator. A single button call brings the pallet to the entrance level, and a transfer device shifts it onto forks.",
    specs: [
      "Up to 50 cars in 25 levels within ~55 sqM",
      "Elevator speed up to 1.5 MPS",
      "Max 2.5 minutes from call to door opening",
      "Best for sporadic (not concentrated) load patterns",
    ],
  },
  {
    name: "Horizontal Circulation Type",
    desc:
      "Built for very tight basements with no driveways. Cars enter and exit from one ground-level point while parked cars circulate across 2–4 levels, conveyor-style.",
    specs: ["2 to 4 parking levels", "No driveway required at any level"],
  },
];

function SectionLabel({ children }) {
  return (
    <span className="font-ui text-xs text-red-600 uppercase tracking-widest font-semibold">
      {children}
    </span>
  );
}

export default function ProductPage() {
  return (
    <Layout>
      <PageHero eyebrow="Products" title="Engineering that moves you." />

      {/* ============ PRODUCT 1: HYUNDAI ELEVATORS ============ */}
      <section className="bg-pearl py-20 md:py-28">
        <div className="container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center"
          >
            <div className="overflow-hidden border border-ink/10 aspect-[4/3]">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8nUKACTRTzIOw9ioq2BlCf7Lcx7EHNjswV4W0YM0NLdFUXdT5282AmTFP&s=10"
                alt="Hyundai Elevators, Escalators & Travellators"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div>
              <SectionLabel>Vertical Transportation</SectionLabel>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mt-3 leading-snug text-ink">
                Hyundai Elevators, Escalators &amp; Travellators
              </h2>
              <p className="text-ink/70 mt-4 text-sm sm:text-base leading-relaxed">
                High-speed VVVF elevators run on a high-precision inverter drive with
                advanced microprocessor control, continuously adjusting voltage and
                frequency for a smooth ride and sharply reduced electricity use. Compact
                well-way designs bring world-class safety to minimum-sized shafts.
              </p>
            </div>
          </motion.div>

          {/* Lift categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-16 md:mt-20"
          >
            <SectionLabel>Lift Categories</SectionLabel>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mt-4">
              {HYUNDAI_LIFT_CATEGORIES.map((cat) => (
                <div
                  key={cat}
                  className="border border-ink/10 p-4 text-sm text-ink/80 flex items-start gap-3"
                >
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                  {cat}
                </div>
              ))}
            </div>
          </motion.div>

          {/* MRL / PMSM tech callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-12 border-l-2 border-red-600 pl-5 md:pl-6 max-w-3xl"
          >
            <SectionLabel>MRL &amp; Overhead Gearless PMSM Drive</SectionLabel>
            <p className="text-ink/70 mt-3 text-sm sm:text-base leading-relaxed">
              Hyundai's MRL elevators use a high-efficiency Gearless Traction Machine with
              a Permanent Magnet Synchronous Motor (PMSM) — occupying far less space than
              conventional equipment. The same motor drives overhead systems from 1.75 MPS
              upward. Developed first in Korea, this synchronous drive is virtually
              noiseless, highly energy-efficient, and gives an exceptionally smooth ride.
            </p>
          </motion.div>

          {/* Speeds table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-12"
          >
            <SectionLabel>Elevator Speeds by Drive</SectionLabel>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm sm:text-base border-collapse min-w-[420px]">
                <tbody>
                  {HYUNDAI_SPEEDS.map((row) => (
                    <tr key={row.drive} className="border-b border-ink/10">
                      <td className="py-3 pr-4 text-ink/60">{row.drive}</td>
                      <td className="py-3 font-medium text-ink">{row.speed}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Capacities table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-12"
          >
            <SectionLabel>Types &amp; Capacities</SectionLabel>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm sm:text-base border-collapse min-w-[480px]">
                <tbody>
                  {HYUNDAI_CAPACITIES.map((row) => (
                    <tr key={row.type} className="border-b border-ink/10">
                      <td className="py-3 pr-4 text-ink/60">{row.type}</td>
                      <td className="py-3 font-medium text-ink">{row.capacity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Finishes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-12"
          >
            <SectionLabel>Car &amp; Door Finishes</SectionLabel>
            <ul className="mt-4 space-y-2 max-w-2xl">
              {HYUNDAI_FINISHES.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm sm:text-base text-ink/80">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Escalators & Travelators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="mt-16 md:mt-20 grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            <div className="border border-ink/10 p-6">
              <SectionLabel>Escalators</SectionLabel>
              <p className="text-ink/70 mt-3 text-sm sm:text-base leading-relaxed">
                Available in step widths of 1000, 800 and 600 mm, at 30° and 35°
                inclination. Standard steps are stainless steel, colored black or grey via
                anodic electrophoresis deposition and oven-baked for high wear and scratch
                resistance. Die-cast aluminum steps are available as an option.
              </p>
            </div>
            <div className="border border-ink/10 p-6">
              <SectionLabel>Travelators / Moving Walks</SectionLabel>
              <p className="text-ink/70 mt-3 text-sm sm:text-base leading-relaxed">
                Offered in horizontal and inclined types, at 10°, 11° and 12° inclination.
                Cleats are made of die-cast aluminum for durability under continuous use.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ============ PRODUCT 2: K-PARK CAR PARKING ============ */}
      <section className="bg-white py-20 md:py-28 border-t border-ink/10">
        <div className="container-fluid">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center md:[direction:rtl]"
          >
            <div className="overflow-hidden border border-ink/10 aspect-[4/3] md:[direction:ltr]">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS26Lc2jvsZSEXbfuHV8Ua5zGScam2W8Ta0JxM-huKosUMfRALejzZJvsjU&s=10"
                alt="K-Park Mechanized Car Parking Systems"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="md:[direction:ltr]">
              <SectionLabel>Mechanized Parking</SectionLabel>
              <h2 className="font-display text-2xl sm:text-3xl md:text-4xl mt-3 leading-snug text-ink">
                K-Park Mechanized Car Parking Systems
              </h2>
              <p className="text-ink/70 mt-4 text-sm sm:text-base leading-relaxed">
                Unlike conventional multi-level parking where cars are driven up ramps or
                carried in lifts, K-Park systems keep the driver at one level. Cars sit in
                steel pallets, and the target pallet comes to the driveway at the press of
                a button — also known worldwide as auto-parking, stack-parking, mechanized
                parking, parkomat, or modular parking.
              </p>
            </div>
          </motion.div>

          {/* K-Park types */}
          <div className="mt-16 md:mt-20">
            <SectionLabel>Semi-Automatic System Types</SectionLabel>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {KPARK_TYPES.map((type, i) => (
                <motion.div
                  key={type.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="border border-ink/10 p-6"
                >
                  <h3 className="font-display text-lg sm:text-xl text-ink flex items-center gap-2">
                    <span className="text-red-600">{String(i + 1).padStart(2, "0")}</span>
                    {type.name}
                  </h3>
                  <p className="text-ink/70 mt-3 text-sm sm:text-base leading-relaxed">
                    {type.desc}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {type.specs.map((s) => (
                      <li
                        key={s}
                        className="flex items-start gap-3 text-xs sm:text-sm text-ink/80"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-red-600 shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}