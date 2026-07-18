import { motion } from "framer-motion";

/**
 * Section heading. The eyebrow uses the floor-indicator vocabulary
 * (e.g. "03 / 09") — the one numbering scheme that's true to an
 * elevator company, echoing the preloader's digital floor display.
 */
export default function SectionHeading({
  index,
  total,
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}) {
  const alignClass = align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex flex-col ${alignClass} max-w-2xl`}>
      {(index || eyebrow) && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className={`flex items-center gap-3 mb-5 font-num text-xs tracking-[0.2em] ${
            light ? "text-silver" : "text-cobalt"
          }`}
        >
          {index && total && (
            <span className="hairline px-2.5 py-1 border-current/20">
              {index} / {total}
            </span>
          )}
          {eyebrow && <span className="uppercase">{eyebrow}</span>}
        </motion.div>
      )}
      <motion.h2
        initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
        whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`text-4xl md:text-5xl lg:text-6xl font-medium leading-[1.05] text-balance ${
          light ? "text-pearl" : "text-ink"
        }`}
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className={`mt-5 text-base md:text-lg font-body leading-relaxed ${
            light ? "text-silver" : "text-ink/60"
          }`}
        >
          {description}
        </motion.p>
      )}
    </div>
  );
}
