import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";
import MagneticButton from "../components/ui/MagneticButton";

export default function NotFound() {
  return (
    <Layout>
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center pt-40 pb-20 container-fluid">
        <span className="font-num text-cobalt text-sm tracking-widest uppercase mb-4">Floor Not Found</span>
        <h1 className="font-display text-6xl md:text-8xl">404</h1>
        <p className="font-body text-ink/60 mt-4 max-w-md">
          This floor doesn't exist. Let's take you back to the ground level.
        </p>
        <MagneticButton as={Link} to="/" variant="solid" className="mt-8">
          Back Home
        </MagneticButton>
      </section>
    </Layout>
  );
}
