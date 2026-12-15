import comingSoonData from "@/contents/coming-soon-page/coming-soon.json";
import ErrorLayout from "@/components/Layouts/ErrorLayout";

function ComingSoonPage() {
  return <ErrorLayout data={comingSoonData} />;
}

export default ComingSoonPage;
