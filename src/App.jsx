import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { usePageLoader } from "./hooks/usePageLoader";
import { PageLoader } from "./components/Fragments/Loaders/PageLoader";
import LandingPage from "./pages/LandingPage";
import NotFoundPage from "./pages/NotFoundPage";
import ComingSoonPage from "./pages/ComingSoonPage";

const COMING_SOON_ROUTES = [
  "/programs",
  "/programs/bricks",
  "/programs/coding",
  "/programs/mechanics",
  "/programs/robotics",
  "/programs/curriculum",
  "/about-us",
  "/contact",
  "partnership",
  "/join",
  "/register",
  "/trial-class",
  "/cca",
  "/training",
  "/gallery",
];

function App() {
  const { pathname } = useLocation();
  const isFirstMount = useRef(true);

  const { isVisible, isFadingOut, show, dismiss } = usePageLoader({
    initialVisible: true,
    appLoaderId: "app-loader",
    waitForFonts: true,
    minDuration: 300,
    autoDismiss: true,
  });

  useEffect(() => {
    // Skip first mount since autoDismiss handles initial font & app boot loading
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }

    show();
    const timer = setTimeout(() => {
      dismiss();
    }, 350);

    return () => clearTimeout(timer);
  }, [pathname, show, dismiss]);

  return (
    <>
      <PageLoader isVisible={isVisible} isFadingOut={isFadingOut} />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        {COMING_SOON_ROUTES.map((routePath) => (
          <Route
            key={routePath}
            path={routePath}
            element={<ComingSoonPage />}
          />
        ))}
        {/* Add future routes here; PageLoader will trigger automatically */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
