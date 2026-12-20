import { useCallback, useEffect, useRef, useState } from "react";
import weWish from "../assets/music/we-wish-you-a-merry-christmas.mp3";
import deckTheHalls from "../assets/music/deck-the-halls.mp3";
import carolOfTheBells from "../assets/music/carol-of-the-bells.mp3";

// Enregistrements libres de droits (domaine public / U.S. Government works),
// hébergés localement dans le projet : aucun appel à un service externe.
export const TRACKS = [
  {
    id: "we-wish",
    title: "We Wish You a Merry Christmas",
    artist: "United States Marine Band",
    src: weWish,
  },
  {
    id: "deck-the-halls",
    title: "Deck the Halls",
    artist: "Christmas Carol Collection 2009",
    src: deckTheHalls,
  },
  {
    id: "carol-of-the-bells",
    title: "Carol of the Bells",
    artist: "U.S. Air Force Heritage of America Band",
    src: carolOfTheBells,
  },
];

const FADE_IN_MS = 600;
const FADE_OUT_MS = 320;
const TARGET_VOLUME = 0.85;

export function useMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [trackIndex, setTrackIndex] = useState(0);
  const audioRef = useRef(null);
  const frameRef = useRef(0);
  const tokenRef = useRef(0);
  const playingRef = useRef(false);

  const track = TRACKS[trackIndex];

  // Crée l'élément audio une seule fois, sans le charger tant que
  // l'utilisateur n'a pas cliqué.
  const getAudio = useCallback(() => {
    if (audioRef.current) return audioRef.current;

    const audio = new Audio();
    audio.preload = "none";
    audio.loop = true;
    audio.volume = 0;
    audio.addEventListener("error", () => {
      setIsUnavailable(true);
      setIsPlaying(false);
      playingRef.current = false;
    });
    audioRef.current = audio;
    return audio;
  }, []);

  const fadeTo = useCallback((audio, target, duration) => {
    if (frameRef.current) cancelAnimationFrame(frameRef.current);
    const token = tokenRef.current + 1;
    tokenRef.current = token;
    const startVolume = audio.volume;
    const startTime = performance.now();

    return new Promise((resolve) => {
      const step = (now) => {
        if (tokenRef.current !== token) {
          resolve(false);
          return;
        }
        const progress = duration <= 0 ? 1 : Math.min(1, (now - startTime) / duration);
        audio.volume = Math.max(0, Math.min(1, startVolume + (target - startVolume) * progress));
        if (progress < 1) {
          frameRef.current = requestAnimationFrame(step);
        } else {
          frameRef.current = 0;
          resolve(true);
        }
      };
      frameRef.current = requestAnimationFrame(step);
    });
  }, []);

  const stop = useCallback(async () => {
    const audio = audioRef.current;
    playingRef.current = false;
    setIsPlaying(false);
    if (!audio) return;
    await fadeTo(audio, 0, FADE_OUT_MS);
    if (!playingRef.current) audio.pause();
  }, [fadeTo]);

  const play = useCallback(
    async (index) => {
      const audio = getAudio();
      const selected = TRACKS[index];

      if (!selected) return;

      setIsUnavailable(false);
      if (audio.src !== new URL(selected.src, window.location.href).href) {
        audio.pause();
        audio.src = selected.src;
        audio.currentTime = 0;
      }

      audio.volume = 0;
      playingRef.current = true;
      try {
        await audio.play();
        setIsPlaying(true);
        await fadeTo(audio, TARGET_VOLUME, FADE_IN_MS);
      } catch {
        playingRef.current = false;
        setIsPlaying(false);
        setIsUnavailable(true);
      }
    },
    [fadeTo, getAudio],
  );

  const toggle = useCallback(() => {
    if (playingRef.current) {
      stop();
    } else {
      play(trackIndex);
    }
  }, [play, stop, trackIndex]);

  const changeTrack = useCallback(
    (direction) => {
      const nextIndex = (trackIndex + direction + TRACKS.length) % TRACKS.length;
      const wasPlaying = playingRef.current;
      setTrackIndex(nextIndex);

      if (wasPlaying) {
        play(nextIndex);
      } else {
        // Simple préparation du morceau choisi, sans lecture automatique.
        const audio = audioRef.current;
        if (audio) {
          audio.pause();
          audio.src = TRACKS[nextIndex].src;
          audio.currentTime = 0;
        }
        setIsUnavailable(false);
      }
    },
    [play, trackIndex],
  );

  const next = useCallback(() => changeTrack(1), [changeTrack]);
  const previous = useCallback(() => changeTrack(-1), [changeTrack]);

  useEffect(() => {
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
      tokenRef.current += 1;
      const audio = audioRef.current;
      if (audio) {
        audio.pause();
        audio.removeAttribute("src");
        audio.load();
        audioRef.current = null;
      }
    };
  }, []);

  return {
    isPlaying,
    isUnavailable,
    toggle,
    next,
    previous,
    track,
    trackIndex,
    trackCount: TRACKS.length,
  };
}
