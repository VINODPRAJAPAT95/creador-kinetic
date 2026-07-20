import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_SLIDES } from "../../data/content";

const HEADLINE = "We install what moves your building forward.";

// Single, continuous cinematic video — first slide's video is used as the
// permanent hero background instead of cycling through HERO_SLIDES.
const HERO_VIDEO = HERO_SLIDES[0].video;

export default function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const scale = useTransform(scrollY, [0, 800], [1, 1.15]);

  return (
    <section className="relative h-[100svh] min-h-[560px] w-full overflow-hidden bg-ink">
      {/* Scoped styles for the animated "running" red border on each word */}
      <style>{`
        @property --border-angle {
          syntax: '<angle>';
          initial-value: 0deg;
          inherits: false;
        }
        .word-border-run {
          position: relative;
          border-radius: 0.45em;
          isolation: isolate;
        }
        .word-border-run::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          padding: 1.5px;
          background: conic-gradient(
            from var(--border-angle),
            transparent 0deg,
            #ef4444 60deg,
            #fca5a5 120deg,
            transparent 200deg,
            transparent 360deg
          );
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
          animation: border-spin 3.2s linear infinite;
          pointer-events: none;
        }
        @keyframes border-spin {
          to { --border-angle: 360deg; }
        }
        @media (prefers-reduced-motion: reduce) {
          .word-border-run::before { animation: none; }
        }
      `}</style>

      {/* Background cinematic video — single source, loops continuously */}
      <motion.div
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <motion.video
          style={{ y, scale }}
          className="h-full w-full object-cover"
          src={HERO_VIDEO}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-ink/45 pointer-events-none" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full container-fluid flex flex-col justify-center md:justify-end pb-0 md:pb-24">
        <h1
          className="font-display text-pearl text-[11vw] leading-[1.15] sm:text-6xl sm:leading-[1.15] md:text-7xl md:leading-[1.12] lg:text-[5.2vw] lg:leading-[1.1] font-medium max-w-5xl"
          style={{ textShadow: "0 4px 24px rgba(0,0,0,0.85)" }}
        >
          {HEADLINE.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.12 * i, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-2 md:mr-3 mb-1.5 md:mb-2"
            >
              <span className="word-border-run inline-block px-2 py-0.5 sm:px-2.5 sm:py-1">
                {word}
              </span>
            </motion.span>
          ))}
        </h1>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="flex flex-wrap items-center gap-3 md:gap-4 mt-8 md:mt-10"
        >
          <motion.div whileHover="hover" initial="rest" animate="rest" className="relative">
            <Link
              to="/contact"
              className="relative overflow-hidden inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-full font-ui text-sm font-medium text-ink bg-pearl isolate"
            >
              <motion.span
                variants={{ rest: { x: "-100%" }, hover: { x: "0%" } }}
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

          <motion.div whileHover="hover" initial="rest" animate="rest" className="relative">
            <Link
              to="/services"
              className="relative overflow-hidden inline-flex items-center gap-2 px-6 md:px-7 py-3 md:py-3.5 rounded-full font-ui text-sm font-medium text-pearl border border-pearl/40"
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
                Explore Work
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
        transition={{ delay: 1.3 }}
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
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