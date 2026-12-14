import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import LandingLayout from "@/components/Layouts/LandingLayout";
import navbarContent from "@/contents/landing-page/navbar/navbar.json";
import heroContent from "@/contents/landing-page/hero/hero.json";
import programsContent from "@/contents/landing-page/programs/programs.json";
import whyUsContent from "@/contents/landing-page/why-us/why-us.json";
import partnersContent from "@/contents/landing-page/partners/partners.json";
import galleryContent from "@/contents/landing-page/gallery/gallery.json";
import contributorsContent from "@/contents/landing-page/contributors/contributors.json";
import faqContent from "@/contents/landing-page/faq/faq.json";
import footerContent from "@/contents/landing-page/footer/footer.json";

const whyUsArticles = import.meta.glob(
  "@/contents/landing-page/why-us/articles/*.md",
  {
    query: "?raw",
    import: "default",
    eager: true,
  },
);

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
