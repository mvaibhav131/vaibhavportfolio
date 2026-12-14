import { useEffect } from "react";

/**
 * Feeds the cursor position to every `.tile` under the pointer (as --mx/--my) so its CSS
 * spotlight can follow the mouse. One delegated listener; skipped on touch devices.
 */
export function useSpotlight() {
  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    let frame = 0;
    const onMove = (event: PointerEvent) => {
      const tile = (event.target as Element | null)?.closest<HTMLElement>(".tile");
      if (!tile || frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const rect = tile.getBoundingClientRect();
        tile.style.setProperty("--mx", `${event.clientX - rect.left}px`);
        tile.style.setProperty("--my", `${event.clientY - rect.top}px`);
      });
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.removeEventListener("pointermove", onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
}
