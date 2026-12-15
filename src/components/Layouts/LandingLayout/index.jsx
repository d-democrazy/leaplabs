import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import Hero from "../Sections/Hero";
import Programs from "../Sections/Programs";
import WhyUs from "../Sections/WhyUs";
import Partner from "../Sections/Partner";
import Gallery from "../Sections/Gallery";
import Contributor from "../Sections/Contributors";
import Faq from "../Sections/Faq";

function LandingLayout({ data = {} }) {
  const { setHeroId } = useOutletContext() || {};

  const {
    hero,
    programs,
    whyUs,
    whyUsArticles,
    partners,
    gallery,
    contributors,
    faq,
  } = data;

  useEffect(() => {
    if (setHeroId) {
      setHeroId(hero?.id || "hero");
    }
    return () => setHeroId?.("hero");
  }, [hero?.id, setHeroId]);

  return (
    <>
      <Hero data={hero} />
      <Programs data={programs} />
      <WhyUs data={whyUs} articleFiles={whyUsArticles} />
      <Partner data={partners} />
      <Gallery data={gallery} />
      <Contributor data={contributors} />
      <Faq data={faq} />
    </>
  );
}

export default LandingLayout;
