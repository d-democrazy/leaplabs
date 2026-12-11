// src/hooks/useSectionNavigation.js
import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function useSectionNavigation(onBeforeNavigate) {
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  const handleNavigate = useCallback(
    (href, event) => {
      if (!href) return;

      // Let external, mailto, and tel links behave natively
      if (/^(https?:\/\/|mailto:|tel:)/.test(href)) {
        return;
      }

      if (event) event.preventDefault();
      if (onBeforeNavigate) onBeforeNavigate();

      // Scroll-to-top links (#home or /)
      if (href === "#home" || href === "/") {
        if (pathname === "/" && (!hash || hash === "#home")) {
          window.scrollTo({ top: 0, behavior: "smooth" });
          return;
        }
        navigate("/", { state: { scrollTrigger: Date.now() } });
        return;
      }

      // Same-page hash anchor links
      if (href.startsWith("#")) {
        const targetUrl = `/${href}`;
        if (pathname === "/" && hash === href) {
          requestAnimationFrame(() => {
            document
              .querySelector(href)
              ?.scrollIntoView({ behavior: "smooth" });
          });
          return;
        }

        navigate(targetUrl, { state: { scrollTrigger: Date.now() } });
        return;
      }

      // Standard route navigation
      navigate(href);
    },
    [navigate, pathname, hash, onBeforeNavigate],
  );

  return handleNavigate;
}
