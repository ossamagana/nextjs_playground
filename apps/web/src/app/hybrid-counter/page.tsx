import { ClientCounterButton } from "@/components/ClientCounterButton";

export default function HybridCounterPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Hybrid Architecture Counter
        </h1>

        <div className="text-center space-y-6">
          <div className="text-6xl font-bold text-primary">
            Server Component
          </div>

          {/* Componente Client con useState interno */}
          <ClientCounterButton initialCount={0} />

          <div className="text-sm text-muted-foreground space-y-2">
            <p>
              ✅ <strong>Pagina</strong>: Server Component
            </p>
            <p>
              ✅ <strong>Button</strong>: Client Component con useState
            </p>
            <p>
              ✅ <strong>Architettura</strong>: Ibrida (Server + Client)
            </p>
            <p>
              ✅ <strong>Vantaggio</strong>: JavaScript solo dove necessario
            </p>
          </div>

          {/* Esempi multipli */}
          <div className="mt-8 space-y-4">
            <h2 className="text-lg font-semibold">Esempi multipli:</h2>

            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-sm mb-2">Counter 1</p>
                <ClientCounterButton initialCount={10} className="text-sm" />
              </div>

              <div className="text-center">
                <p className="text-sm mb-2">Counter 2</p>
                <ClientCounterButton initialCount={25} className="text-sm" />
              </div>
            </div>
          </div>

          {/* Spiegazione tecnica */}
          <div className="mt-8 p-4 bg-blue-50 rounded-lg text-left">
            <h3 className="font-semibold text-blue-800 mb-2">
              🏗️ Architettura Ibrida:
            </h3>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>
                • <strong>Server Component</strong>: Rendering iniziale, SEO,
                performance
              </li>
              <li>
                • <strong>Client Component</strong>: Solo il button con
                interattività
              </li>
              <li>
                • <strong>Bundle JavaScript</strong>: Minimizzato (solo il
                button)
              </li>
              <li>
                • <strong>Best Practice</strong>: Client Components solo quando
                necessario
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
