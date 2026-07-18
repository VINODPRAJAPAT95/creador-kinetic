import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

// Override display for specific service ids without touching the data file.
const OVERRIDES = {
  "02": {
    title: "Escalators & Travellators",
  },
};

// Images matched to each service by meaning (installation / escalators /
// maintenance) rather than a generic rotating pool — used only when
// content.js doesn't already provide service.image.
const IMAGE_BY_ID = {
  "01": "", // elevator installation / shaft
  "02": "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80", // escalator / travellator
  "03": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80", // maintenance / AMC / technician
};

// Fallback pool for any service ids beyond the three known above.
const IMAGE_POOL = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=0", // high-rise building
  "https://images.unsplash.com/photo-1565608438257-fac3c27beb36?w=900&q=80", // modernization / retrofit
  "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=900&q=80", // control panel / engineering
];

function getImage(service, index) {
  return service.image || IMAGE_BY_ID[service.id] || IMAGE_POOL[index % IMAGE_POOL.length];
}

export default function Services() {
  return (
    <section className="bg-pearl py-28 md:py-36">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
            total="09"
            eyebrow="What We Do"
            title="Engineering that moves with intent."
          />
          <Link to="/services" className="hidden md:flex items-center gap-2 font-ui text-sm border-b border-ink/20 pb-1 hover:border-red-600 hover:text-red-600 transition-colors w-fit">
            View all services <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service, i) => {
            const displayTitle = OVERRIDES[service.id]?.title ?? service.title;
            const imageSrc = getImage(service, i);

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ y: -10 }}
                className="group relative overflow-hidden border border-ink/10 h-[520px] flex flex-col justify-end"
              >
                {/* Base layer — image only, always visible */}
                <div className="absolute inset-0 overflow-hidden">
                  <motion.img
                    src={imageSrc}
                    alt={displayTitle}
                    className="h-full w-full object-cover"
                    whileHover={{ scale: 1.08 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                </div>

                {/* Red panel — rises from the bottom on hover, sits right behind the text */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 h-1/2 bg-red-600/90 backdrop-blur-sm z-[5]"
                  initial={{ y: "100%" }}
                  whileHover={{ y: "0%" }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Soft red glow above the panel, only visible while hovering */}
                <motion.div
                  className="absolute inset-x-0 bottom-1/2 h-16 bg-red-600/50 blur-2xl z-[4] pointer-events-none"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                />

                {/* Text layer */}
                <div className="relative z-10 p-8 flex flex-col gap-4">
                  {/* Main title — always visible, default state shows only this + image */}
                  <h3 className="font-display text-2xl text-pearl group-hover:text-red-50 transition-colors duration-500">
                    {displayTitle}
                  </h3>

                  {/* Everything below appears only on hover, on top of the red panel */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                    className="flex flex-col gap-4"
                  >
                    <span className="font-num text-xs text-red-100/80">{service.id}</span>

                    <p className="font-body text-sm text-pearl/90 leading-relaxed">
                      {service.description}
                    </p>

                    <span className="inline-flex items-center gap-2 font-ui text-sm text-pearl border-b border-pearl/40 pb-1 w-fit">
                      Learn more
                      <motion.span
                        className="flex"
                        whileHover={{ x: 3, rotate: 45 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowUpRight size={14} />
                      </motion.span>
                    </span>
                  </motion.div>
                </div>

                {/* Top accent bar — red gradient sweep on hover */}
                <motion.span
                  className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-red-500 to-red-700 origin-left z-10"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />

                <div className="absolute inset-0 border border-transparent group-hover:border-red-500/40 transition-colors duration-500 pointer-events-none z-10" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}