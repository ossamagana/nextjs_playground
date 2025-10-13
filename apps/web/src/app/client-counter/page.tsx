"use client";

import { Button } from "@nextjs-playground/design-system";
import { useState } from "react";

export default function ClientCounterPage() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-md mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Client Component Counter
        </h1>

        <div className="text-center space-y-6">
          <div className="text-6xl font-bold text-primary">{count}</div>

          <Button onClick={increment} size="lg" className="w-full">
            Count: {count}
          </Button>

          <div className="text-sm text-muted-foreground">
            <p>
              ✅ Questo è un <strong>Client Component</strong>
            </p>
            <p>
              ✅ Usa <code>useState</code> per gestire lo stato
            </p>
            <p>✅ Il click incrementa immediatamente il numero</p>
            <p>✅ Nessun refresh della pagina</p>
          </div>
        </div>
      </div>
    </div>
  );
}
