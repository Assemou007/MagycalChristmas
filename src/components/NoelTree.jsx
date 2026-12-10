import { useId } from "react";

const ORNAMENTS = [
  { x: 66, y: 252, r: 4.4, fill: "#a81b2d" },
  { x: 100, y: 239, r: 3.7, fill: "#e8ca7f" },
  { x: 146, y: 250, r: 4.2, fill: "#f9efcf" },
  { x: 174, y: 238, r: 3.5, fill: "#a81b2d" },
  { x: 84, y: 195, r: 4.1, fill: "#e8ca7f" },
  { x: 135, y: 186, r: 4.6, fill: "#a81b2d" },
  { x: 158, y: 198, r: 3.3, fill: "#f9efcf" },
  { x: 106, y: 145, r: 4, fill: "#e8ca7f" },
  { x: 138, y: 133, r: 3.4, fill: "#a81b2d" },
  { x: 119, y: 171, r: 3.2, fill: "#f9efcf" },
];

const LIGHTS = [
  { x: 57, y: 249, delay: "0s" },
  { x: 88, y: 232, delay: "-0.6s" },
  { x: 121, y: 253, delay: "-1.2s" },
  { x: 158, y: 231, delay: "-1.8s" },
  { x: 185, y: 250, delay: "-2.3s" },
  { x: 70, y: 195, delay: "-0.9s" },
  { x: 101, y: 182, delay: "-1.5s" },
  { x: 143, y: 193, delay: "-2s" },
  { x: 169, y: 181, delay: "-0.4s" },
  { x: 86, y: 143, delay: "-1.1s" },
  { x: 119, y: 128, delay: "-1.7s" },
  { x: 151, y: 138, delay: "-2.4s" },
];

export default function NoelTree({ className = "" }) {
  const rawId = useId().replace(/:/g, "");
  const pineId = `pine-${rawId}`;
  const goldId = `gold-${rawId}`;
  const glowId = `glow-${rawId}`;
  const starGlowId = `star-glow-${rawId}`;

  return (
    <svg
      viewBox="0 0 240 300"
      className={`noel-tree ${className}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={pineId} x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#2f7353" />
          <stop offset="0.48" stopColor="#164b36" />
          <stop offset="1" stopColor="#071e15" />
        </linearGradient>
        <linearGradient id={goldId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#e8ca7f" />
          <stop offset="1" stopColor="#b07c2d" />
        </linearGradient>
        <radialGradient id={glowId}>
          <stop offset="0" stopColor="rgba(232, 202, 127, 0.35)" />
          <stop offset="1" stopColor="rgba(232, 202, 127, 0)" />
        </radialGradient>
        <filter
          id={starGlowId}
          x="-100%"
          y="-100%"
          width="300%"
          height="300%"
        >
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="120" cy="287" rx="78" ry="10" fill="#000" opacity="0.32" />
      <circle cx="120" cy="210" r="112" fill={`url(#${glowId})`} opacity="0.55" />

      <rect x="111" y="263" width="18" height="27" rx="3" fill="#432713" />
      <rect x="113" y="263" width="5" height="27" rx="2" fill="#6b4223" opacity="0.55" />

      {/* Étage inférieur */}
      <path
        d="M120 140 C157 198 195 244 216 273 C161 258 79 258 24 273 C45 244 83 198 120 140 Z"
        fill={`url(#${pineId})`}
        stroke="#0a2a1e"
        strokeWidth="1.4"
      />
      <path
        d="M120 140 C108 174 84 219 48 259"
        fill="none"
        stroke="#3d7a5a"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Étage intermédiaire */}
      <path
        d="M120 92 C152 142 183 182 200 206 C153 194 87 194 40 206 C57 182 88 142 120 92 Z"
        fill={`url(#${pineId})`}
        stroke="#0a2a1e"
        strokeWidth="1.4"
      />
      <path
        d="M120 92 C110 118 91 152 62 193"
        fill="none"
        stroke="#3d7a5a"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Étage supérieur */}
      <path
        d="M120 48 C144 88 168 120 181 139 C147 130 93 130 59 139 C72 120 96 88 120 48 Z"
        fill={`url(#${pineId})`}
        stroke="#0a2a1e"
        strokeWidth="1.4"
      />
      <path
        d="M120 48 C111 68 99 94 76 126"
        fill="none"
        stroke="#3d7a5a"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.45"
      />

      {/* Guirlandes dorées */}
      <path
        d="M29 258 Q120 238 211 258"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="2"
        strokeDasharray="1 7"
        strokeLinecap="round"
        opacity="0.9"
      />
      <path
        d="M45 194 Q120 177 195 194"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1.8"
        strokeDasharray="1 6"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M65 129 Q120 116 175 129"
        fill="none"
        stroke={`url(#${goldId})`}
        strokeWidth="1.7"
        strokeDasharray="1 6"
        strokeLinecap="round"
        opacity="0.85"
      />

      {/* Boules */}
      {ORNAMENTS.map((ornament, index) => (
        <g key={`${ornament.x}-${ornament.y}-${index}`}>
          <circle
            cx={ornament.x}
            cy={ornament.y}
            r={ornament.r + 2.6}
            fill={ornament.fill}
            opacity="0.16"
          />
          <circle
            cx={ornament.x}
            cy={ornament.y}
            r={ornament.r}
            fill={ornament.fill}
            stroke="rgba(249, 239, 207, 0.3)"
            strokeWidth="0.6"
          />
          <circle
            cx={ornament.x - ornament.r * 0.32}
            cy={ornament.y - ornament.r * 0.32}
            r={ornament.r * 0.28}
            fill="#fff8e9"
            opacity="0.55"
          />
        </g>
      ))}

      {/* Petites lumières */}
      {LIGHTS.map((light, index) => (
        <circle
          key={`${light.x}-${light.y}-${index}`}
          className="tree-light"
          cx={light.x}
          cy={light.y}
          r="1.5"
          fill="#fff3c4"
          style={{ animationDelay: light.delay }}
        />
      ))}

      {/* Étoile */}
      <g className="tree-star" filter={`url(#${starGlowId})`}>
        <path
          d="M120 8 L126.2 24.7 L144 25.4 L129.8 36.2 L135.2 53 L120 43 L104.8 53 L110.2 36.2 L96 25.4 L113.8 24.7 Z"
          fill={`url(#${goldId})`}
          stroke="#f9efcf"
          strokeWidth="0.9"
        />
        <circle cx="120" cy="31" r="2" fill="#fff8e9" opacity="0.85" />
      </g>

      {/* Neige au pied du sapin */}
      <ellipse cx="76" cy="287" rx="46" ry="5.5" fill="#f9efcf" opacity="0.16" />
      <ellipse cx="163" cy="289" rx="38" ry="4.5" fill="#f9efcf" opacity="0.12" />
    </svg>
  );
}
