import { useCallback, useEffect, useRef, useState } from "react";

// Douce interprétation de « We Wish You a Merry Christmas » en sol majeur :
// cloches cristallines, nappe de cordes, basse discrète et réverbération.
// La mélodie suit la partition traditionnelle (3/4, levée incluse).
const BEAT = 0.58; // secondes par temps (~103 bpm)
const LOOKAHEAD = 0.6;
const SCHEDULER_MS = 120;

// Gammes et accords en sol majeur (notes MIDI).
const CHORDS = {
  G: { notes: [55, 59, 62], bass: 43 },
  C: { notes: [52, 55, 60], bass: 48 },
  D: { notes: [57, 62, 66], bass: 50 },
  D7: { notes: [54, 57, 60, 62], bass: 50 },
  Am: { notes: [57, 60, 64], bass: 45 },
  A7: { notes: [52, 57, 61, 64], bass: 45 },
  Em: { notes: [52, 55, 59], bass: 40 },
  Bm: { notes: [59, 62, 66], bass: 47 },
};

// Chaque pas : [note MIDI, durée en temps, accord optionnel].
const VERSE_A1 = [
  [62, 1, "G"],
  [67, 1],
  [67, 1],
  [69, 1],
  [67, 0.5],
  [66, 0.5],
  [64, 1, "C"],
  [64, 1],
];

const VERSE_A2 = [
  [64, 1, "A7"],
  [69, 1],
  [69, 1],
  [71, 1],
  [69, 0.5],
  [67, 0.5],
  [66, 1, "D"],
  [62, 1],
];

const VERSE_A3 = [
  [62, 1, "Bm"],
  [71, 1],
  [71, 1],
  [72, 1],
  [71, 0.5],
  [69, 0.5],
  [67, 1, "Em"],
  [64, 1],
  [62, 1, "C"],
  [62, 1],
  [64, 0.5],
  [69, 0.5, "D7"],
  [66, 1, "G"],
  [67, 2],
];

const BRIDGE_1 = [
  [62, 0.5, "G"],
  [67, 0.5],
  [67, 1],
  [67, 1],
  [66, 2],
  [66, 0.5, "D"],
  [67, 0.5],
  [66, 1],
  [64, 1],
  [62, 2],
];

const BRIDGE_2 = [
  [69, 1, "G"],
  [71, 0.5],
  [69, 0.5],
  [67, 1],
  [74, 1, "D"],
  [74, 1],
  [62, 0.5, "C"],
  [62, 0.5],
  [64, 0.5, "D7"],
  [69, 0.5],
  [66, 1, "G"],
  [67, 2],
];

function buildArrangement() {
  const steps = [
    ...VERSE_A1,
    ...VERSE_A2,
    ...VERSE_A3,
    ...BRIDGE_1,
    ...BRIDGE_2,
  ];

  const melody = [];
  const chords = [];
  let beat = 0;
  let pendingChord = null;
  let pendingChordBeat = 0;

  const closeChord = (endBeat) => {
    if (pendingChord && endBeat > pendingChordBeat) {
      chords.push({
        name: pendingChord,
        start: pendingChordBeat * BEAT,
        duration: (endBeat - pendingChordBeat) * BEAT,
      });
    }
  };

  steps.forEach(([midi, beats, chord]) => {
    if (chord) {
      closeChord(beat);
      pendingChord = chord;
      pendingChordBeat = beat;
    }
    melody.push({ midi, start: beat * BEAT, duration: beats * BEAT });
    beat += beats;
  });

  closeChord(beat);

  return { melody, chords, total: beat * BEAT };
}

const ARRANGEMENT = buildArrangement();

const midiToFrequency = (midi) => 440 * 2 ** ((midi - 69) / 12);

function createReverbImpulse(context) {
  const seconds = 2.8;
  const length = Math.floor(context.sampleRate * seconds);
  const impulse = context.createBuffer(2, length, context.sampleRate);

  for (let channel = 0; channel < impulse.numberOfChannels; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const decay = (1 - i / length) ** 2.4;
      data[i] = (Math.random() * 2 - 1) * decay;
    }
  }

  return impulse;
}

function createNoiseBuffer(context) {
  const length = Math.floor(context.sampleRate * 0.35);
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

// Cloche douce de boîte à musique : partiels proches d'un célesta.
function scheduleBell(context, destination, midi, when, velocity = 1) {
  const frequency = midiToFrequency(midi);
  const panner = createStereoNode(
    context,
    destination,
    (Math.random() - 0.5) * 0.5,
  );
  const output = panner || destination;
  const detune = (Math.random() - 0.5) * 6;

  const partials = [
    { ratio: 1, gain: 1, decay: 1.9 },
    { ratio: 2.0, gain: 0.15, decay: 1.1 },
    { ratio: 3.0, gain: 0.04, decay: 0.65 },
  ];

  partials.forEach(({ ratio, gain, decay }, index) => {
    const oscillator = context.createOscillator();
    const envelope = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency * ratio, when);
    oscillator.detune.setValueAtTime(detune, when);

    const peak = Math.max(0.0002, 0.085 * velocity * gain);
    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(peak, when + 0.007);
    envelope.gain.exponentialRampToValueAtTime(
      0.0001,
      when + decay + index * 0.1,
    );

    oscillator.connect(envelope);
    envelope.connect(output);
    oscillator.start(when);
    oscillator.stop(when + decay + 0.25);
  });
}

