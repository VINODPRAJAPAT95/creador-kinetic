import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % TESTIMONIALS.length), 5500);
    return () => clearInterval(id);
  }, []);

  const item = TESTIMONIALS[index];

  return (
    <section className="relative bg-ink py-28 md:py-36 overflow-hidden">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-cobalt/10 blur-3xl" />
      <div className="container-fluid relative">
        <SectionHeading
        
          eyebrow="Testimonials"
          title="What our clients say."
          align="center"
          light
        />

        <div className="max-w-3xl mx-auto mt-16 relative">
          <Quote className="text-cobalt/40 mx-auto mb-6" size={40} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="glass-dark px-8 py-12 md:px-16 md:py-14 text-center flex flex-col items-center"
            >
              <div className="flex gap-1 text-cobalt mb-6">
                {Array.from({ length: item.rating }).map((_, i) => (
                  <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
                ))}
              </div>
              <p className="font-display text-xl md:text-2xl text-pearl leading-snug max-w-2xl text-balance">
                “{item.review}”
              </p>
              <div className="flex items-center gap-4 mt-8">
                <img src={item.image} alt={item.name} className="w-12 h-12 object-cover border border-pearl/20" />
                <div className="text-left">
                  <p className="font-ui text-sm text-pearl">{item.name}</p>
                  <p className="font-body text-xs text-silver">{item.company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setIndex((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)}
              aria-label="Previous testimonial"
              className="w-10 h-10 flex items-center justify-center border border-pearl/20 text-pearl hover:bg-pearl hover:text-ink transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-1.5 transition-all duration-300 ${i === index ? "w-8 bg-cobalt" : "w-1.5 bg-pearl/30"}`}
                />
              ))}
            </div>
            <button
              onClick={() => setIndex((i) => (i + 1) % TESTIMONIALS.length)}
              aria-label="Next testimonial"
              className="w-10 h-10 flex items-center justify-center border border-pearl/20 text-pearl hover:bg-pearl hover:text-ink transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
