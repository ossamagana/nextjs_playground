import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import {
  BookOpen,
  Code,
  Component,
  Database,
  Globe,
  Layout,
  Palette,
  Search,
  Server,
  Shield,
  Zap,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-6">
            <Image
              className="dark:invert"
              src="/next.svg"
              alt="Next.js logo"
              width={180}
              height={38}
              priority
            />
          </div>
          <h1 className="text-4xl font-bold mb-4">Next.js 15 Playground</h1>
          <p className="text-xl text-muted-foreground mb-6">
            Un progetto completo con React 19, SSR, e Design System
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <Badge variant="outline">Next.js 15</Badge>
            <Badge variant="outline">React 19</Badge>
            <Badge variant="outline">TypeScript</Badge>
            <Badge variant="outline">Tailwind CSS</Badge>
            <Badge variant="outline">shadcn/ui</Badge>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card>
            <CardHeader className="text-center">
              <Zap className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-lg">SSR Architecture</CardTitle>
              <CardDescription>
                Server-Side Rendering per performance ottimali
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Shield className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-lg">Type Safety</CardTitle>
              <CardDescription>
                TypeScript per codice robusto e manutenibile
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Globe className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-lg">App Router</CardTitle>
              <CardDescription>
                Nuovo sistema di routing di Next.js 15
              </CardDescription>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Database className="h-8 w-8 mx-auto mb-2 text-primary" />
              <CardTitle className="text-lg">API Routes</CardTitle>
              <CardDescription>
                Endpoints API integrati per backend
              </CardDescription>
            </CardHeader>
          </Card>
        </div>

        {/* Demo Sections */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-center mb-8">
            Esplora le Demo
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Palette className="h-5 w-5" />
                  <span>Design System</span>
                </CardTitle>
                <CardDescription>
                  Collezione completa di componenti UI basati su shadcn/ui
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Esplora tutti i componenti disponibili: buttons, cards, forms,
                  navigation e molto altro.
                </p>
                <Link href="/design-system">
                  <Button className="w-full">
                    <Palette className="mr-2 h-4 w-4" />
                    Vedi Design System
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Component className="h-5 w-5" />
                  <span>Custom Components</span>
                </CardTitle>
                <CardDescription>
                  Componenti personalizzati per casi d'uso reali
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  UserCard, StatsCard, PostCard e altri componenti pronti per
                  l'uso.
                </p>
                <Link href="/components-demo">
                  <Button className="w-full">
                    <Component className="mr-2 h-4 w-4" />
                    Vedi Componenti
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Code className="h-5 w-5" />
                  <span>API Demo</span>
                </CardTitle>
                <CardDescription>
                  Testa le API endpoints direttamente dal browser
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Prova le API per hello, time, users e altre funzionalità.
                </p>
                <Link href="/api-demo">
                  <Button className="w-full">
                    <Code className="mr-2 h-4 w-4" />
                    Testa API
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Server className="h-5 w-5" />
                  <span>SSR Demo</span>
                </CardTitle>
                <CardDescription>
                  Esempi di Server-Side Rendering in azione
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Vedi come Next.js 15 gestisce il rendering lato server.
                </p>
                <Link href="/ssr-demo">
                  <Button className="w-full">
                    <Server className="mr-2 h-4 w-4" />
                    Vedi SSR
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Zap className="h-5 w-5" />
                  <span>Client vs Server</span>
                </CardTitle>
                <CardDescription>
                  Confronta Client Component e Server Component
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Testa la differenza tra componenti client e server con un
                  semplice counter.
                </p>
                <Link href="/counter-comparison">
                  <Button className="w-full">
                    <Zap className="mr-2 h-4 w-4" />
                    Vedi Confronto
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Database className="h-5 w-5" />
                  <span>API Layer</span>
                </CardTitle>
                <CardDescription>
                  Backend for Frontend (BFF) e Data Layer
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Architettura API layer con separazione delle responsabilità e
                  business logic.
                </p>
                <Link href="/api-layer-demo">
                  <Button className="w-full">
                    <Database className="mr-2 h-4 w-4" />
                    Vedi API Layer
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Search className="h-5 w-5" />
                  <span>Ricerca con Query Params</span>
                </CardTitle>
                <CardDescription>
                  Ricerca e filtri gestiti tramite URL
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Sistema di ricerca con filtri e ordinamento gestito tramite
                  query parameters.
                </p>
                <Link href="/search">
                  <Button className="w-full">
                    <Search className="mr-2 h-4 w-4" />
                    Vai alla Ricerca
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Layout className="h-5 w-5" />
                  <span>Contentful Headless CMS</span>
                </CardTitle>
                <CardDescription>
                  Pagine dinamiche guidate dal CMS
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Architettura headless dove Contentful guida layout, componenti
                  e contenuti.
                </p>
                <Link href="/cms-demo">
                  <Button className="w-full">
                    <Layout className="mr-2 h-4 w-4" />
                    Vedi CMS Demo
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BookOpen className="h-5 w-5" />
                  <span>Blog Posts (CMS)</span>
                </CardTitle>
                <CardDescription>
                  Articoli gestiti da Contentful
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  I post del blog sono Content Type blogPage in Contentful,
                  renderizzati tramite /cms/[slug].
                </p>
                <Link href="/cms-demo">
                  <Button className="w-full" variant="outline">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Vedi Setup CMS
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Quick Start */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Quick Start</CardTitle>
            <CardDescription>
              Inizia subito a sviluppare con questo template
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-medium mb-2">Sviluppo</h4>
                <div className="bg-muted p-4 rounded-lg">
                  <code className="text-sm">npm run dev</code>
                </div>
              </div>
              <div>
                <h4 className="font-medium mb-2">Build</h4>
                <div className="bg-muted p-4 rounded-lg">
                  <code className="text-sm">npm run build</code>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <footer className="mt-12 text-center text-muted-foreground">
          <p>
            Next.js 15 Playground - Template completo per lo sviluppo moderno
          </p>
        </footer>
      </div>
    </div>
  );
}