function schedulePad(context, destination, notes, when, duration) {
  const attack = Math.min(0.45, duration * 0.35);
  const release = Math.min(0.8, duration * 0.4);

  notes.forEach((midi, index) => {
    const oscillator = context.createOscillator();
    const filter = context.createBiquadFilter();
    const envelope = context.createGain();

    oscillator.type = "triangle";
    oscillator.frequency.setValueAtTime(midiToFrequency(midi), when);
    oscillator.detune.setValueAtTime((index - 1) * 4, when);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(950, when);
    filter.Q.setValueAtTime(0.5, when);

    envelope.gain.setValueAtTime(0.0001, when);
    envelope.gain.exponentialRampToValueAtTime(0.013, when + attack);
    envelope.gain.setValueAtTime(0.013, when + Math.max(attack, duration - release));
    envelope.gain.exponentialRampToValueAtTime(
      0.0001,
      when + Math.max(duration, attack + 0.05) + 0.15,
    );

    oscillator.connect(filter);
    filter.connect(envelope);
    envelope.connect(destination);
    oscillator.start(when);
    oscillator.stop(when + duration + 0.3);
  });
}

function scheduleBass(context, destination, midi, when, duration) {
  const oscillator = context.createOscillator();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(midiToFrequency(midi), when);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(280, when);

  const hold = Math.min(2.4, Math.max(0.8, duration * 0.9));
  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.exponentialRampToValueAtTime(0.05, when + 0.04);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + hold);

  oscillator.connect(filter);
  filter.connect(envelope);
  envelope.connect(destination);
  oscillator.start(when);
  oscillator.stop(when + hold + 0.1);
}

function scheduleShimmer(context, destination, noiseBuffer, when) {
  const source = context.createBufferSource();
  const filter = context.createBiquadFilter();
  const envelope = context.createGain();

  source.buffer = noiseBuffer;
  filter.type = "highpass";
  filter.frequency.setValueAtTime(6200, when);

  envelope.gain.setValueAtTime(0.0001, when);
  envelope.gain.exponentialRampToValueAtTime(0.004, when + 0.08);
  envelope.gain.exponentialRampToValueAtTime(0.0001, when + 0.45);

  source.connect(filter);
  filter.connect(envelope);
  envelope.connect(destination);
  source.start(when);
  source.stop(when + 0.5);
}

function scheduleLoop(context, session, noiseBuffer, startTime) {
  ARRANGEMENT.melody.forEach((note, index) => {
    const velocity = 0.9 + ((index * 37) % 11) / 55;
    const jitter = ((index * 13) % 7 - 3) * 0.0025;
    scheduleBell(
      context,
      session,
      note.midi,
      startTime + note.start + jitter,
      velocity,
    );
  });

  ARRANGEMENT.chords.forEach((chord, index) => {
    const definition = CHORDS[chord.name];
    if (!definition) return;
    const when = startTime + chord.start;

    schedulePad(context, session, definition.notes, when, chord.duration);
    scheduleBass(context, session, definition.bass, when, chord.duration);
    if (index % 2 === 0) {
      scheduleShimmer(context, session, noiseBuffer, when);
    }
  });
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
      const gain = session.gain;
      gain.cancelScheduledValues(now);
      gain.setValueAtTime(Math.max(gain.value, 0.0001), now);
      gain.exponentialRampToValueAtTime(0.0001, now + 0.3);
      window.setTimeout(() => {
        try {
          session.disconnect();
        } catch {
          // La session a déjà été déconnectée.
        }
      }, 380);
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
        const tone = context.createBiquadFilter();
        const compressor = context.createDynamicsCompressor();
        const convolver = context.createConvolver();
        const wet = context.createGain();

        master.gain.value = 0.8;
        tone.type = "lowpass";
        tone.frequency.value = 7200;
        tone.Q.value = 0.4;
        compressor.threshold.value = -20;
        compressor.knee.value = 20;
        compressor.ratio.value = 2.5;
        compressor.attack.value = 0.006;
        compressor.release.value = 0.3;
        convolver.buffer = createReverbImpulse(context);
        wet.gain.value = 0.22;

        master.connect(tone);
        tone.connect(compressor);
        compressor.connect(context.destination);
        convolver.connect(wet);
        wet.connect(master);

        contextRef.current = context;
        graphRef.current = { master, convolver };
        noiseRef.current = createNoiseBuffer(context);
      }

      const context = contextRef.current;
      const graph = graphRef.current;
      if (context.state === "suspended") context.resume();

      const session = context.createGain();
      session.gain.setValueAtTime(0.0001, context.currentTime);
      session.gain.exponentialRampToValueAtTime(1, context.currentTime + 0.5);
      session.connect(graph.master);
      session.connect(graph.convolver);
      sessionRef.current = session;

      let nextLoopTime = context.currentTime + 0.25;
      const tick = () => {
        while (nextLoopTime < context.currentTime + LOOKAHEAD) {
          scheduleLoop(context, session, noiseRef.current, nextLoopTime);
          nextLoopTime += ARRANGEMENT.total;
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
