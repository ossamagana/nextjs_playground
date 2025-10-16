// Types per Contentful Content Types

import { Asset, Entry } from "contentful";

// ============================================
// Component Types - Definiscono i componenti riutilizzabili
// ============================================

export interface HeroSectionFields {
  title: string;
  subtitle?: string;
  backgroundImage?: Asset;
  ctaText?: string;
  ctaLink?: string;
  alignment?: "left" | "center" | "right";
}

export interface CardGridFields {
  title?: string;
  cards: Entry<CardFields>[];
  columns?: 2 | 3 | 4;
}

export interface CardFields {
  title: string;
  description?: string;
  image?: Asset;
  link?: string;
  icon?: string; // Nome dell'icona lucide-react
  badge?: string;
}

export interface TextBlockFields {
  title?: string;
  content: string; // Rich text o markdown
  alignment?: "left" | "center" | "right";
}

export interface ImageGalleryFields {
  title?: string;
  images: Asset[];
  layout?: "grid" | "carousel" | "masonry";
}

export interface CtaBlockFields {
  title: string;
  description?: string;
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  backgroundColor?: string;
}

export interface FormBlockFields {
  formId: string;
  title?: string;
  description?: string;
  fields: Entry<FormFieldFields>[];
  submitButtonText?: string;
}

export interface FormFieldFields {
  fieldId: string;
  fieldType: "text" | "email" | "textarea" | "select" | "checkbox" | "radio";
  label: string;
  placeholder?: string;
  required?: boolean;
  options?: string[]; // Per select, radio, checkbox
}

export interface StatsBlockFields {
  stats: Entry<StatFields>[];
  layout?: "horizontal" | "vertical";
}

export interface StatFields {
  label: string;
  value: string | number;
  icon?: string;
  description?: string;
}

export interface TestimonialFields {
  quote: string;
  author: string;
  authorRole?: string;
  authorImage?: Asset;
  rating?: number;
}

export interface TestimonialsBlockFields {
  title?: string;
  testimonials: Entry<TestimonialFields>[];
  layout?: "grid" | "carousel";
}

// ============================================
// Page Types - Definiscono le pagine complete
// ============================================

export interface PageFields {
  url: string; // Path URL della pagina (es: /about, /blog/post-1)
  title: string;
  metaDescription?: string;
  metaKeywords?: string[];
  ogImage?: Asset;
  layout: "default" | "fullwidth" | "sidebar";
  components: Array<{ sys: { id: string; type: string; linkType: string } }>; // Solo riferimenti agli ID
  publishDate?: string;
  author?: Entry<AuthorFields>;
  category?: Entry<CategoryFields>;
}

export interface BlogPageFields {
  title: string;
  body: any; // RichText from Contentful (Document type)
  image?: Asset;
  recommendedPosts?: Entry<BlogPageFields>[];
  // Questi vengono dal sys, non dai fields
}

export interface AuthorFields {
  name: string;
  bio?: string;
  avatar?: Asset;
  email?: string;
  socialLinks?: {
    twitter?: string;
    linkedin?: string;
    github?: string;
  };
}

export interface CategoryFields {
  name: string;
  slug: string;
  description?: string;
  color?: string;
}

// ============================================
// Navigation Types
// ============================================

export interface NavigationFields {
  name: string;
  items: Entry<NavigationItemFields>[];
}

export interface NavigationItemFields {
  label: string;
  link: string;
  icon?: string;
  children?: Entry<NavigationItemFields>[];
}

// ============================================
// Settings Types - Configurazioni globali del sito
// ============================================

export interface SiteSettingsFields {
  siteName: string;
  siteDescription?: string;
  logo?: Asset;
  favicon?: Asset;
  primaryColor?: string;
  secondaryColor?: string;
  footerText?: string;
  socialLinks?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    linkedin?: string;
  };
}

// ============================================
// Union Types - Per mappare i componenti dinamicamente
// ============================================

export type ComponentUnion =
  | HeroSectionFields
  | CardGridFields
  | TextBlockFields
  | ImageGalleryFields
  | CtaBlockFields
  | FormBlockFields
  | StatsBlockFields
  | TestimonialsBlockFields;

// ============================================
// Helper Types
// ============================================

export interface ContentfulImage {
  url: string;
  title: string;
  description?: string;
  width?: number;
  height?: number;
}

export interface ContentfulLink {
  href: string;
  text: string;
  external?: boolean;
}

// Utility type per estrarre fields da un Entry
export type ExtractFields<T> = T extends Entry<infer F> ? F : never;
