import { useMemo } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function StageSnow() {
  const reducedMotion = usePrefersReducedMotion();
  const flakes = useMemo(
    () =>
      Array.from({ length: 12 }, (_, index) => ({
        id: index,
        left: `${(index / 12) * 100 + ((index * 37) % 9)}%`,
        duration: `${10 + ((index * 53) % 12)}s`,
        delay: `${-((index * 7) % 18)}s`,
        drift: `${((index % 2 ? 1 : -1) * (14 + ((index * 11) % 26))).toFixed(0)}px`,
        size: `${4 + ((index * 13) % 7)}px`,
        char: index % 3 === 0 ? "·" : "❄",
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
            "--drift": flake.drift,
            fontSize: flake.size,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
