"use client";

import { useRef, useState, type ReactNode } from "react";
import { cn } from "../../lib/utils";

export type TiltCardProps = {
  children: ReactNode;
  /** Inclinaison maximale en degrés (défaut 6). */
  maxTilt?: number;
  className?: string;
};

/**
 * Geste 1 · 3D tilt — la carte répond au pointeur comme une carte tenue dans la main.
 * Sourd si prefers-reduced-motion, inactif au clavier (pas de surprise au focus).
 */
export function TiltCard({ children, maxTilt = 6, className }: TiltCardProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reduced, setReduced] = useState(false);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * maxTilt, y: px * maxTilt });
  };

  const onPointerEnter = () => {
    if (typeof window !== "undefined") {
      setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    }
  };

  return (
    <div
      ref={sceneRef}
      className={cn("tv-tilt-scene", className)}
      onPointerEnter={onPointerEnter}
      onPointerMove={onPointerMove}
      onPointerLeave={() => setTilt({ x: 0, y: 0 })}
    >
      <div
        className="tv-tilt-layer"
        data-reduced={reduced}
        style={{ "--tv-tilt-x": `${tilt.x}deg`, "--tv-tilt-y": `${tilt.y}deg` } as React.CSSProperties}
      >
        {children}
      </div>
    </div>
  );
}
