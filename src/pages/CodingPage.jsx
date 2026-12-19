import ProgramLayout from "@/components/Layouts/ProgramLayout";
import heroContent from "@/contents/coding-page/hero/hero.json";

const codingData = {
  hero: heroContent.codingHero,
};
function CodingPage() {
  return <ProgramLayout data={codingData} />;
}

export default CodingPage;
