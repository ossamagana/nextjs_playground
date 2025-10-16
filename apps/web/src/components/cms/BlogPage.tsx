import { getImageUrl } from "@/lib/contentful/client";
import { documentToHtmlString } from "@/lib/contentful/richtext-renderer";
import type { BlogPageFields } from "@/lib/contentful/types";
import { Card, CardHeader, CardTitle } from "@nextjs-playground/design-system";
import { Entry } from "contentful";
import Image from "next/image";
import Link from "next/link";

interface BlogPageProps {
  data: Entry<BlogPageFields>;
}

/**
 * BlogPage Component - Renderizza un blog post da Contentful
 * Usa i campi: title, body (RichText), image, recommendedPosts
 */
export function BlogPage({ data }: BlogPageProps) {
  const { title, body, image, recommendedPosts } = data.fields;

  // Converti RichText in HTML
  const htmlContent = body ? documentToHtmlString(body) : "";

  // Ottieni l'URL dell'immagine
  const imageUrl = image ? getImageUrl(image) : null;

  // Ottieni la data di pubblicazione dal sys
  const publishedDate = new Date(data.sys.createdAt).toLocaleDateString(
    "it-IT",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <article className="min-h-screen">
      {/* Featured Image */}
      {imageUrl && (
        <div className="relative h-[400px] md:h-[500px] lg:h-[600px] w-full mb-8">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">{title}</h1>

            {/* Meta Info */}
            <div className="text-muted-foreground mb-6">
              Pubblicato il {publishedDate}
            </div>
          </header>

          {/* Article Content - RichText renderizzato */}
          <div
            className="prose prose-lg max-w-none prose-headings:font-bold prose-h2:text-3xl prose-h3:text-2xl prose-p:text-base prose-p:leading-relaxed prose-a:text-primary prose-a:no-underline hover:prose-a:underline prose-img:rounded-lg prose-pre:bg-muted prose-pre:border"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />

          {/* Recommended Posts */}
          {recommendedPosts && recommendedPosts.length > 0 && (
            <div className="mt-16">
              <h2 className="text-3xl font-bold mb-6">Articoli Consigliati</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedPosts.map((post) => {
                  const postImage = post.fields.image
                    ? getImageUrl(post.fields.image)
                    : null;

                  return (
                    <Link key={post.sys.id} href={`/cms/${post.sys.id}`}>
                      <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                        {postImage && (
                          <div className="relative h-48 w-full">
                            <Image
                              src={postImage}
                              alt={post.fields.title}
                              fill
                              className="object-cover rounded-t-lg"
                            />
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle className="line-clamp-2">
                            {post.fields.title}
                          </CardTitle>
                        </CardHeader>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
