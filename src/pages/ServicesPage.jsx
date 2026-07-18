import Layout from "../components/layout/Layout";
import PageHero from "../components/ui/PageHero";
import Services from "../components/sections/Services";
import ElevatorTypes from "../components/sections/ElevatorTypes";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import CTA from "../components/sections/CTA";

export default function ServicesPage() {
  return (
    <Layout>
      <PageHero
        eyebrow="Services"
        title="Every stage of a lift's life, engineered in-house."
        description="Installation, modernization and maintenance — one accountable team from first survey to final sign-off."
      />
      <Services />
      <ElevatorTypes />
      <WhyChooseUs />
      <CTA />
    </Layout>
  );
}
