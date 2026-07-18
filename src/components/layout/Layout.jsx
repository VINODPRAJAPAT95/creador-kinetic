import Header from "./Header";
import Footer from "./Footer";
import useLenis from "../../hooks/useLenis";

export default function Layout({ children }) {
  useLenis();

  return (
    <div className="min-h-screen bg-pearl">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
