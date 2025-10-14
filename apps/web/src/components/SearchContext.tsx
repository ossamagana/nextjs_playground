"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";

interface SearchContextType {
  query: string;
  category: string;
  minPrice: string;
  maxPrice: string;
  sortBy: string;
  setSearchFilters: (filters: {
    query: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    sortBy: string;
  }) => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

export function SearchProvider({
  children,
  initialQuery = "",
  initialCategory = "",
  initialMinPrice = "",
  initialMaxPrice = "",
  initialSortBy = "relevance",
}: {
  children: ReactNode;
  initialQuery?: string;
  initialCategory?: string;
  initialMinPrice?: string;
  initialMaxPrice?: string;
  initialSortBy?: string;
}) {
  const [query, setQuery] = useState(initialQuery);
  const [category, setCategory] = useState(initialCategory);
  const [minPrice, setMinPrice] = useState(initialMinPrice);
  const [maxPrice, setMaxPrice] = useState(initialMaxPrice);
  const [sortBy, setSortBy] = useState(initialSortBy);

  const setSearchFilters = (filters: {
    query: string;
    category: string;
    minPrice: string;
    maxPrice: string;
    sortBy: string;
  }) => {
    setQuery(filters.query);
    setCategory(filters.category);
    setMinPrice(filters.minPrice);
    setMaxPrice(filters.maxPrice);
    setSortBy(filters.sortBy);

    // Aggiorna l'URL senza chiamate al server
    const params = new URLSearchParams();
    if (filters.query.trim()) params.set("q", filters.query.trim());
    if (filters.category) params.set("category", filters.category);
    if (filters.minPrice) params.set("minPrice", filters.minPrice);
    if (filters.maxPrice) params.set("maxPrice", filters.maxPrice);
    if (filters.sortBy && filters.sortBy !== "relevance")
      params.set("sortBy", filters.sortBy);

    const newUrl = params.toString()
      ? `/search?${params.toString()}`
      : "/search";

    window.history.pushState({}, "", newUrl);
  };

  // Sincronizza con il browser back/forward
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      setQuery(params.get("q") || "");
      setCategory(params.get("category") || "");
      setMinPrice(params.get("minPrice") || "");
      setMaxPrice(params.get("maxPrice") || "");
      setSortBy(params.get("sortBy") || "relevance");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  return (
    <SearchContext.Provider
      value={{
        query,
        category,
        minPrice,
        maxPrice,
        sortBy,
        setSearchFilters,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
}

export function useSearch() {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSearch must be used within SearchProvider");
  }
  return context;
}
