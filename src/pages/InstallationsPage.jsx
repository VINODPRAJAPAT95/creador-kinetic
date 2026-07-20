import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Layout from "../components/layout/Layout";

const INSTALLATIONS = [
  {
    title: "Hyundai Elevators, Escalators & Travelators",
    to: "/installations/hyundai-elevators",
    description:
      "Vertical transportation systems engineered for reliability, safety, and smooth performance across residential, commercial, and industrial spaces.",
  },
  {
    title: "K-Park Car Parking Systems from Kinetic",
    to: "/installations/kpark-car-parking",
    description:
      "Smart, space-efficient car parking solutions designed to maximize capacity and streamline vehicle movement in urban developments.",
  },
];

export default function InstallationsPage() {
  return (
    <Layout>
      <section className="container-fluid pt-32 md:pt-40 pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="max-w-3xl mb-14 md:mb-20"
        >
          <p className="font-ui text-xs uppercase tracking-[0.2em] text-cobalt mb-4">
            Installations
          </p>
          <h1 className="font-display text-4xl md:text-6xl text-ink leading-tight">
            Systems we install & support
          </h1>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          {INSTALLATIONS.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                to={item.to}
                className="group flex flex-col justify-between h-full p-8 md:p-10 rounded-2xl border border-ink/10 bg-pearl hover:bg-ink transition-colors duration-500"
              >
                <div>
                  <h2 className="font-display text-2xl md:text-3xl text-ink group-hover:text-pearl transition-colors duration-500 mb-4">
                    {item.title}
                  </h2>
                  <p className="font-body text-ink/60 group-hover:text-pearl/70 transition-colors duration-500">
                    {item.description}
                  </p>
                </div>
                <div className="flex items-center gap-2 mt-8 font-ui text-xs uppercase tracking-[0.15em] text-cobalt">
                  Learn more
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}