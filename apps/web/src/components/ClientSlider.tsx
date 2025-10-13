"use client";

import { Button } from "@nextjs-playground/design-system";
import { useState } from "react";

interface ClientSliderProps {
  min?: number;
  max?: number;
  initialValue?: number;
  label?: string;
}

export function ClientSlider({
  min = 0,
  max = 100,
  initialValue = 50,
  label = "Value",
}: ClientSliderProps) {
  const [value, setValue] = useState(initialValue);

  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span>{label}</span>
        <span className="font-medium">{value}</span>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => setValue(parseInt(e.target.value))}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />

      <div className="flex gap-2">
        <Button
          onClick={() => setValue(Math.max(min, value - 10))}
          size="sm"
          variant="outline"
        >
          -10
        </Button>
        <Button
          onClick={() => setValue(Math.min(max, value + 10))}
          size="sm"
          variant="outline"
        >
          +10
        </Button>
      </div>
    </div>
  );
}
