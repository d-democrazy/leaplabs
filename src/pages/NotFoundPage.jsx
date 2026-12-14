import notFoundData from "@/contents/not-found-page/not-found.json";
import ErrorLayout from "@/components/Layouts/ErrorLayout";

function NotFoundPage() {
  return <ErrorLayout data={notFoundData} />;
}

export default NotFoundPage;
