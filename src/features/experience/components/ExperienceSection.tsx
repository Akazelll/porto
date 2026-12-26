import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { experiences } from "../services/experienceService";
import { ExperienceTimeline } from "./ExperienceTimeline";

export function ExperienceSection() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Experience"
            title="Where I've built & led"
            lead="Hands-on work spanning IT infrastructure and full-stack software delivery."
          />
        </ScrollReveal>

        <ExperienceTimeline experiences={experiences} />
      </div>
    </section>
  );
}
