import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { JsonLd } from "@/components/shared/JsonLd";
import { CertificateGrid } from "@/components/features/certificates/CertificateGrid";
import { certificates } from "@/lib/data";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Certificates",
  description: "Courses, competitions, and seminar certificates earned by Adam Raga (Akazelll) at UDINUS and tech events.",
  path: "/certificate",
});

export default function CertificatePage() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip bg-background">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Certificates", path: "/certificate" },
        ])}
      />
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-grow py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
          <ScrollReveal className="max-w-lg">
            <SectionHeading
              eyebrow="Certificates"
              title="Courses & achievements."
              lead="Verified training, competitions, and workshops across web development and AI."
            />
          </ScrollReveal>
          <CertificateGrid certificates={certificates} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
