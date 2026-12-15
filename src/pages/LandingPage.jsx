import LandingLayout from "@/components/Layouts/LandingLayout";
import heroContent from "@/contents/landing-page/hero/hero.json";
import programsContent from "@/contents/landing-page/programs/programs.json";
import whyUsContent from "@/contents/landing-page/why-us/why-us.json";
import partnersContent from "@/contents/landing-page/partners/partners.json";
import galleryContent from "@/contents/landing-page/gallery/gallery.json";
import contributorsContent from "@/contents/landing-page/contributors/contributors.json";
import faqContent from "@/contents/landing-page/faq/faq.json";

const whyUsArticles = import.meta.glob(
  "@/contents/landing-page/why-us/articles/*.md",
  {
    query: "?raw",
    import: "default",
    eager: true,
  },
);

const landingData = {
  hero: heroContent.hero,
  programs: programsContent.programs,
  whyUs: whyUsContent.whyUs,
  whyUsArticles,
  partners: partnersContent.partners,
  gallery: galleryContent.gallery,
  contributors: contributorsContent.contributors,
  faq: faqContent.faq,
};

function LandingPage() {
  return <LandingLayout data={landingData} />;
}

export default LandingPage;
