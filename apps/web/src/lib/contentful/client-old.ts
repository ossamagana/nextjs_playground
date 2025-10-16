import { createClient, Entry } from "contentful";
import type { NavigationFields, PageFields, SiteSettingsFields } from "./types";

// Contentful Client Configuration
const space = process.env.CONTENTFUL_SPACE_ID || "";
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN || "";
const previewToken = process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN || "";
const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

// 🐛 DEBUG: Verifica caricamento variabili d'ambiente
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log("🔍 DEBUG Contentful Environment Variables:");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(
  "CONTENTFUL_SPACE_ID:",
  space ? `✅ (length: ${space.length})` : "❌ MISSING"
);
console.log(
  "CONTENTFUL_ACCESS_TOKEN:",
  accessToken ? `✅ (length: ${accessToken.length})` : "❌ MISSING"
);
console.log(
  "CONTENTFUL_PREVIEW_ACCESS_TOKEN:",
  previewToken ? `✅ (length: ${previewToken.length})` : "❌ MISSING"
);
console.log(
  "CONTENTFUL_ENVIRONMENT:",
  environment ? `✅ (${environment})` : "❌ MISSING"
);
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

// Verifica che i valori non siano i placeholder
if (space.includes("your_") || space.includes("_here")) {
  console.error(
    "❌ ERROR: CONTENTFUL_SPACE_ID contiene ancora il placeholder!"
  );
}
if (accessToken.includes("your_") || accessToken.includes("_here")) {
  console.error(
    "❌ ERROR: CONTENTFUL_ACCESS_TOKEN contiene ancora il placeholder!"
  );
}
if (previewToken.includes("your_") || previewToken.includes("_here")) {
  console.error(
    "❌ ERROR: CONTENTFUL_PREVIEW_ACCESS_TOKEN contiene ancora il placeholder!"
  );
}

// Client per production (published content)
export const contentfulClient = createClient({
  space,
  accessToken,
  environment,
});

// Client per preview (draft content)
export const contentfulPreviewClient = createClient({
  space,
  accessToken: previewToken,
  environment,
  host: "preview.contentful.com",
});

// Helper per scegliere il client giusto
export function getClient(preview = false) {
  return preview ? contentfulPreviewClient : contentfulClient;
}

// ============================================
// API Functions - Fetch dei contenuti
// ============================================

/**
 * Ottiene una pagina per slug
 */
export async function getPageBySlug(
  slug: string,
  preview = false
): Promise<Entry<PageFields> | null> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<PageFields>({
      content_type: "page",
      "fields.slug": slug,
      include: 10, // Include nested content
      limit: 1,
    });

    if (entries.items.length === 0) {
      return null;
    }

    return entries.items[0];
  } catch (error) {
    console.error(`Error fetching page with slug "${slug}":`, error);
    return null;
  }
}

/**
 * Ottiene tutte le pagine (per generare static paths)
 */
export async function getAllPages(
  preview = false
): Promise<Entry<PageFields>[]> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<PageFields>({
      content_type: "page",
      select: ["fields.slug", "fields.title"],
    });

    return entries.items;
  } catch (error) {
    console.error("Error fetching all pages:", error);
    return [];
  }
}

/**
 * Ottiene un blog post per slug
 */
export async function getBlogPostBySlug(
  slug: string,
  preview = false
): Promise<Entry<import("./types").BlogPageFields> | null> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<import("./types").BlogPageFields>({
      content_type: "blogPage",
      "fields.slug": slug,
      include: 10,
      limit: 1,
    });

    if (entries.items.length === 0) {
      return null;
    }

    return entries.items[0];
  } catch (error) {
    console.error(`Error fetching blog post with slug "${slug}":`, error);
    return null;
  }
}

/**
 * Ottiene tutti i blog posts (per lista e static paths)
 */
export async function getAllBlogPosts(
  preview = false,
  limit?: number
): Promise<Entry<import("./types").BlogPageFields>[]> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<import("./types").BlogPageFields>({
      content_type: "blogPage",
      order: ["-fields.publishDate"],
      limit: limit || 100,
      include: 2,
    });

    return entries.items;
  } catch (error) {
    console.error("Error fetching all blog posts:", error);
    return [];
  }
}

/**
 * Ottiene blog posts per categoria
 */
export async function getBlogPostsByCategory(
  categorySlug: string,
  preview = false
): Promise<Entry<import("./types").BlogPageFields>[]> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<import("./types").BlogPageFields>({
      content_type: "blogPage",
      "fields.category.sys.contentType.sys.id": "category",
      "fields.category.fields.slug": categorySlug,
      order: ["-fields.publishDate"],
      include: 2,
    });

    return entries.items;
  } catch (error) {
    console.error(
      `Error fetching blog posts for category "${categorySlug}":`,
      error
    );
    return [];
  }
}

/**
 * Ottiene le impostazioni globali del sito
 */
export async function getSiteSettings(
  preview = false
): Promise<Entry<SiteSettingsFields> | null> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<SiteSettingsFields>({
      content_type: "siteSettings",
      limit: 1,
    });

    if (entries.items.length === 0) {
      return null;
    }

    return entries.items[0];
  } catch (error) {
    console.error("Error fetching site settings:", error);
    return null;
  }
}

/**
 * Ottiene la navigazione principale
 */
export async function getNavigation(
  name = "main",
  preview = false
): Promise<Entry<NavigationFields> | null> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<NavigationFields>({
      content_type: "navigation",
      "fields.name": name,
      include: 2,
      limit: 1,
    });

    if (entries.items.length === 0) {
      return null;
    }

    return entries.items[0];
  } catch (error) {
    console.error(`Error fetching navigation "${name}":`, error);
    return null;
  }
}

/**
 * Ottiene un entry generico per ID
 */
export async function getEntryById<T>(
  entryId: string,
  preview = false
): Promise<Entry<T> | null> {
  try {
    const client = getClient(preview);
    const entry = await client.getEntry<T>(entryId, {
      include: 10,
    });

    return entry;
  } catch (error) {
    console.error(`Error fetching entry with ID "${entryId}":`, error);
    return null;
  }
}

/**
 * Cerca contenuti per query
 */
export async function searchContent<T>(
  contentType: string,
  query: string,
  preview = false
): Promise<Entry<T>[]> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<T>({
      content_type: contentType,
      query,
      limit: 10,
    });

    return entries.items;
  } catch (error) {
    console.error(
      `Error searching content type "${contentType}" with query "${query}":`,
      error
    );
    return [];
  }
}

// ============================================
// Helper Functions - Utilities per processare i dati
// ============================================

/**
 * Estrae l'URL da un asset Contentful
 */
export function getImageUrl(asset: any): string | null {
  if (!asset || !asset.fields || !asset.fields.file) {
    return null;
  }

  const url = asset.fields.file.url;
  return url.startsWith("//") ? `https:${url}` : url;
}

/**
 * Ottiene i metadati di un'immagine
 */
export function getImageMetadata(asset: any) {
  if (!asset || !asset.fields) {
    return null;
  }

  return {
    url: getImageUrl(asset),
    title: asset.fields.title || "",
    description: asset.fields.description || "",
    width: asset.fields.file?.details?.image?.width,
    height: asset.fields.file?.details?.image?.height,
  };
}

/**
 * Verifica se un entry esiste ed ha i fields richiesti
 */
export function isValidEntry<T>(entry: any): entry is Entry<T> {
  return entry && entry.sys && entry.fields;
}
