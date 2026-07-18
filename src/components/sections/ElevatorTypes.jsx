import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// If you'd rather keep this in data/content.js, cut this array out,
// export it from there, and swap this line for:
// import { ELEVATOR_TYPES } from "../../data/content";
const ELEVATOR_TYPES = [
  {
    id: "01",
    title: "Passenger & Service Elevators",
    description:
      "Everyday vertical transport for people and light service loads. VVVF drive keeps the ride smooth, quiet, and power-efficient.",
    capacity: "Up to 24 persons / 1,600 kg",
    image:
      "https://images.unsplash.com/photo-1562654501-9a587e8638d8?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "02",
    title: "Observation Elevators",
    description:
      "Glass-walled cars — sometimes called capsule lifts — that turn the ride itself into part of the building's design.",
    capacity: "Up to 20 persons / 1,350 kg",
    image:
      "https://images.unsplash.com/photo-1768505005984-689020c196fe?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "03",
    title: "Automobile Elevators",
    description:
      "Purpose-built platforms that move vehicles between levels instead of people, built for car lifts and parking towers.",
    capacity: "Up to 2,500 kg",
    image:
      "https://images.unsplash.com/photo-1547630824-eed1be6a27b0?w=1200&q=80&auto=format&fit=crop",
  },
  {
    id: "04",
    title: "Freight & Goods Elevators",
    description:
      "Heavy-duty cars engineered for cargo, equipment, and high-frequency service runs where durability matters most.",
    capacity: "Up to 5,000 kg",
    image:
      "https://images.unsplash.com/photo-1743662490169-342a322f98b4?w=1200&q=80&auto=format&fit=crop",
  },
];

export default function ElevatorTypes() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Move the row left as the user scrolls down through the pinned section.
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-64%"]);

  return (
    <section ref={containerRef} className="relative bg-ink" style={{ height: "300vh" }}>
      <div className="sticky top-0 h-[100svh] flex flex-col justify-center overflow-hidden">
        <div className="container-fluid mb-10 flex items-end justify-between">
          <div>
            <p className="font-num text-xs tracking-[0.2em] uppercase text-cobalt mb-4">
              Elevator Types
            </p>
            <h2 className="font-display text-pearl text-4xl md:text-6xl font-medium max-w-xl">
              Built for every kind of load.
            </h2>
          </div>
          <span className="hidden md:block font-ui text-xs text-silver tracking-wide">
            Scroll to explore →
          </span>
        </div>

        <motion.div style={{ x }} className="flex gap-6 pl-[5vw] md:pl-[8vw]">
          {ELEVATOR_TYPES.map((type) => (
            <div
              key={type.id}
              className="relative flex-shrink-0 w-[85vw] sm:w-[60vw] md:w-[38vw] lg:w-[32vw] h-[60vh] overflow-hidden border border-pearl/10 group"
            >
              <img
                src={type.image}
                alt={type.title}
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <span className="font-num text-xs text-silver mb-3">{type.id}</span>
                <h3 className="font-display text-2xl md:text-3xl text-pearl mb-3">{type.title}</h3>
                <p className="font-body text-sm text-silver leading-relaxed mb-4 max-w-sm">
                  {type.description}
                </p>
                <div className="flex items-center justify-between border-t border-pearl/15 pt-4">
                  <div className="font-ui text-xs text-silver">
                    Capacity <span className="text-pearl block mt-0.5">{type.capacity}</span>
                  </div>
                  <button className="flex items-center gap-1.5 font-ui text-xs text-pearl border-b border-pearl/30 pb-1 hover:border-cobalt hover:text-cobalt transition-colors">
                    View Details <ArrowUpRight size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}