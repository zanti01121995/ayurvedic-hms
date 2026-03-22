import { useState, useCallback } from "react";

/**
 * useToast
 * Manages toast notification state.
 * Returns { toast, showToast } — consume in AppContext or standalone components.
 */
export function useToast(duration = 3000) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), duration);
  }, [duration]);

  return { toast, showToast };
}
