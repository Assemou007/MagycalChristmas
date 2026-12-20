import { useMemo } from "react";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

// Générateur pseudo-aléatoire déterministe : la neige reste stable entre
// deux rendus et donne la même scène à chaque chargement.
function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export default function Snow() {
  const reducedMotion = usePrefersReducedMotion();

  const flakes = useMemo(() => {
    if (reducedMotion) return [];

    const random = createRandom(20261225);
    return Array.from({ length: 18 }, (_, index) => {
      const golden = random() > 0.78;
      return {
        id: index,
        char: random() > 0.45 ? "❄" : "·",
        left: `${random() * 100}%`,
        duration: `${9 + random() * 14}s`,
        delay: `${random() * -20}s`,
        drift: `${(random() - 0.5) * 70}px`,
        size: `${6 + random() * 10}px`,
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
            "--drift": flake.drift,
            color: flake.golden ? "rgba(232, 202, 127, 0.72)" : undefined,
          }}
        >
          {flake.char}
        </span>
      ))}
    </div>
  );
}
