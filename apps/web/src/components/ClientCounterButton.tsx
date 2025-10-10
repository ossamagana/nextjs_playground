"use client";

import { Button } from "@/components/ui/button";
import { useState } from "react";

interface ClientCounterButtonProps {
  initialCount?: number;
  className?: string;
}

export function ClientCounterButton({
  initialCount = 0,
  className = "",
}: ClientCounterButtonProps) {
  const [count, setCount] = useState(initialCount);

  const increment = () => {
    setCount(count + 1);
  };

  return (
    <Button onClick={increment} size="lg" className={`w-full ${className}`}>
      Count: {count}
    </Button>
  );
}
