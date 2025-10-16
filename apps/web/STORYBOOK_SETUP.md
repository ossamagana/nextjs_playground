# 📚 Storybook Setup Guide

## 🎯 Overview

Storybook è configurato per il progetto Next.js Playground e include:

- ✅ Supporto per Next.js 15
- ✅ Integrazione con Tailwind CSS v4
- ✅ Componenti dal Design System
- ✅ Addon essenziali preconfigurati
- ✅ Documentazione automatica

---

## 🚀 Installazione

### 1. Installa le dipendenze

```bash
cd apps/web
npm install
```

### 2. Avvia Storybook

```bash
npm run storybook
```

Storybook sarà disponibile su: **http://localhost:6006**

### 3. Build per produzione

```bash
npm run build-storybook
```

Genera una build statica in `storybook-static/`

---

## 📁 Struttura File

```
apps/web/
├── .storybook/
│   ├── main.ts           # Configurazione principale
│   └── preview.ts        # Decorators e parametri globali
│
├── src/
│   └── stories/
│       ├── Introduction.mdx        # Pagina introduttiva
│       ├── Button.stories.tsx      # Stories per Button
│       ├── Card.stories.tsx        # Stories per Card
│       └── ...
│
└── package.json          # Scripts e dipendenze
```

---

## 🎨 Creare una Nuova Story

### Template Base

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { ComponentName } from "@nextjs-playground/design-system";

const meta = {
  title: "Design System/ComponentName",
  component: ComponentName,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    // Definisci i controls
    propName: {
      control: "text",
      description: "Descrizione della prop",
    },
  },
} satisfies Meta<typeof ComponentName>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    // Props di default
  },
};
```

### Esempio Completo

```tsx
import type { Meta, StoryObj } from "@storybook/react";
import { Badge } from "@nextjs-playground/design-system";

const meta = {
  title: "Design System/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["default", "secondary", "destructive", "outline"],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: "Badge",
  },
};

export const Secondary: Story = {
  args: {
    children: "Secondary",
    variant: "secondary",
  },
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-2">
      <Badge>Default</Badge>
      <Badge variant="secondary">Secondary</Badge>
      <Badge variant="destructive">Destructive</Badge>
      <Badge variant="outline">Outline</Badge>
    </div>
  ),
};
```

---

## 🔧 Configurazione

### Addon Installati

- **addon-essentials**: Controls, Actions, Viewport, Backgrounds, Measure, Outline
- **addon-links**: Navigazione tra stories
- **addon-interactions**: Testing interattivo
- **addon-onboarding**: Tour guidato
- **@chromatic-com/storybook**: Visual testing

### Tailwind CSS

Tailwind è già configurato e importato automaticamente in `preview.ts`:

```typescript
import "../src/app/globals.css";
```

### Path Aliases

Gli alias sono configurati in `main.ts`:

```typescript
"@": path.resolve(__dirname, "../src")
```

---

## 📝 Best Practices

### 1. Organizzazione

```
stories/
├── Introduction.mdx           # Overview generale
├── DesignTokens.stories.tsx   # Colori, typography, spacing
├── Components/
│   ├── Button.stories.tsx
│   ├── Card.stories.tsx
│   └── ...
└── CMS/
    ├── HeroSection.stories.tsx
    └── ...
```

### 2. Naming Convention

- **File**: `ComponentName.stories.tsx`
- **Title**: `"Category/ComponentName"`
- **Stories**: `Default`, `Variant1`, `Variant2`, `AllVariants`

### 3. Documentazione

Aggiungi descrizioni JSDoc per autodocs:

```tsx
/**
 * Il componente Button è un pulsante altamente personalizzabile.
 *
 * Supporta diverse varianti, dimensioni e stati.
 */
const meta = {
  title: "Design System/Button",
  component: Button,
  // ...
};
```

### 4. Args vs Render

**Args** (semplice):

```tsx
export const Default: Story = {
  args: {
    children: "Click me",
    variant: "default",
  },
};
```

**Render** (complesso):

```tsx
export const Complex: Story = {
  render: () => (
    <div className="space-y-4">
      <Button>Button 1</Button>
      <Button>Button 2</Button>
    </div>
  ),
};
```

---

## 🎯 Controls

### Tipi Comuni

```typescript
argTypes: {
  // Text
  text: {
    control: "text",
  },

  // Select
  variant: {
    control: "select",
    options: ["default", "secondary", "outline"],
  },

  // Boolean
  disabled: {
    control: "boolean",
  },

  // Number
  count: {
    control: { type: "number", min: 0, max: 100, step: 1 },
  },

  // Color
  color: {
    control: "color",
  },

  // Date
  date: {
    control: "date",
  },
}
```

---

## 🐛 Troubleshooting

### Issue: "Module not found"

**Soluzione**: Verifica che i path alias siano corretti in `main.ts`

### Issue: "Tailwind styles non applicati"

**Soluzione**: Verifica che `globals.css` sia importato in `preview.ts`

### Issue: "Component not rendering"

**Soluzione**: Controlla che il componente sia esportato correttamente dal design-system

---

## 📊 Scripts

```json
{
  "storybook": "storybook dev -p 6006",
  "build-storybook": "storybook build"
}
```

### Opzioni Aggiuntive

```bash
# Porta custom
npm run storybook -- --port 9009

# Build in directory custom
npm run build-storybook -- --output-dir dist-storybook

# Quiet mode
npm run storybook -- --quiet

# Disable telemetry
npm run storybook -- --disable-telemetry
```

---

## 🚢 Deployment

### Netlify

```bash
npm run build-storybook
# Upload storybook-static/
```

### Vercel

Aggiungi in `vercel.json`:

```json
{
  "buildCommand": "npm run build-storybook",
  "outputDirectory": "storybook-static"
}
```

### GitHub Pages

```bash
npm run build-storybook
gh-pages -d storybook-static
```

---

## 🔗 Link Utili

- [Storybook Docs](https://storybook.js.org/docs)
- [Storybook for Next.js](https://storybook.js.org/docs/get-started/frameworks/nextjs)
- [Addon Essentials](https://storybook.js.org/docs/essentials/introduction)
- [Args & Controls](https://storybook.js.org/docs/writing-stories/args)

---

**🎉 Buon lavoro con Storybook!**
