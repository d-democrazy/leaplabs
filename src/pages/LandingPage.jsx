import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import LandingLayout from "../components/Layouts/LandingLayout";
import { useLoader } from "../hooks/useLoader";
import navbarContent from "../contents/navbar/navbar.json";
import heroContent from "../contents/hero/hero.json";
import programsContent from "../contents/programs/programs.json";
import whyUsContent from "../contents/why-us/whyUs.json";
import partnersContent from "../contents/partners/partners.json";
import galleryContent from "../contents/gallery/gallery.json";
import contributorsContent from "../contents/contributors/contributors.json";
import faqContent from "../contents/faq/faq.json";
import footerContent from "../contents/footer/footer.json";

const whyUsArticles = import.meta.glob("../contents/why-us/articles/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});

const landingData = {
  header: navbarContent.navbar,
  hero: heroContent.hero,
  programs: programsContent.programs,
  whyUs: whyUsContent.whyUs,
  whyUsArticles,
  partners: partnersContent.partners,
  gallery: galleryContent.gallery,
  contributors: contributorsContent.contributors,
  faq: faqContent.faq,
  footer: footerContent.footer,
};

function LandingPage() {
  const { pathname, hash } = useLocation();

  // Dismiss initial site loader once fonts & initial render are ready
  useLoader();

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

  return <LandingLayout data={landingData} />;
}

export default LandingPage;
