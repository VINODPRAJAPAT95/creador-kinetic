import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { BRAND } from "../../data/content";

/**
 * Preloader — a real elevator ride.
 *
 * Usage:
 *   <Preloader onDone={() => setLoaded(true)}>
 *     <App />              // your actual website
 *   </Preloader>
 *
 * The website (children) mounts immediately underneath the lift car so it's
 * "already loaded" — the lift is theatre, not a blocker. As the doors slide
 * open, the site is revealed with a subtle dolly-out, exactly like stepping
 * out of a real elevator into a lobby.
 */

const FLOORS = ["B3", "B2", "B1", "G"];

// ---- tiny two-tone chime, synthesized so no audio asset is needed ----
function playChime() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    const notes = [880, 659.25]; // ding-dong
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      const start = ctx.currentTime + i * 0.22;
      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.9);
      osc.connect(gain).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1);
    });
    setTimeout(() => ctx.close?.(), 1400);
  } catch (e) {
    /* audio not available — silent fallback */
  }
}

export default function Preloader({ onDone, children }) {
  const prefersReducedMotion = useReducedMotion();
  // ascend -> arrived -> opening -> revealed -> done
  const [phase, setPhase] = useState("ascend");
  const [floorIdx, setFloorIdx] = useState(0);
  const [ding, setDing] = useState(false);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  useEffect(() => {
    if (prefersReducedMotion) {
      setPhase("done");
      onDone?.();
      return;
    }

    const climbStep = 260;
    const climbEnd = climbStep * (FLOORS.length - 1);
    const timers = [];

    FLOORS.forEach((_, i) => {
      timers.push(setTimeout(() => setFloorIdx(i), climbStep * i));
    });

    timers.push(
      setTimeout(() => {
        setPhase("arrived");
        setDing(true);
        if (!mutedRef.current) playChime();
        setTimeout(() => setDing(false), 550);
      }, climbEnd + 350)
    );

    timers.push(setTimeout(() => setPhase("opening"), climbEnd + 750));
    timers.push(setTimeout(() => setPhase("revealed"), climbEnd + 750 + 1400));
    timers.push(
      setTimeout(() => {
        setPhase("done");
        onDone?.();
      }, climbEnd + 750 + 1400 + 650)
    );

    return () => timers.forEach(clearTimeout);
  }, [prefersReducedMotion, onDone]);

  const doorsOpen = phase === "opening" || phase === "revealed" || phase === "done";
  const overlayVisible = phase !== "done";
  const currentFloor = FLOORS[floorIdx];

  return (
    <>
      {/* the real website, mounted underneath the whole time */}
      <motion.div
        initial={{ scale: 1.06, filter: "blur(6px)" }}
        animate={
          doorsOpen
            ? { scale: 1, filter: "blur(0px)" }
            : { scale: 1.06, filter: "blur(6px)" }
        }
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
        style={{ willChange: "transform, filter" }}
      >
        {children}
      </motion.div>

      <AnimatePresence>
        {overlayVisible && (
          <motion.div
            className="fixed inset-0 z-[100] overflow-hidden bg-[#0b0b0c]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            aria-hidden="true"
          >
            {/* ---------- elevator shaft ambience ---------- */}
            <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_0%,#1c1414_0%,#0b0b0c_60%)]" />
            <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-48 blur-3xl bg-red-600/15" />

            {/* ceiling light strip */}
            <div className="absolute top-0 inset-x-0 h-10 flex justify-center">
              <motion.div
                className="w-2/3 h-1 rounded-full bg-red-500/70"
                animate={{ opacity: ding ? [0.7, 1, 0.5] : 0.5 }}
                transition={{ duration: 0.5 }}
                style={{ boxShadow: "0 0 24px 6px rgba(239,68,68,0.35)" }}
              />
            </div>

            {/* ding flash */}
            <AnimatePresence>
              {ding && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.3 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="absolute inset-0 bg-red-500 pointer-events-none"
                />
              )}
            </AnimatePresence>

            {/* ---------- left door ---------- */}
            <motion.div
              className="absolute inset-y-0 left-0 w-1/2"
              style={{
                background:
                  "linear-gradient(90deg, #3a2222 0%, #2c1a1a 18%, #201414 48%, #170f0f 74%, #0e0a0a 100%)",
                boxShadow: "inset -8px 0 16px rgba(0,0,0,0.55)",
              }}
              animate={{
                x: doorsOpen ? "-102%" : 0,
                boxShadow:
                  phase === "arrived"
                    ? "inset -2px 0 30px rgba(239,68,68,0.25)"
                    : "inset -8px 0 16px rgba(0,0,0,0.55)",
              }}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(90deg,#fff_0px,#fff_1px,transparent_1px,transparent_5px)]" />
              <div className="absolute inset-4 border border-red-500/10" />
              {/* door handle rail */}
              <div className="absolute top-1/2 -translate-y-1/2 right-5 w-2 h-24 rounded-full bg-gradient-to-b from-red-300 via-red-600 to-red-900 shadow-lg" />
              {/* rivets */}
              <div className="absolute top-6 right-8 w-1 h-1 rounded-full bg-red-400/40" />
              <div className="absolute bottom-6 right-8 w-1 h-1 rounded-full bg-red-400/40" />
              {/* hazard strip near the seam */}
              <div className="absolute inset-y-0 right-0 w-1 bg-red-500/50" />
            </motion.div>

            {/* ---------- right door ---------- */}
            <motion.div
              className="absolute inset-y-0 right-0 w-1/2"
              style={{
                background:
                  "linear-gradient(270deg, #3a2222 0%, #2c1a1a 18%, #201414 48%, #170f0f 74%, #0e0a0a 100%)",
                boxShadow: "inset 8px 0 16px rgba(0,0,0,0.55)",
              }}
              animate={{
                x: doorsOpen ? "102%" : 0,
                boxShadow:
                  phase === "arrived"
                    ? "inset 2px 0 30px rgba(239,68,68,0.25)"
                    : "inset 8px 0 16px rgba(0,0,0,0.55)",
              }}
              transition={{ duration: 1.3, ease: [0.76, 0, 0.24, 1] }}
            >
              <div className="absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(90deg,#fff_0px,#fff_1px,transparent_1px,transparent_5px)]" />
              <div className="absolute inset-4 border border-red-500/10" />
              <div className="absolute top-1/2 -translate-y-1/2 left-5 w-2 h-24 rounded-full bg-gradient-to-b from-red-300 via-red-600 to-red-900 shadow-lg" />
              <div className="absolute top-6 left-8 w-1 h-1 rounded-full bg-red-400/40" />
              <div className="absolute bottom-6 left-8 w-1 h-1 rounded-full bg-red-400/40" />
              <div className="absolute inset-y-0 left-0 w-1 bg-red-500/50" />
            </motion.div>

            {/* threshold strip, sits above both doors */}
            <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-b from-red-950 to-black z-10" />

            {/* ---------- lobby / brand plate + digital floor panel ---------- */}
            <div className="relative z-20 h-full flex flex-col items-center justify-center gap-7 pointer-events-none">
              <motion.span
                initial={{ opacity: 0, letterSpacing: "0.7em" }}
                animate={{ opacity: 1, letterSpacing: "0.35em" }}
                transition={{ duration: 1.1 }}
                className="font-semibold text-neutral-100 text-xl md:text-3xl uppercase tracking-widest"
              >
                {BRAND?.name ?? "Lobby"}
              </motion.span>

              {/* digital floor display */}
              <div className="flex items-center gap-3 px-5 py-3 rounded-md border border-red-500/20 bg-black/60 shadow-[0_0_20px_rgba(239,68,68,0.15)]">
                <DirectionArrow active={phase === "ascend"} />
                <SevenSegment value={currentFloor} lit={phase !== "revealed" && phase !== "done"} />
                <span
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    phase === "arrived" || phase === "opening"
                      ? "bg-red-400 shadow-[0_0_8px_2px_rgba(248,113,113,0.7)]"
                      : "bg-red-800 shadow-[0_0_8px_2px_rgba(153,27,27,0.6)]"
                  }`}
                />
              </div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: phase === "arrived" || phase === "opening" ? 1 : 0 }}
                transition={{ duration: 0.4 }}
                className="text-[10px] tracking-[0.3em] uppercase text-red-300/70"
              >
                Doors opening
              </motion.p>
            </div>

            {/* mute toggle, real UI affordance, top-right */}
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="absolute top-4 right-4 z-30 pointer-events-auto text-[10px] tracking-widest uppercase text-red-300/60 hover:text-red-200 border border-red-500/20 rounded px-2 py-1 bg-black/40 transition-colors"
              aria-pressed={muted}
            >
              {muted ? "Sound off" : "Sound on"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function DirectionArrow({ active }) {
  return (
    <motion.svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      animate={{ opacity: active ? [0.4, 1, 0.4] : 0.25 }}
      transition={{ duration: 0.9, repeat: active ? Infinity : 0 }}
    >
      <path d="M12 3 L20 13 H15 V21 H9 V13 H4 Z" fill="#ef4444" />
    </motion.svg>
  );
}

// Minimal seven-segment-style readout built purely from CSS, no font/asset needed.
function SevenSegment({ value, lit }) {
  const chars = String(value).padStart(2, " ").split("");
  return (
    <div className="flex gap-1 font-mono text-2xl tabular-nums select-none">
      {chars.map((c, i) => (
        <span
          key={i}
          className={`transition-colors duration-200 ${
            lit ? "text-red-500" : "text-red-950"
          }`}
          style={{
            textShadow: lit ? "0 0 8px rgba(239,68,68,0.8)" : "none",
            minWidth: "0.7ch",
            display: "inline-block",
          }}
        >
          {c === " " ? "\u00A0" : c}
        </span>
      ))}
    </div>
  );
}