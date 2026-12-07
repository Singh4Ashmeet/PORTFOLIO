import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { Hero } from "@/components/home/Hero";
import { HomeCta } from "@/components/home/HomeCta";
import { SkillsShowcase } from "@/components/home/SkillsShowcase";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SkillsShowcase />
      <FeaturedProjects />
      <HomeCta />
    </>
  );
}
