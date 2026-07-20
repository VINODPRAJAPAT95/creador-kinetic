import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight, PhoneCall } from "lucide-react";
import { CONTACT_INFO, REGIONAL_OFFICES, SERVICED_LOCATIONS } from "../../data/content";
import SectionHeading from "../ui/SectionHeading";
import MagneticButton from "../ui/MagneticButton";

const FIELD_CLASS =
  "w-full bg-transparent border-b border-ink/20 py-3 font-body text-ink placeholder:text-ink/40 focus:outline-none focus:border-cobalt transition-colors";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section id="contact" className="bg-pearl py-20 md:py-36">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's plan your installation."
          description="Tell us about your building and we'll get back within one business day with a tailored proposal."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 mt-12 md:mt-16">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass p-6 sm:p-8 md:p-10 flex flex-col gap-6 md:gap-7 border-ink/10 h-fit"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-7">
              <input required placeholder="Full name" className={FIELD_CLASS} />
              <input required type="tel" placeholder="Phone number" className={FIELD_CLASS} />
            </div>
            <input required type="email" placeholder="Email address" className={FIELD_CLASS} />
            <select defaultValue="" required className={FIELD_CLASS}>
              <option value="" disabled>Select a service</option>
              <option>Elevator Installation</option>
              <option>Modernization</option>
              <option>Maintenance & AMC</option>
              <option>Something else</option>
            </select>
            <textarea rows={4} placeholder="Tell us about your project" className={FIELD_CLASS} />

            <MagneticButton type="submit" variant="solid" className="mt-2 w-fit">
              {sent ? "Message Sent" : "Submit Enquiry"} <ArrowUpRight size={16} />
            </MagneticButton>
            {sent && (
              <p className="font-body text-sm text-cobalt">
                Thank you — a KINETIC HYUNDAI engineer will reach out shortly.
              </p>
            )}
          </motion.form>

          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-5 md:gap-6"
          >
            {/* Map */}
            <div className="border border-ink/10 overflow-hidden h-56 sm:h-64 md:h-72">
              <iframe
                title="Kinetic Hyundai office location"
                src={CONTACT_INFO.mapEmbed}
                className="w-full h-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Head office */}
            <div className="glass p-6 flex flex-col gap-3 border-ink/10">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-cobalt shrink-0" />
                <span className="font-ui text-xs uppercase tracking-wide text-ink/40">
                  {CONTACT_INFO.headOfficeLabel}
                </span>
              </div>
              <p className="font-body text-sm text-ink/70 leading-relaxed">
                {CONTACT_INFO.companyName}
              </p>
              <p className="font-body text-ink leading-relaxed">{CONTACT_INFO.address}</p>
            </div>

            {/* Phone / email / toll-free grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass p-5 sm:p-6 flex flex-col gap-2 border-ink/10">
                <Phone size={18} className="text-cobalt" />
                <span className="font-ui text-xs uppercase text-ink/40">Phone</span>
                <span className="font-body text-ink">{CONTACT_INFO.phone}</span>
              </div>
              <div className="glass p-5 sm:p-6 flex flex-col gap-2 border-ink/10">
                <PhoneCall size={18} className="text-cobalt" />
                <span className="font-ui text-xs uppercase text-ink/40">Toll Free</span>
                <span className="font-body text-ink">{CONTACT_INFO.tollFree}</span>
              </div>
              <div className="glass p-5 sm:p-6 flex flex-col gap-2 border-ink/10 sm:col-span-2">
                <Mail size={18} className="text-cobalt" />
                <span className="font-ui text-xs uppercase text-ink/40">Inquiries</span>
                <span className="font-body text-ink">{CONTACT_INFO.inquiryPhone}</span>
                <span className="font-body text-ink break-all">{CONTACT_INFO.email}</span>
              </div>
            </div>

            <a
              href={CONTACT_INFO.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-center gap-2 bg-ink text-pearl font-ui text-sm py-4 hover:bg-cobalt transition-colors"
            >
              <MessageCircle size={16} /> Chat on WhatsApp
            </a>
          </motion.div>
        </div>

        {/* Regional / Area offices */}
        <div className="mt-16 md:mt-24">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="font-display text-xl md:text-2xl text-ink mb-8"
          >
            Regional Offices
          </motion.h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {REGIONAL_OFFICES.map((office, i) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: (i % 10) * 0.05 }}
                whileHover={{ y: -4 }}
                className="glass p-4 sm:p-5 border-ink/10 flex flex-col gap-1.5 group"
              >
                <span className="font-ui text-sm text-ink group-hover:text-cobalt transition-colors">
                  {office.city}
                </span>
                <span className="font-body text-xs text-ink/50">{office.phone}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Other Serviced Locations — animated tag cloud */}
        <div className="mt-16 md:mt-24">
          <motion.h3
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="font-display text-xl md:text-2xl text-ink mb-3"
          >
            Other Serviced Locations
          </motion.h3>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-body text-sm text-ink/50 mb-8 max-w-xl"
          >
            Beyond our head and regional offices, our technicians provide installation and AMC support across these cities.
          </motion.p>

          <div className="flex flex-wrap gap-2.5 sm:gap-3">
            {SERVICED_LOCATIONS.map((city, i) => (
              <motion.span
                key={city}
                initial={{ opacity: 0, y: 12, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.35,
                  delay: (i % 14) * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.06, backgroundColor: "#dc2626", color: "#fef2f2" }}
                className="inline-flex items-center px-4 py-2 rounded-full border border-ink/15 font-ui text-xs sm:text-sm text-ink/70 cursor-default transition-colors"
              >
                {city}
              </motion.span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}