import { AboutPage } from "@/components/features/about/AboutPage";
import { SkillsSection } from "@/components/features/skills/SkillsSection";
import { CertificateSection } from "@/components/features/certificates/CertificateSection";
import { ContactForm } from "@/components/features/contact/ContactForm";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/features/hero/HeroSection";
import { Navbar } from "@/components/layout/Navbar";
import { ProjectPage } from "@/components/features/projects/ProjectPage";
import { MarqueeBand } from "@/components/shared/MarqueeBand";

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
  const repoCount = await getPublicRepoCount();

  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-grow">
        <HeroSection repoCount={repoCount} />
        <AboutPage />
        <SkillsSection />
        <ProjectPage />
        <MarqueeBand />
        <CertificateSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
