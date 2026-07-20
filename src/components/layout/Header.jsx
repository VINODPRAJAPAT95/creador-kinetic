import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, ArrowUpRight } from "lucide-react";
import { BRAND, NAV_LINKS, CONTACT_INFO } from "../../data/content";

import groupLogo from "../../assets/logos/logo-group.png";
import vertikaLogo from "../../assets/logos/logo-kinetic.png";

function DualLogo({ scrolled }) {
  return (
    <Link to="/" className="flex items-center group">
      <div
        className={`relative flex bg-pearl/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.18)] border border-white/60 overflow-hidden transition-all duration-500 ${
          scrolled ? "flex-row rounded-2xl" : "flex-col rounded-t-2xl rounded-br-2xl"
        }`}
        style={
          !scrolled
            ? { clipPath: "polygon(0 0, 100% 0, 100% 100%, 22% 100%, 0 78%)" }
            : undefined
        }
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/50 to-transparent" />
        <div
          className={`relative flex items-center justify-center transition-all duration-500 ${
            scrolled ? "h-12 md:h-14 px-4 md:px-5" : "h-20 md:h-24 px-6 pt-7 pb-2"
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
        <div
          className={`relative self-center bg-gradient-to-r from-transparent via-ink/25 to-transparent transition-all duration-500 ${
            scrolled ? "h-8 w-px md:h-9 bg-gradient-to-b" : "h-px w-4/5"
          }`}
        />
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
  const [expanded, setExpanded] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [location.pathname]);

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

  // Split nav links into two roughly equal columns
  const mid = Math.ceil(NAV_LINKS.length / 2);
  const col1 = NAV_LINKS.slice(0, mid);
  const col2 = NAV_LINKS.slice(mid);

  const renderItem = (item, i) => {
    const hasChildren = item.children && item.children.length > 0;
    const isExpanded = expanded === item.label;

    return (
      <motion.li
        key={item.label}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 * i + 0.1 }}
        className="border-b border-ink/10 pb-3 md:pb-4"
      >
        {hasChildren ? (
          <>
            <button
              type="button"
              onClick={() => setExpanded(isExpanded ? null : item.label)}
              aria-expanded={isExpanded}
              className="w-full flex items-center justify-between font-display text-xl md:text-2xl lg:text-3xl text-ink/70 hover:text-ink transition-colors duration-300 text-left"
            >
              <span>{item.label}</span>
              <motion.span
                animate={{ rotate: isExpanded ? 180 : 0 }}
                transition={{ duration: 0.3 }}
                className="text-cobalt shrink-0 ml-3"
              >
                <ChevronDown size={20} />
              </motion.span>
            </button>

            <AnimatePresence>
              {isExpanded && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.65, 0, 0.35, 1] }}
                  className="overflow-hidden"
                >
                  <div className="flex flex-col gap-2.5 pt-3 pl-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        to={child.to}
                        className="group/child flex items-center gap-2 font-body text-xs md:text-sm text-ink/50 hover:text-cobalt transition-colors duration-300 leading-snug"
                      >
                        <span className="w-1 h-1 rounded-full bg-cobalt/50 shrink-0 group-hover/child:bg-cobalt transition-colors" />
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          <Link
            to={item.to}
            className="flex items-center justify-between font-display text-xl md:text-2xl lg:text-3xl text-ink/70 hover:text-ink transition-colors duration-300"
          >
            <span>{item.label}</span>
            <ArrowUpRight
              size={18}
              className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 text-cobalt hidden md:block"
            />
          </Link>
        )}
      </motion.li>
    );
  };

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
            className="fixed inset-0 z-[60] bg-pearl overflow-hidden"
            style={{ height: "100dvh" }}
          >
            <div className="h-full w-full flex flex-col container-fluid py-6 md:py-8">
              {/* Top bar: logo + close */}
              <div className="flex items-center justify-between mb-6 md:mb-10 shrink-0">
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

              {/* Section 1 + 2: two nav columns, no scroll */}
              <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-2 gap-x-10 lg:gap-x-16 gap-y-2 overflow-hidden">
                <ul className="flex flex-col justify-start gap-2.5 md:gap-3 overflow-hidden">
                  {col1.map((item, i) => renderItem(item, i))}
                </ul>
                <ul className="flex flex-col justify-start gap-2.5 md:gap-3 overflow-hidden">
                  {col2.map((item, i) => renderItem(item, i + col1.length))}
                </ul>
              </div>

              {/* Section 3: contact / address */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="shrink-0 pt-5 md:pt-6 mt-3 border-t border-ink/10"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-6">
                  <div className="flex flex-col sm:flex-row sm:gap-8 gap-1.5 font-body text-ink/60 text-xs md:text-sm">
                    <p>
                      <span className="text-ink/40 mr-1.5">T:</span>
                      {CONTACT_INFO.phone}
                    </p>
                    <p>
                      <span className="text-ink/40 mr-1.5">E:</span>
                      {CONTACT_INFO.email}
                    </p>
                    {CONTACT_INFO.address && (
                      <p>
                        <span className="text-ink/40 mr-1.5">A:</span>
                        {CONTACT_INFO.address}
                      </p>
                    )}
                  </div>
                  <Link
                    to="/contact"
                    className="font-ui text-xs uppercase tracking-[0.15em] text-cobalt hover:text-ink transition-colors duration-300 flex items-center gap-1.5 w-fit"
                  >
                    Get a Quote
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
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