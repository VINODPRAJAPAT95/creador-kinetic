import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, ArrowUpRight } from "lucide-react";
import { CONTACT_INFO } from "../../data/content";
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
    <section id="contact" className="bg-pearl py-28 md:py-36">
      <div className="container-fluid">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's plan your installation."
          description="Tell us about your building and we'll get back within one business day with a tailored proposal."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          {/* Form */}
          <motion.form
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="glass p-8 md:p-10 flex flex-col gap-7 border-ink/10"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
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
                Thank you — a VERTIKA engineer will reach out shortly.
              </p>
            )}
          </motion.form>

          {/* Info + map */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-6"
          >
            <div className="border border-ink/10 overflow-hidden h-64 md:h-72">
              <iframe
                title="VERTIKA office location"
                src={CONTACT_INFO.mapEmbed}
                className="w-full h-full grayscale contrast-125"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass p-6 flex flex-col gap-2 border-ink/10">
                <Phone size={18} className="text-cobalt" />
                <span className="font-ui text-xs uppercase text-ink/40">Phone</span>
                <span className="font-body text-ink">{CONTACT_INFO.phone}</span>
              </div>
              <div className="glass p-6 flex flex-col gap-2 border-ink/10">
                <Mail size={18} className="text-cobalt" />
                <span className="font-ui text-xs uppercase text-ink/40">Email</span>
                <span className="font-body text-ink break-all">{CONTACT_INFO.email}</span>
              </div>
              <div className="glass p-6 flex flex-col gap-2 border-ink/10 sm:col-span-2">
                <MapPin size={18} className="text-cobalt" />
                <span className="font-ui text-xs uppercase text-ink/40">Office</span>
                <span className="font-body text-ink">{CONTACT_INFO.address}</span>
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
      </div>
    </section>
  );
}
