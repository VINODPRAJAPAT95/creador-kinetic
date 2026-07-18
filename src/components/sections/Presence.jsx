import { motion } from "framer-motion";
import CountUp from "../ui/Counter";
import { useInView } from "react-intersection-observer";
import { PRESENCE_STATS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import indiaMapImg from "../../assets/images/india-map.png";

// Re-calibrated against the actual uploaded map image's landmass bounding box
// (not the old hand-drawn SVG path). Tweak x/y by eye if any pin drifts.
const PRESENCE_CITIES = [
  { name: "Delhi NCR", x: 46, y: 18 },
  { name: "Mumbai", x: 24, y: 54 },
  { name: "Pune", x: 28, y: 59 },
  { name: "Bengaluru", x: 38, y: 79 },
  { name: "Hyderabad", x: 43, y: 68 },
  { name: "Chennai", x: 47, y: 85 },
  { name: "Kolkata", x: 71, y: 46 },
];

export default function Presence() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <section className="relative bg-pearl py-28 md:py-36 overflow-hidden">
      {/* soft ambient color glow, kept subtle for light background */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-400/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-fluid grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
        {/* Map */}
        <div className="relative flex justify-center">
          {/* aspect ratio matched to the actual uploaded image so the mask
              doesn't letterbox — adjust this ratio if your saved PNG differs */}
          <div className="relative w-full max-w-md aspect-[672/718]">
            {/* real India map image, recolored red via CSS mask */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute inset-0 bg-red-600"
              style={{
                WebkitMaskImage: `url(${indiaMapImg})`,
                maskImage: `url(${indiaMapImg})`,
                WebkitMaskSize: "contain",
                maskSize: "contain",
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskPosition: "center",
                maskPosition: "center",
              }}
            />

            {/* overlay svg — arcs + pulsing city markers, same 0-100 coordinate space as the % positions below */}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
              <defs>
                <radialGradient id="pulseGlow">
                  <stop offset="0%" stopColor="#dc2626" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* connecting arcs between cities — flight-path style */}
              {PRESENCE_CITIES.slice(1).map((city, i) => {
                const prev = PRESENCE_CITIES[0];
                const midX = (prev.x + city.x) / 2 - 6;
                const midY = (prev.y + city.y) / 2;
                return (
                  <motion.path
                    key={`arc-${city.name}`}
                    d={`M${prev.x} ${prev.y} Q${midX} ${midY} ${city.x} ${city.y}`}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth={0.3}
                    strokeDasharray="1.5 1.5"
                    initial={{ pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: 0.45 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, delay: 1.2 + i * 0.15 }}
                  />
                );
              })}

              {/* city markers — pulsing radar rings */}
              {PRESENCE_CITIES.map((city, i) => (
                <g key={city.name}>
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r={2.4}
                    fill="url(#pulseGlow)"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: [0, 1.8, 1.4], opacity: [0, 0.7, 0.4] }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: 0.8 + i * 0.12 }}
                  />
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r={1.1}
                    fill="none"
                    stroke="#dc2626"
                    strokeWidth={0.25}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: [1, 1.8, 1], opacity: [0.6, 0, 0.6] }}
                    transition={{ duration: 2.5, repeat: Infinity, delay: i * 0.3, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r={0.5}
                    fill="#dc2626"
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.8 + i * 0.12 }}
                  />
                </g>
              ))}
            </svg>

            {/* city labels */}
            <div className="absolute inset-0 pointer-events-none">
              {PRESENCE_CITIES.map((city, i) => (
                <motion.span
                  key={city.name}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 1 + i * 0.12 }}
                  className="absolute font-ui text-[10px] text-red-700/70 -translate-x-1/2 whitespace-nowrap"
                  style={{ left: `${city.x + 5}%`, top: `${city.y - 2}%` }}
                >
                  {city.name}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div ref={ref}>
          <SectionHeading
            eyebrow="Our Presence"
            title="Installed across India's fastest-growing skylines."
            description="From residential towers in Pune to hospitals in Delhi NCR and IT parks in Bengaluru, Kinetic's engineering teams operate on-ground in seven major metros — delivering, commissioning and servicing elevators for builders who move fast and can't afford downtime."
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-10">
            {PRESENCE_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass px-6 py-8 flex flex-col border-ink/10 relative overflow-hidden group"
              >
                <span className="absolute top-0 left-0 h-full w-[3px] bg-gradient-to-b from-red-600 to-red-400 scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />
                <span className="font-num text-3xl md:text-4xl text-red-600">
                  <CountUp end={stat.value} duration={2} start={inView} suffix={stat.suffix} />
                </span>
                <span className="font-ui text-xs uppercase tracking-wide text-ink/50 mt-2">{stat.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}