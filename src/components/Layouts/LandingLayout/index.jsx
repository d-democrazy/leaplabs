import DotBackground from "@/components/Background";
import Header from "./Sections/Header";
import Hero from "./Sections/Hero";
import Programs from "./Sections/Programs";
import WhyUs from "./Sections/WhyUs";
import Partner from "./Sections/Partner";
import Gallery from "./Sections/Gallery";
import Contributor from "./Sections/Contributors";
import Faq from "./Sections/Faq";
import Footer from "./Sections/Footer";

function LandingLayout({ data = {} }) {
  const {
    header,
    hero,
    programs,
    whyUs,
    whyUsArticles,
    partners,
    gallery,
    contributors,
    faq,
    footer,
  } = data;

  return (
    <div className="relative min-h-screen">
      <DotBackground />
      <Header data={header} heroId={hero?.id} />
      <Hero data={hero} />
      <Programs data={programs} />
      <WhyUs data={whyUs} articleFiles={whyUsArticles} />
      <Partner data={partners} />
      <Gallery data={gallery} />
      <Contributor data={contributors} />
      <Faq data={faq} />
      <Footer data={footer} />
    </div>
  );
}

export default LandingLayout;
