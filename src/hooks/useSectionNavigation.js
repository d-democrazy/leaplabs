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

      // Same-page hash anchor links (works on /, /coding, /mechanic, etc.)
      if (href.startsWith("#")) {
        const targetElement = document.querySelector(href);

        // If the target section exists on the current page, scroll directly to it
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
          if (hash !== href) {
            navigate(`${pathname}${href}`, { replace: true });
          }
          return;
        }

        // Fallback: navigate to home with the hash if section isn't on this page
        navigate(`/${href}`, { state: { scrollTrigger: Date.now() } });
        return;
      }

      // Standard route navigation
      navigate(href);
    },
    [navigate, pathname, hash, onBeforeNavigate],
  );

  return handleNavigate;
}
