import { getImageUrl } from "@/lib/contentful/client";
import type { CardFields, CardGridFields } from "@/lib/contentful/types";
import {
  Badge,
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import { Entry } from "contentful";
import * as Icons from "lucide-react";
import Image from "next/image";
import Link from "next/link";

interface CardGridProps {
  data: CardGridFields;
}

export function CardGrid({ data }: CardGridProps) {
  const { title, cards, columns = 3 } = data;

  const gridCols =
    columns === 2
      ? "grid-cols-1 md:grid-cols-2"
      : columns === 4
      ? "grid-cols-1 md:grid-cols-2 lg:grid-cols-4"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section className="container mx-auto px-4 py-12">
      {title && (
        <h2 className="text-3xl font-bold text-center mb-8">{title}</h2>
      )}

      <div className={`grid ${gridCols} gap-6`}>
        {cards.map((cardEntry: Entry<CardFields>) => {
          const card = cardEntry.fields;
          const imageUrl = card.image ? getImageUrl(card.image) : null;

          // Dinamicamente ottieni l'icona da lucide-react
          const IconComponent = card.icon ? (Icons as any)[card.icon] : null;

          const cardContent = (
            <Card className="h-full hover:shadow-lg transition-shadow">
              <CardHeader>
                {imageUrl && (
                  <div className="relative w-full h-48 mb-4 rounded-lg overflow-hidden">
                    <Image
                      src={imageUrl}
                      alt={card.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="flex items-center gap-2 mb-2">
                  {IconComponent && (
                    <IconComponent className="h-6 w-6 text-primary" />
                  )}
                  <CardTitle>{card.title}</CardTitle>
                </div>

                {card.badge && (
                  <Badge variant="outline" className="mb-2">
                    {card.badge}
                  </Badge>
                )}

                {card.description && (
                  <CardDescription>{card.description}</CardDescription>
                )}
              </CardHeader>
            </Card>
          );

          // Se c'è un link, wrappa il card in un Link
          if (card.link) {
            return (
              <Link key={cardEntry.sys.id} href={card.link}>
                {cardContent}
              </Link>
            );
          }

          return <div key={cardEntry.sys.id}>{cardContent}</div>;
        })}
      </div>
    </section>
  );
}
