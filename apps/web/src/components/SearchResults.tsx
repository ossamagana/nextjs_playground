"use client";

import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@nextjs-playground/design-system";
import { Package, TrendingUp } from "lucide-react";
import { useMemo } from "react";
import { useSearch } from "./SearchContext";

interface SearchResultsProps {
  // Props iniziali per SSR
  initialQuery?: string;
  initialCategory?: string;
  initialMinPrice?: string;
  initialMaxPrice?: string;
  initialSortBy?: string;
}

// Mock data per i prodotti
const mockProducts = [
  {
    id: 1,
    name: "Laptop Pro",
    category: "electronics",
    price: 999,
    description: "Laptop potente per professionisti",
  },
  {
    id: 2,
    name: "T-Shirt Basic",
    category: "clothing",
    price: 29,
    description: "T-shirt comoda e di qualità",
  },
  {
    id: 3,
    name: "JavaScript Book",
    category: "books",
    price: 45,
    description: "Guida completa a JavaScript",
  },
  {
    id: 4,
    name: "Lampada LED",
    category: "home",
    price: 35,
    description: "Lampada LED a risparmio energetico",
  },
  {
    id: 5,
    name: "Scarpe Running",
    category: "sports",
    price: 120,
    description: "Scarpe per running professionali",
  },
  {
    id: 6,
    name: "Smartphone X",
    category: "electronics",
    price: 699,
    description: "Smartphone di ultima generazione",
  },
  {
    id: 7,
    name: "Jeans Slim",
    category: "clothing",
    price: 79,
    description: "Jeans slim fit moderni",
  },
  {
    id: 8,
    name: "React Book",
    category: "books",
    price: 52,
    description: "Impara React da zero",
  },
  {
    id: 9,
    name: "Divano Moderno",
    category: "home",
    price: 899,
    description: "Divano moderno e comodo",
  },
  {
    id: 10,
    name: "Pallone Calcio",
    category: "sports",
    price: 25,
    description: "Pallone ufficiale",
  },
];

export function SearchResults({
  initialQuery = "",
  initialCategory = "",
  initialMinPrice = "",
  initialMaxPrice = "",
  initialSortBy = "relevance",
}: SearchResultsProps) {
  // Leggi lo stato dal context (aggiornato in tempo reale, ZERO chiamate server)
  const { query, category, minPrice, maxPrice, sortBy } = useSearch();

  // Usa useMemo per ottimizzare il filtraggio
  const filteredProducts = useMemo(() => {
    let products = [...mockProducts];

    // Filtro per query di ricerca
    if (query) {
      const lowerQuery = query.toLowerCase();
      products = products.filter(
        (product) =>
          product.name.toLowerCase().includes(lowerQuery) ||
          product.description.toLowerCase().includes(lowerQuery)
      );
    }

    // Filtro per categoria
    if (category) {
      products = products.filter((product) => product.category === category);
    }

    // Filtro per prezzo minimo
    if (minPrice) {
      const min = parseFloat(minPrice);
      products = products.filter((product) => product.price >= min);
    }

    // Filtro per prezzo massimo
    if (maxPrice) {
      const max = parseFloat(maxPrice);
      products = products.filter((product) => product.price <= max);
    }

    // Ordinamento
    if (sortBy === "price-asc") {
      products.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      products.sort((a, b) => b.price - a.price);
    } else if (sortBy === "name") {
      products.sort((a, b) => a.name.localeCompare(b.name));
    }

    return products;
  }, [query, category, minPrice, maxPrice, sortBy]);

  return (
    <div>
      {/* Results Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">
          Risultati ({filteredProducts.length})
        </h2>
        {query && (
          <p className="text-muted-foreground">Risultati per "{query}"</p>
        )}
      </div>

      {/* Results Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((product) => (
            <Card
              key={product.id}
              className="hover:shadow-lg transition-shadow"
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Package className="h-5 w-5" />
                    {product.name}
                  </CardTitle>
                  <Badge variant="outline">{product.category}</Badge>
                </div>
                <CardDescription>{product.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-primary">
                    €{product.price}
                  </div>
                  <TrendingUp className="h-5 w-5 text-muted-foreground" />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card>
          <CardContent className="py-12 text-center">
            <Package className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">
              Nessun risultato trovato
            </h3>
            <p className="text-muted-foreground">
              Prova a modificare i filtri di ricerca per trovare prodotti
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
