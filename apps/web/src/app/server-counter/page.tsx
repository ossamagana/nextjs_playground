import { Button } from "@nextjs-playground/design-system";
import { redirect } from "next/navigation";

interface ServerCounterPageProps {
  searchParams: {
    count?: string;
  };
}

export default function ServerCounterPage({
  searchParams,
}: ServerCounterPageProps) {
  const currentCount = parseInt(searchParams.count || "0", 10);

  async function incrementCounter() {
    "use server";

    const newCount = currentCount + 1;
    redirect(`/server-counter?count=${newCount}`);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Server Component Counter
        </h1>

        <div className="text-center space-y-6">
          <div className="text-6xl font-bold text-primary">{currentCount}</div>

          <form action={incrementCounter}>
            <Button type="submit" size="lg" className="w-full">
              Count: {currentCount}
            </Button>
          </form>

          <div className="text-sm text-muted-foreground">
            <p>
              ✅ Questo è un <strong>Server Component</strong>
            </p>
            <p>
              ✅ Usa <code>searchParams</code> per gestire lo stato
            </p>
            <p>✅ Il click causa un refresh della pagina</p>
            <p>✅ Usa Server Actions per l'incremento</p>
          </div>
        </div>
      </div>
    </div>
  );
}
