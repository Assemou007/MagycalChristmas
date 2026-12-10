import { useCallback, useEffect, useRef, useState } from "react";

// Douce interprétation de « We Wish You a Merry Christmas », enrichie d'un
// accompagnement de cordes, de cloches et d'une réverbération de salle.
const MELODY = [
  392.0, 392.0, 440.0, 392.0, 349.23, 330.0, 330.0, 330.0, 440.0, 440.0,
  493.88, 440.0, 392.0, 349.23, 293.66, 293.66, 493.88, 523.25, 493.88,
  440.0, 392.0, 329.63, 293.66, 293.66, 329.63, 440.0, 349.23, 392.0,
];

const CHORDS = [
  { notes: [55, 59, 62], bass: 43 }, // Sol
  { notes: [55, 60, 64], bass: 36 }, // Do
  { notes: [55, 59, 62], bass: 43 }, // Sol
  { notes: [55, 59, 62, 65], bass: 43 }, // Sol 7
  { notes: [55, 60, 64], bass: 36 }, // Do
  { notes: [57, 60, 64], bass: 45 }, // La mineur
  { notes: [53, 57, 60], bass: 41 }, // Fa
];

const STEP_TIME = 0.51;
const LOOKAHEAD = 0.3;
const SCHEDULER_MS = 80;

const midiToFrequency = (midi) => 440 * 2 ** ((midi - 69) / 12);

function createReverbImpulse(context) {
  const seconds = 2.2;
  const length = Math.floor(context.sampleRate * seconds);
  const impulse = context.createBuffer(2, length, context.sampleRate);

  for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const decay = (1 - i / length) ** 2.7;
      data[i] = (Math.random() * 2 - 1) * decay;
    }
  }

  return impulse;
}

function createNoiseBuffer(context) {
  const length = Math.floor(context.sampleRate * 0.22);
  const buffer = context.createBuffer(1, length, context.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 2;
  }
  return buffer;
}

function createStereoNode(context, destination, pan = 0) {
  if (!context.createStereoPanner) return null;
  const panner = context.createStereoPanner();
  panner.pan.value = pan;
  panner.connect(destination);
  return panner;
}

function scheduleBell(context, destination, frequency, when, level = 0.075) {
  const panner = createStereoNode(
    context,
    destination,
    (Math.random() - 0.5) * 0.55,
  );
  const output = panner || destination;

  const partials = [
    { ratio: 1, gain: 1, decay: 1.5 },
    { ratio: 2.004, gain: 0.24, decay: 0.95 },
    { ratio: 3.01, gain: 0.09, decay: 0.55 },
  ];

  partials.forEach(({ ratio, gain, decay }, index) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency * ratio, when);
    oscillator.detune.setValueAtTime((Math.random() - 0.5) * 5, when);

    const peak = Math.max(0.0002, level * gain);
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(peak, when + 0.008);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + decay + index * 0.12);

    oscillator.connect(envelope);
    envelope.connect(output);
    oscillator.start(when);
    oscillator.stop(when + decay + 0.2);
  });
}

function schedulePad(context, destination, notes, when, duration) {
  notes.forEach((midi, index) => {
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(midiToFrequency(midi), when);
    oscillator.detune.setValueAtTime((index - 1) * 3.5, when);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1250, when);
    filter.Q.setValueAtTime(0.6, when);

    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(0.011, when + 0.45);
    envelope.gain.setValueAtTime(0.011, when + duration - 0.5);
    envelope.gain.exponentialRampToValueAtTime(0.0001, when + duration);

    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(destination);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.05);
  });
}

function scheduleBass(context, destination, midi, when) {
  const oscillator = context.createOscillator();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(midiToFrequency(midi), when);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(320, when);

  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.exponentialRampToValueAtTime(0.045, when + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + 1.15);

  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(destination);
  oscillator.start(when);
  oscillator.stop(when + 1.2);
}

