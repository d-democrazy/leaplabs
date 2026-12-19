import ProgramLayout from "@/components/Layouts/ProgramLayout";
import mechanicContent from "@/contents/mechanics-page/hero/hero.json";

const mechanicData = {
  hero: mechanicContent.mechanicHero,
};

function MechanicPage() {
  return <ProgramLayout data={mechanicData} />;
}

export default MechanicPage;
