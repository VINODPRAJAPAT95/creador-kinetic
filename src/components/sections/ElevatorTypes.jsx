import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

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

function ElevatorCard({ type, isActive, onEnter, onLeave, onTap }) {
  return (
    <div
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      onClick={onTap}
      className="relative flex-shrink-0 w-[82vw] sm:w-[60vw] md:w-[38vw] lg:w-[32vw] h-[62vh] sm:h-[58vh] md:h-[60vh] overflow-hidden border border-pearl/10 cursor-pointer snap-center"
    >
      {/* Base image */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.img
          src={type.image}
          alt={type.title}
          className="h-full w-full object-cover"
          animate={{ scale: isActive ? 1.08 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
      </div>

      {/* Red curtain reveal */}
      <motion.div
        className="absolute inset-x-0 bottom-0 h-full bg-red-600/95 z-[5]"
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={{ clipPath: isActive ? "inset(42% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
        transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-[58%] h-16 bg-red-600/50 blur-2xl z-[4] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: isActive ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />
      <motion.span
        className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-red-500 to-red-700 origin-left z-10"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: isActive ? 1 : 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Text layer */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 sm:p-7 md:p-8">
        <motion.span
          className="font-num text-xs mb-3"
          animate={{ color: isActive ? "#fef2f2" : "#a3a3a3" }}
          transition={{ duration: 0.4 }}
        >
          {type.id}
        </motion.span>

        <motion.h3
          className="font-display text-xl sm:text-2xl md:text-3xl mb-3"
          animate={{ color: isActive ? "#fef2f2" : "#f5f5f0" }}
          transition={{ duration: 0.4 }}
        >
          {type.title}
        </motion.h3>

        <motion.div
          initial={false}
          animate={{
            opacity: isActive ? 1 : 0,
            y: isActive ? 0 : 16,
            height: isActive ? "auto" : 0,
          }}
          transition={{ duration: 0.4, delay: isActive ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden"
        >
          <p className="font-body text-sm text-pearl/90 leading-relaxed mb-4 max-w-sm">
            {type.description}
          </p>
          <div className="flex items-center justify-between border-t border-pearl/20 pt-4">
            <div className="font-ui text-xs text-pearl/80">
              Capacity <span className="text-pearl block mt-0.5">{type.capacity}</span>
            </div>
            <button className="flex items-center gap-1.5 font-ui text-xs text-pearl border-b border-pearl/40 pb-1 hover:border-pearl transition-colors">
              View Details
              <motion.span
                className="flex"
                animate={{ x: isActive ? 3 : 0, rotate: isActive ? 45 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ArrowUpRight size={13} />
              </motion.span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function ElevatorTypes() {
  const containerRef = useRef(null);
  const [activeId, setActiveId] = useState(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Desktop-only pinned horizontal drive.
  const x = useTransform(scrollYProgress, [0, 1], ["1%", "-64%"]);

  return (
    <>
      {/* ===== DESKTOP: pinned scroll-driven row (md and up) ===== */}
      <section
        ref={containerRef}
        className="relative bg-ink hidden md:block"
        style={{ height: "300vh" }}
      >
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
              <ElevatorCard
                key={type.id}
                type={type}
                isActive={activeId === type.id}
                onEnter={() => setActiveId(type.id)}
                onLeave={() => setActiveId((prev) => (prev === type.id ? null : prev))}
                onTap={() => {}}
              />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== MOBILE: normal swipeable horizontal scroll, no scroll-jacking ===== */}
      <section className="relative bg-ink py-16 md:hidden">
        <div className="container-fluid mb-8">
          <p className="font-num text-xs tracking-[0.2em] uppercase text-cobalt mb-4">
            Elevator Types
          </p>
          <h2 className="font-display text-pearl text-4xl font-medium">
            Built for every kind of load.
          </h2>
          <p className="font-ui text-xs text-silver tracking-wide mt-4">
            ← Swipe to explore
          </p>
        </div>

        <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory pl-[5vw] pr-[5vw] pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {ELEVATOR_TYPES.map((type) => (
            <ElevatorCard
              key={type.id}
              type={type}
              isActive={activeId === type.id}
              onEnter={() => setActiveId(type.id)}
              onLeave={() => setActiveId((prev) => (prev === type.id ? null : prev))}
              onTap={() =>
                setActiveId((prev) => (prev === type.id ? null : type.id))
              }
            />
          ))}
        </div>
      </section>
    </>
  );
}