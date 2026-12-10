import { useId } from "react";

export default function Presents({ className = "" }) {
  const rawId = useId().replace(/:/g, "");
  const goldId = `gift-gold-${rawId}`;
  const redId = `gift-red-${rawId}`;

  return (
    <svg
      viewBox="0 0 240 120"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={goldId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9efcf" />
          <stop offset="0.5" stopColor="#d9ad58" />
          <stop offset="1" stopColor="#9e6d28" />
        </linearGradient>
        <linearGradient id={redId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#a81b2d" />
          <stop offset="1" stopColor="#5d0b16" />
        </linearGradient>
      </defs>

      <ellipse cx="92" cy="112" rx="76" ry="7" fill="#000" opacity="0.35" />

      <g transform="translate(30 54)">
        <rect
          x="0"
          y="12"
          width="66"
          height="48"
          rx="3"
          fill={`url(#${redId})`}
          stroke="#d9ad58"
          strokeWidth="0.8"
        />
        <rect
          x="-1"
          y="2"
          width="68"
          height="15"
          rx="3"
          fill="#8e1728"
          stroke="#d9ad58"
          strokeWidth="0.8"
        />
        <rect x="27" y="2" width="12" height="58" fill={`url(#${goldId})`} opacity="0.9" />
        <path
          d="M33 4 C19 -10 5 -2 13 6 C20 12 30 7 33 4 Z"
          fill={`url(#${goldId})`}
          opacity="0.9"
        />
        <path
          d="M33 4 C47 -10 61 -2 53 6 C46 12 36 7 33 4 Z"
          fill={`url(#${goldId})`}
          opacity="0.9"
        />
        <circle cx="33" cy="4" r="4.2" fill="#e8ca7f" stroke="#9e6d28" strokeWidth="0.6" />
      </g>

      <g transform="translate(151 69)">
        <rect
          x="0"
          y="8"
          width="54"
          height="36"
          rx="3"
          fill={`url(#${goldId})`}
          stroke="#f9efcf"
          strokeWidth="0.7"
        />
        <rect
          x="-1"
          y="0"
          width="56"
          height="12"
          rx="3"
          fill="#d9ad58"
          stroke="#f9efcf"
          strokeWidth="0.7"
        />
        <rect x="21" y="0" width="12" height="44" fill={`url(#${redId})`} />
        <path
          d="M27 2 C17 -8 7 -1 13 5 C18 10 26 6 27 2 Z"
          fill={`url(#${redId})`}
        />
        <path
          d="M27 2 C37 -8 47 -1 41 5 C36 10 28 6 27 2 Z"
          fill={`url(#${redId})`}
        />
      </g>
    </svg>
  );
}
