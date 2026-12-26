import type { Metadata } from "next";
import { CertificatePageContent } from "@/features/certificates";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { JsonLd } from "@/components/shared/JsonLd";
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
        <CertificatePageContent />
      </main>
      <Footer />
    </div>
  );
}
