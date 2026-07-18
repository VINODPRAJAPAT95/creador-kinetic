import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Instagram, Linkedin, Facebook, Star, ArrowUp } from "lucide-react";
import { BRAND, CONTACT_INFO } from "../../data/content";
import FloorIndicator from "../ui/FloorIndicator";
import groupLogo from "../../assets/logos/logo-group.png";
import vertikaLogo from "../../assets/logos/logo-kinetic.png";

// Same email shown across the footer — update CONTACT_INFO.email in
// data/content.js to this value too, so it stays in sync everywhere else
// it's used (contact page, CTA, etc).
const FOOTER_EMAIL = "info@kinetic.com";

const COLS = [
  {
    title: "Company",
    links: [
      { label: "About Us", to: "/about" },
      { label: "Our Team", to: "/about#team" },
      { label: "Vision & Mission", to: "/about#vision" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Elevator Installation", to: "/services" },
      { label: "Modernization", to: "/services" },
      { label: "Maintenance & AMC", to: "/services" },
    ],
  },
  {
    title: "Quick Links",
    links: [
      { label: "Our Work", to: "/work" },
      { label: "Why Choose Us", to: "/#why-choose-us" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

function scrollTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function Footer() {
  return (
    <footer className="bg-pearl border-t border-ink/10">
      <div className="container-fluid pt-14 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 md:gap-6">
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link to="/" className="inline-flex items-center gap-2 w-fit">
              <span className="font-display text-2xl tracking-wide">{BRAND.name}</span>
            </Link>

            <div className="flex items-center gap-1 text-red-600">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={14} fill="currentColor" strokeWidth={0} />
              ))}
              <span className="ml-2 font-num text-sm text-ink/60">4.9 Google Rating</span>
            </div>
            <div className="flex items-center gap-4 text-ink/50">
              <a href="#" aria-label="Instagram" className="hover:text-red-600 transition-colors"><Instagram size={17} /></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-red-600 transition-colors"><Linkedin size={17} /></a>
              <a href="#" aria-label="Facebook" className="hover:text-red-600 transition-colors"><Facebook size={17} /></a>
            </div>
          </div>

          {COLS.map((col) => (
            <div key={col.title} className="flex flex-col gap-3">
              <h4 className="font-ui text-xs uppercase tracking-[0.2em] text-ink/40">{col.title}</h4>
              <ul className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="font-body text-sm text-ink/70 hover:text-red-600 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <h4 className="font-ui text-xs uppercase tracking-[0.2em] text-ink/40">Contact</h4>
            <p className="font-body text-sm text-ink/70">{CONTACT_INFO.phone}</p>
            <a
              href={`mailto:${FOOTER_EMAIL}`}
              className="font-body text-sm text-ink/70 hover:text-red-600 transition-colors w-fit"
            >
              {FOOTER_EMAIL}
            </a>
            <p className="font-body text-ink/70 text-sm leading-relaxed">{CONTACT_INFO.address}</p>
            <p className="font-body text-ink/50 text-xs pt-1">Mon – Sat, 9:00 AM – 7:00 PM</p>
          </div>

          {/* Both logos live here together now — nothing in the brand
              column above except the wordmark. */}
          <div className="md:col-span-4 flex flex-col items-center md:items-end justify-end gap-3 order-last">
            <div className="flex items-center justify-center gap-5 px-6 py-3 border border-ink/10 rounded bg-white/60">
              <img
                src={vertikaLogo}
                alt={`${BRAND.name} logo`}
                className="h-14 md:h-16 w-auto object-contain opacity-90"
              />
              <span className="w-px h-10 md:h-12 bg-ink/10" />
              <img
                src={groupLogo}
                alt="Group company logo"
                className="h-14 md:h-16 w-auto object-contain opacity-90"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mt-10 pt-5 border-t border-ink/10">
          <p className="font-body text-sm text-ink/40 text-center md:text-left">
            © {new Date().getFullYear()} {BRAND.name} Elevators Pvt. Ltd. All rights reserved.
            <span className="block md:inline md:ml-2 text-ink/30">Made by Creador Designs</span>
          </p>
          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -3 }}
            aria-label="Back to top"
            className="group"
          >
            <FloorIndicator floor="G" direction="up" small />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}