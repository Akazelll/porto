import type { Metadata } from "next";
import { AboutPage } from "@/components/features/about/AboutPage";
import { ExperienceSection } from "@/components/features/experience/ExperienceSection";
import { SkillsSection } from "@/components/features/skills/SkillsSection";
import { GitHubActivitySection } from "@/components/features/github/GitHubActivitySection";
import { CertificateSection } from "@/components/features/certificates/CertificateSection";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/features/hero/HeroSection";
import { AnimatedGreeting } from "@/components/features/intro/AnimatedGreeting";
import { IntroProvider } from "@/components/features/intro/IntroProvider";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectPage } from "@/components/features/projects/ProjectPage";
import { JsonLd } from "@/components/shared/JsonLd";
import { MarqueeBand } from "@/components/shared/MarqueeBand";
import { getGitHubActivity } from "@/lib/github";
import { buildHomeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

// Original (non-fork) public repos on GitHub, refreshed at build + revalidated daily; failed fetch → null (stat hidden, never a fake number)
async function getPublicRepoCount(): Promise<number | null> {
  try {
    let count = 0;
    for (let page = 1; page <= 10; page++) {
      const res = await fetch(
        `https://api.github.com/users/Akazelll/repos?per_page=100&type=owner&page=${page}`,
        { next: { revalidate: 86400 } },
      );
      if (!res.ok) return null;
      const repos = (await res.json()) as { fork?: boolean }[];
      count += repos.filter((r) => !r.fork).length;
      if (repos.length < 100) return count;
    }
    return count; // ponytail: caps at 1000 owned repos; upgrade to Link-header follow if ever hit
  } catch {
    return null;
  }
}

export default async function Home() {
  const [repoCount, githubActivity] = await Promise.all([
    getPublicRepoCount(),
    getGitHubActivity(),
  ]);

  return (
    <IntroProvider>
      <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
        <JsonLd data={buildHomeJsonLd()} />
        <AnimatedGreeting />
        <Navbar />
        <main id="main" tabIndex={-1} className="flex-grow">
          <HeroSection repoCount={repoCount} />
          <AboutPage />
          <ExperienceSection />
          <SkillsSection />
          <GitHubActivitySection data={githubActivity} />
          <ProjectPage />
          <MarqueeBand />
          <CertificateSection />
          <ContactForm />
        </main>
        <Footer />
      </div>
    </IntroProvider>
  );
}
