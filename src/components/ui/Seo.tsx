import { useEffect } from "react";
import { profile } from "@/data/profile";

interface SeoProps {
  title?: string;
  description: string;
  path?: string;
}

function setMeta(selector: string, attribute: "content" | "href", value: string): void {
  document.head.querySelector(selector)?.setAttribute(attribute, value);
}

/**
 * Updates the document head on navigation. Static defaults live in index.html;
 * this keeps title/description/canonical in sync for each route.
 */
export function Seo({ title, description, path = "/" }: SeoProps) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | ${profile.name}`
      : `${profile.name} | ${profile.role}`;
    const url = `${profile.site}${path === "/" ? "/" : path}`;
    document.title = fullTitle;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
  }, [title, description, path]);

  return null;
}
