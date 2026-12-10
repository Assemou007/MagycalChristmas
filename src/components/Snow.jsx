import { useMemo } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function Snow() {
  const reducedMotion = usePrefersReducedMotion();

  const flakes = useMemo(() => {
    if (reducedMotion) return [];

    return Array.from({ length: 18 }, (_, index) => {
      const golden = Math.random() > 0.78;
      return {
        id: index,
        char: Math.random() > 0.45 ? "❄" : "·",
        left: `${Math.random() * 100}%`,
        duration: `${9 + Math.random() * 14}s`,
        delay: `${Math.random() * -20}s`,
        size: `${6 + Math.random() * 10}px`,
        golden,
      };
    });
  }, [reducedMotion]);

  if (flakes.length === 0) return null;

  return (
    <div className="snow" aria-hidden="true" id="snow">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className="flake"
          style={{
            left: flake.left,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            fontSize: flake.size,
            color: flake.golden ? "rgba(232, 202, 127, 0.72)" : undefined,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
