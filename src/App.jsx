import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import WorkPage from "./pages/WorkPage";
import ContactPage from "./pages/ContactPage";
import Product from "./pages/Product";
import InstallationsPage from "./pages/InstallationsPage";
import HyundaiElevatorsPage from "./pages/installations/HyundaiElevatorsPage";
import KParkCarParkingPage from "./pages/installations/KParkCarParkingPage";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/layout/ScrollToTop";

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/work" element={<WorkPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/Product" element={<Product/>} />
        <Route path="/installations" element={<InstallationsPage />} />
        <Route path="/installations/hyundai-elevators" element={<HyundaiElevatorsPage />} />
        <Route path="/installations/kpark-car-parking" element={<KParkCarParkingPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}