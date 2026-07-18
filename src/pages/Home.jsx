import { useState } from "react";
import Layout from "../components/layout/Layout";
import Preloader from "../components/sections/Preloader";
import Hero from "../components/sections/Hero";
import Services from "../components/sections/Services";
import About from "../components/sections/About";
import ElevatorTypes from "../components/sections/ElevatorTypes";
import Presence from "../components/sections/Presence";
import Projects from "../components/sections/Projects";
import WhyChooseUs from "../components/sections/WhyChooseUs";
import Testimonials from "../components/sections/Testimonials";
import Contact from "../components/sections/Contact";
import CTA from "../components/sections/CTA";

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Preloader onDone={() => setLoading(false)} />}
      <Layout>
        <Hero />
        <Services />
        <About />
        <ElevatorTypes />
        <Presence />
        <Projects />
        <WhyChooseUs />
        <Testimonials />
        <Contact />
        <CTA />
      </Layout>
    </>
  );
}
