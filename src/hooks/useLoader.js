import { useState, useEffect, useCallback, useRef } from "react";

export function useLoader({
  loaderId = "app-loader",
  waitForFonts = true,
  fadeDuration = 450,
  minDuration = 0,
  autoDismiss = true,
} = {}) {
  const [isLoading, setIsLoading] = useState(true);
  const [isFadingOut, setIsFadingOut] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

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

    const domLoader = loaderId ? document.getElementById(loaderId) : null;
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
  }, [clearPendingTimer, fadeDuration, loaderId]);

  const show = useCallback(() => {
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
    if (!autoDismiss) return;

    let cancelled = false;

    const runDismiss = async () => {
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

    runDismiss();

    return () => {
      cancelled = true;
    };
  }, [autoDismiss, waitForFonts, minDuration, dismiss]);

  return {
    isLoading,
    isFadingOut,
    isVisible,
    dismiss,
    show,
  };
}

export default useLoader;
