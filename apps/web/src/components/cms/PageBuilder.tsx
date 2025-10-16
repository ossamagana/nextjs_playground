import { getImageUrl } from "@/lib/contentful/client";
import type { PageFields } from "@/lib/contentful/types";
import { Entry } from "contentful";
import Head from "next/head";
import { ComponentList } from "./ComponentRenderer";

interface PageBuilderProps {
  page: Entry<PageFields>;
}

/**
 * PageBuilder - Costruisce una pagina completa da Contentful
 * Gestisce layout, SEO, e rendering dei componenti
 */
export function PageBuilder({ page }: PageBuilderProps) {
  const {
    title,
    metaDescription,
    metaKeywords,
    ogImage,
    layout = "default",
    components,
  } = page.fields;

  const ogImageUrl = ogImage ? getImageUrl(ogImage) : null;

  // Definisci le classi per i diversi layout
  const layoutClasses = {
    default: "max-w-7xl mx-auto",
    fullwidth: "w-full",
    sidebar: "max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8",
  };

  const containerClass = layoutClasses[layout] || layoutClasses.default;

  return (
    <>
      {/* SEO Meta Tags */}
      <Head>
        <title>{title}</title>
        {metaDescription && (
          <meta name="description" content={metaDescription} />
        )}
        {metaKeywords && metaKeywords.length > 0 && (
          <meta name="keywords" content={metaKeywords.join(", ")} />
        )}

        {/* Open Graph Tags */}
        <meta property="og:title" content={title} />
        {metaDescription && (
          <meta property="og:description" content={metaDescription} />
        )}
        {ogImageUrl && <meta property="og:image" content={ogImageUrl} />}
        <meta property="og:type" content="website" />

        {/* Twitter Card Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        {metaDescription && (
          <meta name="twitter:description" content={metaDescription} />
        )}
        {ogImageUrl && <meta name="twitter:image" content={ogImageUrl} />}
      </Head>

      {/* Page Content */}
      <main className={containerClass} data-layout={layout}>
        {layout === "sidebar" ? (
          <>
            {/* Main Content */}
            <div className="lg:col-span-2">
              <ComponentList components={components || []} />
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-1 space-y-6">
              <div className="p-6 bg-muted rounded-lg sticky top-4">
                <h3 className="font-semibold mb-4">Sidebar</h3>
                <p className="text-sm text-muted-foreground">
                  Sidebar content can be configured in Contentful
                </p>
              </div>
            </aside>
          </>
        ) : (
          /* Default e Fullwidth Layout */
          <ComponentList components={components || []} />
        )}
      </main>
    </>
  );
}
