import { getImageUrl } from "@/lib/contentful/client";
import type { HeroSectionFields } from "@/lib/contentful/types";
import { Button } from "@nextjs-playground/design-system";
import Image from "next/image";
import Link from "next/link";

interface HeroSectionProps {
  data: HeroSectionFields;
}

export function HeroSection({ data }: HeroSectionProps) {
  const {
    title,
    subtitle,
    backgroundImage,
    ctaText,
    ctaLink,
    alignment = "center",
  } = data;

  const bgImageUrl = backgroundImage ? getImageUrl(backgroundImage) : null;
  const alignmentClass =
    alignment === "left"
      ? "text-left"
      : alignment === "right"
      ? "text-right"
      : "text-center";

  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      {bgImageUrl && (
        <div className="absolute inset-0 z-0">
          <Image
            src={bgImageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
      )}

      {/* Content */}
      <div
        className={`container mx-auto px-4 py-16 relative z-10 ${alignmentClass}`}
      >
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
          {title}
        </h1>

        {subtitle && (
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}

        {ctaText && ctaLink && (
          <Link href={ctaLink}>
            <Button size="lg" className="text-lg px-8 py-6">
              {ctaText}
            </Button>
          </Link>
        )}
      </div>
    </section>
  );
}
