import { SearchProvider } from "@/components/SearchContext";
import { SearchFilters } from "@/components/SearchFilters";
import { SearchResults } from "@/components/SearchResults";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import { Search } from "lucide-react";
import { Suspense } from "react";

interface SearchPageProps {
  searchParams: {
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    sortBy?: string;
  };
}

export default function SearchPage({ searchParams }: SearchPageProps) {
  const query = searchParams.q || "";
  const category = searchParams.category || "";
  const minPrice = searchParams.minPrice || "";
  const maxPrice = searchParams.maxPrice || "";
  const sortBy = searchParams.sortBy || "relevance";

  return (
    <SearchProvider
      initialQuery={query}
      initialCategory={category}
      initialMinPrice={minPrice}
      initialMaxPrice={maxPrice}
      initialSortBy={sortBy}
    >
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 flex items-center gap-2">
            <Search className="h-8 w-8" />
            Ricerca
          </h1>
          <p className="text-muted-foreground">
            Cerca prodotti e filtra i risultati in base alle tue preferenze
          </p>
        </div>

        {/* Search Filters (Client Component) */}
        <Suspense
          fallback={
            <div className="h-64 animate-pulse bg-muted rounded-lg mb-8" />
          }
        >
          <SearchFilters
            initialQuery={query}
            initialCategory={category}
            initialMinPrice={minPrice}
            initialMaxPrice={maxPrice}
            initialSortBy={sortBy}
          />
        </Suspense>

        {/* Current Filters Display */}
        {(query || category || minPrice || maxPrice) && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="text-lg">Filtri Attivi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {query && (
                  <div className="px-3 py-1 bg-primary text-primary-foreground rounded-full text-sm">
                    Ricerca: "{query}"
                  </div>
                )}
                {category && (
                  <div className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                    Categoria: {category}
                  </div>
                )}
                {minPrice && (
                  <div className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                    Min: €{minPrice}
                  </div>
                )}
                {maxPrice && (
                  <div className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                    Max: €{maxPrice}
                  </div>
                )}
                {sortBy && sortBy !== "relevance" && (
                  <div className="px-3 py-1 bg-secondary text-secondary-foreground rounded-full text-sm">
                    Ordine: {sortBy}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Search Results */}
        <Suspense
          fallback={<div className="h-96 animate-pulse bg-muted rounded-lg" />}
        >
          <SearchResults
            initialQuery={query}
            initialCategory={category}
            initialMinPrice={minPrice}
            initialMaxPrice={maxPrice}
            initialSortBy={sortBy}
          />
        </Suspense>
      </div>
    </SearchProvider>
  );
}
