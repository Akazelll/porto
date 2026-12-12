import type { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { CertificateGrid } from "@/components/features/certificates/CertificateGrid";
import { certificates } from "@/lib/data";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Courses, competitions, and seminar certificates earned by Adam Raga.",
};

export default function CertificatePage() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-grow py-24 sm:py-32">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
          <div className="max-w-lg">
            <SectionHeading
              eyebrow="Certificates"
              title="Courses & achievements."
              lead="Verified training, competitions, and workshops across web development and AI."
            />
          </div>
          <CertificateGrid certificates={certificates} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
