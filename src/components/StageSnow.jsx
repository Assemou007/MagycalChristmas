import { useMemo } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function StageSnow() {
  const reducedMotion = usePrefersReducedMotion();
  const flakes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        id: index,
        left: `${Math.random() * 100}%`,
        duration: `${10 + Math.random() * 12}s`,
        delay: `${Math.random() * -18}s`,
        size: `${4 + Math.random() * 7}px`,
        char: Math.random() > 0.55 ? "❄" : "·",
      })),
    [],
  );

  if (reducedMotion) return null;

  return (
    <div className="stage-snow" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="stage-flake"
          style={{
            left: flake.left,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            fontSize: flake.size,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
