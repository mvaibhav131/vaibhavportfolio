import webpPosters from "virtual:poster-webp";

const images = import.meta.glob<string>("../assets/images/*.{png,jpg,jpeg,webp,svg}", {
  eager: true,
  import: "default",
  query: "?url",
});

/** Resolves a bundled image (logos, profile photo) by file name, preferring a generated .webp. */
export function imageUrl(fileName: string): string | undefined {
  const webp = fileName.replace(/\.(png|jpe?g)$/i, ".webp");
  return images[`../assets/images/${webp}`] ?? images[`../assets/images/${fileName}`];
}

const availablePosters = new Set(webpPosters);

export interface PosterSource {
  src: string;
  srcSet?: string;
  sizes?: string;
}

const detailSizes = "(min-width: 1024px) 760px, (min-width: 640px) 90vw, 100vw";

/**
 * Poster image sources. Uses the generated WebP files (a phone-sized 640px variant plus the 1200px one)
 * when they exist; otherwise the original PNG/JPG. `sizes` describes how wide the image is displayed.
 */
export function posterSource(fileName: string, sizes = detailSizes): PosterSource {
  const base = fileName.replace(/\.[^.]+$/, "");
  if (!availablePosters.has(`${base}.webp`))
    return { src: `/project-posters/${fileName}` };

  const full = `/project-posters/${base}.webp`;
  if (!availablePosters.has(`${base}-640.webp`)) return { src: full };
  return {
    src: full,
    srcSet: `/project-posters/${base}-640.webp 640w, ${full} 1200w`,
    sizes,
  };
}
