import fs from "node:fs";
import path from "node:path";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { StackAndGithubSection } from "@/components/StackAndGithubSection";
import { CredentialsSection } from "@/components/CredentialsSection";
import { ContactSection } from "@/components/ContactSection";
import { PROJECTS } from "@/data/portfolio";

function resolveProjectCovers(): Record<string, string> {
  const coversDir = path.join(process.cwd(), "public", "projects");
  const exts = [".png", ".webp", ".jpg", ".jpeg", ".svg"];
  const map: Record<string, string> = {};

  for (const project of PROJECTS) {
    for (const ext of exts) {
      const fileName = `${project.id}${ext}`;
      if (fs.existsSync(path.join(coversDir, fileName))) {
        map[project.id] = `/projects/${fileName}`;
        break;
      }
    }
  }

  return map;
}

export default function HomePage() {
  const coverImages = resolveProjectCovers();

  return (
    <div className="min-h-screen bg-bg text-fg">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection coverImages={coverImages} />
        <StackAndGithubSection />
        <CredentialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
