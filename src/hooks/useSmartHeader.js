import { useState, useRef, useEffect } from "react";
import { useLocation } from "react-router-dom";

export function useSmartHeader({ heroId = "hero", isMenuOpen = false }) {
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  const { pathname, hash, state } = useLocation();

  // Hide on scroll down past half of Hero, reveal immediately on scroll up
  useEffect(() => {
    const handleScroll = () => {
      if (isMenuOpen) {
        setIsVisible(true);
        return;
      }

      const currentScrollY = window.scrollY;
      const heroEl = document.getElementById(heroId);
      const halfHeroThreshold = heroEl
        ? heroEl.offsetTop + heroEl.offsetHeight / 2
        : window.innerHeight / 2;

      if (currentScrollY <= halfHeroThreshold) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
      } else if (currentScrollY < lastScrollY.current) {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [heroId, isMenuOpen]);

  // Handle cross-page hash navigation scrolling
  useEffect(() => {
    if (pathname !== "/") return;

    const frameId = requestAnimationFrame(() => {
      if (!hash || hash === "#home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    });

    return () => cancelAnimationFrame(frameId);
  }, [pathname, hash, state]);

  return isVisible;
}
