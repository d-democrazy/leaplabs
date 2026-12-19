import { useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import ProgramHero from "./Sections/Hero";

function ProgramLayout({ data = {} }) {
  const { setHeroId } = useOutletContext() || {};
  const { hero } = data;

  useEffect(() => {
    if (setHeroId) {
      setHeroId(hero?.id || "hero");
    }
    return () => setHeroId?.("hero");
  }, [hero?.id, setHeroId]);

  return (
    <>
      <ProgramHero data={hero} />
      {/* Future shared sections (Curriculum, Pricing, FAQ, etc.) go here */}
    </>
  );
}

export default ProgramLayout;
