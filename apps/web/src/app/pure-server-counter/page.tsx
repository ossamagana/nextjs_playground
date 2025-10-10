import { redirect } from "next/navigation";

interface PureServerCounterPageProps {
  searchParams: {
    count?: string;
  };
}

export default function PureServerCounterPage({
  searchParams,
}: PureServerCounterPageProps) {
  const currentCount = parseInt(searchParams.count || "0", 10);

  async function incrementCounter() {
    "use server";

    const newCount = currentCount + 1;
    redirect(`/pure-server-counter?count=${newCount}`);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Pure Server Component Counter
        </h1>

        <div className="text-center space-y-6">
          <div className="text-6xl font-bold text-primary">{currentCount}</div>

          {/* HTML puro senza componenti UI */}
          <form action={incrementCounter}>
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md font-medium"
            >
              Count: {currentCount}
            </button>
          </form>

          <div className="text-sm text-muted-foreground">
            <p>
              ✅ Questo è un <strong>Server Component</strong> puro
            </p>
            <p>✅ Usa solo HTML nativo (nessun componente UI)</p>
            <p>✅ JavaScript minimo (solo Next.js framework)</p>
            <p>✅ Server Actions per l'incremento</p>
          </div>
        </div>
      </div>
    </div>
  );
}
