import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Background from "./components/Background.jsx";
import Experience from "./components/Experience.jsx";
import Footer, { SupportDock } from "./components/Footer.jsx";
import Home from "./components/Home.jsx";
import Snow from "./components/Snow.jsx";
import Topbar from "./components/Topbar.jsx";
import { useMusic } from "./hooks/useMusic.js";
import { usePrefersReducedMotion } from "./hooks/usePrefersReducedMotion.js";
import { cleanName, makeCardLink, readNameFromUrl } from "./lib/card.js";

const HOME_TITLE = "Magie de Noël — Une attention qui brille";

export default function App() {
  const [currentName, setCurrentName] = useState(readNameFromUrl);
  const [view, setView] = useState(() =>
    currentName ? "greeting" : "home",
  );
  const focusHomeRef = useRef(false);
  const firstViewRef = useRef(true);
  const reducedMotion = usePrefersReducedMotion();
  const music = useMusic();

  useEffect(() => {
    document.title =
      view === "greeting" && currentName
        ? `Joyeux Noël, ${currentName} ! — Magie de Noël`
        : HOME_TITLE;
  }, [view, currentName]);

  useEffect(() => {
    if (firstViewRef.current) {
      firstViewRef.current = false;
      return;
    }
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [view, currentName, reducedMotion]);

  useEffect(() => {
    if (view === "home") focusHomeRef.current = false;
  }, [view]);

  useEffect(() => {
    const handlePopState = () => {
      const name = readNameFromUrl();
      if (name) {
        setCurrentName(name);
        setView("greeting");
      } else {
        setCurrentName("");
        setView("home");
      }
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleCreate = (name) => {
    const clean = cleanName(name);
    if (!clean) return;

    window.history.pushState({}, "", makeCardLink(clean));
    setCurrentName(clean);
    setView("greeting");
  };

  const handleMakeAnother = () => {
    window.history.pushState({}, "", window.location.pathname);
    focusHomeRef.current = true;
    setCurrentName("");
    setView("home");
  };

  return (
    <div className="site-shell">
      <Background />
      <Snow />
      <Topbar music={music} />

      <main className="relative z-10 flex flex-1 flex-col">
        <AnimatePresence mode="wait" initial={false}>
          {view === "home" ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="flex w-full flex-1 flex-col"
            >
              <Home onCreate={handleCreate} autoFocus={focusHomeRef.current} />
            </motion.div>
          ) : (
            <motion.div
              key={`greeting-${currentName}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <Experience
                name={currentName}
                onMakeAnother={handleMakeAnother}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <SupportDock />
    </div>
  );
}
