# API Layer Package

Un package dedicato per gestire il Backend for Frontend (BFF) e le logiche del data layer in un'architettura Next.js.

## 🏗️ Architettura

### **API Client** (`api-client.ts`)

- Gestione centralizzata delle chiamate HTTP
- Error handling unificato
- Response formatting standardizzato
- Type safety con TypeScript

### **Data Layer** (`data-layer.ts`)

- Servizi per dominio (UserService, PostService)
- CRUD operations complete
- Type definitions per tutti i dati
- Astrazione delle API calls

### **Business Logic Layer** (`business-logic.ts`)

- Logica di business complessa
- Validazioni e regole di business
- Aggregazioni dati (Dashboard Stats, User Analytics)
- Coordinamento tra servizi

## 📦 Installazione

```bash
# Nel workspace root
pnpm install

# Build del package
cd packages/api-layer
pnpm build
```

## 🚀 Utilizzo

```typescript
import {
  businessLogicService,
  userService,
  postService,
  type DashboardStats,
  type UserAnalytics,
} from "@nextjs-playground/api-layer";

// Dashboard stats
const stats = await businessLogicService.getDashboardStats();

// User analytics
const analytics = await businessLogicService.getUserAnalytics("user-1");

// CRUD operations
const users = await userService.getAllUsers();
const user = await userService.getUserById("user-1");
```

## 🎯 Vantaggi

- **Riusabilità**: Usabile da più applicazioni
- **Manutenibilità**: Aggiornamenti centralizzati
- **Scalabilità**: Facile aggiungere nuove app
- **Type Safety**: TypeScript end-to-end
- **Testing**: Testing isolato per layer

## 📁 Struttura

```
packages/api-layer/
├── src/
│   ├── api-client.ts      # HTTP client base
│   ├── data-layer.ts      # Servizi per dominio
│   ├── business-logic.ts  # Logica di business
│   └── index.ts          # Export principale
├── dist/                 # Build output
├── package.json
└── tsconfig.json
```

## 🔄 Workflow

1. **Sviluppo**: Modifica i file in `src/`
2. **Build**: `pnpm build` per generare `dist/`
3. **Utilizzo**: Importa dalle altre app nel workspace
4. **Versioning**: Aggiorna la versione nel `package.json`
