import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "@fontsource-variable/google-sans";
import "@fontsource/google-sans-code";
import "./index.css";
import LandingPage from "./pages/LandingPage";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <LandingPage />
    </BrowserRouter>
  </StrictMode>,
);