function scheduleShimmer(context, destination, noiseBuffer, when) {
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  source.buffer = noiseBuffer;
  filter.type = "highpass";
  filter.frequency.setValueAtTime(5200, when);

  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.exponentialRampToValueAtTime(0.012, when + 0.04);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.3);

  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(destination);
  source.start(when);
  source.stop(when + 0.32);
}

export function useMusic() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const contextRef = useRef(null);
  const graphRef = useRef(null);
  const noiseRef = useRef(null);
  const sessionRef = useRef(null);
  const schedulerRef = useRef(null);
  const playingRef = useRef(false);

  const stop = useCallback(() => {
    if (schedulerRef.current) {
      window.clearInterval(schedulerRef.current);
      schedulerRef.current = null;
    }

    const context = contextRef.current;
    const session = sessionRef.current;
    if (context && session) {
      const now = context.currentTime;
      session.gain.cancelScheduledValues(now);
      session.gain.setValueAtTime(Math.max(session.gain.value, 0.0001), now);
      session.gain.exponentialRampToValueAtTime(0.0001, now + 0.25);
      window.setTimeout(() => {
        try {
          session.disconnect();
        } catch {
          // La session a déjà été déconnectée.
        }
      }, 320);
    }

    sessionRef.current = null;
    playingRef.current = false;
    setIsPlaying(false);
  }, []);

  const start = useCallback(() => {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      setIsUnavailable(true);
      return;
    }

    try {
      if (!contextRef.current) {
        const context = new AudioContextClass();
        const master = context.createGain();
        const compressor = context.createDynamicsCompressor();
        const convolver = context.createConvolver();
        const wet = context.createGain();

        master.gain.value = 0.72;
        compressor.threshold.value = -22;
        compressor.knee.value = 18;
        compressor.ratio.value = 3;
        compressor.attack.value = 0.005;
        compressor.release.value = 0.25;
        convolver.buffer = createReverbImpulse(context);
        wet.gain.value = 0.24;

        master.connect(compressor);
        compressor.connect(context.destination);
        convolver.connect(wet);
        wet.connect(master);

        contextRef.current = context;
        graphRef.current = { master, convolver };
        noiseRef.current = createNoiseBuffer(context);
      }

      const context = contextRef.current;
      const graph = graphRef.current;
      context.resume();

      const session = context.createGain();
      session.gain.setValueAtTime(0.0001, context.currentTime);
      session.gain.exponentialRampToValueAtTime(1, context.currentTime + 0.4);
      session.connect(graph.master);
      session.connect(graph.convolver);
      sessionRef.current = session;

      let step = 0;
      let nextNoteTime = context.currentTime + 0.12;

      const scheduleStep = (index, when) => {
        const bar = Math.floor(index / 4);
        const chord = CHORDS[bar % CHORDS.length];
        const beat = index % 4;

        scheduleBell(context, session, MELODY[index % MELODY.length], when);

        if (beat === 0) {
          schedulePad(context, session, chord.notes, when, STEP_TIME * 3.9);
          scheduleShimmer(context, session, noiseRef.current, when);
        }

        if (beat === 0 || beat === 2) {
          const bassMidi = beat === 2 ? chord.bass + 7 : chord.bass;
          scheduleBass(context, session, bassMidi, when);
        }
      };

      const tick = () => {
        while (nextNoteTime < context.currentTime + LOOKAHEAD) {
          scheduleStep(step, nextNoteTime);
          nextNoteTime += STEP_TIME;
          step += 1;
        }
      };

      tick();
      schedulerRef.current = window.setInterval(tick, SCHEDULER_MS);
      playingRef.current = true;
      setIsPlaying(true);
    } catch {
      setIsUnavailable(true);
      setIsPlaying(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (playingRef.current) stop();
    else start();
  }, [start, stop]);

  useEffect(
    () => () => {
      if (schedulerRef.current) window.clearInterval(schedulerRef.current);
      const context = contextRef.current;
      const session = sessionRef.current;
      if (session) {
        try {
          session.disconnect();
        } catch {
          // Ignorer une déconnexion déjà effectuée.
        }
      }
      if (context) context.close();
    },
    [],
  );

  return { isPlaying, isUnavailable, toggle };
}
