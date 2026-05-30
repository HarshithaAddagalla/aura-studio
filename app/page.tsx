import { Hero } from "@/components/home/Hero";
import { AestheticMarquee } from "@/components/home/AestheticMarquee";
import { RecentProjects } from "@/components/home/RecentProjects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AestheticMarquee />
      <RecentProjects />
    </>
  );
}
