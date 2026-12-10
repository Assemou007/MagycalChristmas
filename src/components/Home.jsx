import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import RoyalPreview from "./RoyalPreview.jsx";
import { cleanName } from "../lib/card.js";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.11, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Home({ onCreate, autoFocus = false }) {
  const [recipient, setRecipient] = useState("");
  const inputRef = useRef(null);
  const reducedMotion = usePrefersReducedMotion();
  const previewName = cleanName(recipient) || "Camille";

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = cleanName(recipient);
    if (!name) {
      inputRef.current?.focus();
      return;
    }
    onCreate(name);
  };

  return (
    <section className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col items-center gap-12 px-5 pb-14 pt-5 sm:px-8 sm:pt-8 lg:grid lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-10 lg:pb-20 lg:pt-10">
      <motion.div
        variants={container}
        initial={reducedMotion ? false : "hidden"}
        animate="show"
        className="relative z-10 w-full max-w-2xl text-center lg:text-left"
      >
        <motion.div variants={item} className="flex justify-center lg:justify-start">
          <span className="eyebrow">
            <span className="eyebrow__rule" aria-hidden="true" />
            <span aria-hidden="true">✦</span>
            Noël · Une attention royale
            <span aria-hidden="true">✦</span>
            <span className="eyebrow__rule eyebrow__rule--right" aria-hidden="true" />
          </span>
        </motion.div>

        <motion.h1
          variants={item}
          className="mt-6 font-display text-[clamp(3.5rem,7.2vw,6.2rem)] font-medium leading-[0.88] tracking-[-0.035em] text-ivory-50"
        >
          Faites briller
          <br />
          <em className="font-medium italic text-gold-300">la magie de Noël</em>
        </motion.h1>

        <motion.p
          variants={item}
          className="mx-auto mt-6 max-w-xl text-[0.95rem] leading-7 text-ivory-100/70 sm:text-base lg:mx-0"
        >
          Un prénom, un lien, et une carte de vœux digne d'un conte royal à
          offrir sur WhatsApp. Une attention qui brille, rien que pour eux.
        </motion.p>

        <motion.form
          variants={item}
          onSubmit={handleSubmit}
          className="mx-auto mt-9 max-w-xl lg:mx-0"
          aria-labelledby="recipient-label"
        >
          <label
            id="recipient-label"
            htmlFor="recipient"
            className="font-royal text-[0.56rem] uppercase tracking-[0.28em] text-gold-200/75"
          >
            À qui souhaitez-vous envoyer un vœu ?
          </label>
          <div className="input-shell mt-4">
            <input
              ref={inputRef}
              id="recipient"
              name="recipient"
              className="input-royal"
              maxLength={45}
              autoComplete="name"
              placeholder="Écrivez son prénom…"
              value={recipient}
              onChange={(event) => setRecipient(event.target.value)}
              required
            />
            <button className="btn-gold" type="submit">
              Créer ma carte
              <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="mt-3 text-[0.68rem] leading-5 text-ivory-100/38">
            Votre carte sera accessible grâce à un lien personnel. Aucune
            inscription, aucune donnée enregistrée.
          </p>
        </motion.form>

        <motion.ul
          variants={item}
          className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 font-royal text-[0.48rem] uppercase tracking-[0.22em] text-gold-100/42 lg:justify-start"
        >
          <li>✦ Lien personnel</li>
          <li>✦ Carte animée</li>
          <li>✦ Partage WhatsApp</li>
        </motion.ul>

        <motion.p
          variants={item}
          className="mt-10 font-royal text-[0.45rem] uppercase tracking-[0.32em] text-ivory-100/25"
        >
          Fait avec <span className="text-wine-500">♥</span> pour être partagé
        </motion.p>
      </motion.div>

      <motion.div
        initial={reducedMotion ? false : { opacity: 0, scale: 0.94, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.85, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full"
      >
        <RoyalPreview name={previewName} reducedMotion={reducedMotion} />
      </motion.div>
    </section>
  );
}
