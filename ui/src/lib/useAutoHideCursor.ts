import { useEffect, useRef, useState } from "react";

/**
 * Hide the mouse cursor after a period of inactivity.
 * Returns true when the cursor should be hidden.
 */
export function useAutoHideCursor(timeoutMs: number = 3000): boolean {
  const [hidden, setHidden] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const reset = () => {
      setHidden(false);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setHidden(true), timeoutMs);
    };

    reset();

    const onActivity = () => reset();
    const opts: AddEventListenerOptions = { passive: true };

    window.addEventListener("mousemove", onActivity, opts);
    window.addEventListener("mousedown", onActivity, opts);
    window.addEventListener("keydown", onActivity, opts);
    window.addEventListener("touchstart", onActivity, opts);
    window.addEventListener("wheel", onActivity, opts);

    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
      window.removeEventListener("mousemove", onActivity);
      window.removeEventListener("mousedown", onActivity);
      window.removeEventListener("keydown", onActivity);
      window.removeEventListener("touchstart", onActivity);
      window.removeEventListener("wheel", onActivity);
    };
  }, [timeoutMs]);

  return hidden;
}
