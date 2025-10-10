import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Server, Zap } from "lucide-react";
import Link from "next/link";

export default function CounterComparisonPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-center">
          Client vs Server Components
        </h1>

        <p className="text-center text-muted-foreground mb-12">
          Confronta le differenze tra Client Component e Server Component con un
          semplice counter
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Client Component */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-blue-500" />
                <span>Client Component</span>
              </CardTitle>
              <CardDescription>
                Componente renderizzato nel browser con JavaScript
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium">Caratteristiche:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>
                    • Usa <code>useState</code> per lo stato
                  </li>
                  <li>• Interattività immediata</li>
                  <li>• Nessun refresh della pagina</li>
                  <li>• JavaScript eseguito nel browser</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Vantaggi:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• UX fluida e reattiva</li>
                  <li>• Ideale per interazioni frequenti</li>
                  <li>• Accesso alle API del browser</li>
                </ul>
              </div>

              <Link href="/client-counter">
                <Button className="w-full">
                  Vedi Client Component
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Server Component */}
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Server className="h-5 w-5 text-green-500" />
                <span>Server Component</span>
              </CardTitle>
              <CardDescription>
                Componente renderizzato sul server con Server Actions
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-medium">Caratteristiche:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>
                    • Usa <code>searchParams</code> per lo stato
                  </li>
                  <li>• Server Actions per le azioni</li>
                  <li>• Refresh della pagina ad ogni click</li>
                  <li>• Rendering sul server</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium">Vantaggi:</h4>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Performance migliori</li>
                  <li>• Bundle JavaScript più piccolo</li>
                  <li>• SEO friendly</li>
                  <li>• Accesso diretto al database</li>
                </ul>
              </div>

              <Link href="/server-counter">
                <Button className="w-full">
                  Vedi Server Component
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        {/* Comparison Table */}
        <Card className="mt-12">
          <CardHeader>
            <CardTitle>Confronto Dettagliato</CardTitle>
            <CardDescription>
              Differenze tecniche tra i due approcci
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2">Aspetto</th>
                    <th className="text-left py-2">Client Component</th>
                    <th className="text-left py-2">Server Component</th>
                  </tr>
                </thead>
                <tbody className="space-y-2">
                  <tr className="border-b">
                    <td className="py-2 font-medium">Rendering</td>
                    <td className="py-2 text-muted-foreground">Browser</td>
                    <td className="py-2 text-muted-foreground">Server</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-medium">Stato</td>
                    <td className="py-2 text-muted-foreground">useState</td>
                    <td className="py-2 text-muted-foreground">searchParams</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-medium">Interattività</td>
                    <td className="py-2 text-muted-foreground">Immediata</td>
                    <td className="py-2 text-muted-foreground">Con refresh</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-medium">JavaScript</td>
                    <td className="py-2 text-muted-foreground">Nel browser</td>
                    <td className="py-2 text-muted-foreground">Sul server</td>
                  </tr>
                  <tr className="border-b">
                    <td className="py-2 font-medium">Performance</td>
                    <td className="py-2 text-muted-foreground">
                      Bundle più grande
                    </td>
                    <td className="py-2 text-muted-foreground">
                      Bundle più piccolo
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
