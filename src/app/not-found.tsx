import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LiquidGlassButton } from "@/components/ui/apple-tahoe-liquid-glass-button";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="main" tabIndex={-1} className="flex flex-1 flex-col items-center justify-center gap-5 px-6 py-24 text-center">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-primary">404</p>
        <h1 className="font-display text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
          Lost in the stack.
        </h1>
        <p className="max-w-sm text-base text-muted-foreground">
          This route returns nothing. Head back and try a project instead.
        </p>
        <LiquidGlassButton
          asChild
          interactive
          material="regular"
          appearance="dark"
          refraction={22}
          blur={0.6}
          dispersion={0.18}
          className="mt-2 px-7 py-3 text-sm font-semibold text-primary shadow-[0_6px_26px_rgba(0,229,255,0.16)] focus-visible:ring-primary/70"
        >
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Link>
        </LiquidGlassButton>
      </main>
      <Footer />
    </div>
  );
}
