import { getComponentByEntryId, getImageUrl } from "@/lib/contentful/client";
import type { PageFields } from "@/lib/contentful/types";
import { Entry } from "contentful";
import Head from "next/head";
import { ComponentRenderer } from "./ComponentRenderer";

interface PageBuilderProps {
  page: Entry<PageFields>;
  preview?: boolean;
}

/**
 * PageBuilder - NUOVO PARADIGMA
 *
 * 1. Riceve la pagina con solo i riferimenti ai componenti (include: 1)
 * 2. Fetcha ogni componente singolarmente usando getComponentByEntryId
 * 3. Renderizza i componenti dinamicamente
 *
 * Vantaggi:
 * - Controllo granulare sul caching di ogni componente
 * - Possibilità di lazy loading / suspense
 * - Performance migliori con componenti grandi
 */
export async function PageBuilder({ page, preview = false }: PageBuilderProps) {
  const {
    title,
    metaDescription,
    metaKeywords,
    ogImage,
    layout = "default",
    components,
  } = page.fields;

  const ogImageUrl = ogImage ? getImageUrl(ogImage) : null;

  // Fetch di tutti i componenti in parallelo
  console.log(`🔄 Fetching ${components?.length || 0} componenti...`);

  const componentEntries = await Promise.all(
    (components || []).map(async (componentRef) => {
      const entryId = componentRef.sys.id;
      const component = await getComponentByEntryId(entryId, preview);
      return component;
    })
  );

  // Filtra componenti null (in caso di errori)
  const validComponents = componentEntries.filter((c) => c !== null);

  console.log(`✅ ${validComponents.length} componenti fetchati con successo`);

  // Definisci le classi per i diversi layout
  const layoutClasses = {
    default: "max-w-7xl mx-auto px-4 py-8",
    fullwidth: "w-full",
    sidebar:
      "max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-3 gap-8",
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
            <div className="lg:col-span-2 space-y-8">
              {validComponents.map((component, index) => (
                <ComponentRenderer
                  key={component.sys.id}
                  component={component}
                  index={index}
                />
              ))}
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
          <div className="space-y-8">
            {validComponents.map((component, index) => (
              <ComponentRenderer
                key={component.sys.id}
                component={component}
                index={index}
              />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
