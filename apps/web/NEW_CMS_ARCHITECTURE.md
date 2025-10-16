# 🎯 Nuova Architettura CMS - Paradigma URL-Based

## 📋 Overview

Il nuovo sistema CMS usa un approccio più flessibile e performante:

### **Prima (Old):**

```
/cms/[slug] → getPageBySlug(slug) → Fetch pagina con include: 10
                                   → Tutti i componenti fetchati insieme
```

### **Ora (New):**

```
/cms/[...path] → getPageByUrl(url) → Fetch pagina con include: 1 (solo riferimenti)
                                    → PageBuilder fetcha ogni componente singolarmente
                                    → getComponentByEntryId(uuid) per ogni componente
```

---

## 🔧 Setup in Contentful

### 1. Aggiorna il Content Type "Page"

Il Content Type `page` ora usa il campo **`url`** invece di `slug`:

```
Content Type: page

Fields:
┌────────────────────────────────────────────────────────┐
│ url (Short text, required)                              │
│   - Es: /about                                          │
│   - Es: /blog/my-post                                   │
│   - Es: /products/category/item                         │
│                                                         │
│ title (Short text, required)                            │
│                                                         │
│ components (References, many)                           │
│   - Link a: heroSection, cardGrid, textBlock, etc.     │
│                                                         │
│ layout (Short text)                                     │
│   - Options: default, fullwidth, sidebar               │
│                                                         │
│ metaDescription (Long text)                             │
│ metaKeywords (Short text, list)                         │
│ ogImage (Media)                                         │
└────────────────────────────────────────────────────────┘
```

### 2. Crea una Pagina

**Esempio 1: Pagina About**

```
url: /about
title: About Us
components: [heroSection-1, textBlock-1, cardGrid-1]
```

**Esempio 2: Blog Post**

```
url: /blog/my-first-post
title: My First Post
components: [heroSection-2, textBlock-2]
```

**Esempio 3: Nested Path**

```
url: /products/electronics/phones
title: Phones
components: [cardGrid-2, ctaBlock-1]
```

---

## 🚀 Come Funziona

### Step 1: User visita `/cms/about`

```typescript
// Next.js route: /cms/[...path]/page.tsx
params.path = ["about"];
urlPath = "/about";
```

### Step 2: Fetch della struttura pagina

```typescript
// client.ts
getPageByUrl("/about", preview)
  ↓
// API Call a Contentful
GET /entries?content_type=page&fields.url=/about&include=1
  ↓
// Response (solo riferimenti)
{
  fields: {
    url: "/about",
    title: "About Us",
    components: [
      { sys: { id: "6abc123" } },  // HeroSection
      { sys: { id: "7def456" } },  // TextBlock
      { sys: { id: "8ghi789" } }   // CardGrid
    ]
  }
}
```

### Step 3: Fetch lazy dei componenti

```typescript
// PageBuilderNew.tsx
await Promise.all([
  getComponentByEntryId("6abc123"), // Fetch HeroSection
  getComponentByEntryId("7def456"), // Fetch TextBlock
  getComponentByEntryId("8ghi789"), // Fetch CardGrid
]);
```

### Step 4: Render

Ogni componente viene renderizzato singolarmente con `ComponentRenderer`.

---

## 💪 Vantaggi

### 1. **URL Flessibili**

- ✅ Supporto per nested paths: `/blog/category/post`
- ✅ No limiti di profondità
- ✅ URL SEO-friendly

### 2. **Performance**

- ✅ Fetch iniziale leggero (solo riferimenti)
- ✅ Caching granulare per componente
- ✅ Possibilità di lazy loading futuro

### 3. **Scalabilità**

- ✅ Ogni componente può essere aggiornato indipendentemente
- ✅ ISR (Incremental Static Regeneration) per componente
- ✅ Facilità di debugging (log per ogni fetch)

### 4. **Flessibilità**

- ✅ Riuso componenti tra pagine diverse
- ✅ Componenti condivisi con caching efficiente
- ✅ A/B testing più semplice

---

## 📚 API Reference

### `getPageByUrl(urlPath, preview)`

Fetcha una pagina usando il campo `url`.

```typescript
const page = await getPageByUrl("/about", false);
// Returns: Entry<PageFields> con include: 1
```

### `getComponentByEntryId(entryId, preview)`

Fetcha un singolo componente per UUID.

```typescript
const component = await getComponentByEntryId("6abc123", false);
// Returns: Entry<any> con include: 10
```

### `PageBuilder({ page, preview })`

Server Component che fetcha e renderizza i componenti.

```typescript
<PageBuilder page={pageEntry} preview={false} />
```

---

## 🔄 Migrazione da Vecchio Sistema

### Opzione 1: Aggiungere campo `url` alle pagine esistenti

1. In Contentful, aggiungi field `url` al Content Type `page`
2. Per ogni pagina esistente, copia lo `slug` in `url` con `/` iniziale
   - `about` → `/about`
   - `contact` → `/contact`

### Opzione 2: Mantenere entrambi i sistemi

- Vecchio: `/cms/[slug]` → usa `slug`
- Nuovo: `/cms/[...path]` → usa `url`

---

## 🧪 Testing

### Test 1: Pagina Semplice

```bash
# In Contentful
url: /test
components: [heroSection-1]

# Browser
http://localhost:3000/cms/test

# Console logs
✅ Pagina trovata per URL: /test
🔄 Fetching 1 componenti...
✅ Componente fetchato: heroSection (6abc123)
✅ 1 componenti fetchati con successo
```

### Test 2: Nested Path

```bash
# In Contentful
url: /blog/category/my-post
components: [heroSection-1, textBlock-1]

# Browser
http://localhost:3000/cms/blog/category/my-post

# Console logs
✅ Pagina trovata per URL: /blog/category/my-post
🔄 Fetching 2 componenti...
✅ 2 componenti fetchati con successo
```

### Test 3: Preview Mode

```bash
http://localhost:3000/cms/test?preview=true
```

---

## 🎯 Prossimi Step

1. ✅ Setup Content Type `page` con campo `url`
2. ✅ Crea una pagina di test
3. ✅ Visita `/cms/[url-della-tua-pagina]`
4. 🎉 Tutto funziona!

---

## 🐛 Debug

### Problema: "Pagina non trovata"

**Check:**

- Il campo `url` ha il `/` iniziale?
- La pagina è pubblicata in Contentful?
- L'URL nel browser matcha esattamente il campo `url`?

**Console logs utili:**

```
🔍 Cercando pagina per URL: /about
📄 Nessuna pagina trovata per URL: /about  ← Campo url non corretto
✅ Pagina trovata per URL: /about          ← OK!
```

### Problema: "Componente non renderizzato"

**Check console:**

```
❌ Error fetching component with ID "6abc123"  ← UUID non valido
✅ Componente fetchato: heroSection (6abc123)  ← OK!
```

---

## 📝 Note Tecniche

- **ISR**: Le pagine vengono rigenerate ogni 60 secondi
- **SSG**: Al build, tutte le pagine vengono pre-renderizzate
- **Preview Mode**: Usa `?preview=true` per vedere bozze
- **Caching**: Ogni componente può avere cache policy diverse (futuro)
