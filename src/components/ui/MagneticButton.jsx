import { useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * A button that subtly follows the cursor within its bounds — the
 * "magnetic" micro-interaction called for across the brief's CTAs.
 */
export default function MagneticButton({
  children,
  variant = "solid", // solid | outline | ghost
  as = "button",
  className = "",
  ...props
}) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setPos({ x: x * 0.3, y: y * 0.3 });
  };

  const handleMouseLeave = () => setPos({ x: 0, y: 0 });

  const base =
    "relative inline-flex items-center justify-center gap-2 font-ui text-sm md:text-[15px] font-medium tracking-wide px-8 py-4 transition-colors duration-300 select-none";

  const styles = {
    solid: "bg-ink text-pearl hover:bg-cobalt",
    outline: "border border-ink text-ink hover:bg-ink hover:text-pearl",
    ghost: "text-ink hover:text-cobalt",
  };

  // `as` can be a plain HTML tag string ("button", "a") or a component
  // reference (e.g. react-router's Link). motion[as] only works for
  // strings — for components we need motion(Component) instead, memoized
  // so we don't create a new component type (and remount) on every render.
  const Comp = useMemo(() => {
    return typeof as === "string" ? motion[as] : motion(as);
  }, [as]);

  return (
    <Comp
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className={`${base} ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </Comp>
  );
}
