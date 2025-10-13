# Next.js Playground - Refactorizzazione UI

Questo progetto è stato completamente refactorizzato per utilizzare solo **Radix UI** e **Tailwind CSS**, rimuovendo completamente le dipendenze da **shadcn/ui**.

## 🎯 Migrazione completata

### **✅ Rimosso**

- Package `design-system` con shadcn/ui
- Dipendenze shadcn/ui
- CSS del design system
- Componenti UI locali duplicati

### **✅ Creato**

- Package `@nextjs-playground/design-system` con Radix UI + Tailwind
- Package `@nextjs-playground/api-layer` per BFF e data layer
- Componenti UI completamente personalizzati
- Design system coerente e accessibile

## 🏗️ Architettura attuale

### **Packages**

```
packages/
├── ui/                    # Componenti UI (Radix UI + Tailwind)
├── api-layer/            # BFF e Data Layer
└── ...

apps/
└── web/                  # Applicazione Next.js
```

### **Componenti UI disponibili**

- Button, Card, Badge, Input, Label
- Tabs, Alert Dialog, Avatar, Checkbox
- Switch, Progress, Slider, Accordion
- Alert, Dialog, Dropdown Menu, Radio Group
- Separator

## 🚀 Utilizzo

```typescript
// Import dai nuovi package
import { Button, Card, CardContent } from "@nextjs-playground/design-system";
import { businessLogicService } from "@nextjs-playground/api-layer";

// Esempio di utilizzo
function MyComponent() {
  return (
    <Card>
      <CardContent>
        <Button variant="default" size="lg">
          Click me
        </Button>
      </CardContent>
    </Card>
  );
}
```

## 🎨 Design System

### **Colori**

- **Primary**: Blue (600, 700)
- **Secondary**: Gray (100, 200)
- **Destructive**: Red (600, 700)
- **Success**: Green (600, 700)

### **Caratteristiche**

- **Accessibilità**: Radix UI garantisce conformità WCAG
- **Performance**: Bundle JavaScript ottimizzato
- **Flessibilità**: Controllo completo sui design tokens
- **Type Safety**: TypeScript end-to-end

## 📦 Scripts disponibili

```bash
# Sviluppo
pnpm dev                    # Avvia l'app web
pnpm dev:ui                 # Sviluppo package UI
pnpm dev:api-layer         # Sviluppo API layer

# Build
pnpm build                  # Build dell'app web
pnpm build:ui              # Build package UI
pnpm build:api-layer      # Build API layer
```

## 🔄 Workflow di sviluppo

1. **Modifica componenti UI**: `packages/ui/src/components/`
2. **Build package**: `pnpm build:ui`
3. **Test nell'app**: `pnpm dev`
4. **Versioning**: Aggiorna versioni nei package.json

## 🎯 Vantaggi della migrazione

- **Performance**: Bundle più piccolo e veloce
- **Manutenibilità**: Codice più pulito e semplice
- **Flessibilità**: Controllo completo sui design tokens
- **Accessibilità**: Componenti Radix UI completamente accessibili
- **Scalabilità**: Architettura modulare e riutilizzabile

## 📚 Documentazione

- [UI Package](./packages/ui/README.md)
- [API Layer Package](./packages/api-layer/README.md)

## 🚨 Note importanti

- **Node.js**: Richiede versione >= 18.18.0 per Next.js
- **pnpm**: Package manager raccomandato per il workspace
- **Tailwind CSS**: Configurato per includere i package UI
- **TypeScript**: Configurazione ottimizzata per tutti i package
