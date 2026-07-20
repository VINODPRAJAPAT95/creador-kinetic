import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

import project1 from "../../assets/images/projects/project-1.jpg";
import project2 from "../../assets/images/projects/project-2.jpg";
import project3 from "../../assets/images/projects/project-3.jpg";
import project4 from "../../assets/images/projects/project-4.jpg";
import project5 from "../../assets/images/projects/project-5.jpg";
import project6 from "../../assets/images/projects/project-6.jpg";

const PROJECT_IMAGES = [project1, project2, project3, project4, project5, project6];

function getImage(project, i) {
  return PROJECT_IMAGES[i] || project.image;
}

function ProjectCard({ project, image, delay }) {
  const [active, setActive] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay }}
      className="mb-6 break-inside-avoid"
    >
      <div
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => setActive(false)}
        onClick={() => setActive((a) => !a)}
        className="group relative w-full aspect-[4/5] cursor-pointer overflow-hidden border border-ink/10"
      >
        {/* Base image — always in the DOM, gently zooms when active */}
        <motion.img
          src={image}
          alt={project.name}
          className="absolute inset-0 w-full h-full object-cover"
          animate={{ scale: active ? 1.08 : 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" />

        {/* Front label — fades out as the red panel rises */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 p-5"
          animate={{ opacity: active ? 0 : 1, y: active ? 8 : 0 }}
          transition={{ duration: 0.35 }}
        >
          <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-red-400">
            {project.category}
          </span>
          <h3 className="font-display text-lg text-pearl mt-1">{project.name}</h3>
        </motion.div>

        {/* Red curtain — rises up from the bottom, masks the whole card */}
        <motion.div
          className="absolute inset-0 bg-red-600 z-[5]"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: active ? "inset(0% 0% 0% 0%)" : "inset(100% 0% 0% 0%)" }}
          transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
        />

        {/* Back content — sits on top of the red curtain, fades/slides in slightly after */}
        <motion.div
          className="absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-7"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: active ? 1 : 0, y: active ? 0 : 16 }}
          transition={{ duration: 0.4, delay: active ? 0.15 : 0, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <span className="font-ui text-[10px] uppercase tracking-[0.2em] text-red-100/80">
              {project.category}
            </span>
            <h3 className="font-display text-xl md:text-2xl text-pearl mt-2 leading-snug">
              {project.name}
            </h3>
            <p className="font-body text-sm text-red-50/90 mt-3">{project.location}</p>
          </div>

          <Link
            to={`/work/${project.id}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1.5 font-ui text-xs text-pearl border-b border-pearl/40 pb-1 w-fit hover:border-pearl transition-colors"
          >
            View Project <ArrowUpRight size={13} />
          </Link>
        </motion.div>

        {/* Accent top bar */}
        <motion.span
          className="absolute top-0 left-0 h-[3px] w-full bg-gradient-to-r from-red-400 to-red-600 origin-left z-20"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: active ? 1 : 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section className="bg-mist py-20 md:py-36">
      <div className="container-fluid">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12 md:mb-16">
          <SectionHeading eyebrow="Our Work" title="Featured Projects" />
          <Link
            to="/work"
            className="hidden md:inline-flex items-center gap-2 font-ui text-sm text-white bg-red-600 px-6 py-3 rounded-full shadow-md hover:bg-red-700 hover:shadow-lg active:scale-95 transition-all duration-300 w-fit"
          >
            View full portfolio <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 md:gap-6 [column-fill:_balance]">
          {PROJECTS.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              image={getImage(project, i)}
              delay={(i % 3) * 0.1}
            />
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