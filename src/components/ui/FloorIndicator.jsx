import { motion } from "framer-motion";

/**
 * The digital floor display — VERTIKA's one true piece of brand
 * vernacular. Reused in the preloader and the footer's back-to-top
 * control so it reads as a signature, not decoration.
 */
export default function FloorIndicator({ floor = "G", direction = "down", small = false }) {
  return (
    <div
      className={`flex items-center gap-2 font-num bg-ink text-pearl border border-silver/30 ${
        small ? "px-3 py-1.5 text-xs" : "px-5 py-3 text-lg"
      }`}
    >
      <span className="tracking-wider">{floor}</span>
      <motion.span
        animate={{ opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        className="text-cobalt"
      >
        {direction === "down" ? "↓" : "↑"}
      </motion.span>
    </div>
  );
}
