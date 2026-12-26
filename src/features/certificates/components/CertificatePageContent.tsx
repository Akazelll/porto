import { SectionHeading } from "@/components/shared/SectionHeading";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { CertificateGrid } from "./CertificateGrid";
import { certificates } from "../services/certificateService";

export function CertificatePageContent() {
  return (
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
  );
}
