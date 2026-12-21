import { useEffect, useState } from "react";
import { makeCardLink, makeWhatsAppLink } from "../lib/card.js";
import {
  CARD_STYLES,
  downloadCardImage,
  ensureFonts,
  renderCardCanvas,
} from "../lib/cardImage.js";

function WhatsAppIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function ShareOptionsIcon() {
  return (
    <svg
      className="h-4 w-4"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="18" cy="5" r="3" />
      <circle cx="6" cy="12" r="3" />
      <circle cx="18" cy="19" r="3" />
      <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
    </svg>
  );
}

export default function SharePanel({ name, styleId, onSelectStyle }) {
  const [status, setStatus] = useState("");
  const [imageStatus, setImageStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [thumbs, setThumbs] = useState({});
  const [canNativeShare] = useState(
    () => typeof navigator !== "undefined" && typeof navigator.share === "function",
  );

  const link = makeCardLink(name);
  const whatsappLink = makeWhatsAppLink(name);
  const selectedStyle =
    CARD_STYLES.find((item) => item.id === styleId) ?? CARD_STYLES[0];

  // Aperçus fidèles : la carte complète, rendue dans chaque style.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      await ensureFonts();
      if (cancelled) return;
      const next = {};
      CARD_STYLES.forEach((style) => {
        next[style.id] = renderCardCanvas(name, style.id, 0.3).toDataURL(
          "image/png",
        );
      });
      if (!cancelled) setThumbs(next);
    })();
    return () => {
      cancelled = true;
    };
  }, [name]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(link);
      setStatus("Lien copié ! Vous pouvez le coller dans WhatsApp.");
    } catch {
      setStatus(
        "La copie automatique n'est pas disponible. Copiez l'adresse affichée dans la barre du navigateur.",
      );
    }
  };

  const downloadSelected = async () => {
    if (busy) return;
    setBusy(true);
    setImageStatus("Création de l'image…");
    try {
      await downloadCardImage(name, selectedStyle.id);
      setImageStatus(
        `Image « ${selectedStyle.label} » téléchargée (1080 × 1350).`,
      );
    } catch {
      setImageStatus(
        "Le téléchargement a échoué. Réessayez ou faites une capture d'écran.",
      );
    } finally {
      setBusy(false);
    }
  };

  const nativeShare = async () => {
    try {
      await navigator.share({
        title: "Magie de Noël",
        text: `Un petit vœu de Noël pour ${name} 🎄`,
        url: link,
      });
    } catch (error) {
      if (error.name !== "AbortError") {
        setStatus(
          "Le partage n'a pas abouti. Essayez « Copier le lien » ou WhatsApp.",
        );
      }
    }
  };

  return (
    <div className="share-panel">
      <div className="share-panel__rule" aria-hidden="true">
        <span>✦</span>
      </div>

      <p className="eyebrow">
        <span className="eyebrow__rule" aria-hidden="true" />
        La carte est prête
        <span className="eyebrow__rule eyebrow__rule--right" aria-hidden="true" />
      </p>

      <h2 className="mt-3 font-display text-3xl font-medium leading-tight text-frost-50 sm:text-4xl">
        Faites passer la magie
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-frost-100/60">
        Envoyez cette attention à <span className="text-gold-200">{name}</span>{" "}
        sur WhatsApp, ou copiez le lien personnel pour l'offrir autrement.
      </p>

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          className="btn-gold w-full sm:w-auto"
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon />
          Partager sur WhatsApp
        </a>
        <button
          className="btn-outline w-full sm:w-auto"
          type="button"
          onClick={copyLink}
        >
          Copier le lien
        </button>
      </div>

      <p className="status" role="status">
        {status}
      </p>

      <section className="card-download" aria-labelledby="download-title">
        <div className="card-download__rule" aria-hidden="true">
          <span>✦</span>
        </div>
        <h3 id="download-title" className="card-download__title">
          Télécharger la carte en image
        </h3>
        <p className="card-download__hint">
          Choisissez un style : la carte se met à jour. Téléchargez ensuite
          l'image portrait (1080 × 1350), prête à être envoyée.
        </p>
        <div
          className="style-grid"
          role="group"
          aria-label="Choisir le style de la carte"
        >
          {CARD_STYLES.map((style) => {
            const selected = style.id === selectedStyle.id;
            return (
              <button
                key={style.id}
                className={`style-btn${selected ? " is-selected" : ""}`}
                type="button"
                onClick={() => {
                  onSelectStyle(style.id);
                  if (imageStatus) setImageStatus("");
                }}
                aria-pressed={selected}
                aria-label={`Style ${style.label}`}
              >
                <span
                  className={`style-btn__swatch style-btn__swatch--${style.id}`}
                  style={{ background: style.swatch }}
                  aria-hidden="true"
                >
                  {thumbs[style.id] && (
                    <img
                      className="style-btn__thumb"
                      src={thumbs[style.id]}
                      alt=""
                    />
                  )}
                  {!thumbs[style.id] && (
                    <>
                      <span className="style-btn__star">✦</span>
                      <span className="style-btn__name">
                        {name.length > 11 ? `${name.slice(0, 10)}…` : name}
                      </span>
                    </>
                  )}
                </span>
                <span className="style-btn__label">{style.label}</span>
              </button>
            );
          })}
        </div>
        <button
          className="btn-gold card-download__action"
          type="button"
          onClick={downloadSelected}
          disabled={busy}
        >
          {busy
            ? "Création de l'image…"
            : `Télécharger « ${selectedStyle.label} »`}
        </button>
        <p className="status status--image" role="status">
          {imageStatus}
        </p>
      </section>

      <div className="flex flex-col items-center gap-1">
        {canNativeShare && (
          <button
            className="link-soft"
            type="button"
            onClick={nativeShare}
          >
            <ShareOptionsIcon />
            Autres options de partage
          </button>
        )}
      </div>

      <p className="mt-1 text-[0.6rem] leading-5 text-frost-100/50">
        Le prénom reste contenu dans le lien : aucune donnée n'est enregistrée
        sur un serveur.
      </p>
    </div>
  );
}
