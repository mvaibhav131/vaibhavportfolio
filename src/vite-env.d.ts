/// <reference types="vite/client" />
/// <reference types="vite-plugin-pwa/client" />

declare module "virtual:poster-webp" {
  /** File names of the generated WebP posters in public/project-posters. */
  const files: string[];
  export default files;
}

interface ImportMetaEnv {
  readonly VITE_EMAILJS_SERVICE_ID?: string;
  readonly VITE_EMAILJS_TEMPLATE_ID?: string;
  readonly VITE_EMAILJS_PUBLIC_KEY?: string;
  /** Legacy names from the CRA build; still read as a fallback. */
  readonly REACT_APP_EMAILJS_SERVICE_ID?: string;
  readonly REACT_APP_EMAILJS_TEMPLATE_ID?: string;
  readonly REACT_APP_EMAILJS_PUBLIC_KEY?: string;
  /** URL of the optional streaming AI proxy (see workers/ai-chat). */
  readonly VITE_AI_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
