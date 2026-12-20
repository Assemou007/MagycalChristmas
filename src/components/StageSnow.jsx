import { useMemo } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function StageSnow() {
  const reducedMotion = usePrefersReducedMotion();
  const flakes = useMemo(
    () =>
      Array.from({ length: 16 }, (_, index) => {
        const depth = (index % 5) / 4;
        const size = 2 + depth * 5;
        return {
          id: index,
          left: `${((index / 16) * 100 + ((index * 37) % 9)) % 100}%`,
          duration: `${9 + ((index * 53) % 11)}s`,
          delay: `${-((index * 7) % 19)}s`,
          sway: `${((index % 2 ? 1 : -1) * (12 + ((index * 11) % 24))).toFixed(0)}px`,
          size: `${size.toFixed(1)}px`,
          blur: `${((1 - depth) * 1.1).toFixed(2)}px`,
          opacity: (0.35 + depth * 0.55).toFixed(2),
        };
      }),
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
            width: flake.size,
            height: flake.size,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            "--sway": flake.sway,
            "--flake-blur": flake.blur,
            "--flake-opacity": flake.opacity,
          }}
        />
      ))}
    </div>
  );
}
