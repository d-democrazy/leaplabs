import { useState, useCallback, useRef, useEffect } from "react";

export function useComponentLoader(initialState = false) {
  const [isLoading, setIsLoading] = useState(initialState);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
    };
  }, []);

  const startLoading = useCallback(() => {
    if (mountedRef.current) setIsLoading(true);
  }, []);

  const stopLoading = useCallback(() => {
    if (mountedRef.current) setIsLoading(false);
  }, []);

  // Wraps any async function to toggle loading automatically
  const withLoader = useCallback(async (asyncTask) => {
    if (mountedRef.current) setIsLoading(true);
    try {
      return await asyncTask();
    } finally {
      if (mountedRef.current) setIsLoading(false);
    }
  }, []);

  return {
    isLoading,
    startLoading,
    stopLoading,
    withLoader,
  };
}
