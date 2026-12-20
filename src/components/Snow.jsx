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
    return Array.from({ length: 26 }, (_, index) => {
      const golden = random() > 0.8;
      const depth = random();
      const size = 2 + depth * 7;
      return {
        id: index,
        left: `${random() * 100}%`,
        duration: `${11 + (1 - depth) * 15}s`,
        delay: `${random() * -26}s`,
        sway: `${(random() - 0.5) * (30 + depth * 60)}px`,
        size: `${size.toFixed(1)}px`,
        blur: `${((1 - depth) * 1.6).toFixed(2)}px`,
        opacity: 0.3 + depth * 0.42,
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
          className={`flake${flake.golden ? " flake--gold" : ""}`}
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
