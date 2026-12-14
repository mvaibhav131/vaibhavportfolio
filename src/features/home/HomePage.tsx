import { Seo } from "@/components/ui/Seo";
import { profile } from "@/data/profile";
import { About } from "./About";
import { CtaBanner } from "./CtaBanner";
import { FeaturedProjects } from "./FeaturedProjects";
import { Focus } from "./Focus";
import { Hero } from "./Hero";
import { Skills } from "./Skills";

export default function HomePage() {
  return (
    <>
      <Seo description={profile.tagline} path="/" />
      <Hero />
      <Focus />
      <Skills />
      <About />
      <FeaturedProjects />
      <CtaBanner />
    </>
  );
}
