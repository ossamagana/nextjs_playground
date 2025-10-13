"use client";

import { Button } from "@nextjs-playground/design-system";
import { useState } from "react";

interface ClientToggleButtonProps {
  label: string;
  className?: string;
}

export function ClientToggleButton({
  label,
  className = "",
}: ClientToggleButtonProps) {
  const [isActive, setIsActive] = useState(false);

  return (
    <Button
      onClick={() => setIsActive(!isActive)}
      variant={isActive ? "default" : "outline"}
      className={`transition-all duration-300 ${className}`}
    >
      {label}: {isActive ? "ON" : "OFF"}
    </Button>
  );
}
