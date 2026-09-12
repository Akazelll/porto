import ScrollReveal from "@/components/shared/ScrollReveal";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { projects, certificates } from "@/lib/data";

const highlights = ["Frontend", "Backend", "Database", "DevOps"];

export function AboutPage() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">

        {/* section label */}
        <ScrollReveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
            About
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-16 lg:grid-cols-2 lg:gap-24">

          {/* left — bio */}
          <ScrollReveal delay={0.05}>
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                I ship the whole stack: schema, server, interface.{" "}
                <span className="text-primary">Readable code</span> in between.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                I build web applications that balance performance, readability, and day-to-day usability. My workflow emphasises clean architecture, reusable components, and strong product collaboration.
              </p>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Whether it&apos;s a complex backend system or a pixel-perfect UI, I care about the full picture: from database schema to animation curve.
              </p>

              {/* highlight badges */}
              <div className="flex flex-wrap gap-2 pt-2">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-primary/25 bg-primary/8 px-3 py-1 font-mono text-xs font-medium text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* right — profile card */}
          <ScrollReveal delay={0.12}>
            <div className="flex flex-col gap-6">
              {/* profile */}
              <div className="flex items-center gap-6 rounded-2xl border border-white/10 bg-card p-6">
                <PhotoFrame
                  src="/images/profilepicture-about.jpg"
                  alt="Adam Raga"
                  sizes="(max-width: 640px) 40vw, 160px"
                  className="aspect-[3/4] w-32 shrink-0 sm:w-40"
                />
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground">Adam Raga</h3>
                  <p className="mt-0.5 font-mono text-sm text-muted-foreground">Full Stack Web Developer</p>
                  <div className="mt-3 flex items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-primary" />
                    <span className="font-mono text-xs text-primary">Available for work</span>
                  </div>
                </div>
              </div>

              {/* quick stats, each traceable to real data */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Case studies", value: `${projects.length}`, sub: "detailed on this site" },
                  { label: "Certificates", value: `${certificates.length}`, sub: "listed below" },
                  { label: "Years coding", value: "3+", sub: "since 2023" },
                  { label: "Technologies", value: "14", sub: "per Skills section" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-border/60 bg-card p-5"
                  >
                    <p className="font-display text-3xl font-semibold text-primary">{stat.value}</p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">{stat.label}</p>
                    <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
