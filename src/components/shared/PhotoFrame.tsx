import Image from "next/image";
import { cn } from "@/lib/utils";

export function PhotoFrame({
  src,
  alt,
  sizes,
  priority = false,
  tone = "dark",
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      {/* cyan rim glow */}
      <div
        aria-hidden
        className="absolute -inset-5 -z-10 rounded-[40%] bg-primary/10 blur-[70px]"
      />
      <div
        className={cn(
          "photo-fade h-full overflow-hidden rounded-3xl bg-card",
          tone === "dark" ? "border border-white/10" : "border border-black/10 shadow-[0_16px_48px_rgba(16,20,24,0.18)]",
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      </div>
    </div>
  );
}
