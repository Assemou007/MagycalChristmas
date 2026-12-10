const SPARKLES = [
  { left: "3%", top: "14%", char: "✦", size: "0.85rem" },
  { left: "12%", top: "4%", char: "✧", size: "0.6rem" },
  { left: "28%", top: "10%", char: "✦", size: "0.55rem" },
  { left: "48%", top: "2%", char: "✦", size: "0.75rem" },
  { left: "67%", top: "8%", char: "✧", size: "0.6rem" },
  { left: "86%", top: "3%", char: "✦", size: "0.9rem" },
  { left: "95%", top: "18%", char: "✧", size: "0.55rem" },
  { left: "2%", top: "44%", char: "✧", size: "0.65rem" },
  { left: "97%", top: "48%", char: "✦", size: "0.7rem" },
  { left: "8%", top: "76%", char: "✦", size: "0.6rem" },
  { left: "24%", top: "94%", char: "✧", size: "0.7rem" },
  { left: "52%", top: "98%", char: "✦", size: "0.55rem" },
  { left: "76%", top: "92%", char: "✦", size: "0.8rem" },
  { left: "93%", top: "78%", char: "✧", size: "0.6rem" },
];

export default function RoyalCard({
  name,
  reducedMotion,
  opened,
  cardRef,
  coverLeftRef,
  coverRightRef,
  plaqueRef,
}) {
  return (
    <article
      ref={cardRef}
      className={`royal-card${opened ? " is-open" : ""}${
        reducedMotion ? " is-static-open" : ""
      }`}
      aria-label={`Carte de vœux de Noël pour ${name}`}
    >
      <div className="royal-card__inner">
        <div className="royal-card__content">
          <div data-reveal className="card-monogram" aria-hidden="true">
            ✦
          </div>
          <p data-reveal className="card-noel">
            Joyeux Noël
          </p>
          <p data-reveal className="card-kicker">
            pour
          </p>
          <h2 data-reveal className="card-name">
            {name}
          </h2>
          <div data-reveal className="card-divider" aria-hidden="true">
            <span>✦</span>
          </div>
          <p data-reveal className="card-message">
            Joyeux Noël ! Que cette fête remplisse ta vie de bonheur, de paix et
            de merveilleux souvenirs.
          </p>
          <ul data-reveal className="card-wishes">
            <li>
              Que chaque jour de la nouvelle année t'apporte joie, santé et
              tendresse.
            </li>
            <li>
              Que la magie de Noël illumine ton cœur et ceux que tu aimes.
            </li>
            <li>
              Que mille petits bonheurs fleurissent sur ton chemin, aujourd'hui
              et pour longtemps.
            </li>
            <li>
              Que la paix habite ton foyer et que la lumière guide tes pas.
            </li>
            <li>
              Que la nouvelle année t'offre réussite, amour et de grandes joies.
            </li>
          </ul>
          <p data-reveal className="card-signature">
            Avec toute mon affection
          </p>
          <p className="card-fineprint">Magie de Noël · Noël 2026</p>
        </div>

        <span className="ink-corner ink-corner--tl" aria-hidden="true">
          <span>✦</span>
        </span>
        <span className="ink-corner ink-corner--tr" aria-hidden="true">
          <span>✦</span>
        </span>
        <span className="ink-corner ink-corner--bl" aria-hidden="true">
          <span>✦</span>
        </span>
        <span className="ink-corner ink-corner--br" aria-hidden="true">
          <span>✦</span>
        </span>
      </div>

      <div
        ref={coverLeftRef}
        className="cover-half cover-half--left"
        aria-hidden="true"
      >
        <div className="cover-face cover-face--front">
          <span className="cover-corner cover-corner--top">✦</span>
          <span className="cover-corner cover-corner--bottom">✦</span>
        </div>
        <div className="cover-face cover-face--back">
          <span className="absolute inset-0 grid place-items-center text-4xl text-gold-300/25">
            ✦
          </span>
        </div>
      </div>

      <div
        ref={coverRightRef}
        className="cover-half cover-half--right"
        aria-hidden="true"
      >
        <div className="cover-face cover-face--front">
          <span className="cover-corner cover-corner--top">✦</span>
          <span className="cover-corner cover-corner--bottom">✦</span>
        </div>
        <div className="cover-face cover-face--back">
          <span className="absolute inset-0 grid place-items-center text-4xl text-gold-300/25">
            ✦
          </span>
        </div>
      </div>

      <div ref={plaqueRef} className="cover-overlay" aria-hidden="true">
        <p className="cover-brand">Magie de Noël</p>
        <div className="cover-cartouche">
          <p className="cover-kicker">Joyeux Noël</p>
          <p className="cover-for">pour</p>
          <p className="cover-name">{name}</p>
          <span className="wax-seal">✦</span>
        </div>
        <p className="cover-footer">Une attention qui brille</p>
      </div>

      <div className="card-sparkles" aria-hidden="true">
        {SPARKLES.map((sparkle, index) => (
          <span
            key={`${sparkle.left}-${sparkle.top}-${index}`}
            className="card-sparkle"
            style={{
              left: sparkle.left,
              top: sparkle.top,
              fontSize: sparkle.size,
              animationDelay: `${index * 0.07}s`,
            }}
          >
            {sparkle.char}
          </span>
        ))}
      </div>
    </article>
  );
}
