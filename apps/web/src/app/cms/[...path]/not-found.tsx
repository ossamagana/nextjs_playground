import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import { AlertCircle, ArrowLeft, FileQuestion } from "lucide-react";
import Link from "next/link";

/**
 * Custom 404 Page per le route CMS
 * Fornisce suggerimenti utili per l'utente
 */
export default function CMSNotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <Card className="max-w-2xl w-full">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <FileQuestion className="h-24 w-24 text-muted-foreground" />
          </div>
          <CardTitle className="text-3xl">Pagina Non Trovata</CardTitle>
          <CardDescription className="text-lg">
            La pagina CMS che stai cercando non esiste
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Spiegazione */}
          <div className="bg-muted p-4 rounded-lg">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
              <div className="text-sm space-y-2">
                <p className="font-medium">Possibili cause:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  <li>La pagina non è stata ancora creata in Contentful</li>
                  <li>Lo slug o l'ID non è corretto</li>
                  <li>
                    La pagina non è stata pubblicata (prova con ?preview=true)
                  </li>
                  <li>
                    Stai cercando di accedere a un Content Type invece di una
                    pagina (es: /cms/blogPage invece di /cms/[slug])
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Come Usare il CMS */}
          <div className="space-y-3">
            <h3 className="font-semibold">Come usare le pagine CMS:</h3>

            <div className="grid gap-3">
              <div className="p-3 border rounded-lg">
                <p className="font-medium text-sm mb-1">Con Slug:</p>
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  /cms/my-page-slug
                </code>
                <p className="text-xs text-muted-foreground mt-1">
                  Usa il campo "slug" della tua pagina in Contentful
                </p>
              </div>

              <div className="p-3 border rounded-lg">
                <p className="font-medium text-sm mb-1">Con Entry ID:</p>
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  /cms/6YjKaBcDef123
                </code>
                <p className="text-xs text-muted-foreground mt-1">
                  Usa l'Entry ID dalla sezione "Info" in Contentful
                </p>
              </div>

              <div className="p-3 border rounded-lg">
                <p className="font-medium text-sm mb-1">Preview Mode:</p>
                <code className="text-xs bg-muted px-2 py-1 rounded">
                  /cms/my-slug?preview=true
                </code>
                <p className="text-xs text-muted-foreground mt-1">
                  Visualizza contenuti non ancora pubblicati
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4">
            <Link href="/" className="flex-1">
              <Button className="w-full" variant="default">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Torna alla Home
              </Button>
            </Link>

            <Link href="/cms-demo" className="flex-1">
              <Button className="w-full" variant="outline">
                Vedi Setup CMS
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
