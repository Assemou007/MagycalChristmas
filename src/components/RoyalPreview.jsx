import { motion } from "motion/react";
import NoelTree from "./NoelTree.jsx";
import StageSnow from "./StageSnow.jsx";

function Gifts() {
  return (
    <svg
      viewBox="0 0 240 120"
      className="preview-gifts"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="preview-gift-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f9efcf" />
          <stop offset="0.5" stopColor="#d9ad58" />
          <stop offset="1" stopColor="#9e6d28" />
        </linearGradient>
        <linearGradient id="preview-gift-red" x1="0" y1="0" x2="1" y2="1">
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
          fill="url(#preview-gift-red)"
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
        <rect x="27" y="2" width="12" height="58" fill="url(#preview-gift-gold)" opacity="0.9" />
        <path
          d="M33 4 C19 -10 5 -2 13 6 C20 12 30 7 33 4 Z"
          fill="url(#preview-gift-gold)"
          opacity="0.9"
        />
        <path
          d="M33 4 C47 -10 61 -2 53 6 C46 12 36 7 33 4 Z"
          fill="url(#preview-gift-gold)"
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
          fill="url(#preview-gift-gold)"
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
        <rect x="21" y="0" width="12" height="44" fill="url(#preview-gift-red)" />
        <path
          d="M27 2 C17 -8 7 -1 13 5 C18 10 26 6 27 2 Z"
          fill="url(#preview-gift-red)"
        />
        <path
          d="M27 2 C37 -8 47 -1 41 5 C36 10 28 6 27 2 Z"
          fill="url(#preview-gift-red)"
        />
      </g>
    </svg>
  );
}

export default function RoyalPreview({ name, reducedMotion }) {
  return (
    <div className="preview-wrap">
      <motion.div
        animate={
          reducedMotion ? undefined : { y: [0, -8, 0], rotate: [0, -0.6, 0] }
        }
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="preview-halo" aria-hidden="true" />
        <div
          className="royal-arch"
          role="img"
          aria-label={`Aperçu d'une carte de Noël royale pour ${name}`}
        >
          <div className="royal-arch__inner">
            <span className="arch-ornament" aria-hidden="true">
              ✦
            </span>
            <span className="arch-star arch-star--a" aria-hidden="true">
              ✦
            </span>
            <span className="arch-star arch-star--b" aria-hidden="true">
              ✧
            </span>
            <span className="arch-star arch-star--c" aria-hidden="true">
              ✦
            </span>
            <span className="preview-bokeh preview-bokeh--a" aria-hidden="true" />
            <span className="preview-bokeh preview-bokeh--b" aria-hidden="true" />
            <span className="preview-bokeh preview-bokeh--c" aria-hidden="true" />

            <NoelTree className="preview-tree" />
            <Gifts />
            <StageSnow />

            <div className="preview-card" aria-hidden="true">
              <span className="preview-card__brand">Magie de Noël</span>
              <div className="preview-card__name-block">
                <span className="preview-card__kicker">Joyeux Noël</span>
                <p className="preview-card__name">{name}</p>
              </div>
              <span className="preview-card__seal">✦</span>
            </div>
          </div>
        </div>

        <p className="preview-caption">Aperçu de votre carte</p>
      </motion.div>

    </div>
  );
}
