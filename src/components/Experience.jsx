import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import CandyCane from "./CandyCane.jsx";
import FairyLights from "./FairyLights.jsx";
import HangingOrnaments from "./HangingOrnaments.jsx";
import NoelTree from "./NoelTree.jsx";
import Presents from "./Presents.jsx";
import RoyalCard from "./RoyalCard.jsx";
import SharePanel from "./SharePanel.jsx";
import StageSnow from "./StageSnow.jsx";
import Wreath from "./Wreath.jsx";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion.js";

export default function Experience({ name, onMakeAnother }) {
  const scopeRef = useRef(null);
  const theatreRef = useRef(null);
  const stageFrameRef = useRef(null);
  const cardRef = useRef(null);
  const coverLeftRef = useRef(null);
  const coverRightRef = useRef(null);
  const plaqueRef = useRef(null);
  const timelineRef = useRef(null);
  const [opened, setOpened] = useState(false);
  const [settled, setSettled] = useState(false);
  const [cardStyle, setCardStyle] = useState("ivoire");
  const reducedMotion = usePrefersReducedMotion();
  const cardOpen = opened || settled || reducedMotion;

  // GSAP n'est chargé que sur la page carte, jamais sur l'accueil.
  useEffect(() => {
    if (reducedMotion) {
      setOpened(true);
      return undefined;
    }

    let cancelled = false;
    let context = null;

    import("gsap").then(({ default: gsap }) => {
      if (cancelled) return;

      const scope = scopeRef.current;
      const theatre = theatreRef.current;
      const stageFrame = stageFrameRef.current;
      const card = cardRef.current;
      const coverLeft = coverLeftRef.current;
      const coverRight = coverRightRef.current;
      const plaque = plaqueRef.current;

      if (
        !scope ||
        !theatre ||
        !stageFrame ||
        !card ||
        !coverLeft ||
        !coverRight ||
        !plaque
      ) {
        return;
      }

      context = gsap.context(() => {
      const revealItems = gsap.utils.toArray("[data-reveal]", scope);
      const sparkleItems = gsap.utils.toArray(".card-sparkle", scope);
      const bulbs = gsap.utils.toArray(".fairy-lights__bulb", scope);
      const ornaments = gsap.utils.toArray(".hanging-ornament", scope);
      const giftDecorations = gsap.utils.toArray(
        ".stage-presents, .stage-candy",
        scope,
      );
      const wreath = scope.querySelector(".stage-wreath");
      const isCompact = window.matchMedia("(max-width: 767px)").matches;
      const openAngle = isCompact ? 96 : 106;

      gsap.set([coverLeft, coverRight], { rotateY: 0 });
      gsap.set(card, { autoAlpha: 0, y: 28, scale: 0.975 });
      gsap.set(plaque, { autoAlpha: 1, scale: 1 });
      gsap.set(revealItems, { autoAlpha: 0, y: 14 });
      gsap.set(sparkleItems, { autoAlpha: 0, scale: 0 });
      gsap.set(bulbs, { autoAlpha: 0, scale: 0.45 });
      gsap.set(ornaments, { autoAlpha: 0, y: -30, rotate: -4 });
      gsap.set(giftDecorations, { autoAlpha: 0, y: 22 });
      if (wreath) {
        gsap.set(wreath, { autoAlpha: 0, scale: 0.72, rotate: -10 });
      }

      const finish = () => {
        card.classList.add("is-open");
        theatre.classList.add("is-open");

        gsap.set([coverLeft, coverRight, plaque, ...sparkleItems], {
          visibility: "hidden",
          clearProps: "transform,willChange",
        });
        gsap.set([card, stageFrame, ...revealItems], {
          clearProps: "transform,willChange",
        });
      };

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete: () => {
          finish();
          setOpened(true);
        },
      });
      timelineRef.current = timeline;

      timeline
        .to(bulbs, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.55,
          stagger: { each: 0.045, from: "center" },
        })
        .to(
          wreath,
          {
            autoAlpha: 1,
            scale: 1,
            rotate: 0,
            duration: 0.85,
            ease: "back.out(1.6)",
          },
          "-=0.3",
        )
        .to(
          ornaments,
          {
            autoAlpha: 1,
            y: 0,
            rotate: 0,
            duration: 0.75,
            stagger: 0.12,
            ease: "back.out(1.4)",
          },
          "-=0.6",
        )
        .to(
          giftDecorations,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.08,
          },
          "-=0.5",
        )
        .to(
          card,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.7,
            ease: "power2.out",
          },
          "-=0.4",
        )
        .to(plaque, {
          autoAlpha: 0,
          scale: 0.95,
          duration: 0.4,
          ease: "power2.in",
          delay: 0.6,
        })
        .to(
          coverLeft,
          {
            rotateY: -openAngle,
            duration: 1.1,
            ease: "power3.inOut",
          },
          "-=0.05",
        )
        .to(
          coverRight,
          {
            rotateY: openAngle,
            duration: 1.1,
            ease: "power3.inOut",
          },
          "<",
        )
        .add(() => setSettled(true))
        .to(
          revealItems,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.06,
            ease: "power2.out",
          },
          "-=0.58",
        )
        .fromTo(
          sparkleItems,
          { autoAlpha: 0, scale: 0 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.6,
            stagger: { each: 0.03, from: "random" },
          },
          "-=0.5",
        )
        .to(
          sparkleItems,
          {
            autoAlpha: 0,
            y: "random(-45, 45)",
            x: "random(-35, 35)",
            duration: 1.1,
            stagger: 0.015,
            ease: "power1.out",
          },
          "-=0.2",
        );

      });
    });

    return () => {
      cancelled = true;
      if (context) context.revert();
      timelineRef.current = null;
    };
  }, [reducedMotion]);

  const skipIntro = () => {
    if (timelineRef.current) timelineRef.current.progress(1);
    setOpened(true);
  };

  return (
    <section
      ref={scopeRef}
      className="experience relative z-10 mx-auto w-full max-w-6xl px-3 pb-14 pt-2 sm:px-5 sm:pt-4"
      aria-label={`Carte de Noël personnalisée pour ${name}`}
    >
      <h1 className="sr-only">Carte de Noël personnalisée pour {name}</h1>
      <p className="sr-only" aria-live="polite">
        {opened
          ? `La carte pour ${name} est ouverte. Vous pouvez la partager sur WhatsApp.`
          : `La carte pour ${name} s'ouvre.`}
      </p>

      <div className="skip-row">
        <span className="eyebrow">
          <span className="eyebrow__rule" aria-hidden="true" />
          <span aria-hidden="true">✦</span>
          Une expérience Magie de Noël
        </span>
        {!opened && (
          <button
            className="skip-button skip-button--inline"
            type="button"
            onClick={skipIntro}
          >
            Passer l'animation <span aria-hidden="true">→</span>
          </button>
        )}
      </div>

      <div
        ref={theatreRef}
        className={`theatre${reducedMotion ? " is-static-open" : ""}${
          opened || settled ? " is-open" : ""
        }`}
      >
        <div ref={stageFrameRef} className="stage-frame">
          <div className="stage-surface">
            <div className="stage-backdrop" aria-hidden="true">
              <div className="stage-moon" />
              <div className="stage-glow" />
              <FairyLights className="stage-lights" />
              <Wreath className="stage-wreath" />
              <HangingOrnaments className="stage-ornaments" />

              <span className="stage-star stage-star--a">✦</span>
              <span className="stage-star stage-star--b">✧</span>
              <span className="stage-star stage-star--c">✦</span>
              <span className="stage-star stage-star--d">✧</span>
              <span className="stage-star stage-star--e">✦</span>

              <NoelTree className="stage-tree stage-tree--left" />
              <NoelTree className="stage-tree stage-tree--right" />

              <Presents className="stage-presents stage-presents--left" />
              <Presents className="stage-presents stage-presents--right" />
              <CandyCane className="stage-candy stage-candy--left" />
              <CandyCane className="stage-candy stage-candy--right" />

              <div className="stage-snowbank" />
              <StageSnow />
            </div>

            <div className="card-layer">
              <RoyalCard
                name={name}
                styleId={cardStyle}
                reducedMotion={reducedMotion}
                opened={cardOpen}
                cardRef={cardRef}
                coverLeftRef={coverLeftRef}
                coverRightRef={coverRightRef}
                plaqueRef={plaqueRef}
              />
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {opened && (
          <motion.div
            key="share"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <SharePanel
              name={name}
              styleId={cardStyle}
              onSelectStyle={setCardStyle}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        className="fab-make"
        type="button"
        onClick={onMakeAnother}
        initial={reducedMotion ? false : { opacity: 0, y: 24, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        whileHover={reducedMotion ? undefined : { y: -2, scale: 1.04 }}
        whileTap={reducedMotion ? undefined : { scale: 0.97 }}
        transition={{
          duration: 0.55,
          delay: reducedMotion ? 0 : 0.8,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <span className="fab-make__spark" aria-hidden="true">
          ✦
        </span>
        Créer une autre carte
      </motion.button>
    </section>
  );
}
