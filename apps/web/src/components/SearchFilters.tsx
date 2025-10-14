"use client";

import {
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Input,
  Label,
} from "@nextjs-playground/design-system";
import { Filter, Search, X } from "lucide-react";
import { useState } from "react";
import { useSearch } from "./SearchContext";

interface SearchFiltersProps {
  initialQuery: string;
  initialCategory: string;
  initialMinPrice: string;
  initialMaxPrice: string;
  initialSortBy: string;
}

export function SearchFilters({
  initialQuery,
  initialCategory,
  initialMinPrice,
  initialMaxPrice,
  initialSortBy,
}: SearchFiltersProps) {
  const { setSearchFilters } = useSearch();

  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [sortBy, setSortBy] = useState(initialSortBy);

  const updateSearchParams = () => {
    // Aggiorna il context che a sua volta aggiorna l'URL
    setSearchFilters({
      query,
      category,
      minPrice,
      maxPrice,
      sortBy,
    });
  };

  const clearFilters = () => {
    setQuery("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("relevance");

    // Aggiorna il context
    setSearchFilters({
      query: "",
      category: "",
      minPrice: "",
      maxPrice: "",
      sortBy: "relevance",
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSearchParams();
  };

  const hasActiveFilters =
    query ||
    category ||
    minPrice ||
    maxPrice ||
    (sortBy && sortBy !== "relevance");

  return (
    <Card className="mb-8">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Filter className="h-5 w-5" />
              Filtri di Ricerca
            </CardTitle>
            <CardDescription>
              Utilizza i filtri per affinare la tua ricerca
            </CardDescription>
          </div>
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="flex items-center gap-2"
            >
              <X className="h-4 w-4" />
              Cancella Filtri
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Search Bar */}
          <div className="space-y-2">
            <Label htmlFor="search">Cerca Prodotto</Label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  type="text"
                  placeholder="Cerca prodotti, categorie..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit">Cerca</Button>
            </div>
          </div>

          {/* Filters Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Category Filter */}
            <div className="space-y-2">
              <Label htmlFor="category">Categoria</Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="">Tutte le categorie</option>
                <option value="electronics">Elettronica</option>
                <option value="clothing">Abbigliamento</option>
                <option value="books">Libri</option>
                <option value="home">Casa</option>
                <option value="sports">Sport</option>
              </select>
            </div>

            {/* Min Price */}
            <div className="space-y-2">
              <Label htmlFor="minPrice">Prezzo Minimo (€)</Label>
              <Input
                id="minPrice"
                type="number"
                placeholder="0"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
              />
            </div>

            {/* Max Price */}
            <div className="space-y-2">
              <Label htmlFor="maxPrice">Prezzo Massimo (€)</Label>
              <Input
                id="maxPrice"
                type="number"
                placeholder="1000"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
              />
            </div>

            {/* Sort By */}
            <div className="space-y-2">
              <Label htmlFor="sortBy">Ordina per</Label>
              <select
                id="sortBy"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <option value="relevance">Rilevanza</option>
                <option value="price-asc">Prezzo: Crescente</option>
                <option value="price-desc">Prezzo: Decrescente</option>
                <option value="name">Nome A-Z</option>
              </select>
            </div>
          </div>

          {/* Apply Filters Button */}
          <div className="flex gap-2">
            <Button type="submit" className="flex-1">
              <Search className="mr-2 h-4 w-4" />
              Applica Filtri
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
