import ScrollReveal from "@/components/shared/ScrollReveal";
import { InteractiveCard } from "@/components/shared/motion/InteractiveCard";
import { ParallaxLayer } from "@/components/shared/motion/ParallaxLayer";
import { PhotoFrame } from "@/components/shared/PhotoFrame";
import { projects } from "@/features/projects";
import { certificates } from "@/features/certificates";

const highlights = ["Frontend", "Backend", "Database", "DevOps"];

export function AboutPage() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <ScrollReveal>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.25em] text-primary">
            About
          </p>
        </ScrollReveal>

        <div className="mt-10 grid gap-16 lg:grid-cols-2 lg:gap-24">
          {/* left: bio */}
          <ScrollReveal variant="left" delay={0.05}>
            <div className="space-y-6">
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
                I ship the whole stack: schema, server, interface.{" "}
                <span className="text-primary">Readable code</span> in between.
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                I&apos;m Adam Raga (Akazelll), a Full Stack Developer in Semarang, Indonesia, and Head Division Developer at Bengkel Koding, Universitas Dian Nuswantoro (UDINUS).
              </p>
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                I build Next.js and Laravel applications that stay fast in production and readable across every layer, from database schema to interface.
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {highlights.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-primary/25 bg-primary/8 px-3 py-1 font-mono text-xs font-medium text-primary transition-transform duration-200 hover:-translate-y-0.5 motion-reduce:transition-none"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* right: profile card */}
          <ScrollReveal variant="right" delay={0.1}>
            <div className="flex flex-col gap-6">
              <InteractiveCard maxTilt={3.5} className="rounded-2xl">
                <div className="glass-card flex items-center gap-6 rounded-2xl p-6">
                  <ParallaxLayer yRange={[-12, 12]} className="shrink-0">
                    <PhotoFrame
                      src="/images/profilepicture-about.jpg"
                      alt="Portrait of Adam Raga, Full Stack Developer in Semarang"
                      sizes="(max-width: 640px) 40vw, 160px"
                      className="aspect-[3/4] w-32 sm:w-40"
                    />
                  </ParallaxLayer>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-foreground">Adam Raga</h3>
                    <p className="mt-0.5 font-mono text-sm text-muted-foreground">Full Stack Web Developer</p>
                    <div className="mt-3 flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-primary" />
                      <span className="font-mono text-xs text-primary">Available for work</span>
                    </div>
                  </div>
                </div>
              </InteractiveCard>

              {/* quick stats, each traceable to real data */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Case studies", value: `${projects.length}`, sub: "detailed on this site" },
                  { label: "Certificates", value: `${certificates.length}`, sub: "listed below" },
                  { label: "Years coding", value: "3+", sub: "since 2023" },
                  { label: "Technologies", value: "14", sub: "per Skills section" },
                ].map((stat, i) => (
                  <ScrollReveal key={stat.label} variant="scale" delay={i * 0.05}>
                    <InteractiveCard maxTilt={5} className="h-full rounded-2xl">
                      <div className="glass-card-subtle h-full rounded-2xl p-5">
                        <p className="font-display text-3xl font-semibold text-primary">{stat.value}</p>
                        <p className="mt-1 font-mono text-xs text-muted-foreground">{stat.label}</p>
                        <p className="mt-0.5 text-[11px] leading-tight text-muted-foreground">{stat.sub}</p>
                      </div>
                    </InteractiveCard>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
