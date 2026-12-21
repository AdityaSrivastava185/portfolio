import Certifications from "@/components/certifications";
import Experience from "@/components/experience";
import { Hero } from "@/components/hero";
import OpenSource from "@/components/open-source";
import ProjectSection from "@/components/project";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen flex-1 bg-background px-6 py-16 text-foreground sm:px-10 lg:px-16">
      <Hero />
      <Experience />
      <ProjectSection />
      <OpenSource />
      <Certifications />
    </main>
  );
}
