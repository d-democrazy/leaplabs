import notFounData from "../contents/notFound/404.json";
import ErrorLayout from "../components/Layouts/ErrorLayout";

function NotFoundPage() {
  return <ErrorLayout data={notFounData} />;
}

export default NotFoundPage;
