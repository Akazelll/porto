"use client";

import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Send, Github, Linkedin } from "lucide-react";
import Link from "next/link";
import { toast } from "sonner";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import ScrollReveal from "@/components/shared/ScrollReveal";
import { SectionHeading } from "@/components/shared/SectionHeading";

export function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const reduceMotion = useReducedMotion();

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.current) return;

    const promise = emailjs.sendForm(
      process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
      process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
      form.current,
      process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
    );

    toast.promise(promise, {
      loading: "Sending…",
      success: () => { form.current?.reset(); return "Message sent!"; },
      error: "Failed to send. Please try again.",
    });
  };

  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-16">
        <ScrollReveal>
          <SectionHeading
            eyebrow="Contact"
            title="Tell me what you're building."
          />
        </ScrollReveal>

        <div className="mt-14 grid gap-16 lg:grid-cols-2">

          {/* left — info */}
          <ScrollReveal variant="left" delay={0.05}>
            <div className="space-y-8">
              <p className="text-base leading-relaxed text-muted-foreground sm:text-lg">
                Have an idea, a collaboration opportunity, or just want to chat? I&apos;m always open to interesting conversations and new projects.
              </p>

              <div className="space-y-3">
                <a
                  href="mailto:adamxraga@gmail.com"
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card px-5 py-4 transition-all duration-200 hover:translate-x-1 hover:border-primary/40 hover:bg-primary/5 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
                >
                  <Mail className="h-4 w-4 text-primary" />
                  <span className="font-mono text-sm text-foreground">adamxraga@gmail.com</span>
                </a>
                <Link
                  href="https://github.com/Akazelll"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card px-5 py-4 transition-all duration-200 hover:translate-x-1 hover:border-primary/40 hover:bg-primary/5 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
                >
                  <Github className="h-4 w-4 text-primary" />
                  <span className="font-mono text-sm text-foreground">github.com/Akazelll</span>
                </Link>
                <Link
                  href="https://www.linkedin.com/in/adamxraga"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-xl border border-border/60 bg-card px-5 py-4 transition-all duration-200 hover:translate-x-1 hover:border-primary/40 hover:bg-primary/5 motion-reduce:transition-none motion-reduce:hover:translate-x-0"
                >
                  <Linkedin className="h-4 w-4 text-primary" />
                  <span className="font-mono text-sm text-foreground">linkedin.com/in/adamxraga</span>
                </Link>
              </div>
            </div>
          </ScrollReveal>

          {/* right — form */}
          <ScrollReveal variant="right" delay={0.1}>
            <form ref={form} onSubmit={sendEmail} className="space-y-5">
              <div className="grid gap-1.5">
                <Label htmlFor="user_name" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Name</Label>
                <Input
                  id="user_name"
                  name="user_name"
                  required
                  className="rounded-xl border-border/60 bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="user_email" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Email</Label>
                <Input
                  id="user_email"
                  type="email"
                  name="user_email"
                  required
                  className="rounded-xl border-border/60 bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
              <div className="grid gap-1.5">
                <Label htmlFor="message" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows={5}
                  required
                  className="rounded-xl border-border/60 bg-card focus-visible:border-primary focus-visible:ring-primary/20"
                />
              </div>
              <motion.button
                type="submit"
                whileHover={reduceMotion ? undefined : { y: -2 }}
                whileTap={reduceMotion ? undefined : { scale: 0.985 }}
                transition={{ type: "spring", stiffness: 360, damping: 24 }}
                className="glass-card inline-flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full !border-primary/40 px-6 py-3.5 text-sm font-semibold text-primary transition-colors duration-200 hover:!border-primary/70 hover:bg-primary/10 active:bg-primary/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/70 motion-reduce:transition-none"
              >
                <Send className="h-4 w-4" aria-hidden />
                Send Message
              </motion.button>
            </form>
          </ScrollReveal>

        </div>
      </div>
    </section>
  );
}
