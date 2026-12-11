import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import DotBackground from "../components/Background";
import Header from "../components/Sections/Header";
import Hero from "../components/Sections/Hero";
import Programs from "../components/Sections/Programs";
import WhyUs from "../components/Sections/WhyUs";
import Partner from "../components/Sections/Partner";
import Gallery from "../components/Sections/Gallery";
import Contributor from "../components/Sections/Contributors";
import Faq from "../components/Sections/Faq";
import Footer from "../components/Sections/Footer";

function LandingPage() {
  const { pathname, hash } = useLocation();

  // Dismiss initial site loader once fonts & initial render are ready
  useEffect(() => {
    const dismissLoader = async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const loader = document.getElementById("app-loader");
      if (loader) {
        loader.classList.add("fade-out");
        setTimeout(() => loader.remove(), 450);
      }
    };

    dismissLoader();
  }, []);

  // Handle hash and route scroll behavior
  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return (
    <div className="relative min-h-screen">
      <DotBackground />
      <Header />
      <Hero />
      <Programs />
      <WhyUs />
      <Partner />
      <Gallery />
      <Contributor />
      <Faq />
      <Footer />
    </div>
  );
}

export default LandingPage;
