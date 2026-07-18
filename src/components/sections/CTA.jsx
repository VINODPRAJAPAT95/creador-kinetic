import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Phone } from "lucide-react";
import { CONTACT_INFO } from "../../data/content";
import MagneticButton from "../ui/MagneticButton";

// Demo background — swap for your own building/elevator photo.
// Unsplash License: free to use, no attribution required.
const BG_IMAGE =
  "https://images.unsplash.com/photo-1778424446970-e7dad8209d9b?w=2000&q=80&auto=format&fit=crop";

export default function CTA() {
  return (
    <section className="relative bg-ink py-28 md:py-36 overflow-hidden">
      {/* ---------- background photo ---------- */}
      <div className="absolute inset-0">
        <img
          src={BG_IMAGE}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
        {/* dark wash so pearl/cobalt text stays legible + keeps the "ink" mood */}
        <div className="absolute inset-0 bg-ink/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      </div>

      {/* ambient glows, now sitting on top of the photo */}
      <motion.div
        animate={{ x: ["0%", "6%", "0%"], y: ["0%", "4%", "0%"] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -left-32 top-0 w-[36rem] h-[36rem] bg-cobalt/10 blur-3xl"
      />
      <motion.div
        animate={{ x: ["0%", "-6%", "0%"], y: ["0%", "-4%", "0%"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -right-32 bottom-0 w-[30rem] h-[30rem] bg-silver/10 blur-3xl"
      />

      <div className="container-fluid relative text-center flex flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-display text-pearl text-4xl md:text-6xl font-medium max-w-3xl text-balance"
        >
          Let's Elevate Your Next Project
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-body text-silver text-lg mt-6 max-w-xl"
        >
          Need a reliable elevator installation partner? Contact our experts today.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-10"
        >
          <MagneticButton
            as={Link}
            to="/contact"
            variant="solid"
            className="bg-cobalt hover:bg-pearl hover:text-ink"
          >
            Get Free Quote <ArrowUpRight size={16} />
          </MagneticButton>

          <RingingCallButton />
        </motion.div>
      </div>
    </section>
  );
}

// Call Now button — buzzes like an incoming call: a quick shake burst,
// a pause, then it repeats. Expanding rings behind the icon sell the
// "ringing" read even before the shake kicks in.
function RingingCallButton() {
  return (
    <MagneticButton
      as="a"
      href={`tel:${CONTACT_INFO.phone.replace(/\s/g, "")}`}
      variant="outline"
      className="relative border-pearl/30 text-pearl hover:bg-pearl hover:text-ink overflow-visible"
    >
      <span className="relative inline-flex items-center justify-center">
        {/* expanding call rings */}
        <RingPulse delay={0} />
        <RingPulse delay={0.6} />
        <motion.span
          className="relative z-10 inline-flex"
          animate={{
            rotate: [0, -14, 12, -10, 8, -4, 0, 0, 0, 0],
            x: [0, -1.5, 1.5, -1, 1, -0.5, 0, 0, 0, 0],
          }}
          transition={{
            duration: 1,
            times: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.85, 1],
            repeat: Infinity,
            repeatDelay: 1.6,
            ease: "easeInOut",
          }}
        >
          <Phone size={16} />
        </motion.span>
      </span>
      <span className="ml-2">Call Now</span>
    </MagneticButton>
  );
}

function RingPulse({ delay = 0 }) {
  return (
    <motion.span
      className="absolute inset-0 rounded-full border border-cobalt/70"
      initial={{ opacity: 0.6, scale: 0.6 }}
      animate={{ opacity: 0, scale: 2.2 }}
      transition={{
        duration: 1.4,
        repeat: Infinity,
        repeatDelay: 1.2,
        delay,
        ease: "easeOut",
      }}
    />
  );
}