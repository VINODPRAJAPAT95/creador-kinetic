import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS, CONTACT_INFO } from "../../data/content";
import MagneticButton from "../ui/MagneticButton";

// Local logo imports
import groupLogo from "../../assets/logos/logo-group.png";
import vertikaLogo from "../../assets/logos/logo-kinetic.png";

function DualLogo({ scrolled }) {
  return (
    <Link to="/" className="flex items-center group">
      <div
        className={`relative flex bg-pearl/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.18)] border border-white/60 overflow-hidden transition-all duration-500 ${
          scrolled
            ? "flex-row rounded-2xl"
            : "flex-col rounded-t-2xl rounded-br-2xl"
        }`}
        style={
          !scrolled
            ? {
                // angled cut on bottom-left, like the reference card
                clipPath:
                  "polygon(0 0, 100% 0, 100% 100%, 22% 100%, 0 78%)",
              }
            : undefined
        }
      >
        {/* subtle top sheen */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent" />

        {/* Group / parent company logo — top slot when stacked */}
        <div
          className={`relative flex items-center justify-center transition-all duration-500 ${
            scrolled
              ? "h-12 md:h-14 px-4 md:px-5"
              : "h-20 md:h-24 px-6 pt-7 pb-2"
          }`}
        >
          <img
            src={groupLogo}
            alt="Group Company"
            className={`w-auto object-contain transition-all duration-500 ${
              scrolled ? "h-7 md:h-8" : "h-9 md:h-11"
            }`}
          />
        </div>

        {/* Divider — horizontal line when stacked, vertical strip when row */}
        <div
          className={`relative self-center bg-gradient-to-r from-transparent via-ink/25 to-transparent transition-all duration-500 ${
            scrolled
              ? "h-8 w-px md:h-9 bg-gradient-to-b"
              : "h-px w-4/5"
          }`}
        />

        {/* Main brand logo (Vertika) — bottom slot when stacked */}
        <div
          className={`relative flex items-center justify-center transition-all duration-500 ${
            scrolled ? "h-14 md:h-16 px-5 md:px-6" : "h-16 md:h-24 px-6 pt-2 pb-5"
          }`}
        >
          <img
            src={vertikaLogo}
            alt={BRAND.name}
            className={`w-auto object-contain transition-transform duration-500 group-hover:scale-105 ${
              scrolled ? "h-9 md:h-10" : "h-10 md:h-14"
            }`}
          />
        </div>

        {/* Cobalt accent bar — like an elevator indicator light */}
        <motion.span
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="absolute right-0 top-0 h-full w-[3px] bg-cobalt origin-top"
        />
      </div>
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-500 ${
          scrolled && !open ? "bg-ink/30 backdrop-blur-md border-b border-white/10" : ""
        }`}
      >
        <div
          className={`container-fluid flex items-center justify-between transition-all duration-500 ${
            scrolled ? "h-20 md:h-24" : "h-24 md:h-28"
          }`}
        >
          <DualLogo scrolled={scrolled} />

          <motion.button
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
            whileHover="hover"
            initial="rest"
            animate="rest"
            className="relative z-[70] flex items-center gap-3 px-6 py-4 rounded-2xl bg-pearl/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.18)] border border-white/60 font-ui text-xs uppercase tracking-[0.15em] text-ink overflow-hidden"
          >
            <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent -z-10" />
            <motion.span
              variants={{ rest: { scale: 0 }, hover: { scale: 1 } }}
              transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
              className="absolute inset-0 bg-ink rounded-2xl origin-center -z-10"
            />
            <motion.span
              variants={{ rest: { color: "#0e0e0e" }, hover: { color: "#f5f5f0" } }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {open ? "Close" : "Menu"}
            </motion.span>
            <motion.span
              variants={{ rest: { rotate: 0, color: "#0e0e0e" }, hover: { rotate: 90, color: "#f5f5f0" } }}
              transition={{ duration: 0.35 }}
              className="relative flex"
            >
              {open ? <X size={16} /> : <MenuIcon />}
            </motion.span>
          </motion.button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-pearl overflow-y-auto overscroll-contain"
            style={{ WebkitOverflowScrolling: "touch", height: "100dvh" }}
          >
            <div className="min-h-full w-full flex flex-col container-fluid py-8 md:py-10">
              <div className="flex items-center justify-between mb-16 md:mb-20">
                <DualLogo scrolled={true} />
                <motion.button
                  aria-label="Close menu"
                  onClick={() => setOpen(false)}
                  whileHover={{ rotate: 90, backgroundColor: "#0e0e0e" }}
                  transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
                  className="flex items-center justify-center w-11 h-11 md:w-12 md:h-12 rounded-full border border-ink/20 text-ink hover:text-pearl"
                >
                  <X size={18} />
                </motion.button>
              </div>

              <nav className="flex flex-col gap-1 flex-1">
                {NAV_LINKS.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    transition={{ duration: 0.5, delay: 0.08 * i + 0.15 }}
                    className="group border-b border-ink/10 py-3 md:py-4"
                  >
                    <Link
                      to={item.to}
                      className="flex items-center justify-between font-display text-3xl md:text-5xl text-ink/60 group-hover:text-ink transition-colors duration-300"
                    >
                      <span className="relative">
                        {item.label}
                        <span className="absolute left-0 -bottom-1 h-px w-0 bg-cobalt transition-all duration-500 group-hover:w-full" />
                      </span>
                      <ArrowUpRight
                        className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-cobalt"
                        size={28}
                      />
                    </Link>
                  </motion.div>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 pt-10 border-t border-ink/10 mt-6 pb-6"
              >
                <div className="font-body text-ink/60 text-sm space-y-1">
                  <p>{CONTACT_INFO.phone}</p>
                  <p>{CONTACT_INFO.email}</p>
                </div>
                <MagneticButton
                  as={Link}
                  to="/contact"
                  variant="outline"
                  className="border-ink/30 text-ink hover:bg-ink hover:text-pearl w-fit"
                >
                  Quote
                </MagneticButton>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 4H14M2 8H14M2 12H14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}