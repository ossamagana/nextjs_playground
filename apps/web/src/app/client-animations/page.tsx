"use client";

import { Button } from "@nextjs-playground/design-system";
import { useState } from "react";

export default function ClientAnimationsPage() {
  const [isAnimated, setIsAnimated] = useState(false);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center">
          Client Component Animations
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* CSS Animations */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">CSS Animations</h2>

            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary rounded-lg animate-bounce"></div>
              <div className="w-16 h-16 bg-secondary rounded-lg animate-pulse"></div>
              <div className="w-16 h-16 bg-accent rounded-lg animate-spin"></div>
            </div>
          </div>

          {/* JavaScript Animations */}
          <div className="space-y-4">
            <h2 className="text-xl font-semibold">JavaScript Animations</h2>

            <div className="space-y-4">
              <Button
                onClick={() => setIsAnimated(!isAnimated)}
                className="w-full"
              >
                Toggle Animation
              </Button>

              <div
                className={`w-16 h-16 bg-primary rounded-lg transition-all duration-500 ${
                  isAnimated
                    ? "transform scale-150 rotate-180 bg-red-500"
                    : "transform scale-100 rotate-0"
                }`}
              ></div>

              <p className="text-sm text-muted-foreground">
                Stato: {isAnimated ? "Animato" : "Statico"}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 p-4 bg-green-50 rounded-lg">
          <h3 className="font-semibold text-green-800 mb-2">
            ✅ Client Component può:
          </h3>
          <ul className="text-sm text-green-700 space-y-1">
            <li>• Animazioni CSS pure</li>
            <li>• Animazioni JavaScript controllate</li>
            <li>• Transizioni dinamiche</li>
            <li>• Interattività complessa</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
