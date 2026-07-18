import { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_SLIDES, BRAND } from "../../data/content";
import FloorIndicator from "../ui/FloorIndicator";

const HEADLINE = "We install what moves your building forward.";
const SUB = "From foundation pit to final commissioning our teams design, install, and hand over elevators and lifts that run silently, safely, and on schedule, floor after floor.";

export default function Hero() {
  const [slide, setSlide] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const videoRefs = useRef([]);

  useEffect(() => {
    const id = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 7000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const el = videoRefs.current[slide];
    if (el) {
      el.currentTime = 0;
      el.play().catch(() => {});
    }
  }, [slide]);

  return (
    <section className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-ink">
      {/* Background cinematic video slides — video only, no poster/image fallback */}
      <AnimatePresence mode="sync">
        <motion.div
          key={slide}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <motion.video
            ref={(el) => (videoRefs.current[slide] = el)}
            style={{ y, scale }}
            className="h-full w-full object-cover"
            src={HERO_SLIDES[slide].video}
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          {/* subtle cinematic gradient so text stays legible over any footage */}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-ink/40 pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Content */}
      <div className="relative z-10 h-full container-fluid flex flex-col justify-end pb-28 md:pb-20 pt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="font-num text-xs tracking-[0.25em] uppercase text-pearl mb-6"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
            >
              {BRAND.name} — Elevator & Lift Installation Specialists
            </motion.p>
            <h1
              className="font-display text-pearl text-[13vw] leading-[0.95] sm:text-6xl md:text-7xl lg:text-[5.5vw] font-medium"
              style={{ textShadow: "0 4px 24px rgba(0,0,0,0.85)" }}
            >
              {HEADLINE.split(" ").map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block mr-4"
                >
                  {word}
                </motion.span>
              ))}
            </h1>
          </div>
          <div className="lg:col-span-4 lg:pb-3">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="font-body text-pearl text-base md:text-lg leading-relaxed"
              style={{ textShadow: "0 2px 12px rgba(0,0,0,0.8)" }}
            >
              {SUB}
            </motion.p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
          className="flex flex-wrap items-center gap-4 mt-10"
        >
          {/* Primary CTA — modern animated fill button */}
          <motion.div
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="relative"
          >
            <Link
              to="/contact"
              className="relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-ui text-sm font-medium text-ink bg-pearl isolate"
            >
              <motion.span
                variants={{
                  rest: { x: "-100%" },
                  hover: { x: "0%" },
                }}
                transition={{ duration: 0.45, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-0 bg-cobalt -z-10"
              />
              <motion.span
                variants={{ rest: { color: "#0e0e0e" }, hover: { color: "#f5f5f0" } }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                Quote
              </motion.span>
              <motion.span
                variants={{
                  rest: { x: 0, rotate: 0, color: "#0e0e0e" },
                  hover: { x: 4, rotate: 45, color: "#f5f5f0" },
                }}
                transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
                className="relative z-10 flex"
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </Link>
          </motion.div>

          {/* Secondary CTA — outline with animated border sweep */}
          <motion.div whileHover="hover" initial="rest" animate="rest" className="relative">
            <Link
              to="/services"
              className="relative overflow-hidden inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-ui text-sm font-medium text-pearl border border-pearl/40"
            >
              <motion.span
                variants={{ rest: { scale: 0, opacity: 0 }, hover: { scale: 1, opacity: 1 } }}
                transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-0 bg-pearl/10 rounded-full origin-center"
              />
              <motion.span
                variants={{ rest: { x: 0 }, hover: { x: -2 } }}
                transition={{ duration: 0.3 }}
                className="relative z-10"
              >
                Explore Installation Work
              </motion.span>
              <motion.span
                variants={{ rest: { x: 0, opacity: 0.6 }, hover: { x: 4, opacity: 1 } }}
                transition={{ duration: 0.3 }}
                className="relative z-10 flex"
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span
          className="font-ui text-[10px] tracking-[0.3em] uppercase text-pearl"
          style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}
        >
          Scroll
        </span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
          <ArrowDown className="text-pearl" size={18} style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.8))" }} />
        </motion.div>
      </motion.div>
    </section>
  );
}