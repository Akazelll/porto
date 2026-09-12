import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Toaster } from "@/components/ui/sonner";
import { CustomCursor } from "@/components/shared/CustomCursor";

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
        <CustomCursor />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
