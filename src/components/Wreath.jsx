import { useId } from "react";

const LEAF_ANGLES = Array.from({ length: 22 }, (_, index) => (index * 360) / 22);
const INNER_ANGLES = Array.from({ length: 14 }, (_, index) => (index * 360) / 14 + 10);

const BERRIES = Array.from({ length: 9 }, (_, index) => {
  const angle = (index * 360) / 9 + 20;
  const radians = (angle * Math.PI) / 180;
  return {
    x: 60 + Math.cos(radians) * 37,
    y: 60 + Math.sin(radians) * 37,
  };
});

export default function Wreath({ className = "" }) {
  const rawId = useId().replace(/:/g, "");
  const goldId = `bow-${rawId}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={`wreath ${className}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3c4" />
          <stop offset="0.5" stopColor="#e8ca7f" />
          <stop offset="1" stopColor="#a9762f" />
        </linearGradient>
      </defs>

      {LEAF_ANGLES.map((angle, index) => (
        <g key={`outer-${angle}`} transform={`rotate(${angle} 60 60)`}>
          <ellipse
            cx="60"
            cy="18"
            rx="5.6"
            ry="13.5"
            fill={index % 3 === 0 ? "#2b6a4a" : "#174a34"}
            opacity="0.96"
          />
          <ellipse cx="63" cy="19" rx="2.2" ry="8.5" fill="#3d7a5a" opacity="0.5" />
        </g>
      ))}

      {INNER_ANGLES.map((angle) => (
        <g key={`inner-${angle}`} transform={`rotate(${angle} 60 60)`}>
          <ellipse cx="60" cy="27" rx="4.2" ry="9.5" fill="#123d2b" opacity="0.9" />
          <ellipse cx="62.5" cy="28" rx="1.6" ry="5.8" fill="#2b6a4a" opacity="0.55" />
        </g>
      ))}

      {BERRIES.map((berry, index) => (
        <g key={`berry-${index}`}>
          <circle cx={berry.x} cy={berry.y} r="3.1" fill="#b32032" />
          <circle cx={berry.x - 0.8} cy={berry.y - 0.9} r="0.9" fill="#f9efcf" opacity="0.6" />
        </g>
      ))}

      <circle cx="48" cy="27" r="1.1" fill="#fff8e9" opacity="0.55" />
      <circle cx="81" cy="45" r="0.9" fill="#fff8e9" opacity="0.5" />
      <circle cx="70" cy="88" r="1.1" fill="#fff8e9" opacity="0.45" />
      <circle cx="37" cy="74" r="0.9" fill="#fff8e9" opacity="0.5" />

      <g filter="drop-shadow(0 2px 3px rgba(0, 0, 0, 0.35))">
        <path
          d="M60 30 C50 22 38 8 48 5 C56 3 60 18 60 27 C60 18 64 3 72 5 C82 8 70 22 60 30 Z"
          fill={`url(#${goldId})`}
          stroke="#7a5220"
          strokeWidth="0.7"
        />
        <path
          d="M60 29 C57 40 50 47 44 54 M60 29 C63 40 70 47 76 54"
          fill="none"
          stroke={`url(#${goldId})`}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="60" cy="29" r="3.6" fill="#e8ca7f" stroke="#7a5220" strokeWidth="0.6" />
      </g>
    </svg>
  );
}
