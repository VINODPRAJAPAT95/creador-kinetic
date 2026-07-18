import { motion } from "framer-motion";
import { ShieldCheck, Gem, Headphones, Siren, Timer, Cpu } from "lucide-react";
import { WHY_CHOOSE_US } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

const ICONS = [ShieldCheck, Gem, Headphones, Siren, Timer, Cpu];

export default function WhyChooseUs() {
  return (
  <section id="why-choose-us" className="bg-pearl py-28 md:py-36">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Why Choose Us"
          title={
            <>
              Precision is not a feature.
          
              It's the standard.
            </>
          }
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
          {WHY_CHOOSE_US.map((item, i) => {
            const Icon = ICONS[i];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                whileHover={{ y: -6 }}
                className="group border border-ink/10 p-8 flex flex-col gap-5 hover:border-red-600/40 hover:shadow-[0_20px_50px_-20px_rgba(220,38,38,0.25)] transition-all duration-500"
              >
                <div className="w-12 h-12 flex items-center justify-center bg-mist text-ink group-hover:bg-red-600 group-hover:text-pearl transition-colors duration-500">
                  <Icon size={20} strokeWidth={1.6} />
                </div>
                <h3 className="font-display text-xl">{item.title}</h3>
                <p className="font-body text-sm text-ink/60 leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}