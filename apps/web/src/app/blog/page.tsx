import { getAllBlogPosts, getImageUrl } from "@/lib/contentful/client";
import { debugEnvironmentVariables } from "@/lib/contentful/env-debug";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import { Calendar, Clock, User } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Leggi i nostri ultimi articoli e guide",
};

export default async function BlogPage() {
  // 🐛 DEBUG: Verifica variabili d'ambiente
  debugEnvironmentVariables();

  const posts = await getAllBlogPosts(false, 50);

  if (posts.length === 0) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Blog</h1>
          <p className="text-muted-foreground">
            Nessun articolo disponibile al momento.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Blog</h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Articoli, guide e approfondimenti dal nostro team
        </p>
      </div>

      {/* Featured Post (Primo post) */}
      {posts.length > 0 && (
        <div className="mb-12">
          <FeaturedPost post={posts[0]} />
        </div>
      )}

      {/* Grid di tutti i post */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.slice(1).map((post) => (
          <BlogPostCard key={post.sys.id} post={post} />
        ))}
      </div>
    </div>
  );
}

// Featured Post Component (più grande, in evidenza)
function FeaturedPost({ post }: { post: any }) {
  const {
    slug,
    title,
    excerpt,
    featuredImage,
    author,
    category,
    publishDate,
    readingTime,
  } = post.fields;

  const imageUrl = featuredImage ? getImageUrl(featuredImage) : null;
  const formattedDate = new Date(publishDate).toLocaleDateString("it-IT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${slug}`}>
      <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Immagine */}
          {imageUrl && (
            <div className="relative h-64 lg:h-full">
              <Image
                src={imageUrl}
                alt={title}
                fill
                className="object-cover"
                priority
              />
              {category && (
                <div className="absolute top-4 left-4">
                  <Badge className="bg-primary text-primary-foreground">
                    {category.fields?.name || "Categoria"}
                  </Badge>
                </div>
              )}
            </div>
          )}

          {/* Contenuto */}
          <div className="p-6 flex flex-col justify-center">
            <div className="mb-4">
              <Badge variant="outline">✨ In Evidenza</Badge>
            </div>

            <h2 className="text-3xl font-bold mb-4 hover:text-primary transition-colors">
              {title}
            </h2>

            {excerpt && (
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {excerpt}
              </p>
            )}

            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
              {author && (
                <div className="flex items-center gap-2">
                  <User className="h-4 w-4" />
                  <span>{author.fields?.name || "Autore"}</span>
                </div>
              )}

              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{formattedDate}</span>
              </div>

              {readingTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>{readingTime} min di lettura</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}

// Blog Post Card Component (grid standard)
function BlogPostCard({ post }: { post: any }) {
  const {
    slug,
    title,
    excerpt,
    featuredImage,
    author,
    category,
    publishDate,
    readingTime,
    tags,
  } = post.fields;

  const imageUrl = featuredImage ? getImageUrl(featuredImage) : null;
  const formattedDate = new Date(publishDate).toLocaleDateString("it-IT", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link href={`/blog/${slug}`}>
      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer overflow-hidden">
        {/* Immagine */}
        {imageUrl && (
          <div className="relative h-48 w-full">
            <Image src={imageUrl} alt={title} fill className="object-cover" />
            {category && (
              <div className="absolute top-3 left-3">
                <Badge className="bg-primary/90 text-primary-foreground">
                  {category.fields?.name || "Categoria"}
                </Badge>
              </div>
            )}
          </div>
        )}

        <CardHeader>
          <CardTitle className="line-clamp-2 hover:text-primary transition-colors">
            {title}
          </CardTitle>
          {excerpt && (
            <CardDescription className="line-clamp-3">
              {excerpt}
            </CardDescription>
          )}
        </CardHeader>

        <CardContent>
          {/* Tags */}
          {tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.slice(0, 3).map((tag: string, index: number) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}

          {/* Meta Info */}
          <div className="flex flex-col gap-2 text-sm text-muted-foreground">
            {author && (
              <div className="flex items-center gap-2">
                <User className="h-3.5 w-3.5" />
                <span>{author.fields?.name || "Autore"}</span>
              </div>
            )}

            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formattedDate}</span>
              </div>

              {readingTime && (
                <div className="flex items-center gap-2">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{readingTime} min</span>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

// Revalidate ogni 60 secondi (ISR)
export const revalidate = 60;
