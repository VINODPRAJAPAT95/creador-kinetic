import { motion } from "framer-motion";
import CountUp from "../ui/Counter";
import { useInView } from "react-intersection-observer";
import { PRESENCE_STATS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

// Coordinates derived from each city's real latitude/longitude, fitted
// with an affine transform against the actual India polygon below (using
// the polygon's own north/south/east/west extremities as calibration
// anchors) — so every pin lands on its true geographic position on the
// map instead of an eyeballed guess. Label anchor + offsets chosen
// per-city so the text itself never overflows the map container.
const PRESENCE_CITIES = [
  { name: "Delhi NCR", x: 29.7, y: 29.5, anchor: "start", dx: 3, dy: -1 },
  { name: "Jaipur", x: 25.9, y: 35.0, anchor: "end", dx: -3, dy: -1 },
  { name: "Ahmedabad", x: 17.4, y: 47.6, anchor: "end", dx: -3, dy: -1 },
  { name: "Mumbai", x: 20.3, y: 60.3, anchor: "end", dx: -3, dy: -2 },
  { name: "Pune", x: 23.7, y: 62.1, anchor: "start", dx: 3, dy: 3 },
  { name: "Hyderabad", x: 39.3, y: 65.7, anchor: "start", dx: 3, dy: 0 },
  { name: "Bengaluru", x: 38.6, y: 80.0, anchor: "end", dx: -3, dy: 3 },
  { name: "Chennai", x: 47.2, y: 79.6, anchor: "start", dx: 3, dy: 2 },
  { name: "Kochi", x: 35.8, y: 89.8, anchor: "start", dx: 3, dy: 2 },
  { name: "Kolkata", x: 68.9, y: 48.8, anchor: "start", dx: 3, dy: -1 },
];

// Real outline of India (mainland + the northeast via the Siliguri
// corridor), derived from actual country boundary coordinates and
// normalized into the same 0-100 coordinate space used by
// PRESENCE_CITIES and the overlay SVG below. Rendered with
// preserveAspectRatio="none" so it fills the container identically to how
// the old PNG behaved, keeping every pin/label aligned with no external
// image asset required.
const INDIA_OUTLINE_PATH =
  "M41.75,21.75 L36.70,19.44 L33.02,17.34 L31.13,13.66 L33.56,14.13 L33.2" +
  "0,12.40 L31.42,10.67 L30.95,7.94 L26.44,4.00 L24.24,6.84 L20.86,7.36 L" +
  "15.81,6.52 L14.68,7.99 L16.58,10.93 L18.30,13.19 L21.27,14.82 L19.08,1" +
  "6.76 L19.67,19.12 L17.35,22.43 L16.11,25.84 L13.44,29.36 L9.64,29.10 L" +
  "6.73,32.57 L9.10,34.09 L9.88,36.66 L11.95,38.34 L13.02,41.23 L5.90,41." +
  "23 L4.00,43.44 L8.21,46.27 L9.34,47.58 L7.92,48.79 L12.67,52.84 L15.04" +
  ",53.26 L19.55,51.26 L20.56,54.36 L21.03,58.45 L22.52,62.71 L24.66,69.1" +
  "7 L28.10,73.79 L28.87,75.84 L30.06,80.04 L32.07,83.24 L33.38,84.82 L34" +
  ".86,88.18 L36.70,92.85 L39.97,96.00 L41.27,95.05 L42.28,92.74 L45.25,9" +
  "1.80 L44.18,90.70 L45.49,88.18 L47.21,88.02 L46.79,82.35 L47.92,79.14 " +
  "L47.51,76.36 L46.38,72.05 L47.09,69.48 L48.58,69.32 L51.42,68.12 L52.9" +
  "7,67.28 L52.79,65.75 L55.76,63.55 L57.95,61.45 L61.10,57.51 L65.49,55." +
  "30 L66.92,53.31 L66.38,50.79 L70.30,50.11 L72.50,50.16 L72.79,48.90 L7" +
  "1.84,46.17 L70.30,43.65 L70.54,41.65 L68.34,40.76 L68.82,39.55 L70.66," +
  "38.29 L67.93,36.50 L68.64,34.25 L71.49,35.66 L73.09,35.87 L73.80,38.18" +
  " L77.01,38.66 L79.97,38.61 L81.99,39.18 L81.04,41.97 L79.62,42.18 L78." +
  "97,44.07 L81.04,45.80 L81.16,43.70 L82.05,43.65 L84.72,48.95 L86.15,48" +
  ".16 L85.61,46.74 L86.15,45.64 L85.61,42.18 L88.34,42.91 L89.23,40.18 L" +
  "89.06,38.55 L90.30,35.72 L89.77,33.83 L93.39,31.52 L95.82,32.09 L95.05" +
  ",30.05 L96.00,29.42 L95.47,28.16 L91.85,27.68 L92.56,26.26 L90.48,24.2" +
  "2 L88.58,25.58 L85.67,24.79 L82.53,26.89 L80.21,29.42 L77.72,29.84 L79" +
  ".32,30.89 L79.56,32.93 L76.95,33.04 L74.16,32.83 L72.26,33.35 L68.99,3" +
  "2.04 L68.82,31.41 L67.93,28.73 L66.14,29.47 L66.20,30.89 L67.09,33.04 " +
  "L67.03,34.35 L64.30,34.40 L60.27,33.62 L57.72,33.30 L55.46,31.62 L50.9" +
  "5,31.15 L46.38,29.31 L42.94,27.68 L39.55,26.37 L40.09,23.27 L41.75,21." +
  "75 Z";

export default function Presence() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.4 });

  return (
    <section className="relative bg-pearl py-20 md:py-36 overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-red-400/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-fluid grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-16 items-center relative z-10">
        {/* Map */}
        <div className="relative flex justify-center order-1 lg:order-none">
          {/* extra horizontal padding so side-anchored labels have room without
              clipping against the outer wrapper */}
          <div className="relative w-full max-w-[300px] sm:max-w-sm md:max-w-md aspect-[672/718] px-4">
            <div className="absolute -top-2 -right-2 w-[22%] h-[16%] bg-pearl z-20" />

            {/* Pure SVG India outline — replaces the old PNG + mask-image.
                Uses the same 0-100 viewBox as the overlay SVG below so the
                landmass, pins, connection lines and labels all share one
                coordinate system. Fill is transparent — only the border
                is red, so the map reads as an outline rather than a solid
                red blob. */}
            <motion.svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <path
                d={INDIA_OUTLINE_PATH}
                fill="none"
                stroke="#dc2626"
                strokeWidth={0.6}
                strokeLinejoin="round"
              />
            </motion.svg>

            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
              <defs>
                <radialGradient id="pulseGlow">
                  <stop offset="0%" stopColor="#dc2626" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#dc2626" stopOpacity="0" />
                </radialGradient>
              </defs>

              {PRESENCE_CITIES.map((city, i) => (
                <g key={city.name}>
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r={2.2}
                    fill="url(#pulseGlow)"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 0.5 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
                  />
                  <motion.circle
                    cx={city.x}
                    cy={city.y}
                    r={0.6}
                    fill="#dc2626"
                    initial={{ scale: 0, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.12, ease: [0.34, 1.56, 0.64, 1] }}
                  />
                </g>
              ))}
            </svg>

            {/* labels — positioned with % + translateX so anchor="end" labels
                grow leftward and anchor="start" labels grow rightward,
                keeping every label inside the padded wrapper */}
            <div className="absolute inset-0 pointer-events-none">
              {PRESENCE_CITIES.map((city, i) => (
                <motion.span
                  key={city.name}
                  initial={{ opacity: 0, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + i * 0.12 }}
                  className={`absolute font-ui text-[8px] sm:text-[9px] md:text-[10px] whitespace-nowrap ${
                    city.hub ? "text-red-700 font-semibold" : "text-red-700/70"
                  }`}
                  style={{
                    left: `${city.x}%`,
                    top: `${city.y}%`,
                    transform: `translate(${city.anchor === "end" ? "calc(-100% - 6px)" : "6px"}, ${
                      city.dy * 3
                    }px)`,
                  }}
                >
                  {city.name}
                </motion.span>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div ref={ref} className="order-2 lg:order-none">
          <SectionHeading
            eyebrow="Our Presence"
            title="Installed across India's fastest-growing skylines."
            description="From residential towers in Pune to hospitals in Delhi NCR and IT parks in Bengaluru, Kinetic's engineering teams operate on-ground in seven major metros — delivering, commissioning and servicing elevators for builders who move fast and can't afford downtime."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-5 mt-8 sm:mt-10">
            {PRESENCE_STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass px-5 sm:px-6 py-6 sm:py-8 flex flex-col border-ink/10 relative overflow-hidden group"
              >
                <span className="absolute top-0 left-0 h-full w-[3px] bg-gradient-to-b from-red-600 to-red-400 scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-500" />
                <span className="font-num text-2xl sm:text-3xl md:text-4xl text-red-600">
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