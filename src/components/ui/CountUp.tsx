import { useEffect, useState } from "react";
import { useInViewOnce } from "@/hooks/useInViewOnce";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

interface CountUpProps {
  value: number;
  suffix?: string;
  className?: string;
}

const DURATION_MS = 1400;
const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - 2 ** (-10 * t));

/** Counts up to `value` once visible; shows the final number immediately for reduced-motion users. */
export function CountUp({ value, suffix = "", className }: CountUpProps) {
  const [ref, inView] = useInViewOnce<HTMLSpanElement>("0px");
  const reduceMotion = usePrefersReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || reduceMotion) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / DURATION_MS);
      setDisplay(Math.round(value * easeOutExpo(progress)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, value, reduceMotion]);

  return (
    <span ref={ref} className={className} aria-label={`${value}${suffix}`}>
      {reduceMotion ? value : display}
      {suffix}
    </span>
  );
}
