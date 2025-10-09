import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Clock,
  Database,
  Globe,
  RefreshCw,
  Search,
  Server,
  Shield,
  Zap,
} from "lucide-react";

// Simuliamo dati che verrebbero caricati dal server
async function getServerData() {
  // Simuliamo un delay di caricamento
  await new Promise((resolve) => setTimeout(resolve, 100));

  return {
    timestamp: new Date().toISOString(),
    serverTime: new Date().toLocaleString(),
    environment: process.env.NODE_ENV || "development",
    version: "1.0.0",
    uptime: Math.floor(Math.random() * 86400), // Random uptime in seconds
    memoryUsage: {
      used: Math.floor(Math.random() * 1000) + 500,
      total: 2000,
      percentage: Math.floor(Math.random() * 50) + 25,
    },
  };
}

// Simuliamo dati che verrebbero caricati da un database
async function getDatabaseData() {
  await new Promise((resolve) => setTimeout(resolve, 150));

  return {
    users: [
      {
        id: 1,
        name: "John Doe",
        email: "john@example.com",
        lastLogin: "2024-01-15T10:30:00Z",
      },
      {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com",
        lastLogin: "2024-01-15T09:15:00Z",
      },
      {
        id: 3,
        name: "Mike Johnson",
        email: "mike@example.com",
        lastLogin: "2024-01-14T16:45:00Z",
      },
    ],
    posts: [
      {
        id: 1,
        title: "Getting Started with Next.js",
        views: 1250,
        published: "2024-01-10T08:00:00Z",
      },
      {
        id: 2,
        title: "React Server Components",
        views: 890,
        published: "2024-01-12T14:30:00Z",
      },
      {
        id: 3,
        title: "TypeScript Best Practices",
        views: 2100,
        published: "2024-01-14T11:20:00Z",
      },
    ],
    stats: {
      totalUsers: 1247,
      totalPosts: 89,
      totalViews: 45678,
      activeUsers: 234,
    },
  };
}

// Simuliamo dati che verrebbero caricati da un'API esterna
async function getExternalData() {
  await new Promise((resolve) => setTimeout(resolve, 200));

  return {
    weather: {
      location: "New York",
      temperature: 22,
      condition: "Sunny",
      humidity: 65,
      windSpeed: 12,
    },
    news: [
      {
        id: 1,
        title: "Tech Industry Updates",
        source: "TechNews",
        published: "2024-01-15T08:00:00Z",
      },
      {
        id: 2,
        title: "React 19 Release",
        source: "React Blog",
        published: "2024-01-14T15:30:00Z",
      },
      {
        id: 3,
        title: "Next.js Performance Tips",
        source: "Next.js Blog",
        published: "2024-01-13T12:15:00Z",
      },
    ],
    exchangeRates: {
      USD: 1.0,
      EUR: 0.85,
      GBP: 0.73,
      JPY: 110.25,
    },
  };
}

