import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import { Code, Database, Eye, FileText, Layout, Zap } from "lucide-react";

/**
 * CMS Demo Page - Spiegazione dell'integrazione Contentful
 */
export default function CMSDemoPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 flex items-center justify-center gap-3">
          <Database className="h-12 w-12 text-primary" />
          Contentful Headless CMS
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Architettura completamente headless dove Contentful guida la creazione
          dinamica di pagine, layout e componenti
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-6">
          <Badge variant="outline">Headless CMS</Badge>
          <Badge variant="outline">Dynamic Components</Badge>
          <Badge variant="outline">ISR</Badge>
          <Badge variant="outline">Preview Mode</Badge>
          <Badge variant="outline">TypeScript</Badge>
        </div>
      </div>

      {/* Architecture Overview */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Layout className="h-6 w-6" />
            Come Funziona l'Architettura
          </CardTitle>
          <CardDescription>
            Il CMS guida completamente la struttura e il contenuto
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Step 1 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  1
                </div>
                <h3 className="font-semibold">Contentful CMS</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Crei Content Types (Hero, Card Grid, Text Block, ecc.) e
                definisci la struttura delle pagine
              </p>
            </div>

            {/* Step 2 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  2
                </div>
                <h3 className="font-semibold">ComponentRenderer</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Mappa i Content Types ai componenti React e li renderizza
                dinamicamente in ordine
              </p>
            </div>

            {/* Step 3 */}
            <div className="border rounded-lg p-6">
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-primary text-primary-foreground rounded-full w-8 h-8 flex items-center justify-center font-bold">
                  3
                </div>
                <h3 className="font-semibold">PageBuilder</h3>
              </div>
              <p className="text-sm text-muted-foreground">
                Costruisce la pagina finale con layout, SEO e lista di
                componenti
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Features Grid */}
      <h2 className="text-3xl font-bold text-center mb-8">
        Funzionalità Implementate
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {/* Dynamic Components */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-yellow-500" />
              Componenti Dinamici
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Hero Section</li>
              <li>• Card Grid</li>
              <li>• Text Block</li>
              <li>• CTA Block</li>
              <li>• Facilmente estendibile</li>
            </ul>
          </CardContent>
        </Card>

        {/* ISR */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-green-500" />
              ISR (Incremental Static Regeneration)
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Build time statico</li>
              <li>• Revalidate ogni 60 secondi</li>
              <li>• Performance ottimale</li>
              <li>• Contenuti sempre aggiornati</li>
            </ul>
          </CardContent>
        </Card>

        {/* Preview Mode */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5 text-blue-500" />
              Preview Mode
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Preview di contenuti draft</li>
              <li>• Prima della pubblicazione</li>
              <li>
                • Query param <code>?preview=true</code>
              </li>
              <li>• Banner di avviso</li>
            </ul>
          </CardContent>
        </Card>

        {/* TypeScript Types */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Code className="h-5 w-5 text-purple-500" />
              TypeScript Types
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Types per tutti i Content Types</li>
              <li>• Type-safe rendering</li>
              <li>• Autocomplete nell'editor</li>
              <li>• Errori a compile time</li>
            </ul>
          </CardContent>
        </Card>

        {/* Flexible Layouts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Layout className="h-5 w-5 text-orange-500" />
              Layout Flessibili
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Default</li>
              <li>• Full Width</li>
              <li>• With Sidebar</li>
              <li>• Definiti in Contentful</li>
            </ul>
          </CardContent>
        </Card>

        {/* SEO Optimized */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-red-500" />
              SEO Ottimizzato
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="text-sm space-y-2 text-muted-foreground">
              <li>• Meta tags dinamici</li>
              <li>• Open Graph</li>
              <li>• Twitter Cards</li>
              <li>• Keywords e descriptions</li>
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Setup Instructions */}
      <Card className="mb-12">
        <CardHeader>
          <CardTitle>🚀 Setup Contentful</CardTitle>
          <CardDescription>
            Passi per configurare Contentful nel progetto
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">
              1. Crea un account Contentful
            </h4>
            <p className="text-sm text-muted-foreground">
              Vai su{" "}
              <a
                href="https://www.contentful.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline"
              >
                contentful.com
              </a>{" "}
              e crea un nuovo Space
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">
              2. Configura le variabili d'ambiente
            </h4>
            <div className="bg-muted p-4 rounded-lg font-mono text-sm">
              <div>CONTENTFUL_SPACE_ID=your_space_id</div>
              <div>CONTENTFUL_ACCESS_TOKEN=your_delivery_token</div>
              <div>CONTENTFUL_PREVIEW_ACCESS_TOKEN=your_preview_token</div>
              <div>CONTENTFUL_ENVIRONMENT=master</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">3. Crea i Content Types</h4>
            <p className="text-sm text-muted-foreground mb-2">
              Crea questi Content Types in Contentful:
            </p>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>
                • <strong>page</strong> - Pagina principale
              </li>
              <li>
                • <strong>heroSection</strong> - Sezione hero
              </li>
              <li>
                • <strong>cardGrid</strong> - Griglia di card
              </li>
              <li>
                • <strong>card</strong> - Singola card
              </li>
              <li>
                • <strong>textBlock</strong> - Blocco di testo
              </li>
              <li>
                • <strong>ctaBlock</strong> - Call to action
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">4. Visita le tue pagine</h4>
            <p className="text-sm text-muted-foreground">
              Le pagine saranno disponibili su <code>/cms/[slug]</code> dove{" "}
              <code>slug</code> è il campo slug definito in Contentful
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Code Example */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Code className="h-6 w-6" />
            Struttura del Codice
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted p-4 rounded-lg font-mono text-sm space-y-1">
            <div>
              📁 <strong>src/lib/contentful/</strong>
            </div>
            <div className="ml-4">├── types.ts - TypeScript types</div>
            <div className="ml-4">└── client.ts - Contentful API client</div>
            <div className="mt-2">
              📁 <strong>src/components/cms/</strong>
            </div>
            <div className="ml-4">├── HeroSection.tsx</div>
            <div className="ml-4">├── CardGrid.tsx</div>
            <div className="ml-4">├── TextBlock.tsx</div>
            <div className="ml-4">├── CtaBlock.tsx</div>
            <div className="ml-4">├── ComponentRenderer.tsx - 🔥 Core</div>
            <div className="ml-4">└── PageBuilder.tsx - 🔥 Page Manager</div>
            <div className="mt-2">
              📁 <strong>src/app/cms/[slug]/</strong>
            </div>
            <div className="ml-4">└── page.tsx - Dynamic route</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
