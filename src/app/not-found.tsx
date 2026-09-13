import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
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
        <Link href="/">
          <Button className="mt-2 rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </main>
      <Footer />
    </div>
  );
}
