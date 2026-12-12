import { useState, useEffect, useCallback, useRef } from "react";

export function usePageLoader({
  initialVisible = true,
  appLoaderId = "app-loader",
  waitForFonts = true,
  fadeDuration = 400,
  minDuration = 0,
  autoDismiss = true,
} = {}) {
  const [isLoading, setIsLoading] = useState(initialVisible);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVisible, setIsVisible] = useState(initialVisible);

  const timerRef = useRef(null);
  const mountedRef = useRef(true);

  const clearPendingTimer = useCallback(() => {
    if (timerRef.current !== null) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const dismiss = useCallback(() => {
    if (!mountedRef.current) return;

    clearPendingTimer();
    setIsLoading(false);
    setIsFadingOut(true);

    // Only touches the static HTML splash screen if it still exists on initial boot
    const domLoader = appLoaderId ? document.getElementById(appLoaderId) : null;
    if (domLoader) {
      domLoader.classList.add("fade-out");
    }

    timerRef.current = setTimeout(() => {
      if (domLoader) {
        domLoader.remove();
      }
      if (mountedRef.current) {
        setIsFadingOut(false);
        setIsVisible(false);
      }
      timerRef.current = null;
    }, fadeDuration);
  }, [clearPendingTimer, fadeDuration, appLoaderId]);

  const show = useCallback(() => {
    if (!mountedRef.current) return;
    clearPendingTimer();
    setIsLoading(true);
    setIsFadingOut(false);
    setIsVisible(true);
  }, [clearPendingTimer]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      clearPendingTimer();
    };
  }, [clearPendingTimer]);

  useEffect(() => {
    if (!autoDismiss || !initialVisible) return;

    let cancelled = false;

    const runAutoDismiss = async () => {
      const startTime = Date.now();

      if (waitForFonts && document.fonts?.ready) {
        await document.fonts.ready;
      }

      if (minDuration > 0) {
        const elapsed = Date.now() - startTime;
        const remaining = minDuration - elapsed;
        if (remaining > 0) {
          await new Promise((resolve) => {
            timerRef.current = setTimeout(resolve, remaining);
          });
        }
      }

      if (!cancelled && mountedRef.current) {
        dismiss();
      }
    };

    runAutoDismiss();

    return () => {
      cancelled = true;
    };
  }, [autoDismiss, initialVisible, waitForFonts, minDuration, dismiss]);

  return {
    isLoading,
    isFadingOut,
    isVisible,
    show,
    dismiss,
  };
}
