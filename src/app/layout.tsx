import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { CustomCursor } from "@/components/shared/CustomCursor";
import { ScrollProgressBar } from "@/components/shared/motion/ScrollProgressBar";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://akazelll.my.id"),
  title: {
    default: "Raga's Portfolio",
    template: "%s · Raga's Portfolio",
  },
  description: "Raga (Adam Raga), Full Stack Developer: fast, maintainable web apps from database schema to interface.",
};

export const viewport: Viewport = {
  themeColor: "#0a0e12",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          geistSans.variable,
          geistMono.variable,
        )}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2.5 focus:font-mono focus:text-sm focus:font-medium focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <ScrollProgressBar />
        <CustomCursor />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
