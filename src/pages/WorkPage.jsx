import Layout from "../components/layout/Layout";
import PageHero from "../components/ui/PageHero";
import Projects from "../components/sections/Projects";
import Testimonials from "../components/sections/Testimonials";
import CTA from "../components/sections/CTA";

export default function WorkPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Our Work"
        title="A portfolio built one precise installation at a time."
        description="Residential towers, commercial parks, hospitals and private villas — see where VERTIKA has already been at work."
      />
      <Projects />
      <Testimonials />
      <CTA />
    </Layout>
  );
}
