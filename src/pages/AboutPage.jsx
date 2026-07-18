import { motion } from "framer-motion";
import Layout from "../components/layout/Layout";
import PageHero from "../components/ui/PageHero";
import About from "../components/sections/About";
import SectionHeading from "../components/ui/SectionHeading";
import CTA from "../components/sections/CTA";

const TEAM = [
  { name: "Ritika Sharma", role: "Founder & Chief Engineer", image: "https://picsum.photos/seed/vertika-team-1/600/700" },
  { name: "Vivaan Kapoor", role: "Head of Installations", image: "https://picsum.photos/seed/vertika-team-2/600/700" },
  { name: "Ananya Desai", role: "Controls & Systems Lead", image: "https://picsum.photos/seed/vertika-team-3/600/700" },
  { name: "Rohan Verma", role: "Client Success Director", image: "https://picsum.photos/seed/vertika-team-4/600/700" },
];

export default function AboutPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="About VERTIKA"
        title="Built by engineers, run on precision."
        description="A team of structural, mechanical and controls engineers dedicated to one discipline: vertical transportation done right."
      />
      <About />

      <section id="vision" className="bg-ink py-28 md:py-36">
        <div className="container-fluid grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="border-l-2 border-cobalt pl-8"
          >
            <span className="font-num text-xs text-silver uppercase tracking-widest">Vision</span>
            <h3 className="font-display text-2xl md:text-3xl text-pearl mt-4">
              To be India's most trusted name in vertical transportation engineering.
            </h3>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="border-l-2 border-cobalt pl-8"
          >
            <span className="font-num text-xs text-silver uppercase tracking-widest">Mission</span>
            <h3 className="font-display text-2xl md:text-3xl text-pearl mt-4">
              Deliver every installation with structural integrity, safety and craftsmanship — on schedule, every time.
            </h3>
          </motion.div>
        </div>
      </section>

      <section id="team" className="bg-pearl py-28 md:py-36">
        <div className="container-fluid">
          <SectionHeading eyebrow="Our Team" title="The people behind every installation." align="center" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="group"
              >
                <div className="overflow-hidden border border-ink/10 aspect-[3/4]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
                  />
                </div>
                <h4 className="font-display text-lg mt-4">{member.name}</h4>
                <p className="font-body text-sm text-ink/50">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </Layout>
  );
}
