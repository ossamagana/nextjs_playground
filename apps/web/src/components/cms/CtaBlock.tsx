import type { CtaBlockFields } from "@/lib/contentful/types";
import { Button, Card, CardContent } from "@nextjs-playground/design-system";
import Link from "next/link";

interface CtaBlockProps {
  data: CtaBlockFields;
}

export function CtaBlock({ data }: CtaBlockProps) {
  const {
    title,
    description,
    primaryButtonText,
    primaryButtonLink,
    secondaryButtonText,
    secondaryButtonLink,
    backgroundColor,
  } = data;

  return (
    <section className="container mx-auto px-4 py-12">
      <Card
        className="text-center"
        style={{ backgroundColor: backgroundColor || undefined }}
      >
        <CardContent className="py-12">
          <h2 className="text-4xl font-bold mb-4">{title}</h2>

          {description && (
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              {description}
            </p>
          )}

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href={primaryButtonLink}>
              <Button size="lg" className="px-8">
                {primaryButtonText}
              </Button>
            </Link>

            {secondaryButtonText && secondaryButtonLink && (
              <Link href={secondaryButtonLink}>
                <Button size="lg" variant="outline" className="px-8">
                  {secondaryButtonText}
                </Button>
              </Link>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
