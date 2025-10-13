# Design System Package

Un package dedicato per i componenti UI basati su Radix UI e Tailwind CSS, senza dipendenze da shadcn/ui.

## 🎨 Architettura

### **Componenti Radix UI + Tailwind**

- Componenti accessibili e performanti
- Styling con Tailwind CSS puro
- Nessuna dipendenza da shadcn/ui
- Controllo completo sui design tokens

### **Componenti disponibili**

- **Button** - Pulsanti con varianti e dimensioni
- **Card** - Contenitori per contenuto
- **Badge** - Etichette e indicatori
- **Avatar** - Avatar utente
- **Dropdown Menu** - Menu a tendina
- **Progress** - Barre di progresso
- **Separator** - Separatori visivi
- **Alert** - Messaggi di avviso
- **Label** - Etichette per form
- **Tabs** - Navigazione a tab

## 📦 Installazione

```bash
# Nel workspace root
pnpm install

# Build del package
cd packages/design-system
pnpm build
```

## 🚀 Utilizzo

```typescript
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Badge,
  Avatar,
  AvatarFallback,
  AvatarImage,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Progress,
  Separator,
  Alert,
  AlertDescription,
  AlertTitle,
  Label,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@nextjs-playground/design-system";

// Esempio di utilizzo
function MyComponent() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>My Card</CardTitle>
      </CardHeader>
      <CardContent>
        <Button variant="default" size="lg">
          Click me
        </Button>
      </CardContent>
    </Card>
  );
}
```

## 🎯 Vantaggi

- **Accessibilità**: Componenti Radix UI completamente accessibili
- **Performance**: Nessun overhead di shadcn/ui
- **Flessibilità**: Controllo completo sui design tokens
- **Manutenibilità**: Codice pulito e semplice
- **Type Safety**: TypeScript end-to-end
- **Customizzazione**: Facile personalizzazione con Tailwind

## 🎨 Design System

### **Colori**

- **Primary**: Blue (600, 700)
- **Secondary**: Gray (100, 200)
- **Destructive**: Red (600, 700)
- **Success**: Green (600, 700)
- **Warning**: Yellow (600, 700)

### **Spacing**

- Utilizza il sistema di spacing di Tailwind CSS
- Consistente con le convenzioni standard

### **Typography**

- Font system di Tailwind CSS
- Responsive e accessibile

## 📁 Struttura

```
packages/design-system/
├── src/
│   ├── components/
│   │   ├── alert.tsx
│   │   ├── avatar.tsx
│   │   ├── badge.tsx
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dropdown-menu.tsx
│   │   ├── label.tsx
│   │   ├── progress.tsx
│   │   ├── separator.tsx
│   │   └── tabs.tsx
│   ├── lib/
│   │   └── utils.ts
│   └── index.ts
├── dist/                 # Build output
├── package.json
└── tsconfig.json
```

## 🔄 Workflow

1. **Sviluppo**: Modifica i componenti in `src/components/`
2. **Build**: `pnpm build` per generare `dist/`
3. **Utilizzo**: Importa dalle altre app nel workspace
4. **Versioning**: Aggiorna la versione nel `package.json`

## 🎨 Personalizzazione

Per personalizzare i componenti:

1. Modifica le classi Tailwind nei componenti
2. Aggiorna i design tokens
3. Aggiungi nuove varianti
4. Mantieni la consistenza con il design system
