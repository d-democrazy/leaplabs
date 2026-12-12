import notFounData from "../contents/notFound/notFound.json";
import ErrorLayout from "../components/Layouts/ErrorLayout";

function NotFoundPage() {
  return <ErrorLayout data={notFounData} />;
}

export default NotFoundPage;
