import { BlogPage } from "@/components/cms/BlogPage";
import { PageBuilder } from "@/components/cms/PageBuilderNew";
import {
  getAllBlogPosts,
  getAllPages,
  getBlogPostBySlug,
  getPageByUrl,
} from "@/lib/contentful/client";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface CMSPageProps {
  params: {
    path: string[];
  };
  searchParams: {
    preview?: string;
  };
}

/**
 * Generate Static Params - NUOVO PARADIGMA
 * Genera le route basandosi sul campo "url" delle pagine
 */
export async function generateStaticParams() {
  try {
    const pages = await getAllPages();
    const blogPosts = await getAllBlogPosts();

    const paths = [
      // Pages con URL paths
      ...pages.map((page) => {
        const url = page.fields.url;
        // Rimuovi il / iniziale e splitta in segmenti
        const segments = url.startsWith("/") ? url.slice(1) : url;
        return {
          path: segments.split("/").filter(Boolean),
        };
      }),
      // Blog posts (se hanno slug, altrimenti usa ID)
      ...blogPosts.map((post) => {
        const slugOrId = (post.fields as any).slug || post.sys.id;
        return {
          path: [slugOrId],
        };
      }),
    ];

    console.log(`📋 Generated ${paths.length} static paths`);
    return paths;
  } catch (error) {
    console.error("Error generating static params:", error);
    return [];
  }
}

/**
 * Generate Metadata - Genera i meta tag dinamicamente
 */
export async function generateMetadata({
  params,
  searchParams,
}: CMSPageProps): Promise<Metadata> {
  const preview = searchParams.preview === "true";
  const urlPath = `/${params.path.join("/")}`;

  console.log("urlPath", urlPath);
  // Prova prima come page
  const page = await getPageByUrl(urlPath, preview);
  if (page) {
    return {
      title: page.fields.title,
      description: page.fields.metaDescription,
      keywords: page.fields.metaKeywords,
    };
  }

  // Se non è una page, prova come blogPage
  const blogPost = await getBlogPostBySlug(params.path[0], preview);
  if (blogPost) {
    return {
      title: blogPost.fields.title,
    };
  }

  return {};
}

/**
 * CMS Page - NUOVO PARADIGMA
 *
 * Workflow:
 * 1. Costruisce l'URL path da params.path
 * 2. Chiama getPageByUrl con fields.url filter
 * 3. Riceve la pagina con solo i riferimenti (include: 1)
 * 4. PageBuilder fetcha ogni componente singolarmente
 *
 * Supporta:
 * - Static Site Generation (SSG)
 * - Incremental Static Regeneration (ISR)
 * - Preview Mode
 * - URL nested paths (es: /blog/categoria/post)
 */
export default async function CMSPage({ params, searchParams }: CMSPageProps) {
  const preview = searchParams.preview === "true";

  // Costruisce il path completo da segments
  const urlPath = `/${params.path.join("/")}`;

  console.log(`🔍 Cercando pagina per URL: ${urlPath}`);

  // Prova a fetch come 'page' usando il campo "url"
  const page = await getPageByUrl(urlPath, preview);

  // Se non esiste come 'page', prova come 'blogPage' (usando primo segmento)
  let blogPost = null;
  if (!page) {
    console.log(`📝 Tentativo fetch come blogPage: ${params.path[0]}`);
    blogPost = await getBlogPostBySlug(params.path[0], preview);
  }

  // Se non esiste né come page né come blogPage, mostra 404
  if (!page && !blogPost) {
    console.log(`❌ Nessun contenuto trovato per: ${urlPath}`);
    notFound();
  }

  return (
    <div className="min-h-screen">
      {/* Preview Mode Banner */}
      {preview && (
        <div className="bg-yellow-500 text-yellow-900 px-4 py-2 text-center font-medium">
          🔍 Preview Mode Active - Viewing draft content
        </div>
      )}

      {/* Renderizza in base al tipo */}
      {page && <PageBuilder page={page} preview={preview} />}
      {blogPost && <BlogPage data={blogPost} />}
    </div>
  );
}

/**
 * Revalidate - ISR (Incremental Static Regeneration)
 * Rigenerazione automatica ogni 60 secondi
 */
export const revalidate = 60;
