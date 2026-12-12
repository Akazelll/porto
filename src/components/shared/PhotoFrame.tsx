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
      {/* radial gradient avoids expensive 70px Retina GPU blur buffers on iOS WebKit */}
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-10 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(0, 229, 255, 0.14) 0%, rgba(0, 229, 255, 0.04) 42%, transparent 72%)",
        }}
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
