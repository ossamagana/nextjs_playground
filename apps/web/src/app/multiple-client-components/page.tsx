import { ClientCounterButton } from "@/components/ClientCounterButton";
import { ClientSlider } from "@/components/ClientSlider";
import { ClientToggleButton } from "@/components/ClientToggleButton";

export default function MultipleClientComponentsPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Multiple Client Components in Server Page
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Counter Components */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Counters</h2>
            <div className="space-y-4">
              <ClientCounterButton initialCount={0} />
              <ClientCounterButton initialCount={5} />
              <ClientCounterButton initialCount={100} />
            </div>
          </div>

          {/* Toggle Components */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Toggles</h2>
            <div className="space-y-4">
              <ClientToggleButton label="WiFi" />
              <ClientToggleButton label="Bluetooth" />
              <ClientToggleButton label="Notifications" />
            </div>
          </div>

          {/* Slider Components */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">Sliders</h2>
            <div className="space-y-6">
              <ClientSlider
                label="Volume"
                min={0}
                max={100}
                initialValue={75}
              />
              <ClientSlider
                label="Brightness"
                min={0}
                max={100}
                initialValue={50}
              />
              <ClientSlider label="Speed" min={1} max={10} initialValue={5} />
            </div>
          </div>
        </div>

        {/* Explanation */}
        <div className="mt-12 p-6 bg-gradient-to-r from-blue-50 to-green-50 rounded-lg">
          <h3 className="text-lg font-semibold mb-4">
            🎯 Architettura Ibrida Avanzata
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium text-green-800 mb-2">
                ✅ Server Component (Pagina):
              </h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Rendering iniziale veloce</li>
                <li>• SEO ottimizzato</li>
                <li>• Bundle JavaScript minimo</li>
                <li>• Accesso diretto al database</li>
              </ul>
            </div>

            <div>
              <h4 className="font-medium text-blue-800 mb-2">
                ⚡ Client Components (Interattivi):
              </h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• useState per stato locale</li>
                <li>• Interattività immediata</li>
                <li>• JavaScript solo dove necessario</li>
                <li>• Riutilizzabili e modulari</li>
              </ul>
            </div>
          </div>

          <div className="mt-4 p-4 bg-yellow-50 rounded-lg">
            <p className="text-sm text-yellow-800">
              <strong>💡 Best Practice:</strong> Usa Client Components solo per
              le parti che richiedono interattività. Il resto della pagina
              rimane Server Component per performance ottimali.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
