import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

const OVERRIDES = {
  "02": {
    title: "Escalators & Travellators",
  },
};

const IMAGE_BY_ID = {
  "01": "",
  "02": "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&q=80",
  "03": "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=900&q=80",
};

const IMAGE_POOL = [
  "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=900&q=80",
  "https://images.unsplash.com/photo-1565608438257-fac3c27beb36?w=900&q=80",
  "https://images.unsplash.com/photo-1531973576160-7125cd663d86?w=900&q=80",
];

function getImage(service, index) {
  return service.image || IMAGE_BY_ID[service.id] || IMAGE_POOL[index % IMAGE_POOL.length];
}

export default function Services() {
  const [activeId, setActiveId] = useState(null);

  return (
    <section className="bg-pearl py-20 md:py-36">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <SectionHeading
            total="09"
            eyebrow="What We Do"
            title="Engineering that moves with intent."
          />
          <Link
            to="/services"
            className="hidden md:flex items-center gap-2 font-ui text-sm border-b border-ink/20 pb-1 hover:border-red-600 hover:text-red-600 transition-colors w-fit"
          >
            View all services <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((service, i) => {
            const displayTitle = OVERRIDES[service.id]?.title ?? service.title;
            const imageSrc = getImage(service, i);
            const isActive = activeId === service.id;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                onMouseEnter={() => setActiveId(service.id)}
                onMouseLeave={() => setActiveId((prev) => (prev === service.id ? null : prev))}
                onClick={() =>
                  setActiveId((prev) => (prev === service.id ? null : service.id))
                }
                className="group relative overflow-hidden border border-ink/10 h-[380px] sm:h-[440px] md:h-[520px] flex flex-col justify-end cursor-pointer"
              >
                {/* Base image layer */}
                <div className="absolute inset-0 overflow-hidden">
                  <motion.img
                    src={imageSrc}
                    alt={displayTitle}
                    className="h-full w-full object-cover"
                    animate={{ scale: isActive ? 1.08 : 1 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/30 to-transparent" />
                </div>

                {/* Red curtain reveal — masks up from the bottom */}
                <motion.div
                  className="absolute inset-x-0 bottom-0 h-full bg-red-600/95 z-[5]"
                  initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                  animate={{
                    clipPath: isActive ? "inset(38% 0% 0% 0%)" : "inset(100% 0% 0% 0%)",
                  }}
                  transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
                />

                {/* Soft red glow */}
                <motion.div
                  className="absolute inset-x-0 bottom-[62%] h-16 bg-red-600/50 blur-2xl z-[4] pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isActive ? 1 : 0 }}
                  transition={{ duration: 0.4 }}
                />

                {/* Top accent bar */}
                <motion.span
                  className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-red-500 to-red-700 origin-left z-10"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isActive ? 1 : 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Text layer */}
                <div className="relative z-10 p-5 sm:p-6 md:p-8 flex flex-col gap-3 md:gap-4">
                  <motion.h3
                    className="font-display text-xl sm:text-2xl leading-snug"
                    animate={{ color: isActive ? "#fef2f2" : "#f5f5f0" }}
                    transition={{ duration: 0.4 }}
                  >
                    {displayTitle}
                  </motion.h3>

                  <motion.div
                    initial={false}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      y: isActive ? 0 : 16,
                      height: isActive ? "auto" : 0,
                    }}
                    transition={{ duration: 0.4, delay: isActive ? 0.12 : 0, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col gap-3 md:gap-4 overflow-hidden"
                  >
                    <span className="font-num text-xs text-red-100/80">{service.id}</span>

                    <p className="font-body text-sm text-pearl/90 leading-relaxed">
                      {service.description}
                    </p>

                    <span className="inline-flex items-center gap-2 font-ui text-sm text-pearl border-b border-pearl/40 pb-1 w-fit">
                      Learn more
                      <motion.span
                        className="flex"
                        animate={{ x: isActive ? 3 : 0, rotate: isActive ? 45 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <ArrowUpRight size={14} />
                      </motion.span>
                    </span>
                  </motion.div>
                </div>

                {/* Active border ring */}
                <div
                  className={`absolute inset-0 border pointer-events-none z-10 transition-colors duration-500 ${
                    isActive ? "border-red-500/40" : "border-transparent"
                  }`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}