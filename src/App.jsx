import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { usePageLoader } from "./hooks/usePageLoader";
import { PageLoader } from "./components/Fragments/Loaders/PageLoader";
import MainLayout from "./components/Layouts/MainLayout";
import LandingPage from "./pages/LandingPage";
import NotFoundPage from "./pages/NotFoundPage";
import ComingSoonPage from "./pages/ComingSoonPage";

const COMING_SOON_ROUTES = [
  "/programs",
  "/programs/bricks",
  "/programs/coding",
  "/programs/mechanics",
  "/programs/robotics",
  "/curriculum",
  "/about-us",
  "/contact",
  "/partnership",
  "/join",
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
        {/* Pages WITH Header and Footer */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<LandingPage />} />
          {/* Add future standard pages here */}
        </Route>

        {/* Pages WITHOUT Header and Footer */}
        {COMING_SOON_ROUTES.map((routePath) => (
          <Route
            key={routePath}
            path={routePath}
            element={<ComingSoonPage />}
          />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

export default App;
