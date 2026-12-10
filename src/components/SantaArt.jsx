export default function SantaArt() {
  return (
    <svg
      className="santa-svg"
      viewBox="0 0 320 360"
      role="img"
      aria-label="Père Noël qui salue"
    >
      <defs>
        <linearGradient id="coat" x2="0.9" y2="1">
          <stop stopColor="#f04b45" />
          <stop offset="1" stopColor="#8f1020" />
        </linearGradient>
        <linearGradient id="fur" x2="0" y2="1">
          <stop stopColor="#fffdf5" />
          <stop offset="1" stopColor="#d9d1c3" />
        </linearGradient>
        <radialGradient id="face">
          <stop stopColor="#ffd9b4" />
          <stop offset="1" stopColor="#d99570" />
        </radialGradient>
        <filter
          id="santaShadow"
          x="-30%"
          y="-30%"
          width="160%"
          height="170%"
        >
          <feGaussianBlur in="SourceAlpha" stdDeviation="7" />
          <feOffset dy="8" />
          <feComponentTransfer>
            <feFuncA type="linear" slope=".35" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <ellipse cx="160" cy="337" rx="92" ry="15" fill="#000" opacity=".22" />

      <g filter="url(#santaShadow)">
        {/* Bottes et pantalon */}
        <path
          d="M105 275 Q102 310 91 321 Q77 337 103 341 L151 341 Q164 333 147 320 L151 279Z"
          fill="#5a1720"
          stroke="#3d1018"
          strokeWidth="5"
        />
        <path
          d="M169 278 L174 319 Q164 332 177 341 L224 341 Q247 338 226 321 L212 275Z"
          fill="#671923"
          stroke="#3d1018"
          strokeWidth="5"
        />
        <path
          d="M85 328 Q112 315 151 331 L151 343 L88 343 Q74 339 85 328Z"
          fill="#211c1a"
        />
        <path
          d="M176 331 Q204 314 235 330 Q246 342 229 344 L177 344Z"
          fill="#211c1a"
        />

        {/* Manteau */}
        <path
          d="M95 158 Q112 128 160 128 Q211 128 228 161 L245 286 Q204 312 78 286Z"
          fill="url(#coat)"
          stroke="#761321"
          strokeWidth="7"
        />
        <path
          d="M143 139 L160 154 L179 139 L190 290 L130 290Z"
          fill="url(#fur)"
          stroke="#d0c4b1"
          strokeWidth="3"
        />
        <path
          d="M85 275 Q158 291 239 275 L245 298 Q160 320 78 298Z"
          fill="url(#fur)"
          stroke="#d0c4b1"
          strokeWidth="4"
        />
        <circle cx="160" cy="190" r="6" fill="#d7b56a" />
        <circle cx="160" cy="222" r="6" fill="#d7b56a" />
        <circle cx="160" cy="254" r="6" fill="#d7b56a" />

        {/* Bras gauche */}
        <path
          d="M105 165 Q72 172 61 214 L47 255 Q42 274 61 281 Q79 284 86 264 L119 202Z"
          fill="url(#coat)"
          stroke="#761321"
          strokeWidth="7"
        />
        <path
          d="M45 250 Q63 261 82 259 L74 283 Q53 294 39 277Z"
          fill="url(#fur)"
        />

        {/* Bras droit levé */}
        <g className="santa-arm-right" transform="translate(218 170)">
          <path
            d="M0 0 Q29 -11 43 -43 L57 -83 Q62 -101 81 -94 Q99 -87 89 -67 L68 -12 Q54 28 16 38Z"
            fill="url(#coat)"
            stroke="#761321"
            strokeWidth="7"
          />
          <path
            d="M68 -96 Q85 -106 101 -93 L96 -70 Q78 -63 64 -77Z"
            fill="url(#fur)"
            stroke="#d0c4b1"
            strokeWidth="3"
          />
          <path
            d="M78 -90 Q82 -116 101 -120 Q119 -122 123 -105 Q127 -93 115 -87 L105 -72 Q93 -62 83 -76Z"
            fill="url(#face)"
            stroke="#b77758"
            strokeWidth="3"
          />
          <path
            d="M104 -116 Q117 -132 125 -118 Q131 -105 117 -98"
            fill="url(#fur)"
          />
          <path
            d="M119 -109 Q132 -125 139 -111"
            fill="none"
            stroke="#d99570"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </g>

        {/* Tête et oreilles */}
        <path
          d="M111 74 Q160 36 209 74 L218 139 Q207 176 160 178 Q113 176 102 139Z"
          fill="url(#face)"
          stroke="#b77758"
          strokeWidth="4"
        />
        <ellipse cx="103" cy="117" rx="12" ry="18" fill="#e6ae8c" />
        <ellipse cx="217" cy="117" rx="12" ry="18" fill="#e6ae8c" />

        {/* Bonnet */}
        <path
          d="M99 91 Q93 35 148 20 Q195 8 222 66 L205 88 Q160 66 112 99Z"
          fill="url(#coat)"
          stroke="#871523"
          strokeWidth="5"
        />
        <path
          d="M99 88 Q154 63 218 80 L225 100 Q161 80 101 110Z"
          fill="url(#fur)"
          stroke="#d0c4b1"
          strokeWidth="4"
        />
        <circle cx="148" cy="18" r="17" fill="url(#fur)" />
        <circle cx="148" cy="18" r="7" fill="#fff" />

        {/* Visage */}
        <path
          d="M128 112 Q139 101 150 112"
          fill="none"
          stroke="#633d30"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <path
          d="M173 112 Q185 101 195 112"
          fill="none"
          stroke="#633d30"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <ellipse cx="140" cy="126" rx="5" ry="7" fill="#30251f" />
        <ellipse cx="184" cy="126" rx="5" ry="7" fill="#30251f" />
        <ellipse cx="160" cy="140" rx="12" ry="9" fill="#d8896e" />

        {/* Moustache et barbe */}
        <path
          d="M157 145 Q135 129 117 145 Q109 160 135 160 Q150 158 160 150 Q172 161 190 158 Q211 151 197 140 Q177 129 163 145Z"
          fill="url(#fur)"
          stroke="#d0c4b1"
          strokeWidth="3"
        />
        <path
          d="M113 153 Q105 186 137 204 Q160 222 183 204 Q215 183 207 151 Q188 170 160 169 Q132 169 113 153Z"
          fill="url(#fur)"
          stroke="#d0c4b1"
          strokeWidth="4"
        />
        <path
          d="M140 177 Q160 186 180 177"
          fill="none"
          stroke="#c7bcae"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M151 158 Q160 164 169 158"
          fill="none"
          stroke="#9d5548"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="126" cy="139" r="9" fill="#f18b83" opacity=".45" />
        <circle cx="194" cy="139" r="9" fill="#f18b83" opacity=".45" />
      </g>
    </svg>
  );
}
