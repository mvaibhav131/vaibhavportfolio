import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

interface LazyImageProps extends Omit<ComponentProps<"img">, "onLoad" | "onError"> {
  /** Classes for the wrapper that holds the skeleton and the image. */
  wrapperClassName?: string;
}

/**
 * Lazy-loaded image with a shimmering skeleton while it downloads, a fade-in once ready
 * and a neutral fallback if it fails. Reserve its size with width/height or an aspect ratio.
 */
export function LazyImage({
  className,
  wrapperClassName,
  alt,
  ...props
}: LazyImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span className={cn("relative block overflow-hidden", wrapperClassName)}>
      {!loaded && <span className="absolute inset-0 skeleton" aria-hidden />}
      {!failed && (
        <img
          ref={(node) => {
            // Cached images can finish before React attaches onLoad.
            if (node?.complete && node.naturalWidth > 0) setLoaded(true);
          }}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={cn(
            "transition-opacity duration-500",
            loaded ? "opacity-100" : "opacity-0",
            className,
          )}
          {...props}
        />
      )}
    </span>
  );
}
