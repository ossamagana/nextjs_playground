import { ContentfulClientApi, createClient, Entry } from "contentful";
import type { NavigationFields, PageFields, SiteSettingsFields } from "./types";

// Cache per i client (creati lazy)
let _deliveryClient: ContentfulClientApi<undefined> | null = null;
let _previewClient: ContentfulClientApi<undefined> | null = null;

// Funzione per ottenere il client (con lazy initialization)
export function getClient(preview = false): ContentfulClientApi<undefined> {
  // Leggi le variabili d'ambiente
  const space = process.env.CONTENTFUL_SPACE_ID;
  const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
  const previewToken = process.env.CONTENTFUL_PREVIEW_ACCESS_TOKEN;
  const environment = process.env.CONTENTFUL_ENVIRONMENT || "master";

  // 🐛 DEBUG (solo la prima volta)
  if (!_deliveryClient && !_previewClient) {
    console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log("🔍 Contentful Client Initialization");
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
    console.log(
      "SPACE_ID:",
      space ? `✅ ${space.substring(0, 5)}...` : "❌ MISSING"
    );
    console.log(
      "ACCESS_TOKEN:",
      accessToken ? `✅ (${accessToken.length} chars)` : "❌ MISSING"
    );
    console.log(
      "PREVIEW_TOKEN:",
      previewToken ? `✅ (${previewToken.length} chars)` : "❌ MISSING"
    );
    console.log("ENVIRONMENT:", environment);
    console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  }

  // Valida le credenziali
  if (!space) {
    throw new Error(
      "❌ CONTENTFUL_SPACE_ID mancante! Controlla il file .env.local"
    );
  }

  if (!accessToken) {
    throw new Error(
      "❌ CONTENTFUL_ACCESS_TOKEN mancante! Controlla il file .env.local"
    );
  }

  // Crea il client preview
  if (preview) {
    if (!_previewClient) {
      if (!previewToken) {
        throw new Error(
          "❌ CONTENTFUL_PREVIEW_ACCESS_TOKEN mancante! Controlla il file .env.local"
        );
      }

      console.log("🔧 Creating Contentful PREVIEW client...");
      _previewClient = createClient({
        space,
        accessToken: previewToken,
        environment,
        host: "preview.contentful.com",
      });
      console.log("✅ Preview client created!");
    }
    return _previewClient;
  }

  // Crea il client delivery
  if (!_deliveryClient) {
    console.log("🔧 Creating Contentful DELIVERY client...");
    _deliveryClient = createClient({
      space,
      accessToken,
      environment,
    });
    console.log("✅ Delivery client created!");
  }

  return _deliveryClient;
}

// ============================================
// API Functions - Fetch dei contenuti
// ============================================

/**
 * Ottiene una pagina per URL path
 * NUOVO: Usa il campo "url" invece di "slug"
 * Include: 1 per ottenere solo i riferimenti, poi fetch componenti singolarmente
 */
export async function getPageByUrl(
  urlPath: string,
  preview = false
): Promise<Entry<PageFields> | null> {
  try {
    // Validazione: evita di cercare Content Type names
    if (urlPath === "page" || urlPath === "blogPage") {
      console.warn(
        `⚠️  Tentativo di accesso a Content Type "${urlPath}" invece di un URL. Ritorno 404.`
      );
      return null;
    }

    // Normalizza l'URL (aggiungi / iniziale se manca)
    const normalizedUrl = urlPath.startsWith("/") ? urlPath : `/${urlPath}`;

    const client = getClient(preview);
    const entries = await client.getEntries<PageFields>({
      //content_type: "blogPage",
      "fields.slug": normalizedUrl,
      include: 1, // Solo 1 livello: otteniamo i riferimenti, non il contenuto completo
      limit: 1,
    });

    if (entries.items.length === 0) {
      console.log(`📄 Nessuna pagina trovata per URL: ${normalizedUrl}`);
      return null;
    }

    console.log(`✅ Pagina trovata per URL: ${normalizedUrl}`);
    return entries.items[0];
  } catch (error) {
    console.error(`Error fetching page with URL "${urlPath}":`, error);
    return null;
  }
}

/**
 * DEPRECATED: Usa getPageByUrl invece
 */
export async function getPageBySlug(
  slug: string,
  preview = false
): Promise<Entry<PageFields> | null> {
  console.warn("⚠️  getPageBySlug è deprecato. Usa getPageByUrl.");
  return getPageByUrl(slug, preview);
}

/**
 * Ottiene un singolo componente per Entry ID
 * NUOVO: Permette il fetch lazy dei componenti
 */
export async function getComponentByEntryId<T = any>(
  entryId: string,
  preview = false
): Promise<Entry<T> | null> {
  try {
    const client = getClient(preview);
    const entry = await client.getEntry<T>(entryId, {
      include: 10, // Include tutte le referenze del componente
    });

    console.log(
      `✅ Componente fetchato: ${entry.sys.contentType?.sys.id} (${entryId})`
    );
    return entry;
  } catch (error) {
    console.error(`❌ Error fetching component with ID "${entryId}":`, error);
    return null;
  }
}

/**
 * Ottiene tutte le pagine (per generare static paths)
 * AGGIORNATO: Usa "url" invece di "slug"
 */
export async function getAllPages(
  preview = false
): Promise<Entry<PageFields>[]> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<PageFields>({
      content_type: "page",
      select: ["fields.url", "fields.title"],
    });

    return entries.items;
  } catch (error) {
    console.error("Error fetching all pages:", error);
    return [];
  }
}

/**
 * Ottiene un blog post per slug o ID
 * Prima cerca per slug (se esiste), altrimenti per ID
 */
export async function getBlogPostBySlug(
  slugOrId: string,
  preview = false
): Promise<Entry<import("./types").BlogPageFields> | null> {
  try {
    // Validazione: evita di cercare Content Type names
    if (slugOrId === "page" || slugOrId === "blogPage") {
      console.warn(
        `⚠️  Tentativo di accesso a Content Type "${slugOrId}" invece di uno slug/ID. Ritorno 404.`
      );
      return null;
    }

    const client = getClient(preview);

    // Prova prima per slug (se il campo esiste)
    const entries = await client.getEntries<import("./types").BlogPageFields>({
      content_type: "blogPage",
      "fields.slug": slugOrId,
      include: 10,
      limit: 1,
    });

    // Se non trova nulla, prova per ID
    if (entries.items.length === 0) {
      try {
        const entry = await client.getEntry<import("./types").BlogPageFields>(
          slugOrId,
          { include: 10 }
        );
        return entry;
      } catch {
        return null;
      }
    }

    return entries.items[0];
  } catch (error) {
    console.error(
      `Error fetching blog post with slug/ID "${slugOrId}":`,
      error
    );
    return null;
  }
}

/**
 * Ottiene tutti i blog posts (per lista e static paths)
 * Usa sys.createdAt per l'ordinamento (non publishDate)
 */
export async function getAllBlogPosts(
  preview = false,
  limit?: number
): Promise<Entry<import("./types").BlogPageFields>[]> {
  try {
    const client = getClient(preview);
    const entries = await client.getEntries<import("./types").BlogPageFields>({
      content_type: "blogPage",
      order: ["-sys.createdAt"], // Ordina per data di creazione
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
