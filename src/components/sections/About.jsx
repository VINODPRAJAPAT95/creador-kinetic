import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CountUp from "../ui/Counter";
import { useInView } from "react-intersection-observer";
import { ArrowUpRight } from "lucide-react";
import { ABOUT_STATS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import MagneticButton from "../ui/MagneticButton";

export default function About() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.3 });

  return (
    <section id="company" className="bg-mist py-28 md:py-36 overflow-hidden">
      <div className="container-fluid grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left — image + floating stat */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <div className="relative aspect-[4/5] overflow-hidden border border-ink/10">
            <motion.img
              src="https://www.eliteelevators.com/wp-content/uploads/2026/04/how-home-lift-installed.webp"
              alt="Kinetic engineers installing and calibrating an elevator system on site"
              initial={{ scale: 1.15 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover"
            />
            {/* thin red edge, top of the frame — small recurring accent */}
            <div className="absolute top-0 inset-x-0 h-1 bg-red-600" />
          </div>

          <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="absolute -bottom-8 -right-4 md:right-8 md:-bottom-10 glass px-8 py-7 flex gap-10 border-ink/10"
          >
            {ABOUT_STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-num text-3xl md:text-4xl text-red-600">
                  <CountUp end={stat.value} duration={2} start={inView} suffix={stat.suffix} />
                </span>
                <span className="font-ui text-xs uppercase tracking-wide text-ink/50 mt-1 max-w-[8rem]">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-6 -left-6 hidden md:block w-24 h-24 border border-red-500/40"
          />
        </motion.div>

        {/* Right — copy */}
        <div>
          <SectionHeading
           
            eyebrow="About Kinetic"
            title="A Korean-Indian joint venture, built on precision."
            description="Kinetic Hyundai Elevator & Movement Technologies (KHEMTL) is a joint venture between Pune's Firodia Group — with Kinetic Engineering Limited as its flagship company — and Hyundai Elevator Co., Ltd. (HELCO) of Korea, a pioneer and one of Korea's top manufacturers of elevators, escalators and travelators. KHEMTL is the exclusive India representative of HELCO, and markets, installs and maintains Hyundai elevators, escalators and travelators across the country. KHEMTL also runs the group's indigenous multi-level mechanized car parking systems business, pioneered by the Kinetic group in India."
          />

          <p className="mt-6 font-body text-ink/70 leading-relaxed">
            Beyond lifts and escalators, HELCO's range extends to Airport
            Logistics (cargo and baggage handling) systems, Automated
            Warehousing systems and Platform Screen Doors.{" "}
            <a
              href="http://www.hyundaielevator.co.kr/english/html/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-600 hover:text-red-700 underline underline-offset-2 transition-colors"
            >
              Learn more about HELCO
            </a>
            .
          </p>

          <MagneticButton
            as={Link}
            to="/about"
            variant="solid"
            className="mt-10 bg-red-600 hover:bg-ink"
          >
            About Company <ArrowUpRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}