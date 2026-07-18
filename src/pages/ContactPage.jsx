import Layout from "../components/layout/Layout";
import PageHero from "../components/ui/PageHero";
import Contact from "../components/sections/Contact";

export default function ContactPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Contact"
        title="Tell us about your building."
        description="Whether it's a new installation or an ageing lift that needs modernizing, our engineers respond within one business day."
      />
      <Contact />
    </Layout>
  );
}
