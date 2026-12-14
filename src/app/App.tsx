import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { applyTheme, useThemeStore } from "@/store/theme";
import { RootLayout } from "./RootLayout";
import { lazyRoute } from "./routes";

const HomePage = lazyRoute("home");
const ExperiencePage = lazyRoute("experience");
const EducationPage = lazyRoute("education");
const ProjectsPage = lazyRoute("projects");
const OpenSourcePage = lazyRoute("opensource");
const ContactPage = lazyRoute("contact");
const NotFoundPage = lazyRoute("notFound");

/** Keeps <html> in sync with the persisted theme and the OS colour scheme. */
function useThemeSync() {
  const mode = useThemeStore((state) => state.mode);
  const accent = useThemeStore((state) => state.accent);

  useEffect(() => {
    applyTheme(mode, accent);
    if (mode !== "system") return;
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme("system", accent);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, [mode, accent]);
}

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<HomePage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="education" element={<EducationPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="opensource" element={<OpenSourcePage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default function App() {
  useThemeSync();
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
