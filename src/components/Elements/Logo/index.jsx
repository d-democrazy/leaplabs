import { Link } from "react-router-dom";
import { useSectionNavigation } from "../../../hooks/useSectionNavigation";

function BrandLogo(props) {
  const {
    alt = "Brand Logo",
    href = "/",
    src = "/logo/logo-text.png",
    onNavigate,
  } = props;
  const fallbackNavigate = useSectionNavigation();
  const handleNavigate = onNavigate || fallbackNavigate;

  return (
    <Link
      to={href}
      onClick={(e) => handleNavigate(href, e)}
      className="flex items-center"
    >
      <img src={src} alt={alt} className="h-16 w-auto object-contain" />
    </Link>
  );
}

export default BrandLogo;
