import { motion } from "framer-motion";
import Layout from "../components/layout/Layout";
import PageHero from "../components/ui/PageHero";

const POSTS = [
  {
    title: "How to know when it's time to modernize your building's elevator",
    date: "Jun 2026",
    image: "https://picsum.photos/seed/vertika-blog-1/900/600",
  },
  {
    title: "Understanding EN 81 safety standards for passenger lifts",
    date: "May 2026",
    image: "https://picsum.photos/seed/vertika-blog-2/900/600",
  },
  {
    title: "The real cost of deferred elevator maintenance",
    date: "Apr 2026",
    image: "https://picsum.photos/seed/vertika-blog-3/900/600",
  },
];

export default function BlogPage() {
  return (
    <Layout>
      <PageHero eyebrow="Blog" title="Notes from the engineering floor." />
      <section className="bg-pearl py-28 md:py-36">
        <div className="container-fluid grid grid-cols-1 md:grid-cols-3 gap-8">
          {POSTS.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group"
            >
              <div className="overflow-hidden border border-ink/10 aspect-[4/3]">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <span className="font-ui text-xs text-ink/40 uppercase tracking-wide mt-4 block">{post.date}</span>
              <h3 className="font-display text-xl mt-2 leading-snug">{post.title}</h3>
            </motion.article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
