import { useCallback, useState } from "react";

/**
 * Returns a ref callback and a flag that flips to true (once) when the element scrolls into view.
 * Uses a React 19 ref-callback cleanup, so no effect or manual disconnect handling is needed.
 */
export function useInViewOnce<T extends Element>(rootMargin = "0px 0px -60px 0px") {
  const [inView, setInView] = useState(false);

  const ref = useCallback(
    (node: T | null) => {
      if (!node) return;
      if (typeof IntersectionObserver === "undefined") {
        setInView(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        },
        { rootMargin },
      );
      observer.observe(node);
      return () => observer.disconnect();
    },
    [rootMargin],
  );

  return [ref, inView] as const;
}