export default async function SSRDemoPage() {
  // Carichiamo i dati dal server (SSR)
  const [serverData, databaseData, externalData] = await Promise.all([
    getServerData(),
    getDatabaseData(),
    getExternalData(),
  ]);

  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${minutes}m`;
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">SSR Demo</h1>
          <p className="text-muted-foreground">
            Esempi di Server-Side Rendering con Next.js 15
          </p>
        </div>

        <Tabs defaultValue="server" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="server">Server Data</TabsTrigger>
            <TabsTrigger value="database">Database</TabsTrigger>
            <TabsTrigger value="external">External APIs</TabsTrigger>
            <TabsTrigger value="comparison">SSR vs CSR</TabsTrigger>
          </TabsList>

          <TabsContent value="server" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Server className="h-5 w-5" />
                  <span>Server Information</span>
                </CardTitle>
                <CardDescription>
                  Dati caricati dal server durante il rendering
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Server Time</Label>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{serverData.serverTime}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Environment</Label>
                    <Badge variant="outline">{serverData.environment}</Badge>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Version</Label>
                    <Badge variant="secondary">{serverData.version}</Badge>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Uptime</Label>
                    <div className="flex items-center space-x-2">
                      <Zap className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">
                        {formatUptime(serverData.uptime)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-medium">Memory Usage</Label>
                  <div className="space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>
                        {serverData.memoryUsage.used}MB /{" "}
                        {serverData.memoryUsage.total}MB
                      </span>
                      <span>{serverData.memoryUsage.percentage}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="bg-primary h-2 rounded-full transition-all duration-300"
                        style={{
                          width: `${serverData.memoryUsage.percentage}%`,
                        }}
                      />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Alert>
              <Shield className="h-4 w-4" />
              <AlertTitle>Server-Side Rendering</AlertTitle>
              <AlertDescription>
                Questi dati vengono caricati sul server prima che la pagina
                venga inviata al browser. Questo garantisce che i dati siano
                sempre disponibili e aggiornati.
              </AlertDescription>
            </Alert>
          </TabsContent>

          <TabsContent value="database" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Database className="h-5 w-5" />
                    <span>Users</span>
                  </CardTitle>
                  <CardDescription>
                    Dati utenti caricati dal database
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {databaseData.users.map((user) => (
                      <div
                        key={user.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{user.name}</p>
                          <p className="text-sm text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                        <Badge variant="outline">
                          {new Date(user.lastLogin).toLocaleDateString()}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-5 w-5" />
                    <span>Posts</span>
                  </CardTitle>
                  <CardDescription>
                    Articoli caricati dal database
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {databaseData.posts.map((post) => (
                      <div key={post.id} className="p-3 border rounded-lg">
                        <h4 className="font-medium mb-1">{post.title}</h4>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{post.views} views</span>
                          <span>
                            {new Date(post.published).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Database Statistics</CardTitle>
                <CardDescription>
                  Statistiche aggregate calcolate sul server
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {databaseData.stats.totalUsers}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Users
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {databaseData.stats.totalPosts}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Posts
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {databaseData.stats.totalViews.toLocaleString()}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Total Views
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">
                      {databaseData.stats.activeUsers}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Active Users
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="external" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-5 w-5" />
                    <span>Weather Data</span>
                  </CardTitle>
                  <CardDescription>
                    Dati meteorologici da API esterna
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">
                        {externalData.weather.temperature}°C
                      </div>
                      <div className="text-lg text-muted-foreground">
                        {externalData.weather.location}
                      </div>
                      <div className="text-sm">
                        {externalData.weather.condition}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <span className="text-muted-foreground">Humidity:</span>
                        <span className="ml-2">
                          {externalData.weather.humidity}%
                        </span>
                      </div>
                      <div>
                        <span className="text-muted-foreground">Wind:</span>
                        <span className="ml-2">
                          {externalData.weather.windSpeed} km/h
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Search className="h-5 w-5" />
                    <span>News</span>
                  </CardTitle>
                  <CardDescription>
                    Ultime notizie da API esterne
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {externalData.news.map((article) => (
                      <div key={article.id} className="p-3 border rounded-lg">
                        <h4 className="font-medium mb-1">{article.title}</h4>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{article.source}</span>
                          <span>
                            {new Date(article.published).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Exchange Rates</CardTitle>
                <CardDescription>
                  Tassi di cambio aggiornati da API esterna
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(externalData.exchangeRates).map(
                    ([currency, rate]) => (
                      <div
                        key={currency}
                        className="text-center p-3 border rounded-lg"
                      >
                        <div className="text-lg font-bold">{currency}</div>
                        <div className="text-sm text-muted-foreground">
                          {rate}
                        </div>
                      </div>
                    )
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="comparison" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Server className="h-5 w-5" />
                    <span>Server-Side Rendering (SSR)</span>
                  </CardTitle>
                  <CardDescription>Rendering lato server</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-green-600">Vantaggi:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• SEO ottimizzato</li>
                      <li>• Caricamento iniziale più veloce</li>
                      <li>• Dati sempre aggiornati</li>
                      <li>• Funziona senza JavaScript</li>
                      <li>• Migliore performance su dispositivi lenti</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-red-600">Svantaggi:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Caricamento server più lento</li>
                      <li>• Maggiore utilizzo di risorse server</li>
                      <li>• Interazioni meno fluide</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Globe className="h-5 w-5" />
                    <span>Client-Side Rendering (CSR)</span>
                  </CardTitle>
                  <CardDescription>Rendering lato client</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <h4 className="font-medium text-green-600">Vantaggi:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Interazioni più fluide</li>
                      <li>• Meno carico sul server</li>
                      <li>• Migliore per app complesse</li>
                      <li>• Caching più efficiente</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-medium text-red-600">Svantaggi:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• SEO meno ottimizzato</li>
                      <li>• Caricamento iniziale più lento</li>
                      <li>• Richiede JavaScript</li>
                      <li>• Problemi su dispositivi lenti</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            <Alert>
              <RefreshCw className="h-4 w-4" />
              <AlertTitle>Next.js 15 Hybrid Approach</AlertTitle>
              <AlertDescription>
                Next.js 15 combina il meglio di entrambi gli approcci:
                <ul className="mt-2 space-y-1">
                  <li>• SSR per pagine pubbliche e SEO-critical</li>
                  <li>• CSR per interazioni dinamiche</li>
                  <li>• Static Generation per contenuti statici</li>
                  <li>• Incremental Static Regeneration per aggiornamenti</li>
                </ul>
              </AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
