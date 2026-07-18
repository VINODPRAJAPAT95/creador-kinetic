import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

export default function Projects() {
  return (
    <section className="bg-mist py-28 md:py-36">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <SectionHeading
          
            eyebrow="Our Work"
            title="Featured Projects"
          />
          <Link
            to="/work"
            className="hidden md:inline-flex items-center gap-2 font-ui text-sm text-white bg-red-600 px-6 py-3 rounded-full shadow-md hover:bg-red-700 hover:shadow-lg active:scale-95 transition-all duration-300 w-fit"
          >
            View full portfolio <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [column-fill:_balance]">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
              className="relative mb-6 break-inside-avoid overflow-hidden border border-ink/10 group"
            >
              <img
                src={project.image}
                alt={project.name}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-red-900/85 via-red-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-red-500 mb-2">{project.category}</span>
                <h3 className="font-display text-xl text-pearl mb-1">{project.name}</h3>
                <p className="font-body text-sm text-silver mb-3">{project.location}</p>
                <span className="inline-flex items-center gap-1.5 font-ui text-xs text-pearl border-b border-pearl/30 pb-1 w-fit">
                  View Project <ArrowUpRight size={13} />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <Link
          to="/work"
          className="md:hidden mt-10 inline-flex items-center gap-2 font-ui text-sm text-white bg-red-600 px-6 py-3 rounded-full shadow-md hover:bg-red-700 active:scale-95 transition-all duration-300 w-fit"
        >
          View full portfolio <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}