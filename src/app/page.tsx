import type { Metadata } from "next";
import { AboutPage } from "@/features/about";
import { CertificateSection } from "@/features/certificates";
import { ContactForm } from "@/features/contact";
import { ExperienceSection } from "@/features/experience";
import { GitHubActivitySection, getGitHubActivity, getPublicRepoCount } from "@/features/github";
import { HeroSection } from "@/features/hero";
import { AnimatedGreeting, IntroProvider } from "@/features/intro";
import { ProjectPage } from "@/features/projects";
import { SkillsSection } from "@/features/skills";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/shared/JsonLd";
import { MarqueeBand } from "@/components/shared/MarqueeBand";
import { buildHomeJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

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
