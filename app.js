const MAX_VOICES = 8;
const MOD_TARGETS = [
  { value: "amp", label: "Amp" },
  { value: "pan", label: "Pan" },
  { value: "filter1Cutoff", label: "F1 Cutoff" },
  { value: "filter2Cutoff", label: "F2 Cutoff" },
  { value: "osc1Level", label: "OSC1 Lvl" },
  { value: "osc2Level", label: "OSC2 Lvl" },
  { value: "osc3Level", label: "OSC3 Lvl" },
];
const DEFAULT_ROUTE_DEPTH = 0.5;

const defaultState = {
  oscillators: [
    {
      label: "OSC 1",
      enabled: true,
      wave: "sawtooth",
      transpose: 0,
      fine: 0,
      level: 0.72,
      pan: -0.12,
      filterRoute: "1",
      unisonVoices: 2,
      unisonDetune: 0.08,
      unisonPower: 0.7,
      phase: 0,
      phaseRandom: 0.02,
      spectralMorph: 0.78,
      waveMorph: 0.22,
    },
    {
      label: "OSC 2",
      enabled: true,
      wave: "square",
      transpose: 0,
      fine: 7,
      level: 0.44,
      pan: 0.18,
      filterRoute: "1+2",
      unisonVoices: 2,
      unisonDetune: 0.11,
      unisonPower: 0.78,
      phase: 0.18,
      phaseRandom: 0.04,
      spectralMorph: 0.62,
      waveMorph: 0.36,
    },
    {
      label: "OSC 3",
      enabled: true,
      wave: "sine",
      transpose: -12,
      fine: 0,
      level: 0.34,
      pan: 0,
      filterRoute: "2",
      unisonVoices: 1,
      unisonDetune: 0.03,
      unisonPower: 0.45,
      phase: 0.05,
      phaseRandom: 0.02,
      spectralMorph: 0.9,
      waveMorph: 0.12,
    },
  ],
  filters: [
    { label: "Filter 1", type: "lowpass", cutoff: 2800, res: 2.8, drive: 1.08, mix: 0.7, keyTrack: 0.42 },
    { label: "Filter 2", type: "bandpass", cutoff: 1200, res: 1.9, drive: 1.04, mix: 0.52, keyTrack: 0.36 },
  ],
  envelopes: [
    { label: "ENV 1", target: "Amp", delay: 0, hold: 0, attack: 0.02, decay: 0.28, sustain: 0.72, release: 0.55, amount: 1, targets: ["amp"] },
    { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0, attack: 0.01, decay: 0.34, sustain: 0.18, release: 0.42, amount: 0.48, targets: ["filter1Cutoff"] },
    { label: "ENV 3", target: "Filter 2", delay: 0, hold: 0, attack: 0.02, decay: 0.4, sustain: 0.14, release: 0.5, amount: 0.42, targets: ["filter2Cutoff"] },
  ],
  lfos: [
    { label: "LFO 1", target: "Pan", mode: "sine", freq: 0.28, smooth: 0.32, delay: 0, stereo: 0.6, targets: ["pan"] },
    { label: "LFO 2", target: "Filter 1", mode: "triangle", freq: 0.44, smooth: 0.26, delay: 0.08, stereo: 0.1, targets: ["filter1Cutoff"] },
    { label: "LFO 3", target: "Filter 2", mode: "sine", freq: 0.22, smooth: 0.22, delay: 0.12, stereo: 0.08, targets: ["filter2Cutoff"] },
    { label: "LFO 4", target: "Tremolo", mode: "saw", freq: 3.2, smooth: 0.18, delay: 0, stereo: 0.24, targets: ["amp"] },
  ],
  fx: {
    drive: 0.12,
    chorus: 0.2,
    delay: 0.16,
    reverb: 0.14,
    low: 0,
    lowFreq: 180,
    mid: 0,
    midFreq: 1200,
    high: 0,
    highFreq: 4200,
    compThreshold: 0.58,
    compRatio: 0.32,
    compAttack: 0.18,
    compRelease: 0.42,
    master: 0.34,
  },
};

const presets = [
  {
    id: "single-osc",
    name: "Single OSC",
    summary: "A simple study patch with one active oscillator, no filter shaping, and no LFO motion.",
    state: (() => {
      const singleOscState = cloneState(defaultState);
      singleOscState.oscillators[0] = {
        ...singleOscState.oscillators[0],
        enabled: true,
        wave: "sawtooth",
        transpose: 0,
        fine: 0,
        level: 0.72,
        pan: 0,
        filterRoute: "1",
        unisonVoices: 1,
        unisonDetune: 0,
        unisonPower: 0.5,
        phase: 0,
        phaseRandom: 0,
        spectralMorph: 0.78,
        waveMorph: 0.22,
      };
      singleOscState.oscillators[1] = {
        ...singleOscState.oscillators[1],
        enabled: false,
        level: 0,
      };
      singleOscState.oscillators[2] = {
        ...singleOscState.oscillators[2],
        enabled: false,
        level: 0,
      };
      singleOscState.filters[0] = {
        ...singleOscState.filters[0],
        type: "lowpass",
        cutoff: 12000,
        res: 0.1,
        drive: 1,
        mix: 1,
        keyTrack: 0,
      };
      singleOscState.filters[1] = {
        ...singleOscState.filters[1],
        type: "lowpass",
        cutoff: 12000,
        res: 0.1,
        drive: 1,
        mix: 0,
        keyTrack: 0,
      };
      singleOscState.envelopes[0] = {
        ...singleOscState.envelopes[0],
        delay: 0,
        hold: 0,
        attack: 0.001,
        decay: 3,
        sustain: 1,
        release: 0.01,
        amount: 1,
        targets: ["amp"],
        routes: [{ target: "amp", depth: DEFAULT_ROUTE_DEPTH }],
      };
      singleOscState.envelopes[1] = {
        ...singleOscState.envelopes[1],
        delay: 0,
        hold: 0,
        attack: 0.001,
        decay: 3,
        sustain: 1,
        release: 0.01,
        amount: 0,
        targets: [],
        routes: [],
      };
      singleOscState.envelopes[2] = {
        ...singleOscState.envelopes[2],
        delay: 0,
        hold: 0,
        attack: 0.001,
        decay: 3,
        sustain: 1,
        release: 0.01,
        amount: 0,
        targets: [],
        routes: [],
      };
      singleOscState.lfos = singleOscState.lfos.map((lfo) => ({
        ...lfo,
        freq: 0.05,
        smooth: 0,
        delay: 0,
        stereo: 0,
        targets: [],
        routes: [],
      }));
      singleOscState.fx = {
        drive: 0,
        chorus: 0,
        delay: 0,
        reverb: 0,
        low: 0,
        lowFreq: 180,
        mid: 0,
        midFreq: 1200,
        high: 0,
        highFreq: 4200,
        compThreshold: 0.58,
        compRatio: 0.32,
        compAttack: 0.18,
        compRelease: 0.42,
        master: 0.34,
      };
      return singleOscState;
    })(),
  },
  { id: "init", name: "Init Stack", summary: "Neutral multi-layer patch for hearing routing, envelopes, and modulation clearly.", state: defaultState },
  {
    id: "wide-pad",
    name: "Wide Pad",
    summary: "Detuned layers, long envelopes, and moving filters create a broad harmonic bed.",
    state: {
      oscillators: [
        { label: "OSC 1", wave: "sawtooth", transpose: 0, fine: -5, level: 0.68, pan: -0.28, filterRoute: "1", unisonVoices: 3, unisonDetune: 0.16, unisonPower: 0.82, phase: 0.1, phaseRandom: 0.08, spectralMorph: 0.84, waveMorph: 0.3 },
        { label: "OSC 2", wave: "triangle", transpose: 7, fine: 4, level: 0.38, pan: 0.26, filterRoute: "1+2", unisonVoices: 2, unisonDetune: 0.1, unisonPower: 0.65, phase: 0.22, phaseRandom: 0.06, spectralMorph: 0.7, waveMorph: 0.48 },
        { label: "OSC 3", wave: "sine", transpose: -12, fine: 0, level: 0.22, pan: 0, filterRoute: "2", unisonVoices: 1, unisonDetune: 0.02, unisonPower: 0.35, phase: 0, phaseRandom: 0.02, spectralMorph: 0.95, waveMorph: 0.08 },
      ],
      filters: [
        { label: "Filter 1", type: "lowpass", cutoff: 4200, res: 1.8, drive: 1.14, mix: 0.8, keyTrack: 0.46 },
        { label: "Filter 2", type: "bandpass", cutoff: 1800, res: 4.2, drive: 1.06, mix: 0.42, keyTrack: 0.28 },
      ],
      envelopes: [
        { label: "ENV 1", target: "Amp", delay: 0, hold: 0.08, attack: 0.78, decay: 0.62, sustain: 0.84, release: 2.4, amount: 1, targets: ["amp"] },
        { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0.05, attack: 0.38, decay: 1.2, sustain: 0.26, release: 1.6, amount: 0.38, targets: ["filter1Cutoff", "osc1Level"] },
        { label: "ENV 3", target: "Filter 2", delay: 0, hold: 0.03, attack: 0.18, decay: 1.1, sustain: 0.2, release: 1.4, amount: 0.34, targets: ["filter2Cutoff", "pan"] },
      ],
      lfos: [
        { label: "LFO 1", target: "Pan", mode: "sine", freq: 0.16, smooth: 0.38, delay: 0, stereo: 0.8, targets: ["pan"] },
        { label: "LFO 2", target: "Filter 1", mode: "triangle", freq: 0.2, smooth: 0.34, delay: 0.2, stereo: 0.12, targets: ["filter1Cutoff"] },
        { label: "LFO 3", target: "Filter 2", mode: "sine", freq: 0.12, smooth: 0.28, delay: 0.14, stereo: 0.12, targets: ["filter2Cutoff", "osc2Level"] },
        { label: "LFO 4", target: "Tremolo", mode: "sine", freq: 2.4, smooth: 0.24, delay: 0, stereo: 0.22, targets: ["amp"] },
      ],
      fx: { drive: 0.08, chorus: 0.42, delay: 0.22, reverb: 0.34, low: 0.04, lowFreq: 220, mid: -0.02, midFreq: 1400, high: 0.08, highFreq: 4800, compThreshold: 0.56, compRatio: 0.34, compAttack: 0.26, compRelease: 0.52, master: 0.3 },
    },
  },
  {
    id: "motion-pluck",
    name: "Motion Pluck",
    summary: "Short amp and filter envelopes with brighter filtering produce a crisp synthetic pluck.",
    state: {
      oscillators: [
        { label: "OSC 1", wave: "sawtooth", transpose: 0, fine: 0, level: 0.62, pan: -0.1, filterRoute: "1", unisonVoices: 2, unisonDetune: 0.08, unisonPower: 0.76, phase: 0.18, phaseRandom: 0.06, spectralMorph: 0.92, waveMorph: 0.24 },
        { label: "OSC 2", wave: "square", transpose: 12, fine: 4, level: 0.26, pan: 0.18, filterRoute: "2", unisonVoices: 1, unisonDetune: 0.03, unisonPower: 0.4, phase: 0.22, phaseRandom: 0.1, spectralMorph: 0.88, waveMorph: 0.5 },
        { label: "OSC 3", wave: "triangle", transpose: -12, fine: 0, level: 0.18, pan: 0, filterRoute: "1+2", unisonVoices: 1, unisonDetune: 0.02, unisonPower: 0.28, phase: 0.08, phaseRandom: 0.04, spectralMorph: 0.74, waveMorph: 0.16 },
      ],
      filters: [
        { label: "Filter 1", type: "bandpass", cutoff: 2800, res: 5.2, drive: 1.24, mix: 0.76, keyTrack: 0.48 },
        { label: "Filter 2", type: "highpass", cutoff: 2400, res: 2.6, drive: 1.08, mix: 0.34, keyTrack: 0.22 },
      ],
      envelopes: [
        { label: "ENV 1", target: "Amp", delay: 0, hold: 0, attack: 0.005, decay: 0.22, sustain: 0.1, release: 0.32, amount: 1, targets: ["amp"] },
        { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0, attack: 0.004, decay: 0.18, sustain: 0.08, release: 0.22, amount: 0.72, targets: ["filter1Cutoff", "osc1Level"] },
        { label: "ENV 3", target: "Filter 2", delay: 0, hold: 0, attack: 0.006, decay: 0.24, sustain: 0.1, release: 0.2, amount: 0.34, targets: ["filter2Cutoff"] },
      ],
      lfos: [
        { label: "LFO 1", target: "Pan", mode: "triangle", freq: 0.38, smooth: 0.24, delay: 0, stereo: 0.4, targets: ["pan"] },
        { label: "LFO 2", target: "Filter 1", mode: "saw", freq: 1.8, smooth: 0.1, delay: 0, stereo: 0.08, targets: ["filter1Cutoff"] },
        { label: "LFO 3", target: "Filter 2", mode: "random", freq: 1.2, smooth: 0.42, delay: 0.03, stereo: 0.1, targets: ["filter2Cutoff", "osc2Level"] },
        { label: "LFO 4", target: "Tremolo", mode: "sine", freq: 7.4, smooth: 0.12, delay: 0, stereo: 0.2, targets: ["amp"] },
      ],
      fx: { drive: 0.14, chorus: 0.1, delay: 0.26, reverb: 0.18, low: -0.04, lowFreq: 170, mid: 0.05, midFreq: 1900, high: 0.1, highFreq: 5200, compThreshold: 0.5, compRatio: 0.44, compAttack: 0.08, compRelease: 0.28, master: 0.33 },
    },
  },
  {
    id: "rhodes",
    name: "Rhodes",
    summary: "Soft attack, mid-forward bark, and gentle chorus create an electric piano patch with rounded tine character.",
    state: {
      oscillators: [
        { label: "OSC 1", wave: "triangle", transpose: 0, fine: 0, level: 0.56, pan: -0.06, filterRoute: "1", unisonVoices: 1, unisonDetune: 0.02, unisonPower: 0.4, phase: 0.04, phaseRandom: 0.02, spectralMorph: 0.48, waveMorph: 0.12 },
        { label: "OSC 2", wave: "sine", transpose: 12, fine: 3, level: 0.22, pan: 0.08, filterRoute: "1+2", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.3, phase: 0.08, phaseRandom: 0.02, spectralMorph: 0.3, waveMorph: 0.08 },
        { label: "OSC 3", wave: "square", transpose: 0, fine: -4, level: 0.12, pan: 0.02, filterRoute: "2", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.2, phase: 0.12, phaseRandom: 0.02, spectralMorph: 0.42, waveMorph: 0.34 },
      ],
      filters: [
        { label: "Filter 1", type: "lowpass", cutoff: 3600, res: 1.4, drive: 1.12, mix: 0.82, keyTrack: 0.52 },
        { label: "Filter 2", type: "bandpass", cutoff: 1700, res: 2.7, drive: 1.05, mix: 0.28, keyTrack: 0.34 },
      ],
      envelopes: [
        { label: "ENV 1", target: "Amp", delay: 0, hold: 0.02, attack: 0.026, decay: 0.84, sustain: 0.34, release: 1.2, amount: 1, targets: ["amp"] },
        { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0.01, attack: 0.01, decay: 0.46, sustain: 0.22, release: 0.9, amount: 0.42, targets: ["filter1Cutoff"] },
        { label: "ENV 3", target: "Filter 2", delay: 0, hold: 0, attack: 0.004, decay: 0.22, sustain: 0.08, release: 0.52, amount: 0.24, targets: ["filter2Cutoff", "osc2Level"] },
      ],
      lfos: [
        { label: "LFO 1", target: "Pan", mode: "sine", freq: 0.18, smooth: 0.42, delay: 0, stereo: 0.46, targets: ["pan"] },
        { label: "LFO 2", target: "Filter 1", mode: "triangle", freq: 0.16, smooth: 0.34, delay: 0.08, stereo: 0.06, targets: ["filter1Cutoff"] },
        { label: "LFO 3", target: "Filter 2", mode: "sine", freq: 0.12, smooth: 0.28, delay: 0.04, stereo: 0.04, targets: ["filter2Cutoff"] },
        { label: "LFO 4", target: "Tremolo", mode: "sine", freq: 4.8, smooth: 0.2, delay: 0.12, stereo: 0.16, targets: ["amp"] },
      ],
      fx: { drive: 0.08, chorus: 0.28, delay: 0.08, reverb: 0.22, low: 0.02, lowFreq: 240, mid: 0.06, midFreq: 1600, high: 0.03, highFreq: 4600, compThreshold: 0.6, compRatio: 0.28, compAttack: 0.24, compRelease: 0.48, master: 0.32 },
    },
  },
  {
    id: "reese-bass",
    name: "Reese Bass",
    summary: "Wide detuned saw layers, lowpass filtering, and slow movement produce a dense reese-style bass stack.",
    state: {
      oscillators: [
        { label: "OSC 1", wave: "sawtooth", transpose: -12, fine: -6, level: 0.72, pan: -0.14, filterRoute: "1", unisonVoices: 3, unisonDetune: 0.17, unisonPower: 0.84, phase: 0.06, phaseRandom: 0.05, spectralMorph: 0.9, waveMorph: 0.18 },
        { label: "OSC 2", wave: "sawtooth", transpose: -12, fine: 7, level: 0.68, pan: 0.14, filterRoute: "1", unisonVoices: 3, unisonDetune: 0.18, unisonPower: 0.84, phase: 0.14, phaseRandom: 0.05, spectralMorph: 0.92, waveMorph: 0.22 },
        { label: "OSC 3", wave: "square", transpose: -24, fine: 0, level: 0.24, pan: 0, filterRoute: "2", unisonVoices: 1, unisonDetune: 0.02, unisonPower: 0.4, phase: 0.02, phaseRandom: 0.02, spectralMorph: 0.58, waveMorph: 0.3 },
      ],
      filters: [
        { label: "Filter 1", type: "lowpass", cutoff: 820, res: 2.6, drive: 1.36, mix: 0.9, keyTrack: 0.16 },
        { label: "Filter 2", type: "bandpass", cutoff: 420, res: 3.8, drive: 1.18, mix: 0.2, keyTrack: 0.1 },
      ],
      envelopes: [
        { label: "ENV 1", target: "Amp", delay: 0, hold: 0.01, attack: 0.01, decay: 0.36, sustain: 0.86, release: 0.42, amount: 1, targets: ["amp"] },
        { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0.02, attack: 0.04, decay: 0.52, sustain: 0.24, release: 0.38, amount: 0.44, targets: ["filter1Cutoff"] },
        { label: "ENV 3", target: "Filter 2", delay: 0, hold: 0, attack: 0.02, decay: 0.46, sustain: 0.18, release: 0.34, amount: 0.22, targets: ["filter2Cutoff", "osc3Level"] },
      ],
      lfos: [
        { label: "LFO 1", target: "Pan", mode: "sine", freq: 0.08, smooth: 0.44, delay: 0.12, stereo: 0.62, targets: ["pan"] },
        { label: "LFO 2", target: "Filter 1", mode: "triangle", freq: 0.18, smooth: 0.26, delay: 0, stereo: 0.04, targets: ["filter1Cutoff"] },
        { label: "LFO 3", target: "Filter 2", mode: "sine", freq: 0.11, smooth: 0.22, delay: 0.08, stereo: 0.06, targets: ["filter2Cutoff"] },
        { label: "LFO 4", target: "Tremolo", mode: "sine", freq: 2.2, smooth: 0.2, delay: 0.14, stereo: 0.1, targets: ["osc1Level", "osc2Level"] },
      ],
      fx: { drive: 0.22, chorus: 0.18, delay: 0.02, reverb: 0.04, low: 0.12, lowFreq: 150, mid: -0.03, midFreq: 950, high: -0.08, highFreq: 3800, compThreshold: 0.46, compRatio: 0.56, compAttack: 0.12, compRelease: 0.34, master: 0.3 },
    },
  },
  {
    id: "808",
    name: "808",
    summary: "A sine-heavy sub with a fast pitch contour and long release designed for sustained 808-style bass notes.",
    state: {
      oscillators: [
        { label: "OSC 1", wave: "sine", transpose: -24, fine: 0, level: 0.88, pan: 0, filterRoute: "1", unisonVoices: 1, unisonDetune: 0, unisonPower: 0.3, phase: 0, phaseRandom: 0, spectralMorph: 0.18, waveMorph: 0 },
        { label: "OSC 2", wave: "triangle", transpose: -24, fine: 0, level: 0.16, pan: 0, filterRoute: "1", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.2, phase: 0, phaseRandom: 0, spectralMorph: 0.24, waveMorph: 0.04 },
        { label: "OSC 3", wave: "square", transpose: -12, fine: 0, level: 0.06, pan: 0, filterRoute: "2", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.2, phase: 0.1, phaseRandom: 0.01, spectralMorph: 0.22, waveMorph: 0.08 },
      ],
      filters: [
        { label: "Filter 1", type: "lowpass", cutoff: 520, res: 0.8, drive: 1.28, mix: 0.94, keyTrack: 0.08 },
        { label: "Filter 2", type: "lowpass", cutoff: 1400, res: 1.2, drive: 1.08, mix: 0.12, keyTrack: 0.04 },
      ],
      envelopes: [
        { label: "ENV 1", target: "Amp", delay: 0, hold: 0, attack: 0.001, decay: 1.42, sustain: 0.02, release: 1.8, amount: 1, targets: ["amp"] },
        { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0, attack: 0.001, decay: 0.28, sustain: 0, release: 0.34, amount: 0.28, targets: ["filter1Cutoff"] },
        { label: "ENV 3", target: "Pitch Drop", delay: 0, hold: 0, attack: 0.001, decay: 0.08, sustain: 0, release: 0.06, amount: 0.6, targets: ["osc1Level", "osc2Level"] },
      ],
      lfos: [
        { label: "LFO 1", target: "Pan", mode: "sine", freq: 0.05, smooth: 0.5, delay: 0.2, stereo: 0.02, targets: ["pan"] },
        { label: "LFO 2", target: "Filter 1", mode: "sine", freq: 0.09, smooth: 0.34, delay: 0.2, stereo: 0.02, targets: ["filter1Cutoff"] },
        { label: "LFO 3", target: "Filter 2", mode: "triangle", freq: 0.12, smooth: 0.3, delay: 0.18, stereo: 0.02, targets: ["filter2Cutoff"] },
        { label: "LFO 4", target: "Tremolo", mode: "sine", freq: 1.8, smooth: 0.22, delay: 0.3, stereo: 0.02, targets: ["amp"] },
      ],
      fx: { drive: 0.2, chorus: 0, delay: 0, reverb: 0.02, low: 0.14, lowFreq: 110, mid: -0.06, midFreq: 820, high: -0.12, highFreq: 3200, compThreshold: 0.4, compRatio: 0.72, compAttack: 0.03, compRelease: 0.22, master: 0.34 },
    },
  },
  {
    id: "epiano",
    name: "E Piano",
    summary: "Brighter than the Rhodes preset, with more attack bite and top-end shimmer for a modern electric piano sound.",
    state: {
      oscillators: [
        { label: "OSC 1", wave: "triangle", transpose: 0, fine: 0, level: 0.5, pan: -0.08, filterRoute: "1", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.3, phase: 0.06, phaseRandom: 0.03, spectralMorph: 0.56, waveMorph: 0.16 },
        { label: "OSC 2", wave: "square", transpose: 12, fine: 5, level: 0.2, pan: 0.1, filterRoute: "1+2", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.3, phase: 0.16, phaseRandom: 0.03, spectralMorph: 0.48, waveMorph: 0.44 },
        { label: "OSC 3", wave: "sine", transpose: 0, fine: -2, level: 0.14, pan: 0, filterRoute: "2", unisonVoices: 1, unisonDetune: 0.01, unisonPower: 0.2, phase: 0.03, phaseRandom: 0.02, spectralMorph: 0.32, waveMorph: 0.08 },
      ],
      filters: [
        { label: "Filter 1", type: "lowpass", cutoff: 4600, res: 1.7, drive: 1.12, mix: 0.8, keyTrack: 0.5 },
        { label: "Filter 2", type: "bandpass", cutoff: 2400, res: 3.4, drive: 1.06, mix: 0.24, keyTrack: 0.32 },
      ],
      envelopes: [
        { label: "ENV 1", target: "Amp", delay: 0, hold: 0, attack: 0.012, decay: 0.62, sustain: 0.28, release: 0.88, amount: 1, targets: ["amp"] },
        { label: "ENV 2", target: "Filter 1", delay: 0, hold: 0, attack: 0.006, decay: 0.28, sustain: 0.12, release: 0.54, amount: 0.54, targets: ["filter1Cutoff", "osc2Level"] },
        { label: "ENV 3", target: "Filter 2", delay: 0, hold: 0, attack: 0.004, decay: 0.22, sustain: 0.06, release: 0.42, amount: 0.26, targets: ["filter2Cutoff"] },
      ],
      lfos: [
        { label: "LFO 1", target: "Pan", mode: "sine", freq: 0.24, smooth: 0.4, delay: 0.04, stereo: 0.5, targets: ["pan"] },
        { label: "LFO 2", target: "Filter 1", mode: "triangle", freq: 0.22, smooth: 0.28, delay: 0.12, stereo: 0.08, targets: ["filter1Cutoff"] },
        { label: "LFO 3", target: "Filter 2", mode: "sine", freq: 0.14, smooth: 0.24, delay: 0.1, stereo: 0.08, targets: ["filter2Cutoff"] },
        { label: "LFO 4", target: "Tremolo", mode: "sine", freq: 5.2, smooth: 0.16, delay: 0.1, stereo: 0.14, targets: ["amp"] },
      ],
      fx: { drive: 0.1, chorus: 0.22, delay: 0.06, reverb: 0.2, low: -0.02, lowFreq: 210, mid: 0.04, midFreq: 1750, high: 0.09, highFreq: 5400, compThreshold: 0.56, compRatio: 0.32, compAttack: 0.18, compRelease: 0.4, master: 0.32 },
    },
  },
];

const DEFAULT_FILTER_TEMPLATE = {
  type: "lowpass",
  cutoff: 2800,
  res: 2.8,
  drive: 1.08,
  mix: 0.7,
  keyTrack: 0.42,
};

const DEFAULT_ENVELOPE_TEMPLATE = {
  delay: 0,
  hold: 0,
  attack: 0.001,
  attackCurveX: 0.42,
  attackCurveY: 0.78,
  decay: 0.01,
  decayCurveX: 0.52,
  decayCurveY: 0.34,
  sustain: 0,
  release: 0,
  releaseCurveX: 0.48,
  releaseCurveY: 0.3,
  amount: 0,
};

const DEFAULT_LFO_TEMPLATE = {
  mode: "sine",
  freq: 0.05,
  smooth: 0,
  delay: 0,
  stereo: 0,
  visualCurveX: 0.5,
  visualCurveY: 0.35,
};

const state = cloneState(defaultState);

const NOTE_NAMES = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
const SCALE_MODES = {
  major: [0, 2, 4, 5, 7, 9, 11],
  minor: [0, 2, 3, 5, 7, 8, 10],
  dorian: [0, 2, 3, 5, 7, 9, 10],
  mixolydian: [0, 2, 4, 5, 7, 9, 10],
};
const ROMAN_NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];
const PERFORMANCE_DEGREES = 8;

const moduleDefs = {
  oscillators: [
    { key: "wave", label: "Wave", type: "select", options: ["sawtooth", "square", "triangle", "sine"] },
    { key: "transpose", label: "Transpose", type: "range", min: -24, max: 24, step: 1, format: "st" },
    { key: "fine", label: "Fine", type: "range", min: -50, max: 50, step: 1, format: "cents" },
    { key: "level", label: "Level", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "pan", label: "Pan", type: "range", min: -1, max: 1, step: 0.01, format: "pan" },
    { key: "filterRoute", label: "Filter", type: "select", options: ["1", "2", "1+2"] },
    { key: "unisonVoices", label: "Voices", type: "range", min: 1, max: 4, step: 1, format: "int" },
    { key: "unisonDetune", label: "Detune", type: "range", min: 0, max: 0.4, step: 0.01, format: "percent" },
    { key: "unisonPower", label: "Spread", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "phase", label: "Phase", type: "range", min: 0, max: 1, step: 0.01, format: "phase" },
    { key: "phaseRandom", label: "Phase Rand", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "spectralMorph", label: "Spectral", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "waveMorph", label: "Morph", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
  ],
  filters: [
    { key: "type", label: "Type", type: "select", options: ["lowpass", "bandpass", "highpass"] },
    { key: "cutoff", label: "Cutoff", type: "range", min: 80, max: 12000, step: 1, format: "hz" },
    { key: "res", label: "Res", type: "range", min: 0.1, max: 18, step: 0.1, format: "q" },
    { key: "drive", label: "Drive", type: "range", min: 0.6, max: 2, step: 0.01, format: "times" },
    { key: "mix", label: "Mix", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "keyTrack", label: "Key Trk", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
  ],
  envelopes: [
    { key: "delay", label: "Delay", type: "range", min: 0, max: 2, step: 0.01, format: "seconds" },
    { key: "hold", label: "Hold", type: "range", min: 0, max: 2, step: 0.01, format: "seconds" },
    { key: "attack", label: "Attack", type: "range", min: 0.001, max: 2, step: 0.001, format: "seconds" },
    { key: "decay", label: "Decay", type: "range", min: 0.01, max: 3, step: 0.01, format: "seconds" },
    { key: "sustain", label: "Sustain", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "release", label: "Release", type: "range", min: 0, max: 4, step: 0.01, format: "seconds" },
    { key: "amount", label: "Amount", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
  ],
  lfos: [
    { key: "mode", label: "Mode", type: "select", options: ["sine", "triangle", "saw", "square", "random"] },
    { key: "freq", label: "Freq", type: "range", min: 0.05, max: 12, step: 0.01, format: "hzFloat" },
    { key: "smooth", label: "Smooth", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "delay", label: "Delay", type: "range", min: 0, max: 2, step: 0.01, format: "seconds" },
    { key: "stereo", label: "Stereo", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
  ],
  fx: [
    { key: "drive", label: "Drive", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "chorus", label: "Chorus", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "delay", label: "Delay", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "reverb", label: "Reverb", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "compThreshold", label: "Thresh", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "compRatio", label: "Ratio", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "compAttack", label: "Attack", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "compRelease", label: "Release", type: "range", min: 0, max: 1, step: 0.01, format: "percent" },
    { key: "master", label: "Gain", type: "range", min: 0.05, max: 0.9, step: 0.01, format: "percent" },
  ],
};

function fallbackSelect(defaultValue) {
  return { value: defaultValue, addEventListener() {} };
}

function fallbackButton() {
  return { addEventListener() {} };
}

function fallbackInput(defaultValue = "") {
  return { value: defaultValue, addEventListener() {} };
}

function fallbackContainer() {
  const node = document.createElement("div");
  return Object.assign(node, { addEventListener() {} });
}

const els = {
  audioToggle: document.getElementById("audio-toggle"),
  appGrid: document.getElementById("app-grid"),
  keyboard: document.getElementById("keyboard"),
  scaleRoot: document.getElementById("scale-root"),
  scaleRootSecondary: document.getElementById("scale-root-secondary"),
  performanceMode: document.getElementById("performance-mode") || fallbackSelect("chords"),
  performanceModeSecondary: document.getElementById("performance-mode-secondary"),
  performanceOctave: document.getElementById("performance-octave") || fallbackSelect("0"),
  performanceOctaveSecondary: document.getElementById("performance-octave-secondary"),
  scaleMode: document.getElementById("scale-mode"),
  scaleModeSecondary: document.getElementById("scale-mode-secondary"),
  performanceTitle: document.getElementById("performance-title"),
  extensionStatus: document.getElementById("extension-status"),
  strumStatus: document.getElementById("strum-status"),
  performanceLegend: document.getElementById("performance-legend"),
  handleTooltip: document.getElementById("handle-tooltip"),
  midiToggle: document.getElementById("midi-toggle"),
  midiStatus: document.getElementById("midi-status"),
  midiStatusSecondary: document.getElementById("midi-status-secondary"),
  wavRecordToggle: document.getElementById("wav-record-toggle"),
  wavRecordStatus: document.getElementById("wav-record-status"),
  performanceClose: document.getElementById("performance-close"),
  performanceToggle: document.getElementById("performance-toggle"),
  performanceToggleSecondary: document.getElementById("performance-toggle-secondary"),
  performanceBody: document.getElementById("performance-body"),
  presetButtons: document.getElementById("preset-buttons"),
  patchName: document.getElementById("patch-name") || fallbackInput(""),
  savePatch: document.getElementById("save-patch") || fallbackButton(),
  userPatches: document.getElementById("user-patches") || fallbackContainer(),
  presetName: document.getElementById("preset-name"),
  presetSummary: document.getElementById("preset-summary"),
  liveExplanation: document.getElementById("live-explanation"),
  oscillatorSections: document.getElementById("oscillator-sections"),
  filterSections: document.getElementById("filter-sections"),
  envelopeSections: document.getElementById("envelope-sections"),
  lfoSections: document.getElementById("lfo-sections"),
  matrixSections: document.getElementById("matrix-sections"),
  fxSection: document.getElementById("fx-section"),
};

const mirroredPerformanceControls = [
  [els.scaleRoot, els.scaleRootSecondary].filter(Boolean),
  [els.performanceMode, els.performanceModeSecondary].filter(Boolean),
  [els.performanceOctave, els.performanceOctaveSecondary].filter(Boolean),
  [els.scaleMode, els.scaleModeSecondary].filter(Boolean),
];

const performanceToggleButtons = [els.performanceToggle, els.performanceToggleSecondary].filter(Boolean);

const DEFAULT_PERFORMANCE_SETTINGS = {
  mode: "chords",
  scale: "major",
  octave: "0",
};

const MIDI_PERFORMANCE_OCTAVE_OFFSET = -12;

let hoveredEnvelopeHandle = null;

let audioContext;
let masterGain;
let dryBus;
let driveNode;
let chorusSend;
let chorusDelay;
let chorusWet;
let chorusLfo;
let chorusDepth;
let delaySend;
let delayNode;
let delayFeedback;
let delayWet;
let reverbSend;
let reverbConvolver;
let reverbWet;
let masterLowEq;
let masterMidEq;
let masterHighEq;
let masterCompressor;
let recorderNode;
let recorderMonitorGain;
let modulationFrame = null;
let activePresetId = "single-osc";
let activeKnob = null;
let activeShapeEditor = null;
let visualFrameSkip = 0;
let activeChordDegree = null;
let activeChordNotes = [];
let activeChordTimers = [];
let activeKeyDegree = null;
let activeKeyNoteId = null;
let pointerHeldChordDegree = null;
let pointerHeldKeyDegree = null;
let midiAccess = null;
let midiPitchBendSemitones = 0;
let midiModWheel = 0;
let midiSustainPedal = false;
const heldChordDegrees = new Set();
const heldKeyDegrees = new Set();
const midiHeldPerformanceDegrees = new Set();
const midiPerformanceNoteMap = new Map();
const midiHeldNotes = new Map();
const arrowModifiers = { up: false, down: false, left: false, right: false };

const activeVoices = new Map();
const voiceQueue = [];
const heldNotes = new Set();
const midiInputCleanup = new Map();
const randomLfoSeeds = new WeakMap();
const oscAnalyserBuses = [];
const USER_PATCHES_STORAGE_KEY = "synth-lab-x-user-patches";
const activeModuleTabs = {
  oscillators: 0,
  filters: 0,
  envelopes: 0,
  lfos: 0,
};

function setAppGridLocked(isLocked) {
  if (!els.appGrid) return;
  els.appGrid.classList.toggle("is-locked", isLocked);
  els.appGrid.setAttribute("aria-disabled", String(isLocked));
}

function isAppGridLocked() {
  return els.appGrid?.classList.contains("is-locked") ?? false;
}

function getUserPatches() {
  try {
    const raw = window.localStorage.getItem(USER_PATCHES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function setUserPatches(patches) {
  try {
    window.localStorage.setItem(USER_PATCHES_STORAGE_KEY, JSON.stringify(patches));
    return true;
  } catch {
    return false;
  }
}

function formatTimestamp(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function setMidiStatus(text) {
  [els.midiStatus, els.midiStatusSecondary].filter(Boolean).forEach((node) => {
    node.textContent = text;
  });
}

function updateMidiToggleButton() {
  if (!els.midiToggle) return;
  const supported = typeof navigator !== "undefined" && typeof navigator.requestMIDIAccess === "function";
  if (!supported) {
    els.midiToggle.disabled = true;
    els.midiToggle.classList.add("disabled");
    els.midiToggle.classList.remove("enabled");
    els.midiToggle.textContent = "MIDI Unsupported";
    els.midiToggle.setAttribute("aria-pressed", "false");
    return;
  }
  const connectedInputs = midiAccess ? [...midiAccess.inputs.values()].filter((input) => input.state === "connected") : [];
  const isReady = Boolean(midiAccess);
  els.midiToggle.disabled = false;
  els.midiToggle.classList.toggle("enabled", isReady);
  els.midiToggle.classList.toggle("disabled", !isReady);
  els.midiToggle.textContent = isReady
    ? connectedInputs.length > 0 ? "MIDI Ready" : "MIDI Enabled"
    : "Enable MIDI";
  els.midiToggle.setAttribute("aria-pressed", String(isReady));
}

function setWavRecordStatus(text) {
  if (els.wavRecordStatus) {
    els.wavRecordStatus.textContent = text;
  }
}

function updateWavRecordButton() {
  if (!els.wavRecordToggle) return;
  const ready = Boolean(audioContext);
  els.wavRecordToggle.disabled = false;
  els.wavRecordToggle.classList.toggle("is-recording", isRecordingWav);
  els.wavRecordToggle.textContent = isRecordingWav ? "Stop And Save WAV" : ready ? "Record WAV" : "Enable Audio First";
}

function mergeRecordedChannel(chunks, totalLength) {
  const output = new Float32Array(totalLength);
  let offset = 0;
  chunks.forEach((chunk) => {
    output.set(chunk, offset);
    offset += chunk.length;
  });
  return output;
}

function encodeWavFile(leftChannel, rightChannel, sampleRate) {
  const frameCount = Math.min(leftChannel.length, rightChannel.length);
  const bytesPerSample = 2;
  const numChannels = 2;
  const blockAlign = numChannels * bytesPerSample;
  const buffer = new ArrayBuffer(44 + frameCount * blockAlign);
  const view = new DataView(buffer);
  const writeString = (offset, text) => {
    for (let i = 0; i < text.length; i += 1) {
      view.setUint8(offset + i, text.charCodeAt(i));
    }
  };

  writeString(0, "RIFF");
  view.setUint32(4, 36 + frameCount * blockAlign, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeString(36, "data");
  view.setUint32(40, frameCount * blockAlign, true);

  let offset = 44;
  for (let frame = 0; frame < frameCount; frame += 1) {
    const left = Math.max(-1, Math.min(1, leftChannel[frame]));
    const right = Math.max(-1, Math.min(1, rightChannel[frame]));
    view.setInt16(offset, left < 0 ? left * 0x8000 : left * 0x7fff, true);
    view.setInt16(offset + 2, right < 0 ? right * 0x8000 : right * 0x7fff, true);
    offset += blockAlign;
  }
  return new Blob([buffer], { type: "audio/wav" });
}

function downloadRecordedWav() {
  if (!audioContext || wavRecordLength === 0) {
    setWavRecordStatus("No audio captured yet.");
    return;
  }
  const left = mergeRecordedChannel(wavRecordBuffersLeft, wavRecordLength);
  const right = mergeRecordedChannel(wavRecordBuffersRight, wavRecordLength);
  const wavBlob = encodeWavFile(left, right, audioContext.sampleRate);
  const url = URL.createObjectURL(wavBlob);
  const anchor = document.createElement("a");
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  anchor.href = url;
  anchor.download = `signal-by-moe-${stamp}.wav`;
  anchor.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  setWavRecordStatus(`Saved WAV (${(wavRecordLength / audioContext.sampleRate).toFixed(2)}s).`);
}

function startWavRecording() {
  initAudio();
  if (audioContext?.state === "suspended") {
    audioContext.resume();
  }
  wavRecordBuffersLeft = [];
  wavRecordBuffersRight = [];
  wavRecordLength = 0;
  isRecordingWav = true;
  updateWavRecordButton();
  setWavRecordStatus("Recording master output...");
}

function stopWavRecording() {
  if (!isRecordingWav) return;
  isRecordingWav = false;
  updateWavRecordButton();
  downloadRecordedWav();
}

function hasConnectedMidiInput() {
  return Boolean(midiAccess && [...midiAccess.inputs.values()].some((input) => input.state === "connected"));
}

function syncPerformanceOctaveAvailability() {
  const midiConnected = hasConnectedMidiInput();
  [
    els.scaleRoot,
    els.scaleRootSecondary,
    els.scaleMode,
    els.scaleModeSecondary,
    els.performanceOctave,
    els.performanceOctaveSecondary,
  ].filter(Boolean).forEach((select) => {
    select.disabled = midiConnected;
  });
  document.querySelectorAll(".performance-field").forEach((field) => {
    const select = field.querySelector("select");
    const keepVisible = select === els.performanceMode || select === els.performanceModeSecondary;
    field.classList.toggle("is-hidden", midiConnected && !keepVisible);
  });

  if (els.extensionStatus) {
    els.extensionStatus.classList.toggle("is-hidden", midiConnected);
  }

  if (els.strumStatus) {
    els.strumStatus.classList.toggle("is-hidden", midiConnected);
  }

  if (els.performanceLegend) {
    els.performanceLegend.classList.toggle("is-hidden", midiConnected);
  }
}

function renderUserPatches() {
  els.userPatches.innerHTML = "";
  const patches = getUserPatches();
  if (patches.length === 0) {
    const empty = document.createElement("p");
    empty.className = "panel-note";
    empty.textContent = "No saved patches yet.";
    els.userPatches.appendChild(empty);
    return;
  }

  patches.forEach((patch) => {
    const row = document.createElement("div");
    row.className = "saved-patch";

    const meta = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = patch.name;
    const detail = document.createElement("small");
    detail.textContent = `Saved ${formatTimestamp(patch.updatedAt)}`;
    meta.append(title, detail);

    const loadButton = document.createElement("button");
    loadButton.type = "button";
    loadButton.dataset.userPatchLoad = patch.id;
    loadButton.textContent = "Load";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.userPatchDelete = patch.id;
    deleteButton.textContent = "Delete";

    row.append(meta, loadButton, deleteButton);
    els.userPatches.appendChild(row);
  });
}

function applyUserPatch(patch) {
  const next = normalizeStateTree(cloneState(patch.state));
  activeShapeEditor = null;
  endKnobInteraction();
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, next);
  activePresetId = "";
  renderControls();
  redrawAllVisuals();
  renderPerformancePads();
  els.presetName.textContent = patch.name;
  els.presetSummary.textContent = patch.summary || "Saved user patch.";
  els.liveExplanation.textContent = `Loaded saved patch "${patch.name}".`;
  syncPresetButtons();
  syncEffects();
  rebuildHeldVoices();
}

function saveCurrentPatch() {
  const rawName = String(els.patchName.value || "").trim();
  const name = rawName || `Patch ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`;
  const patches = getUserPatches();
  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || `patch-${Date.now()}`;
  const existingIndex = patches.findIndex((patch) => patch.id === id);
  const entry = {
    id,
    name,
    summary: `User patch saved from ${els.presetName.textContent || "current state"}.`,
    updatedAt: new Date().toISOString(),
    state: cloneState(state),
  };
  if (existingIndex >= 0) {
    patches[existingIndex] = entry;
  } else {
    patches.unshift(entry);
  }
  if (!setUserPatches(patches)) {
    els.liveExplanation.textContent = "Patch save failed. Browser storage is unavailable.";
    return;
  }
  els.patchName.value = name;
  renderUserPatches();
  els.liveExplanation.textContent = `Saved patch "${name}".`;
}

function deleteUserPatch(id) {
  const patches = getUserPatches().filter((patch) => patch.id !== id);
  if (!setUserPatches(patches)) {
    els.liveExplanation.textContent = "Patch delete failed. Browser storage is unavailable.";
    return;
  }
  renderUserPatches();
  els.liveExplanation.textContent = "Saved patch deleted.";
}
const oscAnalysers = [];
const oscAnalyserData = [];
const oscWaveformData = [];
let filter1Analyser;
let filter2Analyser;
let masterAnalyser;
let filter1AnalyserData;
let filter2AnalyserData;
let masterAnalyserData;
let isRecordingWav = false;
let wavRecordBuffersLeft = [];
let wavRecordBuffersRight = [];
let wavRecordLength = 0;

function cloneState(source) {
  return JSON.parse(JSON.stringify(source));
}

function normalizeModRoutes(modules) {
  modules.forEach((module) => {
    if (!module.routes) {
      module.routes = (module.targets || []).map((target) => ({ target, depth: DEFAULT_ROUTE_DEPTH }));
    }
    module.routes = module.routes.map((route) =>
      typeof route === "string" ? { target: route, depth: DEFAULT_ROUTE_DEPTH } : { target: route.target, depth: route.depth ?? DEFAULT_ROUTE_DEPTH }
    );
    module.targets = module.routes.map((route) => route.target);
  });
}

function normalizeStateTree(tree) {
  tree.oscillators.forEach((osc) => {
    if (typeof osc.enabled !== "boolean") osc.enabled = true;
  });
  tree.envelopes.forEach((env) => {
    if (typeof env.delay !== "number") env.delay = 0;
    if (typeof env.hold !== "number") env.hold = 0;
    if (typeof env.attackCurveX !== "number") env.attackCurveX = DEFAULT_ENVELOPE_TEMPLATE.attackCurveX;
    if (typeof env.attackCurveY !== "number") env.attackCurveY = DEFAULT_ENVELOPE_TEMPLATE.attackCurveY;
    if (typeof env.decayCurveX !== "number") env.decayCurveX = DEFAULT_ENVELOPE_TEMPLATE.decayCurveX;
    if (typeof env.decayCurveY !== "number") env.decayCurveY = DEFAULT_ENVELOPE_TEMPLATE.decayCurveY;
    if (typeof env.releaseCurveX !== "number") env.releaseCurveX = DEFAULT_ENVELOPE_TEMPLATE.releaseCurveX;
    if (typeof env.releaseCurveY !== "number") env.releaseCurveY = DEFAULT_ENVELOPE_TEMPLATE.releaseCurveY;
  });
  normalizeModRoutes(tree.envelopes);
  normalizeModRoutes(tree.lfos);
  tree.lfos.forEach((lfo) => {
    if (typeof lfo.visualCurveX !== "number") lfo.visualCurveX = DEFAULT_LFO_TEMPLATE.visualCurveX;
    if (typeof lfo.visualCurveY !== "number") lfo.visualCurveY = DEFAULT_LFO_TEMPLATE.visualCurveY;
  });
  tree.fx = {
    ...cloneState(defaultState.fx),
    ...(tree.fx || {}),
  };
  return tree;
}

function pathToId(path) {
  return path.replace(/\./g, "-");
}

function getByPath(root, path) {
  return path.split(".").reduce((acc, key) => acc[key], root);
}

function setByPath(root, path, value) {
  const parts = path.split(".");
  const last = parts.pop();
  const target = parts.reduce((acc, key) => acc[key], root);
  target[last] = value;
}

function formatValue(value, format) {
  if (format === "percent") return `${Math.round(Number(value) * 100)}%`;
  if (format === "cents") return `${Math.round(Number(value))} cents`;
  if (format === "st") return `${Math.round(Number(value))} st`;
  if (format === "hz") return `${Math.round(Number(value))} Hz`;
  if (format === "hzFloat") return `${Number(value).toFixed(2)} Hz`;
  if (format === "q") return `${Number(value).toFixed(1)} Q`;
  if (format === "times") return `${Number(value).toFixed(2)}x`;
  if (format === "seconds") return `${Number(value).toFixed(2)} s`;
  if (format === "pan") {
    const num = Number(value);
    if (Math.abs(num) < 0.01) return "Center";
    return num < 0 ? `${Math.round(Math.abs(num) * 100)}% L` : `${Math.round(num * 100)}% R`;
  }
  if (format === "phase") return `${Math.round(Number(value) * 360)} deg`;
  if (format === "int") return `${Math.round(Number(value))}`;
  return String(value);
}

function normalizeRangeValue(input) {
  const min = Number(input.min);
  const max = Number(input.max);
  const value = Number(input.value);
  return (value - min) / (max - min);
}

function setKnobVisual(input) {
  const shell = document.querySelector(`.knob-shell[data-input-id="${input.id}"]`);
  if (!shell) return;
  const normalized = normalizeRangeValue(input);
  shell.style.setProperty("--turn", `${-135 + normalized * 270}deg`);
  shell.style.setProperty("--fill", `${normalized}`);
}

function updateControlOutput(path) {
  const inputId = pathToId(path);
  const node = document.querySelector(`[data-output-for="${inputId}"]`);
  const input = document.getElementById(inputId);
  if (!node || !input) return;
  const value = getByPath(state, path);
  input.value = String(value);
  node.textContent = formatValue(value, input.dataset.format);
  if (input.type === "range") {
    setKnobVisual(input);
  }
}

function getModSourcesForPath(path) {
  const target = controlPathToModTarget(path);
  if (!target) return [];
  const sources = [];
  state.envelopes.forEach((module, index) => {
    module.routes.forEach((route) => {
      if (route.target === target) sources.push({ kind: "env", label: `E${index + 1}`, depth: route.depth, path: `envelopes.${index}.routes` });
    });
  });
  state.lfos.forEach((module, index) => {
    module.routes.forEach((route) => {
      if (route.target === target) sources.push({ kind: "lfo", label: `L${index + 1}`, depth: route.depth, path: `lfos.${index}.routes` });
    });
  });
  return sources;
}

function controlPathToModTarget(path) {
  if (/^oscillators\.0\.level$/.test(path)) return "osc1Level";
  if (/^oscillators\.1\.level$/.test(path)) return "osc2Level";
  if (/^oscillators\.2\.level$/.test(path)) return "osc3Level";
  if (/^oscillators\.\d+\.pan$/.test(path)) return "pan";
  if (/^filters\.0\.cutoff$/.test(path)) return "filter1Cutoff";
  if (/^filters\.1\.cutoff$/.test(path)) return "filter2Cutoff";
  if (/^envelopes\.0\.amount$/.test(path)) return "amp";
  return null;
}

function morphWave(baseWave, morphAmount) {
  const order = ["sine", "triangle", "square", "sawtooth"];
  const index = order.indexOf(baseWave);
  return order[Math.min(order.length - 1, index + Math.ceil(morphAmount * 2))];
}

function labelizeWave(wave) {
  return { sine: "sine", triangle: "triangle", square: "square", sawtooth: "saw" }[wave];
}

function explanationFor(path, value) {
  if (path.includes("oscillators")) {
    const index = Number(path.split(".")[1]) + 1;
    if (path.endsWith("filterRoute")) return `OSC ${index} is rerouted. Hold a chord and listen to which filter lane now shapes that layer.`;
    if (path.endsWith("wave")) return `OSC ${index} is now ${labelizeWave(value)}. That changes the overtone source before any filtering.`;
    if (path.endsWith("spectralMorph")) return `OSC ${index} spectral morph shifts the harmonic tilt. The spectrum display above the controls updates to show that change.`;
    if (path.endsWith("waveMorph")) return `OSC ${index} wave morph blends toward a second waveform, altering the harmonic recipe instead of simple brightness.`;
    return `OSC ${index} changed. Use the spectrum display and mute the other oscillators to study it in isolation.`;
  }
  if (path.includes("filters")) {
    const index = Number(path.split(".")[1]) + 1;
    return `Filter ${index} changed. Hold a chord and compare how that lane responds relative to the other filter.`;
  }
  if (path.includes("envelopes")) {
    const index = Number(path.split(".")[1]) + 1;
    return `ENV ${index} changed. Its curve display updates immediately, and any assigned targets will follow that shape.`;
  }
  if (path.includes("lfos")) {
    const index = Number(path.split(".")[1]) + 1;
    return `LFO ${index} changed. Its waveform display updates, and every selected target receives that motion.`;
  }
  return `Global effects changed. Re-check the patch dry if you want to isolate synthesis from ambience.`;
}

function createControl(path, def, value, options = {}) {
  const { showLabel = true } = options;
  const label = document.createElement("label");
  label.className = def.type === "range" ? "control-card knob-card" : "control-card select-card";
  const modTarget = controlPathToModTarget(path);

  const modSources = getModSourcesForPath(path);
  if (showLabel) {
    const title = document.createElement("span");
    title.textContent = def.label;
    if (modSources.length > 0) {
      const titleWrap = document.createElement("div");
      titleWrap.className = "control-heading";
      const badges = document.createElement("div");
      badges.className = "mod-badges";
      modSources.forEach((source) => {
        const badge = document.createElement("button");
        badge.type = "button";
        badge.className = `mod-badge ${source.kind}`;
        badge.textContent = source.label;
        badge.title = `${source.label} -> ${Math.round(source.depth * 100)}%`;
        badge.dataset.jumpSourcePath = source.path;
        badge.dataset.jumpTarget = modTarget;
        badges.appendChild(badge);
      });
      titleWrap.append(title, badges);
      label.appendChild(titleWrap);
    } else {
      label.appendChild(title);
    }
  } else {
    const titleWrap = document.createElement("div");
    titleWrap.className = "control-heading control-heading-placeholder";
    const spacer = document.createElement("span");
    spacer.className = "control-label-placeholder";
    spacer.textContent = def.label;
    titleWrap.appendChild(spacer);
    if (modSources.length > 0) {
      const badges = document.createElement("div");
      badges.className = "mod-badges";
      modSources.forEach((source) => {
        const badge = document.createElement("button");
        badge.type = "button";
        badge.className = `mod-badge ${source.kind}`;
        badge.textContent = source.label;
        badge.title = `${source.label} -> ${Math.round(source.depth * 100)}%`;
        badge.dataset.jumpSourcePath = source.path;
        badge.dataset.jumpTarget = modTarget;
        badges.appendChild(badge);
      });
      titleWrap.appendChild(badges);
    }
    label.appendChild(titleWrap);
  }

  if (def.type === "select") {
    const select = document.createElement("select");
    select.id = pathToId(path);
    select.dataset.path = path;
    select.dataset.format = def.format || "";
    def.options.forEach((option) => {
      const opt = document.createElement("option");
      opt.value = option;
      opt.textContent = option;
      select.appendChild(opt);
    });
    select.value = value;
    label.appendChild(select);
  } else {
    const shell = document.createElement("div");
    shell.className = "knob-shell";
    shell.tabIndex = 0;
    shell.dataset.inputId = pathToId(path);
    if (modTarget) shell.dataset.modTarget = modTarget;

    const face = document.createElement("div");
    face.className = "knob-face";
    const ring = document.createElement("div");
    ring.className = "knob-ring";
    const indicator = document.createElement("div");
    indicator.className = "knob-indicator";
    face.append(ring, indicator);

    if (modSources.length > 0) {
      const overlay = document.createElement("div");
      overlay.className = "mod-overlay";
      modSources.forEach((source, index) => {
        const arc = document.createElement("div");
        arc.className = `mod-arc ${source.kind}`;
        arc.style.setProperty("--arc-index", String(index));
        arc.style.setProperty("--arc-depth", String(source.depth));
        overlay.appendChild(arc);
      });
      face.appendChild(overlay);
    }
    shell.appendChild(face);
    label.appendChild(shell);

    const input = document.createElement("input");
    input.type = "range";
    input.className = "visually-hidden-range";
    input.id = pathToId(path);
    input.dataset.path = path;
    input.dataset.format = def.format || "";
    input.min = def.min;
    input.max = def.max;
    input.step = def.step;
    input.value = value;
    label.appendChild(input);
  }

  const output = document.createElement("strong");
  output.className = "value-readout";
  output.dataset.outputFor = pathToId(path);
  output.dataset.scrubInput = pathToId(path);
  output.textContent = formatValue(value, def.format);
  label.appendChild(output);

  return label;
}

function createVisual(kind, index) {
  const wrap = document.createElement("div");
  wrap.className = "module-visual";
  const canvas = document.createElement("canvas");
  canvas.width = 480;
  canvas.height = 120;
  canvas.dataset.visualKind = kind;
  canvas.dataset.visualIndex = String(index);
  if (kind === "envelope" || kind === "filter" || kind === "master") {
    canvas.classList.add("editable");
  }
  wrap.appendChild(canvas);
  return wrap;
}

function getCanvasMetrics(canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    width: rect.width || canvas.width || 480,
    height: rect.height || canvas.height || 120,
  };
}

function syncCanvasResolution(canvas) {
  const { width, height } = getCanvasMetrics(canvas);
  const dpr = window.devicePixelRatio || 1;
  const nextWidth = Math.max(1, Math.round(width * dpr));
  const nextHeight = Math.max(1, Math.round(height * dpr));
  if (canvas.width !== nextWidth || canvas.height !== nextHeight) {
    canvas.width = nextWidth;
    canvas.height = nextHeight;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, width, height };
}

function canvasPointFromClient(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    rect,
    x: clamp(clientX - rect.left, 0, rect.width),
    y: clamp(clientY - rect.top, 0, rect.height),
  };
}

function getEnvelopeGeometry(canvas, env) {
  const { width, height } = getCanvasMetrics(canvas);
  const left = 8;
  const right = width - 8;
  const bottom = height - 4;
  const top = 8;
  const usableWidth = right - left;
  // Sustain duration is note-length dependent, so keep a stable lane in the editor
  // instead of tying the visible width to the sustain level.
  const sustainWidth = Math.max(28, usableWidth * 0.16);
  const timedWidth = Math.max(usableWidth - sustainWidth, 1);
  const preReleaseDuration = Math.max(env.delay + env.attack + env.hold + env.decay, 0.001);
  const timedDuration = Math.max(preReleaseDuration + env.release, 0.001);
  const timeScale = timedWidth / timedDuration;
  const delayX = left + env.delay * timeScale;
  const attackX = delayX + env.attack * timeScale;
  const holdX = attackX + env.hold * timeScale;
  const decayX = holdX + env.decay * timeScale;
  const sustainX = decayX + sustainWidth;
  const sustainY = bottom - env.sustain * (bottom - top);
  const endX = Math.min(right, sustainX + env.release * timeScale);
  const solveQuadraticControl = (start, point, end, t) => {
    const clampedT = clamp(t, 0.12, 0.88);
    const denominator = Math.max(2 * (1 - clampedT) * clampedT, 0.001);
    return {
      x: (point.x - ((1 - clampedT) ** 2) * start.x - (clampedT ** 2) * end.x) / denominator,
      y: (point.y - ((1 - clampedT) ** 2) * start.y - (clampedT ** 2) * end.y) / denominator,
    };
  };
  const attackCurveT = clamp(env.attackCurveX, 0.12, 0.88);
  const attackCurvePoint = {
    x: delayX + (attackX - delayX) * attackCurveT,
    y: clamp(bottom + (top - bottom) * clamp(env.attackCurveY, 0, 1), top, bottom),
  };
  const attackControl = solveQuadraticControl(
    { x: delayX, y: bottom },
    attackCurvePoint,
    { x: attackX, y: top },
    attackCurveT,
  );
  const decayCurveT = clamp(env.decayCurveX, 0.12, 0.88);
  const decayCurvePoint = {
    x: holdX + (decayX - holdX) * decayCurveT,
    y: clamp(top + (sustainY - top) * clamp(env.decayCurveY, 0, 1), top, bottom),
  };
  const decayControl = solveQuadraticControl(
    { x: holdX, y: top },
    decayCurvePoint,
    { x: decayX, y: sustainY },
    decayCurveT,
  );
  const releaseCurveT = clamp(env.releaseCurveX, 0.12, 0.88);
  const releaseCurvePoint = {
    x: sustainX + (endX - sustainX) * releaseCurveT,
    y: clamp(sustainY + (bottom - sustainY) * clamp(env.releaseCurveY, 0, 1), top, bottom),
  };
  const releaseControl = solveQuadraticControl(
    { x: sustainX, y: sustainY },
    releaseCurvePoint,
    { x: endX, y: bottom },
    releaseCurveT,
  );
  return {
    width,
    height,
    left,
    right,
    top,
    bottom,
    delayX,
    attackX,
    holdX,
    decayX,
    sustainX,
    sustainY,
    endX,
    attackCurvePointX: attackCurvePoint.x,
    attackCurvePointY: attackCurvePoint.y,
    attackControlX: attackControl.x,
    attackControlY: attackControl.y,
    decayCurvePointX: decayCurvePoint.x,
    decayCurvePointY: decayCurvePoint.y,
    decayControlX: decayControl.x,
    decayControlY: decayControl.y,
    releaseCurvePointX: releaseCurvePoint.x,
    releaseCurvePointY: releaseCurvePoint.y,
    releaseControlX: releaseControl.x,
    releaseControlY: releaseControl.y,
    timedWidth,
    preReleaseDuration,
    sustainWidth,
    timeScale,
  };
}

function getEnvelopeHandles(canvas, env) {
  const geometry = getEnvelopeGeometry(canvas, env);
  return [
    { mode: "delay", x: geometry.delayX, y: geometry.bottom },
    { mode: "attackCurve", x: geometry.attackCurvePointX, y: geometry.attackCurvePointY },
    { mode: "attack", x: geometry.attackX, y: geometry.top },
    { mode: "hold", x: geometry.holdX, y: geometry.top },
    { mode: "decayCurve", x: geometry.decayCurvePointX, y: geometry.decayCurvePointY },
    { mode: "decay", x: geometry.decayX, y: geometry.sustainY },
    { mode: "releaseCurve", x: geometry.releaseCurvePointX, y: geometry.releaseCurvePointY },
    { mode: "release", x: geometry.endX, y: geometry.bottom },
  ];
}

function getEnvelopeHandleTooltip(mode, env) {
  const formatSeconds = (value) => `${value.toFixed(2)}s`;
  const releaseStart = env.delay + env.attack + env.hold + env.decay;
  const labels = {
    delay: `Delay: ${formatSeconds(env.delay)}`,
    attackCurve: "Attack Curve: shape the rise.",
    attack: `Attack: ${formatSeconds(env.attack)}`,
    hold: `Hold: ${formatSeconds(env.hold)}`,
    decayCurve: "Decay Curve: shape the fall into sustain.",
    decay: `Decay: ${formatSeconds(env.decay)} / Sustain: ${Math.round(env.sustain * 100)}%`,
    releaseCurve: "Release Curve: shape the release bend.",
    release: `Release starts at ${formatSeconds(releaseStart)} / Length ${formatSeconds(env.release)}`,
  };
  return labels[mode] || "";
}

function hideHandleTooltip() {
  const hadHover = Boolean(hoveredEnvelopeHandle);
  hoveredEnvelopeHandle = null;
  if (els.handleTooltip) {
    els.handleTooltip.classList.remove("is-visible");
    els.handleTooltip.setAttribute("aria-hidden", "true");
  }
  if (hadHover) redrawAllVisuals();
}

function showHandleTooltip(text, clientX, clientY) {
  if (!els.handleTooltip || !text) {
    hideHandleTooltip();
    return;
  }
  els.handleTooltip.textContent = text;
  els.handleTooltip.style.left = `${clientX}px`;
  els.handleTooltip.style.top = `${clientY}px`;
  els.handleTooltip.classList.add("is-visible");
  els.handleTooltip.setAttribute("aria-hidden", "false");
}

function updateEnvelopeHandleTooltip(canvas, clientX, clientY) {
  if (!canvas || canvas.dataset.visualKind !== "envelope") {
    hideHandleTooltip();
    return;
  }
  const index = Number(canvas.dataset.visualIndex);
  const env = state.envelopes[index];
  const { x, y } = canvasPointFromClient(canvas, clientX, clientY);
  const handles = getEnvelopeHandles(canvas, env);
  const nearest = handles.reduce((best, handle) => (
    !best || Math.hypot(handle.x - x, handle.y - y) < Math.hypot(best.x - x, best.y - y) ? handle : best
  ), null);
  if (!nearest || Math.hypot(nearest.x - x, nearest.y - y) > 24) {
    hideHandleTooltip();
    return;
  }
  const nextHover = {
    index,
    mode: nearest.mode,
    x: nearest.x,
    y: nearest.y,
    text: getEnvelopeHandleTooltip(nearest.mode, env),
  };
  const changed = !hoveredEnvelopeHandle
    || hoveredEnvelopeHandle.index !== nextHover.index
    || hoveredEnvelopeHandle.mode !== nextHover.mode
    || Math.abs(hoveredEnvelopeHandle.x - nextHover.x) > 0.5
    || Math.abs(hoveredEnvelopeHandle.y - nextHover.y) > 0.5;
  hoveredEnvelopeHandle = nextHover;
  if (els.handleTooltip) {
    els.handleTooltip.classList.remove("is-visible");
    els.handleTooltip.setAttribute("aria-hidden", "true");
  }
  if (changed) redrawAllVisuals();
}

function getFilterHandle(canvas, filter) {
  const { width, height } = getCanvasMetrics(canvas);
  const baseY = height - 4;
  const topY = 8;
  const cutoffNorm = Math.log10(filter.cutoff / 80) / Math.log10(12000 / 80);
  const x = cutoffNorm * width;
  const resNorm = clamp((filter.res - 0.1) / 17.9, 0, 1);
  const y = baseY - resNorm * (baseY - topY);
  return { x, y };
}

function getLfoVisualHandle(canvas, lfo) {
  const { width, height } = getCanvasMetrics(canvas);
  const left = 8;
  const right = width - 8;
  const top = 8;
  const bottom = height - 4;
  return {
    x: left + (right - left) * clamp(lfo.visualCurveX, 0.12, 0.88),
    y: top + (bottom - top) * clamp(lfo.visualCurveY, 0, 1),
  };
}

function masterEqFreqToX(freq, left, right) {
  const minFreq = 80;
  const maxFreq = 12000;
  const norm = Math.log10(clamp(freq, minFreq, maxFreq) / minFreq) / Math.log10(maxFreq / minFreq);
  return left + norm * (right - left);
}

function masterEqXToFreq(x, left, right) {
  const minFreq = 80;
  const maxFreq = 12000;
  const norm = clamp((x - left) / Math.max(right - left, 1), 0, 1);
  return minFreq * Math.pow(maxFreq / minFreq, norm);
}

function getMasterEqHandles(canvas) {
  const { width, height } = getCanvasMetrics(canvas);
  const left = 14;
  const right = width - 14;
  const top = 10;
  const bottom = height - 8;
  const centerY = height * 0.5;
  const amplitude = height * 0.28;
  const positions = [
    { mode: "low", key: "low", freqKey: "lowFreq" },
    { mode: "mid", key: "mid", freqKey: "midFreq" },
    { mode: "high", key: "high", freqKey: "highFreq" },
  ];
  return positions.map((band) => ({
    ...band,
    x: masterEqFreqToX(state.fx[band.freqKey], left, right),
    y: clamp(centerY - state.fx[band.key] * amplitude, top, bottom),
    left,
    right,
    top,
    bottom,
    centerY,
    amplitude,
  }));
}

function sampleMasterEqCurve(width, x) {
  const left = 14;
  const right = width - 14;
  const anchors = [
    { x: 0, value: 0 },
    { x: masterEqFreqToX(state.fx.lowFreq, left, right), value: state.fx.low },
    { x: masterEqFreqToX(state.fx.midFreq, left, right), value: state.fx.mid },
    { x: masterEqFreqToX(state.fx.highFreq, left, right), value: state.fx.high },
    { x: width, value: 0 },
  ];

  for (let index = 0; index < anchors.length - 1; index += 1) {
    const start = anchors[index];
    const end = anchors[index + 1];
    if (x <= end.x) {
      const span = Math.max(end.x - start.x, 1);
      const progress = clamp((x - start.x) / span, 0, 1);
      return start.value + (end.value - start.value) * easeInOutSine(progress);
    }
  }

  return 0;
}

function updateMasterEqReadout() {
  const readout = document.getElementById("master-eq-readout");
  if (!readout) return;
  readout.textContent = `Master ${formatValue(state.fx.master, "percent")}  |  Low ${formatValue(state.fx.low, "percent")} @ ${Math.round(state.fx.lowFreq)} Hz  |  Mid ${formatValue(state.fx.mid, "percent")} @ ${Math.round(state.fx.midFreq)} Hz  |  High ${formatValue(state.fx.high, "percent")} @ ${Math.round(state.fx.highFreq)} Hz`;
}

function sampleFilterGainShape(filter, norm) {
  const cutoffNorm = Math.log10(filter.cutoff / 80) / Math.log10(12000 / 80);
  const resNorm = clamp((filter.res - 0.1) / 17.9, 0, 1);
  const leftSpan = Math.max(cutoffNorm, 0.001);
  const rightSpan = Math.max(1 - cutoffNorm, 0.001);

  if (filter.type === "lowpass") {
    if (norm <= cutoffNorm) {
      const progress = clamp(norm / leftSpan, 0, 1);
      return 1 - (1 - resNorm) * easeInOutSine(progress);
    }
    const progress = clamp((norm - cutoffNorm) / rightSpan, 0, 1);
    return resNorm * (1 - easeInOutSine(progress));
  }

  if (filter.type === "highpass") {
    if (norm <= cutoffNorm) {
      const progress = clamp(norm / leftSpan, 0, 1);
      return resNorm * easeInOutSine(progress);
    }
    const progress = clamp((norm - cutoffNorm) / rightSpan, 0, 1);
    return resNorm + (1 - resNorm) * easeInOutSine(progress);
  }

  const spread = Math.max(0.08, 0.5 - resNorm * 0.38);
  const distance = clamp(Math.abs(norm - cutoffNorm) / spread, 0, 1);
  return resNorm * (1 - easeInOutSine(distance));
}

function easeOutCubic(value) {
  const t = clamp(value, 0, 1);
  return 1 - Math.pow(1 - t, 3);
}

function easeInOutSine(value) {
  const t = clamp(value, 0, 1);
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function waveSample(type, phase) {
  if (type === "sine") return Math.sin(phase);
  if (type === "triangle") return (2 / Math.PI) * Math.asin(Math.sin(phase));
  if (type === "square") return Math.sign(Math.sin(phase));
  return 2 * ((phase / (Math.PI * 2)) % 1) - 1;
}

function drawActiveAreaOverlay(ctx, width, height, drawAreaPath) {
  if (!audioContext || (activeVoices.size === 0 && heldNotes.size === 0)) return;
  const progress = (audioContext.currentTime * 0.45) % 1;
  const fillX = width * progress;
  ctx.save();
  drawAreaPath();
  ctx.clip();
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(0, 0, fillX, height);
  const edgeWidth = Math.max(28, width * 0.08);
  const gradient = ctx.createLinearGradient(fillX - edgeWidth, 0, fillX + edgeWidth, 0);
  gradient.addColorStop(0, "rgba(0,0,0,0)");
  gradient.addColorStop(0.45, "rgba(0,0,0,0.08)");
  gradient.addColorStop(0.5, "rgba(0,0,0,0.28)");
  gradient.addColorStop(0.55, "rgba(0,0,0,0.08)");
  gradient.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(Math.max(0, fillX - edgeWidth), 0, edgeWidth * 2, height);
  ctx.restore();
}

function createTargetAssignments(basePath, targets) {
  const wrap = document.createElement("div");
  wrap.className = "target-wrap";
  const label = document.createElement("p");
  label.className = "target-label";
  label.textContent = "Assignments";
  wrap.appendChild(label);

  const chips = document.createElement("div");
  chips.className = "target-chips";
  MOD_TARGETS.forEach((target) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "target-chip";
    button.dataset.assignPath = basePath;
    button.dataset.assignValue = target.value;
    button.classList.toggle("active", targets.some((route) => route.target === target.value));
    button.textContent = target.label;
    chips.appendChild(button);
  });
  wrap.appendChild(chips);
  return wrap;
}

function createModuleToggle(path, isEnabled) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = `module-toggle ${isEnabled ? "enabled" : "disabled"}`;
  button.dataset.togglePath = path;
  button.setAttribute("aria-pressed", String(isEnabled));
  button.textContent = isEnabled ? "On" : "Off";
  return button;
}

function createModuleReset(kind, index) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "module-action";
  button.dataset.resetKind = kind;
  button.dataset.resetIndex = String(index);
  button.textContent = "Default";
  return button;
}

function resetModuleToDefault(kind, index) {
  if (kind === "filter" && state.filters[index]) {
    state.filters[index] = {
      ...state.filters[index],
      ...cloneState(DEFAULT_FILTER_TEMPLATE),
    };
  }
  if (kind === "envelope" && state.envelopes[index]) {
    state.envelopes[index] = {
      ...state.envelopes[index],
      ...cloneState(DEFAULT_ENVELOPE_TEMPLATE),
    };
  }
  if (kind === "lfo" && state.lfos[index]) {
    state.lfos[index] = {
      ...state.lfos[index],
      ...cloneState(DEFAULT_LFO_TEMPLATE),
    };
  }
  const collectionByKind = {
    filter: "filters",
    envelope: "envelopes",
    lfo: "lfos",
  };
  const collection = collectionByKind[kind];
  if (!collection || !state[collection]?.[index]) return;
  renderControls();
  if (heldNotes.size > 0 && (kind === "filter" || kind === "envelope")) {
    rebuildHeldVoices();
  }
  els.liveExplanation.textContent = `${state[collection][index].label} reset to its default state.`;
  activePresetId = "";
  syncPresetButtons();
}

function getModuleTabLabel(basePath, item, index) {
  if (basePath === "oscillators") return `OSC ${index + 1}`;
  if (basePath === "filters") return `Filter ${index + 1}`;
  if (basePath === "envelopes") return `ENV ${index + 1}`;
  if (basePath === "lfos") return `LFO ${index + 1}`;
  return item.label;
}

function renderModuleSection(container, items, defs, basePath, extraMeta, visualKind, assignmentKind = null) {
  container.innerHTML = "";
  container.classList.add("module-tabbed-grid");
  const groupKey = basePath;
  const activeIndex = clamp(activeModuleTabs[groupKey] ?? 0, 0, Math.max(items.length - 1, 0));

  if (items.length > 1) {
    const tabs = document.createElement("div");
    tabs.className = "module-tabs";
    tabs.setAttribute("role", "tablist");
    tabs.setAttribute("aria-label", `${basePath} tabs`);
    items.forEach((item, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "module-tab";
      tab.dataset.moduleTabGroup = groupKey;
      tab.dataset.moduleTabIndex = String(index);
      tab.setAttribute("role", "tab");
      tab.setAttribute("aria-selected", String(index === activeIndex));
      tab.classList.toggle("is-active", index === activeIndex);
      tab.textContent = getModuleTabLabel(basePath, item, index);
      tabs.appendChild(tab);
    });
    container.appendChild(tabs);
  }

  items.forEach((item, index) => {
    if (index !== activeIndex) return;
    const card = document.createElement("article");
    card.className = "module-card";
    if (visualKind === "oscillator") {
      card.classList.add("oscillator-card");
      card.classList.toggle("is-disabled", !item.enabled);
    }

    const head = document.createElement("div");
    head.className = "module-head";
    const title = document.createElement("h5");
    title.textContent = item.label;
    const subtitle = document.createElement("p");
    subtitle.textContent = extraMeta(item, index);
    const titleRow = document.createElement("div");
    titleRow.className = "module-title-row";
    titleRow.appendChild(title);
    const actions = document.createElement("div");
    actions.className = "module-actions";
    if (visualKind === "oscillator") {
      actions.appendChild(createModuleToggle(`${basePath}.${index}.enabled`, item.enabled));
    }
    if (visualKind === "filter" || visualKind === "envelope" || visualKind === "lfo") {
      actions.appendChild(createModuleReset(visualKind, index));
    }
    if (actions.childElementCount > 0) {
      titleRow.appendChild(actions);
    }
    head.append(titleRow, subtitle);
    if (assignmentKind) {
      const sourcePill = document.createElement("button");
      sourcePill.type = "button";
      sourcePill.className = `source-pill ${assignmentKind}`;
      sourcePill.draggable = true;
      sourcePill.dataset.sourcePath = `${basePath}.${index}.routes`;
      sourcePill.dataset.sourceLabel = item.label;
      sourcePill.textContent = `Drag ${item.label}`;
      head.appendChild(sourcePill);
    }
    card.appendChild(head);

    card.appendChild(createVisual(visualKind, index));
    if (visualKind === "envelope") {
      const hint = document.createElement("p");
      hint.className = "shape-hint";
      hint.textContent = "Drag the points to shape attack, decay, sustain, and release.";
      card.appendChild(hint);
    }
    if (visualKind === "filter") {
      const hint = document.createElement("p");
      hint.className = "shape-hint";
      hint.textContent = "Drag the response point to shape cutoff and resonance.";
      card.appendChild(hint);
    }

    if (assignmentKind) {
      card.appendChild(createTargetAssignments(`${basePath}.${index}.routes`, item.routes));
    }

    const grid = document.createElement("div");
    grid.className = "control-grid";
    if (visualKind === "oscillator") grid.classList.add("oscillator-grid");
    if (visualKind === "envelope") grid.classList.add("envelope-grid");
    defs.forEach((def) => {
      grid.appendChild(createControl(`${basePath}.${index}.${def.key}`, def, item[def.key]));
    });
    card.appendChild(grid);
    container.appendChild(card);
  });
}

function renderFxSection() {
  els.fxSection.innerHTML = "";

  const createFxCard = (def) => {
    const card = document.createElement("article");
    card.className = "module-card";
    if (def.key === "master") {
      card.classList.add("module-card-master-row");
    }

    const head = document.createElement("div");
    head.className = "module-head";
    const title = document.createElement("h5");
    title.textContent = def.label;
    const subtitle = document.createElement("p");
    subtitle.textContent = def.key === "master" ? "Main level" : "Global";
    head.append(title, subtitle);
    card.appendChild(head);

    const grid = document.createElement("div");
    grid.className = "control-grid one-up";
    grid.appendChild(createControl(`fx.${def.key}`, def, state.fx[def.key], {showLabel: false}));
    card.appendChild(grid);
    return card;
  };

  const analyzerCard = document.createElement("article");
  analyzerCard.className = "module-card module-card-output-row";
  const analyzerHead = document.createElement("div");
  analyzerHead.className = "module-head";
  const analyzerTitle = document.createElement("h5");
  analyzerTitle.textContent = "Output";
  const analyzerSubtitle = document.createElement("p");
  analyzerSubtitle.textContent = "Master analyser";
  analyzerHead.append(analyzerTitle, analyzerSubtitle);
  analyzerCard.appendChild(analyzerHead);
  const analyzerVisual = createVisual("master", 0);
  analyzerVisual.classList.add("module-visual-tall");
  analyzerCard.appendChild(analyzerVisual);
  const analyzerReadout = document.createElement("p");
  analyzerReadout.className = "shape-hint master-eq-readout";
  analyzerReadout.id = "master-eq-readout";
  analyzerCard.appendChild(analyzerReadout);

  const masterDef = moduleDefs.fx.find((def) => def.key === "master");
  if (masterDef) {
    els.fxSection.appendChild(createFxCard(masterDef));
  }
  els.fxSection.appendChild(analyzerCard);

  moduleDefs.fx
    .filter((def) => def.key !== "master")
    .forEach((def) => {
      els.fxSection.appendChild(createFxCard(def));
    });

  updateMasterEqReadout();
}

function renderMatrixSection() {
  els.matrixSections.innerHTML = "";
  const modules = [
    ...state.envelopes.map((env, index) => ({ label: env.label, routes: env.routes, basePath: `envelopes.${index}.routes` })),
    ...state.lfos.map((lfo, index) => ({ label: lfo.label, routes: lfo.routes, basePath: `lfos.${index}.routes` })),
  ];

  modules.forEach((module) => {
    const card = document.createElement("article");
    card.className = "matrix-card";

    const title = document.createElement("h5");
    title.textContent = module.label;
    const meta = document.createElement("p");
    meta.className = "panel-note";
    meta.textContent = `${module.routes.length} route${module.routes.length === 1 ? "" : "s"}`;
    card.append(title, meta);

    const routes = document.createElement("div");
    routes.className = "matrix-routes";
    module.routes.forEach((route, routeIndex) => {
      const row = document.createElement("div");
      row.className = "matrix-route";
      row.dataset.matrixSourcePath = module.basePath;
      row.dataset.matrixTarget = route.target;
      const routeLabel = document.createElement("span");
      routeLabel.textContent = MOD_TARGETS.find((entry) => entry.value === route.target)?.label || route.target;
      const depth = document.createElement("input");
      depth.type = "range";
      depth.min = "0";
      depth.max = "1";
      depth.step = "0.01";
      depth.value = String(route.depth);
      depth.dataset.routePath = `${module.basePath}.${routeIndex}.depth`;
      const depthValue = document.createElement("strong");
      depthValue.textContent = formatValue(route.depth, "percent");
      depthValue.dataset.routeOutput = `${module.basePath}.${routeIndex}.depth`;
      row.append(routeLabel, depth, depthValue);
      routes.appendChild(row);
    });
    card.appendChild(routes);
    els.matrixSections.appendChild(card);
  });
}

function renderControls() {
  renderModuleSection(
    els.oscillatorSections,
    state.oscillators,
    moduleDefs.oscillators,
    "oscillators",
    (item) => `${item.filterRoute === "1+2" ? "Parallel filters" : `Filter ${item.filterRoute}`} / ${item.unisonVoices} voice unison`,
    "oscillator"
  );
  renderModuleSection(
    els.filterSections,
    state.filters,
    moduleDefs.filters,
    "filters",
    (item) => `${item.type} / mix ${Math.round(item.mix * 100)}%`,
    "filter"
  );
  renderModuleSection(
    els.envelopeSections,
    state.envelopes,
    moduleDefs.envelopes,
    "envelopes",
    (item) => item.target,
    "envelope",
    "env"
  );
  renderModuleSection(
    els.lfoSections,
    state.lfos,
    moduleDefs.lfos,
    "lfos",
    (item) => item.target,
    "lfo",
    "lfo"
  );
  renderMatrixSection();
  renderFxSection();

  document.querySelectorAll("input[type='range']").forEach((input) => setKnobVisual(input));
  redrawAllVisuals();
}

function buildPresetButtons() {
  els.presetButtons.innerHTML = "";
  presets.forEach((preset) => {
    const button = document.createElement("button");
    button.className = "preset-button";
    button.dataset.presetId = preset.id;
    button.textContent = preset.name;
    button.addEventListener("click", () => applyPreset(preset.id));
    els.presetButtons.appendChild(button);
  });
  syncPresetButtons();
}

function syncPresetButtons() {
  els.presetButtons.querySelectorAll(".preset-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.presetId === activePresetId);
  });
}

function midiToFreq(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

function midiToNoteName(midi) {
  const name = NOTE_NAMES[((midi % 12) + 12) % 12];
  const octave = Math.floor(midi / 12) - 1;
  return `${name}${octave}`;
}

function buildScaleRootOptions() {
  [els.scaleRoot, els.scaleRootSecondary].filter(Boolean).forEach((select) => {
    select.innerHTML = "";
    NOTE_NAMES.forEach((note, index) => {
      const option = document.createElement("option");
      option.value = String(index);
      option.textContent = note;
      select.appendChild(option);
    });
    select.value = "0";
  });
}

function setPerformanceOctave(nextValue) {
  const clamped = String(clamp(Number(nextValue), -2, 2));
  [els.performanceOctave, els.performanceOctaveSecondary].filter(Boolean).forEach((select) => {
    select.value = clamped;
  });
}

function applyDefaultPerformanceSettings() {
  [els.performanceMode, els.performanceModeSecondary].filter(Boolean).forEach((select) => {
    select.value = DEFAULT_PERFORMANCE_SETTINGS.mode;
  });
  [els.scaleMode, els.scaleModeSecondary].filter(Boolean).forEach((select) => {
    select.value = DEFAULT_PERFORMANCE_SETTINGS.scale;
  });
  setPerformanceOctave(DEFAULT_PERFORMANCE_SETTINGS.octave);
}

function shiftPerformanceOctave(direction) {
  const current = Number(els.performanceOctave.value);
  const next = clamp(current + direction, -2, 2);
  if (next === current) return false;
  setPerformanceOctave(next);
  renderPerformancePads();
  if (getPerformanceMode() === "keys") {
    if (heldKeyDegrees.size > 0 || pointerHeldKeyDegree != null) {
      refreshHeldKeyPlayback();
    }
  } else if (heldChordDegrees.size > 0 || pointerHeldChordDegree != null) {
    refreshHeldChordPlayback();
  }
  return true;
}

function syncMirroredPerformanceControl(source) {
  mirroredPerformanceControls.forEach((group) => {
    if (!group.includes(source)) return;
    group.forEach((control) => {
      if (control !== source) {
        control.value = source.value;
      }
    });
  });
}

function getScaleIntervals() {
  return SCALE_MODES[els.scaleMode.value] || SCALE_MODES.major;
}

function getScaleDegreeMidi(degreeIndex, stackOffset = 0) {
  const scale = getScaleIntervals();
  const root = Number(els.scaleRoot.value);
  const octaveShift = Number(els.performanceOctave.value) * 12;
  const absoluteIndex = degreeIndex + stackOffset;
  const octave = Math.floor(absoluteIndex / 7);
  const interval = scale[absoluteIndex % 7] + octave * 12;
  return 60 + root + interval + octaveShift;
}

function getPerformanceMode() {
  return els.performanceMode.value === "keys" ? "keys" : "chords";
}

function getEffectiveKeyPitchShift() {
  if (arrowModifiers.up) return 1;
  if (arrowModifiers.down) return -1;
  return 0;
}

function getEffectiveKeyTremoloDepth() {
  return arrowModifiers.left ? 0.45 : 0;
}

function getEffectiveKeyVibratoDepth() {
  return arrowModifiers.right ? 18 : 0;
}

function getChordNotesForDegree(degreeIndex) {
  const notes = [
    { role: "root", midi: getScaleDegreeMidi(degreeIndex, 0) },
    { role: "third", midi: getScaleDegreeMidi(degreeIndex, 2) },
    { role: "fifth", midi: getScaleDegreeMidi(degreeIndex, 4) },
  ];

  const extension = getEffectiveExtension();
  const inversion = getEffectiveInversion();

  if (extension === "7th" || extension === "9th") {
    notes.push({ role: "seventh", midi: getScaleDegreeMidi(degreeIndex, 6) });
  }
  if (extension === "9th") {
    notes.push({ role: "ninth", midi: getScaleDegreeMidi(degreeIndex, 8) });
  }

  if (inversion === "first" && notes.length > 0) {
    notes[0].midi += 12;
  }

  return [...new Set(notes.map((entry) => entry.midi))].sort((a, b) => a - b);
}

function getChordLabel(degreeIndex) {
  const rootName = NOTE_NAMES[getScaleDegreeMidi(degreeIndex, 0) % 12];
  const suffix = [];
  if (getEffectiveExtension() === "7th") suffix.push("7");
  if (getEffectiveExtension() === "9th") suffix.push("9");
  if (getEffectiveInversion() === "first") suffix.push("/1");
  return `${ROMAN_NUMERALS[degreeIndex]} - ${rootName}${suffix.join("")}`;
}

function getEffectiveExtension() {
  if (arrowModifiers.right) return "9th";
  if (arrowModifiers.left) return "7th";
  return "triad";
}

function getEffectiveInversion() {
  return arrowModifiers.up ? "first" : "root";
}

function getEffectiveStrum() {
  return arrowModifiers.down ? 180 : 0;
}

function setPerformanceLegend(primaryLine, secondaryLine) {
  if (!els.performanceLegend) return;
  els.performanceLegend.innerHTML = `<div>${primaryLine}</div><div>${secondaryLine}</div>`;
}

function getPerformanceOctaveLabel() {
  const octave = Number(els.performanceOctave.value);
  return octave > 0 ? `+${octave} Oct` : octave < 0 ? `${octave} Oct` : "Base Oct";
}

function updatePerformanceStatus() {
  if (els.performanceTitle) {
    const modeLabel = getPerformanceMode() === "keys" ? "Key Mode" : "Chord Mode";
    els.performanceTitle.textContent = hasConnectedMidiInput() ? `MIDI ${modeLabel}` : `Diatonic ${modeLabel}`;
  }
  if (hasConnectedMidiInput()) return;
  if (getPerformanceMode() === "keys") {
    const pitchShift = getEffectiveKeyPitchShift();
    const pitchLabel = pitchShift > 0 ? `+${pitchShift} st` : pitchShift < 0 ? `${pitchShift} st` : "Center";
    const motion = [
      getEffectiveKeyTremoloDepth() > 0 ? "Tremolo" : null,
      getEffectiveKeyVibratoDepth() > 0 ? "Vibrato" : null,
    ].filter(Boolean).join(" / ") || "Dry";
    els.extensionStatus.textContent = `Keys: Pitch ${pitchLabel}`;
    els.strumStatus.textContent = `Scale: ${NOTE_NAMES[Number(els.scaleRoot.value)]} ${els.scaleMode.value} / ${motion} / ${getPerformanceOctaveLabel()}`;
    setPerformanceLegend("Hold 1-8 to play the scale.", "Keys: ↑ pitch up, → vibrato, ↓ pitch down, ← tremolo. < octave down, > octave up.");
    return;
  }
  const extensionLabel = {
    triad: "Triad",
    "7th": "7th",
    "9th": "9th",
  }[getEffectiveExtension()] || getEffectiveExtension();
  const inversionSuffix = getEffectiveInversion() === "first" ? " / 1st Inv" : "";
  els.extensionStatus.textContent = `Chord: ${extensionLabel}${inversionSuffix}`;
  els.strumStatus.textContent = `${getEffectiveStrum() > 0 ? "Feel: Strum" : "Feel: Straight"} / ${getPerformanceOctaveLabel()}`;
  setPerformanceLegend("Hold 1-8 to play the scale.", "Chords: ↑ inversion, → 9th, ↓ strum, ← 7th. < octave down, > octave up.");
}

function buildChordPads() {
  els.keyboard.innerHTML = "";
  for (let degreeIndex = 0; degreeIndex < PERFORMANCE_DEGREES; degreeIndex += 1) {
    const notes = getChordNotesForDegree(degreeIndex);
    const button = document.createElement("button");
    button.className = "chord-pad";
    button.dataset.degree = String(degreeIndex);
    const title = document.createElement("strong");
    title.textContent = getChordLabel(degreeIndex);
    const info = document.createElement("small");
    info.textContent = notes.map(midiToNoteName).join("  ");
    button.append(title, info);
    button.addEventListener("pointerdown", () => {
      pointerHeldChordDegree = degreeIndex;
      playChordDegree(degreeIndex);
    });
    button.addEventListener("pointerup", () => {
      pointerHeldChordDegree = null;
      releaseActiveChord();
    });
    button.addEventListener("pointercancel", () => {
      pointerHeldChordDegree = null;
      releaseActiveChord();
    });
    button.addEventListener("pointerleave", (event) => {
      if (event.buttons === 1) {
        pointerHeldChordDegree = null;
        releaseActiveChord();
      }
    });
    els.keyboard.appendChild(button);
  }
  syncActiveKeys();
  updatePerformanceStatus();
}

function syncActiveKeys() {
  document.querySelectorAll(".piano-key").forEach((button) => {
    button.classList.toggle("active", midiHeldNotes.has(Number(button.dataset.midi)));
  });
  document.querySelectorAll(".chord-pad").forEach((button) => {
    const degree = Number(button.dataset.degree);
    const isChord = getPerformanceMode() === "chords" && degree === activeChordDegree;
    const isKey = getPerformanceMode() === "keys" && degree === activeKeyDegree;
    const isMidiMapped = midiHeldPerformanceDegrees.has(degree);
    button.classList.toggle("active", isChord || isKey || isMidiMapped);
  });
}

function getPrimaryHeldPerformanceDegree(localHeldDegrees, pointerDegree) {
  const combined = [...localHeldDegrees, ...midiHeldPerformanceDegrees];
  if (combined.length === 0) return pointerDegree;
  return Math.min(...combined);
}

function releaseActiveKey() {
  if (activeKeyNoteId) {
    noteOff(activeKeyNoteId);
  }
  activeKeyDegree = null;
  activeKeyNoteId = null;
  syncActiveKeys();
}

function getPrimaryHeldKeyDegree() {
  return getPrimaryHeldPerformanceDegree(heldKeyDegrees, pointerHeldKeyDegree);
}

function describeKeyDegree(degreeIndex) {
  const midi = getScaleDegreeMidi(degreeIndex, 0) + getEffectiveKeyPitchShift();
  const pitchShift = getEffectiveKeyPitchShift();
  const motion = [
    pitchShift === 0 ? null : `pitch ${pitchShift > 0 ? "+" : ""}${pitchShift} st`,
    getEffectiveKeyTremoloDepth() > 0 ? "tremolo" : null,
    getEffectiveKeyVibratoDepth() > 0 ? "vibrato" : null,
  ].filter(Boolean).join(" + ");
  const motionText = motion ? ` with ${motion}` : "";
  return `${ROMAN_NUMERALS[degreeIndex]}: ${midiToNoteName(midi)}${motionText}. Keys mode plays single notes from the selected diatonic scale.`;
}

function refreshHeldKeyPlayback() {
  if (getPerformanceMode() !== "keys") return;
  const degreeIndex = getPrimaryHeldKeyDegree();
  if (degreeIndex == null) {
    releaseActiveKey();
    return;
  }
  playKeyDegree(degreeIndex);
}

function playKeyDegree(degreeIndex) {
  initAudio();
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  releaseActiveChord();
  releaseActiveKey();
  const midi = getScaleDegreeMidi(degreeIndex, 0) + getEffectiveKeyPitchShift();
  const noteId = `m${midi}`;
  activeKeyDegree = degreeIndex;
  activeKeyNoteId = noteId;
  noteOn({ key: noteId, freq: midiToFreq(midi), midi });
  syncActiveKeys();
  els.liveExplanation.textContent = describeKeyDegree(degreeIndex);
}

function buildKeyPads() {
  els.keyboard.innerHTML = "";
  for (let degreeIndex = 0; degreeIndex < PERFORMANCE_DEGREES; degreeIndex += 1) {
    const midi = getScaleDegreeMidi(degreeIndex, 0);
    const button = document.createElement("button");
    button.className = "chord-pad";
    button.dataset.degree = String(degreeIndex);
    const title = document.createElement("strong");
    title.innerHTML = `<em>${degreeIndex + 1}</em>${midiToNoteName(midi)}`;
    const info = document.createElement("small");
    info.textContent = `${ROMAN_NUMERALS[degreeIndex]} in ${NOTE_NAMES[Number(els.scaleRoot.value)]} ${els.scaleMode.value}`;
    button.append(title, info);
    button.addEventListener("pointerdown", () => {
      pointerHeldKeyDegree = degreeIndex;
      playKeyDegree(degreeIndex);
    });
    button.addEventListener("pointerup", () => {
      pointerHeldKeyDegree = null;
      releaseActiveKey();
    });
    button.addEventListener("pointercancel", () => {
      pointerHeldKeyDegree = null;
      releaseActiveKey();
    });
    button.addEventListener("pointerleave", (event) => {
      if (event.buttons === 1) {
        pointerHeldKeyDegree = null;
        releaseActiveKey();
      }
    });
    els.keyboard.appendChild(button);
  }
  syncActiveKeys();
  updatePerformanceStatus();
}

function buildMidiKeyboard() {
  els.keyboard.innerHTML = "";
  els.keyboard.classList.add("piano-grid");
  const mappedStartMidi = getScaleDegreeMidi(0, 0) + MIDI_PERFORMANCE_OCTAVE_OFFSET;
  const startMidi = Math.floor(mappedStartMidi / 12) * 12;
  const endMidi = startMidi + 24;

  const whiteKeys = [];
  for (let midi = startMidi; midi <= endMidi; midi += 1) {
    const semitone = ((midi % 12) + 12) % 12;
    const isBlack = [1, 3, 6, 8, 10].includes(semitone);
    if (isBlack) continue;
    whiteKeys.push(midi);
  }

  whiteKeys.forEach((midi) => {
    const key = document.createElement("button");
    key.type = "button";
    key.className = "piano-key piano-key-white";
    key.dataset.midi = String(midi);
    if (midiHeldNotes.has(midi)) key.classList.add("active");
    const label = document.createElement("span");
    label.textContent = midiToNoteName(midi);
    key.appendChild(label);
    els.keyboard.appendChild(key);
  });

  for (let midi = startMidi; midi <= endMidi; midi += 1) {
    const semitone = ((midi % 12) + 12) % 12;
    if (![1, 3, 6, 8, 10].includes(semitone)) continue;
    const afterWhiteIndex = whiteKeys.findIndex((whiteMidi) => whiteMidi > midi);
    if (afterWhiteIndex <= 0) continue;
    const key = document.createElement("button");
    key.type = "button";
    key.className = "piano-key piano-key-black";
    key.dataset.midi = String(midi);
    key.style.left = `calc(${(afterWhiteIndex / whiteKeys.length) * 100}% - 14px)`;
    if (midiHeldNotes.has(midi)) key.classList.add("active");
    const label = document.createElement("span");
    label.textContent = midiToNoteName(midi);
    key.appendChild(label);
    els.keyboard.appendChild(key);
  }

  updatePerformanceStatus();
}

function renderPerformancePads() {
  els.keyboard.classList.remove("piano-grid");
  if (hasConnectedMidiInput()) {
    buildMidiKeyboard();
    return;
  }
  if (getPerformanceMode() === "keys") {
    buildKeyPads();
    return;
  }
  buildChordPads();
}

function semitoneToRatio(semitones) {
  return Math.pow(2, semitones / 12);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function makeDistortionCurve(amount) {
  const samples = 2048;
  const curve = new Float32Array(samples);
  const scaled = 1 + amount * 80;
  for (let i = 0; i < samples; i += 1) {
    const x = (i * 2) / samples - 1;
    curve[i] = ((Math.PI + scaled) * x) / (Math.PI + scaled * Math.abs(x));
  }
  return curve;
}

function createImpulse(context, duration = 2.1, decay = 2.8) {
  const length = Math.floor(context.sampleRate * duration);
  const impulse = context.createBuffer(2, length, context.sampleRate);
  for (let channel = 0; channel < 2; channel += 1) {
    const data = impulse.getChannelData(channel);
    for (let i = 0; i < length; i += 1) {
      const envelope = Math.pow(1 - i / length, decay);
      data[i] = (Math.random() * 2 - 1) * envelope;
    }
  }
  return impulse;
}

function initAudio() {
  if (audioContext) return;

  audioContext = new window.AudioContext();

  for (let i = 0; i < 3; i += 1) {
    const bus = audioContext.createGain();
    const analyser = audioContext.createAnalyser();
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.82;
    bus.gain.value = 1;
    bus.connect(analyser);
    oscAnalyserBuses[i] = bus;
    oscAnalysers[i] = analyser;
    oscAnalyserData[i] = new Uint8Array(analyser.frequencyBinCount);
    oscWaveformData[i] = new Uint8Array(analyser.fftSize);
  }

  filter1Analyser = audioContext.createAnalyser();
  filter2Analyser = audioContext.createAnalyser();
  masterAnalyser = audioContext.createAnalyser();
  [filter1Analyser, filter2Analyser, masterAnalyser].forEach((analyser) => {
    analyser.fftSize = 1024;
    analyser.smoothingTimeConstant = 0.84;
  });
  filter1AnalyserData = new Uint8Array(filter1Analyser.frequencyBinCount);
  filter2AnalyserData = new Uint8Array(filter2Analyser.frequencyBinCount);
  masterAnalyserData = new Uint8Array(masterAnalyser.frequencyBinCount);

  masterGain = audioContext.createGain();
  masterGain.gain.value = state.fx.master;
  masterLowEq = audioContext.createBiquadFilter();
  masterMidEq = audioContext.createBiquadFilter();
  masterHighEq = audioContext.createBiquadFilter();
  masterCompressor = audioContext.createDynamicsCompressor();

  masterLowEq.type = "lowshelf";
  masterLowEq.frequency.value = state.fx.lowFreq;
  masterMidEq.type = "peaking";
  masterMidEq.frequency.value = state.fx.midFreq;
  masterMidEq.Q.value = 0.9;
  masterHighEq.type = "highshelf";
  masterHighEq.frequency.value = state.fx.highFreq;

  masterGain.connect(masterLowEq);
  masterLowEq.connect(masterMidEq);
  masterMidEq.connect(masterHighEq);
  masterHighEq.connect(masterCompressor);
  masterCompressor.connect(audioContext.destination);
  masterCompressor.connect(masterAnalyser);
  recorderNode = audioContext.createScriptProcessor(4096, 2, 2);
  recorderMonitorGain = audioContext.createGain();
  recorderMonitorGain.gain.value = 0;
  masterCompressor.connect(recorderNode);
  recorderNode.connect(recorderMonitorGain);
  recorderMonitorGain.connect(audioContext.destination);
  recorderNode.onaudioprocess = (event) => {
    if (!isRecordingWav) return;
    const left = new Float32Array(event.inputBuffer.getChannelData(0));
    const rightSource = event.inputBuffer.numberOfChannels > 1
      ? event.inputBuffer.getChannelData(1)
      : event.inputBuffer.getChannelData(0);
    const right = new Float32Array(rightSource);
    wavRecordBuffersLeft.push(left);
    wavRecordBuffersRight.push(right);
    wavRecordLength += left.length;
  };

  dryBus = audioContext.createGain();
  driveNode = audioContext.createWaveShaper();
  driveNode.oversample = "4x";

  chorusSend = audioContext.createGain();
  chorusDelay = audioContext.createDelay(0.05);
  chorusWet = audioContext.createGain();
  chorusLfo = audioContext.createOscillator();
  chorusDepth = audioContext.createGain();
  chorusDelay.delayTime.value = 0.018;
  chorusDepth.gain.value = 0.004;
  chorusLfo.frequency.value = 0.23;
  chorusLfo.connect(chorusDepth);
  chorusDepth.connect(chorusDelay.delayTime);
  chorusLfo.start();

  delaySend = audioContext.createGain();
  delayNode = audioContext.createDelay(1.2);
  delayFeedback = audioContext.createGain();
  delayWet = audioContext.createGain();
  delayNode.delayTime.value = 0.31;
  delayFeedback.gain.value = 0.34;
  delayNode.connect(delayFeedback);
  delayFeedback.connect(delayNode);

  reverbSend = audioContext.createGain();
  reverbConvolver = audioContext.createConvolver();
  reverbWet = audioContext.createGain();
  reverbConvolver.buffer = createImpulse(audioContext);

  dryBus.connect(driveNode);
  driveNode.connect(masterGain);

  driveNode.connect(chorusSend);
  chorusSend.connect(chorusDelay);
  chorusDelay.connect(chorusWet);
  chorusWet.connect(masterGain);

  driveNode.connect(delaySend);
  delaySend.connect(delayNode);
  delayNode.connect(delayWet);
  delayWet.connect(masterGain);

  driveNode.connect(reverbSend);
  reverbSend.connect(reverbConvolver);
  reverbConvolver.connect(reverbWet);
  reverbWet.connect(masterGain);

  syncEffects();
  startModulationLoop();
}

function syncEffects() {
  if (!audioContext) return;
  const now = audioContext.currentTime;
  driveNode.curve = makeDistortionCurve(state.fx.drive);
  masterGain.gain.setTargetAtTime(state.fx.master, now, 0.02);
  masterLowEq.frequency.setTargetAtTime(state.fx.lowFreq, now, 0.02);
  masterLowEq.gain.setTargetAtTime(state.fx.low * 18, now, 0.02);
  masterMidEq.frequency.setTargetAtTime(state.fx.midFreq, now, 0.02);
  masterMidEq.gain.setTargetAtTime(state.fx.mid * 18, now, 0.02);
  masterHighEq.frequency.setTargetAtTime(state.fx.highFreq, now, 0.02);
  masterHighEq.gain.setTargetAtTime(state.fx.high * 18, now, 0.02);
  masterCompressor.threshold.setTargetAtTime(-48 + state.fx.compThreshold * 42, now, 0.02);
  masterCompressor.ratio.setTargetAtTime(1 + state.fx.compRatio * 19, now, 0.02);
  masterCompressor.attack.setTargetAtTime(0.001 + state.fx.compAttack * 0.199, now, 0.02);
  masterCompressor.release.setTargetAtTime(0.03 + state.fx.compRelease * 0.67, now, 0.02);
  chorusSend.gain.setTargetAtTime(state.fx.chorus, now, 0.02);
  chorusWet.gain.setTargetAtTime(state.fx.chorus * 0.8, now, 0.02);
  delaySend.gain.setTargetAtTime(state.fx.delay, now, 0.02);
  delayWet.gain.setTargetAtTime(state.fx.delay * 0.9, now, 0.02);
  reverbSend.gain.setTargetAtTime(state.fx.reverb, now, 0.02);
  reverbWet.gain.setTargetAtTime(state.fx.reverb, now, 0.02);
}

function evalLfo(lfo, time, stereoPhase) {
  if (time < lfo.delay) return 0;
  const t = time - lfo.delay;
  const phase = t * lfo.freq * Math.PI * 2 + stereoPhase * lfo.stereo * Math.PI;
  let raw = 0;
  if (lfo.mode === "sine") raw = Math.sin(phase);
  if (lfo.mode === "triangle") raw = (2 / Math.PI) * Math.asin(Math.sin(phase));
  if (lfo.mode === "saw") raw = 2 * ((phase / (Math.PI * 2)) % 1) - 1;
  if (lfo.mode === "square") raw = Math.sign(Math.sin(phase));
  if (lfo.mode === "random") {
    const bucket = Math.floor(t * Math.max(0.1, lfo.freq));
    const key = `${bucket}:${stereoPhase.toFixed(2)}`;
    if (!randomLfoSeeds.has(lfo)) randomLfoSeeds.set(lfo, {});
    const store = randomLfoSeeds.get(lfo);
    if (!(key in store)) store[key] = Math.random() * 2 - 1;
    raw = store[key];
  }
  return raw * (1 - lfo.smooth * 0.65);
}

function envelopeValue(env, elapsed, releaseElapsed, releaseStartValue) {
  if (releaseElapsed != null) {
    if (env.release <= 0) return 0;
    return releaseStartValue * (1 - clamp(releaseElapsed / Math.max(env.release, 0.001), 0, 1));
  }
  if (elapsed <= env.delay) {
    return 0;
  }
  const attackTime = elapsed - env.delay;
  if (attackTime <= env.attack) {
    return clamp(attackTime / Math.max(env.attack, 0.001), 0, 1);
  }
  const holdTime = attackTime - env.attack;
  if (holdTime <= env.hold) {
    return 1;
  }
  const decayTime = holdTime - env.hold;
  if (decayTime <= env.decay) {
    const progress = decayTime / Math.max(env.decay, 0.001);
    return 1 - progress * (1 - env.sustain);
  }
  return env.sustain;
}

function oscFrequency(baseFreq, osc, detuneOffset) {
  const tuned = baseFreq * semitoneToRatio(osc.transpose);
  const cents = osc.fine + detuneOffset * 100;
  return tuned * Math.pow(2, cents / 1200);
}

function makeOscBundle(baseFreq, osc, unisonIndex, total, oscIndex) {
  const centerOffset = total === 1 ? 0 : unisonIndex / (total - 1) - 0.5;
  const curvedOffset = Math.sign(centerOffset) * Math.pow(Math.abs(centerOffset) * 2, Math.max(osc.unisonPower, 0.001)) * 0.5;
  const detuneOffset = curvedOffset * osc.unisonDetune;
  const baseWave = audioContext.createOscillator();
  const morphOsc = audioContext.createOscillator();
  const waveBlend = audioContext.createGain();
  const morphBlend = audioContext.createGain();
  const sum = audioContext.createGain();
  const spectral = audioContext.createBiquadFilter();
  const phaseDelay = audioContext.createDelay(0.02);
  const panner = audioContext.createStereoPanner();
  const output = audioContext.createGain();

  baseWave.type = osc.wave;
  morphOsc.type = morphWave(osc.wave, osc.waveMorph);
  baseWave.frequency.value = oscFrequency(baseFreq, osc, detuneOffset);
  morphOsc.frequency.value = oscFrequency(baseFreq, osc, detuneOffset);

  waveBlend.gain.value = 1 - osc.waveMorph * 0.7;
  morphBlend.gain.value = osc.waveMorph * 0.55;
  output.gain.value = osc.level / Math.max(total, 1);

  spectral.type = "lowpass";
  spectral.frequency.value = 400 + osc.spectralMorph * 15600;

  const basePeriod = 1 / Math.max(baseFreq, 20);
  const randomized = osc.phaseRandom * Math.random();
  phaseDelay.delayTime.value = clamp(basePeriod * (osc.phase + randomized) * 0.5, 0, 0.02);
  panner.pan.value = clamp(osc.pan + centerOffset * osc.unisonDetune * 1.3, -1, 1);

  baseWave.connect(waveBlend);
  morphOsc.connect(morphBlend);
  waveBlend.connect(sum);
  morphBlend.connect(sum);
  sum.connect(spectral);
  spectral.connect(phaseDelay);
  phaseDelay.connect(panner);
  panner.connect(output);

  baseWave.start();
  morphOsc.start();

  return {
    baseWave,
    morphOsc,
    waveBlend,
    morphBlend,
    spectral,
    phaseDelay,
    panner,
    output,
    oscIndex,
    unisonIndex,
    unisonTotal: total,
    detuneOffset,
    panBase: panner.pan.value,
  };
}

function createVoice(note) {
  const filterInput1 = audioContext.createGain();
  const filterInput2 = audioContext.createGain();
  const filterDrive1 = audioContext.createGain();
  const filterDrive2 = audioContext.createGain();
  const filterNode1 = audioContext.createBiquadFilter();
  const filterNode2 = audioContext.createBiquadFilter();
  const filterMix1 = audioContext.createGain();
  const filterMix2 = audioContext.createGain();
  const postMix = audioContext.createGain();
  const ampGain = audioContext.createGain();

  filterInput1.connect(filterDrive1);
  filterInput2.connect(filterDrive2);
  filterDrive1.connect(filterNode1);
  filterDrive2.connect(filterNode2);
  filterNode1.connect(filterMix1);
  filterNode2.connect(filterMix2);
  filterNode1.connect(filter1Analyser);
  filterNode2.connect(filter2Analyser);
  filterMix1.connect(postMix);
  filterMix2.connect(postMix);
  postMix.connect(ampGain);
  ampGain.connect(dryBus);

  ampGain.gain.setValueAtTime(0.0001, audioContext.currentTime);

  const oscBundles = [];
  state.oscillators.forEach((osc, oscIndex) => {
    if (!osc.enabled) return;
    for (let i = 0; i < osc.unisonVoices; i += 1) {
      const bundle = makeOscBundle(note.freq, osc, i, osc.unisonVoices, oscIndex);
      bundle.output.connect(oscAnalyserBuses[oscIndex]);
      if (osc.filterRoute === "1") {
        bundle.output.connect(filterInput1);
      } else if (osc.filterRoute === "2") {
        bundle.output.connect(filterInput2);
      } else {
        const split1 = audioContext.createGain();
        const split2 = audioContext.createGain();
        split1.gain.value = 0.7;
        split2.gain.value = 0.7;
        bundle.output.connect(split1);
        bundle.output.connect(split2);
        split1.connect(filterInput1);
        split2.connect(filterInput2);
        bundle.split = [split1, split2];
      }
      oscBundles.push(bundle);
    }
  });

  const voice = {
    note,
    noteId: note.key,
    midi: note.midi,
    channel: note.channel ?? 0,
    source: note.source || "internal",
    velocity: clamp(note.velocity ?? 1, 0, 1),
    isHeld: true,
    isSustained: false,
    freq: note.freq,
    startedAt: audioContext.currentTime,
    releasedAt: null,
    releaseStartValues: [0, 0, 0],
    stopAt: null,
    filterInput1,
    filterInput2,
    filterDrive1,
    filterDrive2,
    filterNode1,
    filterNode2,
    filterMix1,
    filterMix2,
    postMix,
    ampGain,
    oscBundles,
  };

  applyAmpEnvelope(voice);
  return voice;
}

function applyAmpEnvelope(voice) {
  const env = state.envelopes[0];
  const now = audioContext.currentTime;
  const peakLevel = clamp(voice.velocity, 0.0001, 1);
  const sustainLevel = Math.max(env.sustain * peakLevel, 0.0001);
  const attackEnd = now + env.delay + env.attack;
  const holdEnd = attackEnd + env.hold;
  const decayEnd = holdEnd + env.decay;
  voice.ampGain.gain.cancelScheduledValues(now);
  voice.ampGain.gain.setValueAtTime(0.0001, now);
  voice.ampGain.gain.setValueAtTime(0.0001, now + env.delay);
  voice.ampGain.gain.linearRampToValueAtTime(peakLevel, attackEnd);
  voice.ampGain.gain.setValueAtTime(peakLevel, holdEnd);
  voice.ampGain.gain.linearRampToValueAtTime(sustainLevel, decayEnd);
}

function getEnvReleaseValues(voice) {
  const now = audioContext.currentTime;
  const heldTime = now - voice.startedAt;
  return state.envelopes.map((env) => envelopeValue(env, heldTime, null, 0));
}

function noteOn(note) {
  initAudio();
  if (audioContext.state === "suspended") audioContext.resume();

  if (activeVoices.has(note.key)) {
    destroyVoiceImmediately(note.key);
  }

  while (activeVoices.size >= MAX_VOICES) {
    const oldest = voiceQueue.shift();
    if (oldest && activeVoices.has(oldest)) {
      destroyVoiceImmediately(oldest);
      break;
    }
  }

  const voice = createVoice(note);
  activeVoices.set(note.key, voice);
  voiceQueue.push(note.key);
  heldNotes.add(note.key);
  syncActiveKeys();
}

function noteOff(noteId, options = {}) {
  const voice = activeVoices.get(noteId);
  if (!voice || !audioContext || voice.releasedAt) {
    heldNotes.delete(noteId);
    syncActiveKeys();
    return;
  }

  voice.isHeld = false;
  if (voice.source === "midi" && midiSustainPedal && !options.force) {
    voice.isSustained = true;
    heldNotes.delete(noteId);
    syncActiveKeys();
    return;
  }

  const now = audioContext.currentTime;
  const env = state.envelopes[0];
  voice.releasedAt = now;
  voice.isSustained = false;
  voice.releaseStartValues = getEnvReleaseValues(voice);
  const releaseTime = Math.max(env.release, 0);
  voice.stopAt = now + Math.max(releaseTime, 0.02) + 0.1;

  voice.ampGain.gain.cancelScheduledValues(now);
  voice.ampGain.gain.setValueAtTime(Math.max(voice.releaseStartValues[0], 0.0001), now);
  if (releaseTime === 0) {
    voice.ampGain.gain.setValueAtTime(0.0001, now);
  } else {
    voice.ampGain.gain.linearRampToValueAtTime(0.0001, now + releaseTime);
  }

  voice.oscBundles.forEach((bundle) => {
    bundle.baseWave.stop(voice.stopAt);
    bundle.morphOsc.stop(voice.stopAt);
  });

  heldNotes.delete(noteId);
  const idx = voiceQueue.indexOf(noteId);
  if (idx >= 0) voiceQueue.splice(idx, 1);
  syncActiveKeys();
}

function releaseActiveChord() {
  activeChordTimers.forEach((timer) => window.clearTimeout(timer));
  activeChordTimers = [];
  activeChordNotes.forEach((noteId) => noteOff(noteId));
  activeChordNotes = [];
  activeChordDegree = null;
  syncActiveKeys();
}

function getPrimaryHeldChordDegree() {
  return getPrimaryHeldPerformanceDegree(heldChordDegrees, pointerHeldChordDegree);
}

function refreshHeldChordPlayback() {
  if (getPerformanceMode() === "keys") return;
  const degreeIndex = getPrimaryHeldChordDegree();
  if (degreeIndex == null) {
    releaseActiveChord();
    return;
  }
  playChordDegree(degreeIndex);
}

function describeChordDegree(degreeIndex) {
  const midiNotes = getChordNotesForDegree(degreeIndex).slice(0, MAX_VOICES);
  return `${getChordLabel(degreeIndex)}: ${midiNotes.map(midiToNoteName).join(" ")}. The chord pads stay locked to the selected diatonic scale and voicing options.`;
}

function playChordDegree(degreeIndex) {
  initAudio();
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
  releaseActiveKey();
  releaseActiveChord();

  const midiNotes = getChordNotesForDegree(degreeIndex).slice(0, MAX_VOICES);
  const strumWindowMs = getEffectiveStrum();
  const strumStepMs = midiNotes.length > 1 ? strumWindowMs / (midiNotes.length - 1) : 0;
  activeChordDegree = degreeIndex;
  activeChordNotes = midiNotes.map((midi) => `m${midi}`);
  syncActiveKeys();

  midiNotes.forEach((midi, index) => {
    const timer = window.setTimeout(() => {
      noteOn({ key: `m${midi}`, freq: midiToFreq(midi), midi });
    }, index * strumStepMs);
    activeChordTimers.push(timer);
  });
  els.liveExplanation.textContent = describeChordDegree(degreeIndex);
}

function cleanupVoice(voice) {
  voice.oscBundles.forEach((bundle) => {
    if (bundle.split) bundle.split.forEach((node) => node.disconnect());
    bundle.output.disconnect();
    bundle.panner.disconnect();
    bundle.phaseDelay.disconnect();
    bundle.spectral.disconnect();
    bundle.waveBlend.disconnect();
    bundle.morphBlend.disconnect();
  });
  voice.filterInput1.disconnect();
  voice.filterInput2.disconnect();
  voice.filterDrive1.disconnect();
  voice.filterDrive2.disconnect();
  voice.filterNode1.disconnect();
  voice.filterNode2.disconnect();
  voice.filterMix1.disconnect();
  voice.filterMix2.disconnect();
  voice.postMix.disconnect();
  voice.ampGain.disconnect();
}

function destroyVoiceImmediately(noteId) {
  const voice = activeVoices.get(noteId);
  if (!voice) return;
  voice.oscBundles.forEach((bundle) => {
    try {
      bundle.baseWave.stop();
      bundle.morphOsc.stop();
    } catch {}
  });
  cleanupVoice(voice);
  activeVoices.delete(noteId);
  heldNotes.delete(noteId);
  const idx = voiceQueue.indexOf(noteId);
  if (idx >= 0) voiceQueue.splice(idx, 1);
  syncActiveKeys();
}

function releaseSustainedMidiNotes() {
  activeVoices.forEach((voice, noteId) => {
    if (voice.source === "midi" && voice.isSustained && !voice.isHeld) {
      noteOff(noteId, { force: true });
    }
  });
}

function keyTrackCutoff(baseCutoff, keyTrack, freq) {
  const relative = Math.log2(freq / 261.63);
  return clamp(baseCutoff * Math.pow(2, relative * keyTrack), 50, 18000);
}

function addModValue(targetStore, target, amount) {
  targetStore[target] = (targetStore[target] || 0) + amount;
}

function updateVoiceModulation(voice, now) {
  const heldTime = (voice.releasedAt ?? now) - voice.startedAt;
  const releaseElapsed = voice.releasedAt ? now - voice.releasedAt : null;
  const keyModePerformanceVoice = getPerformanceMode() === "keys" && voice.noteId === activeKeyNoteId && !voice.releasedAt;
  const keyModeTremolo = keyModePerformanceVoice ? Math.sin(now * Math.PI * 2 * 5.2) * getEffectiveKeyTremoloDepth() : 0;
  const keyModeVibratoCents = keyModePerformanceVoice ? Math.sin(now * Math.PI * 2 * 5.6) * getEffectiveKeyVibratoDepth() : 0;
  const midiVibratoCents = voice.source === "midi" ? Math.sin(now * Math.PI * 2 * 5.8) * midiModWheel * 28 : 0;
  const pitchBendCents = voice.source === "midi" ? midiPitchBendSemitones * 100 : 0;

  const targetStore = {
    amp: 0,
    pan: 0,
    filter1Cutoff: 0,
    filter2Cutoff: 0,
    osc1Level: 0,
    osc2Level: 0,
    osc3Level: 0,
  };

  state.envelopes.forEach((env, index) => {
    const value = envelopeValue(env, heldTime, releaseElapsed, voice.releaseStartValues[index]) * env.amount;
    env.routes.forEach((route) => addModValue(targetStore, route.target, value * route.depth));
  });

  state.lfos.forEach((lfo, index) => {
    const stereoPhase = 0.35 + index * 0.11 + voice.freq / 523.25;
    const value = evalLfo(lfo, now - voice.startedAt, stereoPhase);
    lfo.routes.forEach((route) => addModValue(targetStore, route.target, value * route.depth));
  });

  voice.oscBundles.forEach((bundle) => {
    const osc = state.oscillators[bundle.oscIndex];
    bundle.baseWave.type = osc.wave;
    bundle.morphOsc.type = morphWave(osc.wave, osc.waveMorph);
    const totalCents = keyModeVibratoCents + midiVibratoCents + pitchBendCents;
    const freq = oscFrequency(voice.freq, osc, bundle.detuneOffset) * Math.pow(2, totalCents / 1200);
    bundle.baseWave.frequency.setTargetAtTime(freq, now, 0.03);
    bundle.morphOsc.frequency.setTargetAtTime(freq, now, 0.03);
    bundle.waveBlend.gain.setTargetAtTime(1 - osc.waveMorph * 0.7, now, 0.03);
    bundle.morphBlend.gain.setTargetAtTime(osc.waveMorph * 0.55, now, 0.03);
    bundle.spectral.frequency.setTargetAtTime(clamp(400 + osc.spectralMorph * 15600, 100, 18000), now, 0.03);
    const oscLevelMod = targetStore[`osc${bundle.oscIndex + 1}Level`] || 0;
    bundle.output.gain.setTargetAtTime(clamp((osc.level / Math.max(bundle.unisonTotal, 1)) * (1 + oscLevelMod * 0.6), 0, 1), now, 0.03);
    bundle.panner.pan.setTargetAtTime(clamp(osc.pan + targetStore.pan * 0.22, -1, 1), now, 0.03);
    const basePeriod = 1 / Math.max(voice.freq, 20);
    bundle.phaseDelay.delayTime.setTargetAtTime(clamp(basePeriod * (osc.phase + osc.phaseRandom * 0.25) * 0.5, 0, 0.02), now, 0.03);
  });

  const filter1Base = keyTrackCutoff(state.filters[0].cutoff, state.filters[0].keyTrack, voice.freq);
  const filter2Base = keyTrackCutoff(state.filters[1].cutoff, state.filters[1].keyTrack, voice.freq);
  const filter1Target = clamp(filter1Base * (1 + targetStore.filter1Cutoff * 1.8), 60, 18000);
  const filter2Target = clamp(filter2Base * (1 + targetStore.filter2Cutoff * 1.8), 60, 18000);

  voice.filterNode1.type = state.filters[0].type;
  voice.filterNode1.frequency.setTargetAtTime(filter1Target, now, 0.03);
  voice.filterNode1.Q.setTargetAtTime(state.filters[0].res, now, 0.03);
  voice.filterDrive1.gain.setTargetAtTime(state.filters[0].drive, now, 0.03);
  voice.filterMix1.gain.setTargetAtTime(state.filters[0].mix, now, 0.03);

  voice.filterNode2.type = state.filters[1].type;
  voice.filterNode2.frequency.setTargetAtTime(filter2Target, now, 0.03);
  voice.filterNode2.Q.setTargetAtTime(state.filters[1].res, now, 0.03);
  voice.filterDrive2.gain.setTargetAtTime(state.filters[1].drive, now, 0.03);
  voice.filterMix2.gain.setTargetAtTime(state.filters[1].mix, now, 0.03);

  voice.postMix.gain.setTargetAtTime(clamp(1 + targetStore.amp * 0.28 - keyModeTremolo * 0.45, 0.2, 1.4), now, 0.03);
}

function startModulationLoop() {
  if (modulationFrame) return;
  const tick = () => {
    if (audioContext) {
      const now = audioContext.currentTime;
      activeVoices.forEach((voice) => updateVoiceModulation(voice, now));
      activeVoices.forEach((voice, noteId) => {
        if (voice.stopAt && now >= voice.stopAt) {
          cleanupVoice(voice);
          activeVoices.delete(noteId);
        }
      });
      visualFrameSkip = (visualFrameSkip + 1) % 2;
      if (visualFrameSkip === 0) {
        redrawAllVisuals();
      }
    }
    modulationFrame = window.requestAnimationFrame(tick);
  };
  modulationFrame = window.requestAnimationFrame(tick);
}

function rebuildHeldVoices() {
  if (!audioContext) return;
  const activeHeldNotes = [...activeVoices.values()]
    .filter((voice) => !voice.releasedAt && (voice.isHeld || voice.isSustained))
    .map((voice) => ({ ...voice.note }));
  [...activeVoices.keys()].forEach((noteId) => destroyVoiceImmediately(noteId));
  activeHeldNotes.forEach((note) => noteOn(note));
}

function drawOscillatorVisual(canvas, osc) {
  const { ctx, width, height } = syncCanvasResolution(canvas);
  const baseY = height - 4;
  const oscIndex = Number(canvas.dataset.visualIndex);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.02)";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "rgba(116,215,255,0.18)";
  ctx.beginPath();
  ctx.moveTo(0, baseY);
  ctx.lineTo(width, baseY);
  ctx.stroke();

  if (!osc.enabled) {
    ctx.strokeStyle = "rgba(255,255,255,0.18)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, height / 2);
    ctx.lineTo(width - 16, height / 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,0.46)";
    ctx.font = '12px "IBM Plex Mono", monospace';
    ctx.fillText("OSC muted", 16, 22);
    return;
  }

  const analyser = oscAnalysers[oscIndex];
  if (analyser && audioContext && activeVoices.size > 0) {
    const data = oscWaveformData[oscIndex];
    analyser.getByteTimeDomainData(data);
    ctx.strokeStyle = "rgba(255,140,74,0.95)";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    for (let x = 0; x < width; x += 1) {
      const sampleIndex = Math.floor((x / width) * (data.length - 1));
      const sample = (data[sampleIndex] - 128) / 128;
      const y = height / 2 + sample * (height * 0.26);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    return;
  }

  ctx.strokeStyle = "rgba(255,140,74,0.95)";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  const morphWaveName = morphWave(osc.wave, osc.waveMorph);
  const amplitude = height * 0.32;
  const previewCycles = 3;
  for (let x = 0; x < width; x += 1) {
    const phase = (x / width) * Math.PI * 2 * previewCycles;
    const baseSample = waveSample(osc.wave, phase);
    const morphSample = waveSample(morphWaveName, phase);
    const blend = clamp(osc.waveMorph * 0.75, 0, 1);
    const spectralBlend = clamp(osc.spectralMorph * 0.2, 0, 0.2);
    const sample = clamp(baseSample * (1 - blend - spectralBlend) + morphSample * (blend + spectralBlend), -1, 1);
    const y = height / 2 - sample * amplitude;
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function drawEnvelopeVisual(canvas, env) {
  const { ctx, width, height } = syncCanvasResolution(canvas);
  const {
    left,
    right,
    bottom,
    top,
    delayX,
    attackX,
    attackCurvePointX,
    attackCurvePointY,
    attackControlX,
    attackControlY,
    holdX,
    decayX,
    decayCurvePointX,
    decayCurvePointY,
    decayControlX,
    decayControlY,
    sustainX,
    sustainY,
    endX,
    releaseCurvePointX,
    releaseCurvePointY,
    releaseControlX,
    releaseControlY,
  } = getEnvelopeGeometry(canvas, env);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.02)";
  ctx.fillRect(0, 0, width, height);

  const quadraticPoint = (start, control, end, t) => {
    const inverse = 1 - t;
    return {
      x: inverse * inverse * start.x + 2 * inverse * t * control.x + t * t * end.x,
      y: inverse * inverse * start.y + 2 * inverse * t * control.y + t * t * end.y,
    };
  };

  const sampleEnvelopeStage = (stage, progress) => {
    const t = clamp(progress, 0, 1);
    if (stage === "delay") {
      return {
        x: left + (delayX - left) * t,
        y: bottom,
      };
    }
    if (stage === "attack") {
      return quadraticPoint(
        { x: delayX, y: bottom },
        { x: attackControlX, y: attackControlY },
        { x: attackX, y: top },
        t,
      );
    }
    if (stage === "hold") {
      return {
        x: attackX + (holdX - attackX) * t,
        y: top,
      };
    }
    if (stage === "decay") {
      return quadraticPoint(
        { x: holdX, y: top },
        { x: decayControlX, y: decayControlY },
        { x: decayX, y: sustainY },
        t,
      );
    }
    if (stage === "sustain") {
      return {
        x: decayX + (sustainX - decayX) * t,
        y: sustainY,
      };
    }
    return quadraticPoint(
      { x: sustainX, y: sustainY },
      { x: releaseControlX, y: releaseControlY },
      { x: endX, y: bottom },
      t,
    );
  };

  const envelopePoints = [{ x: left, y: bottom }];
  ctx.beginPath();
  ctx.moveTo(left, bottom);
  const stageOrder = ["delay", "attack", "hold", "decay", "sustain", "release"];
  stageOrder.forEach((stage) => {
    const steps = stage === "delay" || stage === "hold" || stage === "sustain" ? 2 : 18;
    for (let step = 1; step <= steps; step += 1) {
      const point = sampleEnvelopeStage(stage, step / steps);
      envelopePoints.push(point);
      ctx.lineTo(point.x, point.y);
    }
  });
  ctx.lineTo(right, bottom);
  ctx.closePath();
  ctx.fillStyle = "rgba(116,215,255,0.16)";
  ctx.fill();

  ctx.strokeStyle = "rgba(116,215,255,0.95)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(envelopePoints[0].x, envelopePoints[0].y);
  envelopePoints.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
  ctx.stroke();

  [
    [delayX, bottom],
    [attackCurvePointX, attackCurvePointY],
    [attackX, top],
    [holdX, top],
    [decayCurvePointX, decayCurvePointY],
    [decayX, sustainY],
    [releaseCurvePointX, releaseCurvePointY],
    [endX, bottom],
  ].forEach(([x, y]) => {
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  if (hoveredEnvelopeHandle?.index === Number(canvas.dataset.visualIndex) && hoveredEnvelopeHandle.text) {
    const tooltipText = hoveredEnvelopeHandle.text;
    ctx.save();
    ctx.font = '12px "IBM Plex Mono", monospace';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const textWidth = ctx.measureText(tooltipText).width;
    const paddingX = 10;
    const bubbleWidth = textWidth + paddingX * 2;
    const bubbleHeight = 24;
    const bubbleX = clamp(hoveredEnvelopeHandle.x, bubbleWidth / 2 + 6, width - bubbleWidth / 2 - 6);
    const bubbleY = clamp(hoveredEnvelopeHandle.y - 18, bubbleHeight / 2 + 4, height - bubbleHeight / 2 - 4);
    ctx.fillStyle = "rgba(8,16,24,0.96)";
    ctx.strokeStyle = "rgba(116,215,255,0.28)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(bubbleX - bubbleWidth / 2, bubbleY - bubbleHeight / 2, bubbleWidth, bubbleHeight, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "rgba(238,247,255,0.98)";
    ctx.fillText(tooltipText, bubbleX, bubbleY + 0.5);
    ctx.restore();
  }

  if (audioContext && activeVoices.size > 0) {
    const firstVoice = [...activeVoices.values()][0];
    const now = audioContext.currentTime;
    const heldTime = (firstVoice.releasedAt ?? now) - firstVoice.startedAt;
    const releaseElapsed = firstVoice.releasedAt ? now - firstVoice.releasedAt : null;
    const releaseStartValue = firstVoice.releaseStartValues[Number(canvas.dataset.visualIndex)] || 0;
    const getPlaybackPoint = () => {
      if (heldTime <= env.delay) {
        return sampleEnvelopeStage("delay", heldTime / Math.max(env.delay, 0.001));
      }
      const attackTime = heldTime - env.delay;
      if (attackTime <= env.attack) {
        return sampleEnvelopeStage("attack", attackTime / Math.max(env.attack, 0.001));
      }
      const holdTime = attackTime - env.attack;
      if (holdTime <= env.hold) {
        return sampleEnvelopeStage("hold", holdTime / Math.max(env.hold, 0.001));
      }
      const decayTime = holdTime - env.hold;
      if (decayTime <= env.decay) {
        return sampleEnvelopeStage("decay", decayTime / Math.max(env.decay, 0.001));
      }
      const sustainElapsed = decayTime - env.decay;
      const sustainProgress = (sustainElapsed * 0.35) % 1;
      return sampleEnvelopeStage("sustain", sustainProgress);
    };
    const holdPoint = getPlaybackPoint();
    const releaseProgress = env.release <= 0
      ? 1
      : clamp(releaseElapsed / Math.max(env.release, 0.001), 0, 1);
    const progressPoint = releaseElapsed != null
      ? sampleEnvelopeStage("release", releaseProgress)
      : holdPoint;
    const dotX = clamp(progressPoint.x, left, right);
    const dotY = clamp(progressPoint.y, top, bottom);

    if (releaseElapsed != null && env.release > 0) {
      ctx.strokeStyle = "rgba(255,255,255,0.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(sustainX, sustainY);
      for (let step = 1; step <= 18; step += 1) {
        const progress = step / 18;
        const point = sampleEnvelopeStage("release", progress);
        ctx.lineTo(point.x, point.y);
      }
      ctx.stroke();
    }

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    envelopePoints.slice(1).forEach((point) => ctx.lineTo(point.x, point.y));
    ctx.lineTo(right, bottom);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "rgba(0,0,0,0.18)";
    ctx.fillRect(left, 0, Math.max(0, dotX - left), height);
    const edgeWidth = Math.max(18, width * 0.035);
    const gradient = ctx.createLinearGradient(dotX - edgeWidth, 0, dotX + edgeWidth, 0);
    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(0.45, "rgba(0,0,0,0.08)");
    gradient.addColorStop(0.5, "rgba(0,0,0,0.24)");
    gradient.addColorStop(0.55, "rgba(0,0,0,0.08)");
    gradient.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(Math.max(left, dotX - edgeWidth), 0, edgeWidth * 2, height);
    ctx.restore();

    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.beginPath();
    ctx.arc(dotX, dotY, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawLfoVisual(canvas, lfo) {
  const { ctx, width, height } = syncCanvasResolution(canvas);
  const left = 8;
  const right = width - 8;
  const baseY = height - 4;
  const topY = 8;
  const amplitude = (baseY - topY) * 0.5;
  const curveHandle = getLfoVisualHandle(canvas, lfo);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.02)";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.moveTo(0, baseY);
  ctx.lineTo(width, baseY);
  ctx.stroke();

  const quadraticPoint = (start, control, end, t) => {
    const inverse = 1 - t;
    return {
      x: inverse * inverse * start.x + 2 * inverse * t * control.x + t * t * end.x,
      y: inverse * inverse * start.y + 2 * inverse * t * control.y + t * t * end.y,
    };
  };

  const lfoPoints = [];
  ctx.beginPath();
  for (let x = 0; x < width; x += 1) {
    const time = (x / width) * Math.max(1, 2 / Math.max(lfo.freq, 0.05));
    const value = evalLfo(lfo, time, 0);
    const delayed = time < lfo.delay ? 0 : value;
    const rawY = baseY - amplitude - delayed * amplitude;
    const shaped = quadraticPoint(
      { x: left, y: baseY - amplitude },
      curveHandle,
      { x: right, y: baseY - amplitude },
      clamp((x - left) / Math.max(right - left, 1), 0, 1),
    );
    const mix = delayed === 0 ? 0.18 : 0.28;
    const y = rawY * (1 - mix) + shaped.y * mix;
    lfoPoints.push({ x, y });
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineTo(width, baseY);
  ctx.lineTo(0, baseY);
  ctx.closePath();
  ctx.fillStyle = "rgba(196,255,106,0.14)";
  ctx.fill();
  drawActiveAreaOverlay(ctx, width, height, () => {
    ctx.beginPath();
    lfoPoints.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.lineTo(width, baseY);
    ctx.lineTo(0, baseY);
    ctx.closePath();
  });

  ctx.strokeStyle = "rgba(196,255,106,0.95)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  lfoPoints.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();

}

function drawFilterVisual(canvas, filter) {
  const { ctx, width, height } = syncCanvasResolution(canvas);
  const baseY = height - 4;
  const topY = 8;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.02)";
  ctx.fillRect(0, 0, width, height);
  const { x: handleX, y: handleY } = getFilterHandle(canvas, filter);
  const filterPoints = [];
  ctx.beginPath();
  for (let x = 0; x < width; x += 1) {
    const norm = x / width;
    const gainShape = sampleFilterGainShape(filter, norm);
    const y = baseY - gainShape * (baseY - topY);
    filterPoints.push({ x, y });
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.lineTo(width, baseY);
  ctx.lineTo(0, baseY);
  ctx.closePath();
  ctx.fillStyle = "rgba(255,140,74,0.14)";
  ctx.fill();
  drawActiveAreaOverlay(ctx, width, height, () => {
    ctx.beginPath();
    filterPoints.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.lineTo(width, baseY);
    ctx.lineTo(0, baseY);
    ctx.closePath();
  });

  ctx.strokeStyle = "rgba(255,140,74,0.95)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  filterPoints.forEach((point, index) => {
    if (index === 0) ctx.moveTo(point.x, point.y);
    else ctx.lineTo(point.x, point.y);
  });
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,0.92)";
  ctx.beginPath();
  ctx.arc(handleX, handleY, 5, 0, Math.PI * 2);
  ctx.fill();
}

function drawMasterVisual(canvas) {
  const { ctx, width, height } = syncCanvasResolution(canvas);
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "rgba(255,255,255,0.02)";
  ctx.fillRect(0, 0, width, height);
  const baseY = height - 8;
  const centerY = height * 0.5;

  if (masterAnalyser && masterAnalyserData && audioContext) {
    masterAnalyser.getByteFrequencyData(masterAnalyserData);
    ctx.beginPath();
    for (let x = 0; x < width; x += 1) {
      const sampleIndex = Math.floor((x / width) * (masterAnalyserData.length - 1));
      const sample = masterAnalyserData[sampleIndex] / 255;
      const y = baseY - sample * (height - 20);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.lineTo(width, baseY);
    ctx.lineTo(0, baseY);
    ctx.closePath();
    ctx.fillStyle = "rgba(104,215,255,0.14)";
    ctx.fill();

    ctx.strokeStyle = "rgba(104,215,255,0.9)";
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let x = 0; x < width; x += 1) {
      const sampleIndex = Math.floor((x / width) * (masterAnalyserData.length - 1));
      const sample = masterAnalyserData[sampleIndex] / 255;
      const y = baseY - sample * (height - 20);
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.beginPath();
  ctx.moveTo(0, centerY);
  ctx.lineTo(width, centerY);
  ctx.stroke();

  const masterGainY = baseY - state.fx.master * (height - 20);
  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, masterGainY);
  ctx.lineTo(width, masterGainY);
  ctx.stroke();

  const eqPoints = [];
  ctx.beginPath();
  for (let x = 0; x < width; x += 1) {
    const response = sampleMasterEqCurve(width, x);
    const y = centerY - response * (height * 0.28);
    eqPoints.push({ x, y });
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.strokeStyle = "rgba(255,140,74,0.95)";
  ctx.lineWidth = 3;
  ctx.stroke();

  getMasterEqHandles(canvas).forEach((handle) => {
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.beginPath();
    ctx.arc(handle.x, handle.y, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  updateMasterEqReadout();
}

function redrawAllVisuals() {
  document.querySelectorAll("canvas[data-visual-kind]").forEach((canvas) => {
    const index = Number(canvas.dataset.visualIndex);
    const kind = canvas.dataset.visualKind;
    if (kind === "oscillator") drawOscillatorVisual(canvas, state.oscillators[index]);
    if (kind === "envelope") drawEnvelopeVisual(canvas, state.envelopes[index]);
    if (kind === "lfo") drawLfoVisual(canvas, state.lfos[index]);
    if (kind === "filter") drawFilterVisual(canvas, state.filters[index]);
    if (kind === "master") drawMasterVisual(canvas);
  });
}

function beginShapeEdit(canvas, clientX, clientY) {
  const kind = canvas.dataset.visualKind;
  const index = Number(canvas.dataset.visualIndex);
  const { x, y } = canvasPointFromClient(canvas, clientX, clientY);

  if (kind === "envelope") {
    const env = state.envelopes[index];
    const handles = getEnvelopeHandles(canvas, env);
    const nearest = handles.reduce((best, handle) => (
      !best || Math.hypot(handle.x - x, handle.y - y) < Math.hypot(best.x - x, best.y - y) ? handle : best
    ), null);
    if (Math.hypot(nearest.x - x, nearest.y - y) > 24) return;
    activeShapeEditor = { kind, index, mode: nearest.mode, canvas };
    return;
  }

  if (kind === "filter") {
    activeShapeEditor = { kind, index, mode: "response", canvas };
    return;
  }

  if (kind === "lfo") {
    const lfo = state.lfos[index];
    const handle = getLfoVisualHandle(canvas, lfo);
    if (Math.hypot(handle.x - x, handle.y - y) <= 24) {
      activeShapeEditor = { kind, index, mode: "visualCurve", canvas };
    }
    return;
  }

  if (kind === "master") {
    const handles = getMasterEqHandles(canvas);
    const nearest = handles.reduce((best, handle) => (
      !best || Math.hypot(handle.x - x, handle.y - y) < Math.hypot(best.x - x, best.y - y) ? handle : best
    ), null);
    if (Math.hypot(nearest.x - x, nearest.y - y) <= 28) {
      activeShapeEditor = { kind, index, mode: nearest.mode, canvas };
      return;
    }
    activeShapeEditor = { kind, index, mode: "masterGain", canvas };
  }
}

function updateShapeEdit(clientX, clientY) {
  if (!activeShapeEditor) return;
  const { kind, index, mode, canvas } = activeShapeEditor;
  const { x, y } = canvasPointFromClient(canvas, clientX, clientY);

  if (kind === "envelope") {
    const env = state.envelopes[index];
    const geometry = getEnvelopeGeometry(canvas, env);
    const normalizedY = clamp(1 - (y - geometry.top) / (geometry.bottom - geometry.top), 0, 1);

    if (mode === "delay") {
      env.delay = clamp((x - geometry.left) / geometry.timeScale, 0, 2);
    }
    if (mode === "attackCurve") {
      env.attackCurveX = clamp((x - geometry.delayX) / Math.max(geometry.attackX - geometry.delayX, 1), 0.12, 0.88);
      env.attackCurveY = normalizedY;
    }
    if (mode === "attack") {
      env.attack = clamp((x - geometry.delayX) / geometry.timeScale, 0.001, 2);
    }
    if (mode === "hold") {
      env.hold = clamp((x - geometry.attackX) / geometry.timeScale, 0, 2);
    }
    if (mode === "decayCurve") {
      env.decayCurveX = clamp((x - geometry.holdX) / Math.max(geometry.decayX - geometry.holdX, 1), 0.12, 0.88);
      const decayDenominator = Math.max(geometry.sustainY - geometry.top, 1);
      env.decayCurveY = clamp((y - geometry.top) / decayDenominator, 0, 1);
    }
    if (mode === "decay") {
      env.decay = clamp((x - geometry.holdX) / geometry.timeScale, 0.01, 3);
      env.sustain = normalizedY;
    }
    if (mode === "releaseCurve") {
      const releaseDenominator = Math.max(geometry.bottom - geometry.sustainY, 1);
      env.releaseCurveY = clamp((y - geometry.sustainY) / releaseDenominator, 0, 1);
    }
    if (mode === "release") {
      env.release = clamp((x - geometry.sustainX) / geometry.timeScale, 0, 4);
    }

    [
      `envelopes.${index}.delay`,
      `envelopes.${index}.hold`,
      `envelopes.${index}.attack`,
      `envelopes.${index}.decay`,
      `envelopes.${index}.sustain`,
      `envelopes.${index}.release`,
    ].forEach((path) => updateControlOutput(path));
    redrawAllVisuals();
    activePresetId = "";
    syncPresetButtons();
    return;
  }

  if (kind === "lfo") {
    const lfo = state.lfos[index];
    const { width, height } = getCanvasMetrics(canvas);
    const left = 8;
    const right = width - 8;
    const top = 8;
    const bottom = height - 4;
    lfo.visualCurveX = clamp((x - left) / Math.max(right - left, 1), 0.12, 0.88);
    lfo.visualCurveY = clamp((y - top) / Math.max(bottom - top, 1), 0, 1);
    redrawAllVisuals();
    activePresetId = "";
    syncPresetButtons();
    return;
  }

  if (kind === "filter") {
    const filter = state.filters[index];
    const { width, height } = getCanvasMetrics(canvas);
    const cutoffNorm = clamp(x / width, 0, 1);
    filter.cutoff = clamp(80 * Math.pow(12000 / 80, cutoffNorm), 80, 12000);
    filter.res = clamp(18 - ((y / height) * 17.9), 0.1, 18);
    updateControlOutput(`filters.${index}.cutoff`);
    updateControlOutput(`filters.${index}.res`);
    redrawAllVisuals();
    activePresetId = "";
    syncPresetButtons();
    return;
  }

  if (kind === "master") {
    if (mode === "masterGain") {
      const { height } = getCanvasMetrics(canvas);
      state.fx.master = Number(clamp((height - 8 - y) / Math.max(height - 20, 1), 0.05, 0.9).toFixed(2));
      updateControlOutput("fx.master");
      updateMasterEqReadout();
      syncEffects();
      redrawAllVisuals();
      activePresetId = "";
      syncPresetButtons();
      return;
    }

    const handles = getMasterEqHandles(canvas);
    const currentHandle = handles.find((handle) => handle.mode === mode);
    if (!currentHandle) return;
    const nextFreq = masterEqXToFreq(x, currentHandle.left, currentHandle.right);
    const normalized = clamp((currentHandle.centerY - y) / currentHandle.amplitude, -1, 1);
    state.fx[mode] = Number(normalized.toFixed(2));
    if (mode === "low") {
      state.fx.lowFreq = Math.round(clamp(nextFreq, 80, state.fx.midFreq * 0.7));
    }
    if (mode === "mid") {
      state.fx.midFreq = Math.round(clamp(nextFreq, state.fx.lowFreq * 1.15, state.fx.highFreq * 0.85));
    }
    if (mode === "high") {
      state.fx.highFreq = Math.round(clamp(nextFreq, state.fx.midFreq * 1.2, 12000));
    }
    updateControlOutput(`fx.${mode}`);
    updateMasterEqReadout();
    syncEffects();
    redrawAllVisuals();
    activePresetId = "";
    syncPresetButtons();
  }
}

function endShapeEdit() {
  const editedKind = activeShapeEditor?.kind;
  activeShapeEditor = null;
  if (editedKind === "envelope" && heldNotes.size > 0) {
    rebuildHeldVoices();
  }
}

function syncPerformanceToggle() {
  const dock = els.performanceBody?.closest(".keyboard-dock");
  if (!dock || performanceToggleButtons.length === 0) return;
  const collapsed = dock.classList.contains("is-collapsed");
  performanceToggleButtons.forEach((button) => {
    button.classList.toggle("enabled", !collapsed);
    button.classList.toggle("disabled", collapsed);
    button.textContent = collapsed ? "Show Performance" : "Hide Performance";
    button.setAttribute("aria-pressed", String(!collapsed));
  });
}

function handleControlChange(path, value, isSelect) {
  const nextValue = isSelect ? value : Number(value);
  setByPath(state, path, nextValue);
  updateControlOutput(path);
  redrawAllVisuals();
  renderMatrixSection();
  els.liveExplanation.textContent = explanationFor(path, nextValue);
  activePresetId = "";
  syncPresetButtons();

  if (path.startsWith("fx.")) syncEffects();
  if (
    path.startsWith("envelopes.") ||
    path.includes("filterRoute") ||
    path.includes("unisonVoices") ||
    path.includes(".enabled")
  ) rebuildHeldVoices();
}

function toggleAssignment(path, targetValue) {
  const routes = getByPath(state, path);
  const index = routes.findIndex((route) => route.target === targetValue);
  if (index >= 0) {
    if (routes.length === 1) return;
    routes.splice(index, 1);
  } else {
    routes.push({ target: targetValue, depth: DEFAULT_ROUTE_DEPTH });
  }
  const base = path.replace(/\.routes$/, "");
  getByPath(state, base).targets = getByPath(state, path).map((route) => route.target);
  renderControls();
  els.liveExplanation.textContent = `Modulation routing updated. One source can now move several destinations at the same time.`;
  activePresetId = "";
  syncPresetButtons();
}

function assignSourceToTarget(sourcePath, targetValue, depth = DEFAULT_ROUTE_DEPTH) {
  const routes = getByPath(state, sourcePath);
  const existing = routes.find((route) => route.target === targetValue);
  if (!existing) {
    routes.push({ target: targetValue, depth });
  } else {
    existing.depth = depth;
  }
  const base = sourcePath.replace(/\.routes$/, "");
  getByPath(state, base).targets = routes.map((route) => route.target);
  renderControls();
  els.liveExplanation.textContent = `Assigned ${getByPath(state, base).label} to ${MOD_TARGETS.find((entry) => entry.value === targetValue)?.label || targetValue}.`;
  activePresetId = "";
  syncPresetButtons();
}

function updateRouteDepth(path, value) {
  setByPath(state, path, Number(value));
  const output = document.querySelector(`[data-route-output="${path}"]`);
  if (output) output.textContent = formatValue(value, "percent");
  redrawAllVisuals();
  activePresetId = "";
  syncPresetButtons();
}

function bindControls() {
  document.addEventListener("pointerdown", (event) => {
    const canvas = event.target.closest("canvas.editable[data-visual-kind]");
    if (!canvas) return;
    updateEnvelopeHandleTooltip(canvas, event.clientX, event.clientY);
    beginShapeEdit(canvas, event.clientX, event.clientY);
    if (activeShapeEditor) {
      event.preventDefault();
    }
  });

  document.addEventListener("pointermove", (event) => {
    const canvas = event.target.closest("canvas.editable[data-visual-kind]");
    if (canvas) {
      updateEnvelopeHandleTooltip(canvas, event.clientX, event.clientY);
    }
    if (!activeShapeEditor) return;
    updateShapeEdit(event.clientX, event.clientY);
    if (activeShapeEditor.canvas?.dataset.visualKind === "envelope") {
      updateEnvelopeHandleTooltip(activeShapeEditor.canvas, event.clientX, event.clientY);
    }
    event.preventDefault();
  });

  document.addEventListener("pointerup", () => {
    endShapeEdit();
    hideHandleTooltip();
  });

  document.addEventListener("pointerleave", (event) => {
    const canvas = event.target.closest?.("canvas.editable[data-visual-kind]");
    if (!canvas || canvas.dataset.visualKind !== "envelope") return;
    hideHandleTooltip();
  }, true);

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest(".module-toggle[data-toggle-path]");
    if (!toggle) return;
    const path = toggle.dataset.togglePath;
    const current = Boolean(getByPath(state, path));
    setByPath(state, path, !current);
    renderControls();
    rebuildHeldVoices();
    els.liveExplanation.textContent = `${path.includes("oscillators") ? getByPath(state, path.replace(/\.enabled$/, "")).label : "Module"} ${!current ? "enabled" : "disabled"}.`;
    activePresetId = "";
    syncPresetButtons();
  });

  document.addEventListener("click", (event) => {
    const reset = event.target.closest(".module-action[data-reset-kind]");
    if (!reset) return;
    resetModuleToDefault(reset.dataset.resetKind, Number(reset.dataset.resetIndex));
  });

  performanceToggleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const dock = els.performanceBody?.closest(".keyboard-dock");
      if (!dock) return;
      dock.classList.toggle("is-collapsed");
      syncPerformanceToggle();
    });
  });

  els.performanceClose?.addEventListener("click", () => {
    const dock = els.performanceBody?.closest(".keyboard-dock");
    if (!dock) return;
    dock.classList.add("is-collapsed");
    syncPerformanceToggle();
  });

  els.savePatch.addEventListener("click", () => {
    saveCurrentPatch();
  });

  document.addEventListener("click", (event) => {
    const tab = event.target.closest("[data-module-tab-group]");
    if (!tab) return;
    activeModuleTabs[tab.dataset.moduleTabGroup] = Number(tab.dataset.moduleTabIndex);
    renderControls();
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLSelectElement) || !target.dataset.path) return;
    handleControlChange(target.dataset.path, target.value, target.tagName === "SELECT");
  });

  document.addEventListener("input", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement) || !target.dataset.routePath) return;
    updateRouteDepth(target.dataset.routePath, target.value);
  });

  document.addEventListener("click", (event) => {
    const chip = event.target.closest(".target-chip");
    if (!chip) return;
    toggleAssignment(chip.dataset.assignPath, chip.dataset.assignValue);
  });

  document.addEventListener("click", (event) => {
    const badge = event.target.closest(".mod-badge[data-jump-source-path]");
    if (!badge) return;
    const row = document.querySelector(`.matrix-route[data-matrix-source-path="${badge.dataset.jumpSourcePath}"][data-matrix-target="${badge.dataset.jumpTarget}"]`);
    if (!row) return;
    row.classList.add("flash");
    row.scrollIntoView({ block: "center", behavior: "smooth" });
    window.setTimeout(() => row.classList.remove("flash"), 1200);
  });

  document.addEventListener("click", (event) => {
    const loadButton = event.target.closest("[data-user-patch-load]");
    if (!loadButton) return;
    const patch = getUserPatches().find((entry) => entry.id === loadButton.dataset.userPatchLoad);
    if (!patch) return;
    applyUserPatch(patch);
  });

  document.addEventListener("click", (event) => {
    const deleteButton = event.target.closest("[data-user-patch-delete]");
    if (!deleteButton) return;
    deleteUserPatch(deleteButton.dataset.userPatchDelete);
  });

  document.addEventListener("dragstart", (event) => {
    const source = event.target.closest(".source-pill");
    if (!source) return;
    event.dataTransfer?.setData("text/mod-source-path", source.dataset.sourcePath);
    event.dataTransfer?.setData("text/mod-source-label", source.dataset.sourceLabel);
  });

  document.addEventListener("dragover", (event) => {
    document.querySelectorAll(".knob-shell.drop-ready").forEach((node) => node.classList.remove("drop-ready"));
    const shell = event.target.closest(".knob-shell[data-mod-target]");
    if (!shell) return;
    event.preventDefault();
    shell.classList.add("drop-ready");
  });

  document.addEventListener("drop", (event) => {
    const shell = event.target.closest(".knob-shell[data-mod-target]");
    document.querySelectorAll(".knob-shell.drop-ready").forEach((node) => node.classList.remove("drop-ready"));
    if (!shell) return;
    event.preventDefault();
    const sourcePath = event.dataTransfer?.getData("text/mod-source-path");
    const targetValue = shell.dataset.modTarget;
    if (!sourcePath || !targetValue) return;
    const rect = shell.getBoundingClientRect();
    const normalized = clamp(1 - (event.clientY - rect.top) / rect.height, 0.15, 1);
    assignSourceToTarget(sourcePath, targetValue, Number(normalized.toFixed(2)));
  });
}

function beginReadoutScrub(output, input, clientX) {
  startKnobInteraction(output, input, clientX);
  activeKnob.axis = "x";
  activeKnob.startX = clientX;
  output.classList.add("active");
}

function startKnobInteraction(shell, input, clientY) {
  activeKnob = {
    shell,
    input,
    startY: clientY,
    startX: 0,
    startValue: Number(input.value),
    min: Number(input.min),
    max: Number(input.max),
    step: Number(input.step),
    axis: "y",
  };
  shell.classList.add("active");
}

function updateKnobInteraction(clientX, clientY) {
  if (!activeKnob) return;
  const range = activeKnob.max - activeKnob.min;
  const delta = activeKnob.axis === "x"
    ? (clientX - activeKnob.startX) / 180
    : (activeKnob.startY - clientY) / 140;
  const raw = activeKnob.startValue + delta * range;
  const stepped = Math.round(raw / activeKnob.step) * activeKnob.step;
  const next = clamp(stepped, activeKnob.min, activeKnob.max);
  activeKnob.input.value = String(next);
  activeKnob.input.dispatchEvent(new Event("input", { bubbles: true }));
}

function endKnobInteraction() {
  if (!activeKnob) return;
  activeKnob.shell.classList.remove("active");
  if (activeKnob.shell.classList.contains("value-readout")) {
    activeKnob.shell.classList.remove("active");
  }
  activeKnob = null;
}

function bindKnobs() {
  document.addEventListener("pointerdown", (event) => {
    const shell = event.target.closest(".knob-shell");
    if (!shell) return;
    const input = document.getElementById(shell.dataset.inputId);
    if (!input) return;
    startKnobInteraction(shell, input, event.clientY);
    event.preventDefault();
  });

  document.addEventListener("pointerdown", (event) => {
    const readout = event.target.closest(".value-readout");
    if (!readout) return;
    const input = document.getElementById(readout.dataset.scrubInput);
    if (!input || input.tagName !== "INPUT") return;
    beginReadoutScrub(readout, input, event.clientX);
    event.preventDefault();
  });

  document.addEventListener("pointermove", (event) => updateKnobInteraction(event.clientX, event.clientY));
  document.addEventListener("pointerup", endKnobInteraction);
  document.addEventListener("pointercancel", endKnobInteraction);

  document.addEventListener("wheel", (event) => {
    const shell = event.target.closest(".knob-shell");
    if (!shell) return;
    const input = document.getElementById(shell.dataset.inputId);
    const step = Number(input.step);
    const current = Number(input.value);
    const next = clamp(current + (event.deltaY < 0 ? step : -step), Number(input.min), Number(input.max));
    input.value = String(next);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    event.preventDefault();
  }, { passive: false });

  document.addEventListener("keydown", (event) => {
    const shell = event.target.closest(".knob-shell");
    if (!shell) return;
    const input = document.getElementById(shell.dataset.inputId);
    const step = Number(input.step);
    const current = Number(input.value);
    if (!["ArrowUp", "ArrowRight", "ArrowDown", "ArrowLeft"].includes(event.key)) return;
    const direction = event.key === "ArrowUp" || event.key === "ArrowRight" ? 1 : -1;
    const next = clamp(current + direction * step, Number(input.min), Number(input.max));
    input.value = String(next);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    event.preventDefault();
  });
}

function bindChordControls() {
  buildScaleRootOptions();
  applyDefaultPerformanceSettings();
  mirroredPerformanceControls.flat().forEach((control) => {
    control.addEventListener("input", () => {
      syncMirroredPerformanceControl(control);
      if ([els.performanceMode, els.performanceModeSecondary].includes(control)) {
        releaseActiveChord();
        releaseActiveKey();
        heldChordDegrees.clear();
        heldKeyDegrees.clear();
      }
      syncMidiPerformanceHighlights();
      renderPerformancePads();
    });
    control.addEventListener("change", () => {
      syncMirroredPerformanceControl(control);
      if ([els.performanceMode, els.performanceModeSecondary].includes(control)) {
        releaseActiveChord();
        releaseActiveKey();
        heldChordDegrees.clear();
        heldKeyDegrees.clear();
      }
      syncMidiPerformanceHighlights();
      renderPerformancePads();
    });
  });
  renderPerformancePads();
}

function getPerformanceDegreeForMidi(midi) {
  for (let degreeIndex = 0; degreeIndex < PERFORMANCE_DEGREES; degreeIndex += 1) {
    if (getScaleDegreeMidi(degreeIndex, 0) + MIDI_PERFORMANCE_OCTAVE_OFFSET === midi) {
      return degreeIndex;
    }
  }
  return null;
}

function syncMidiPerformanceHighlights() {
  midiHeldPerformanceDegrees.clear();
  midiPerformanceNoteMap.forEach((degreeIndex) => {
    if (typeof degreeIndex === "number") {
      midiHeldPerformanceDegrees.add(degreeIndex);
    }
  });
  syncActiveKeys();
}

function getConnectedMidiInputNames() {
  if (!midiAccess) return [];
  return [...midiAccess.inputs.values()]
    .filter((input) => input.state === "connected")
    .map((input) => input.name || "MIDI Input");
}

function disableMidi() {
  midiInputCleanup.forEach((cleanup) => cleanup());
  midiInputCleanup.clear();
  midiHeldNotes.forEach((noteId) => noteOff(noteId, { force: true }));
  midiHeldNotes.clear();
  midiPerformanceNoteMap.clear();
  midiHeldPerformanceDegrees.clear();
  midiPitchBendSemitones = 0;
  midiModWheel = 0;
  midiSustainPedal = false;
  if (midiAccess) {
    midiAccess.onstatechange = null;
  }
  midiAccess = null;
  syncActiveKeys();
  refreshMidiStatus();
  els.liveExplanation.textContent = "MIDI disabled.";
}

function refreshMidiStatus() {
  syncPerformanceOctaveAvailability();
  if (typeof navigator === "undefined" || typeof navigator.requestMIDIAccess !== "function") {
    setMidiStatus("In this browser.");
    updateMidiToggleButton();
    renderPerformancePads();
    return;
  }
  if (!midiAccess) {
    setMidiStatus("Not connected.");
    updateMidiToggleButton();
    renderPerformancePads();
    return;
  }
  const names = getConnectedMidiInputNames();
  setMidiStatus(names.length > 0 ? `${names.join(", ")}` : "Connect a controller.");
  updateMidiToggleButton();
  renderPerformancePads();
}

function handleMidiMessage(event) {
  const [status = 0, data1 = 0, data2 = 0] = event.data || [];
  const command = status & 0xF0;
  const channel = status & 0x0F;
  const noteId = `midi:${channel}:${data1}`;

  if (command === 0x90 && data2 > 0) {
    midiHeldNotes.set(data1, noteId);
    const mappedDegree = getPerformanceDegreeForMidi(data1);
    if (mappedDegree != null) {
      midiPerformanceNoteMap.set(noteId, mappedDegree);
      syncMidiPerformanceHighlights();
      if (getPerformanceMode() === "keys") {
        playKeyDegree(mappedDegree);
      } else {
        playChordDegree(mappedDegree);
      }
      els.liveExplanation.textContent = `MIDI ${mappedDegree + 1}: ${midiToNoteName(data1)} mapped to the performance pad.`;
      return;
    }
    noteOn({
      key: noteId,
      freq: midiToFreq(data1),
      midi: data1,
      channel,
      source: "midi",
      velocity: clamp(data2 / 127, 0, 1),
    });
    els.liveExplanation.textContent = `MIDI In: ${midiToNoteName(data1)} on channel ${channel + 1}.`;
    return;
  }

  if (command === 0x80 || (command === 0x90 && data2 === 0)) {
    midiHeldNotes.delete(data1);
    const mappedDegree = midiPerformanceNoteMap.get(noteId);
    if (mappedDegree != null) {
      midiPerformanceNoteMap.delete(noteId);
      syncMidiPerformanceHighlights();
      if (getPerformanceMode() === "keys") {
        refreshHeldKeyPlayback();
      } else {
        refreshHeldChordPlayback();
      }
      return;
    }
    noteOff(noteId);
    return;
  }

  if (command === 0xB0) {
    if (data1 === 1) {
      midiModWheel = clamp(data2 / 127, 0, 1);
      els.liveExplanation.textContent = `MIDI Mod Wheel: ${Math.round(midiModWheel * 100)}%.`;
      return;
    }
    if (data1 === 64) {
      midiSustainPedal = data2 >= 64;
      if (!midiSustainPedal) {
        releaseSustainedMidiNotes();
      }
      els.liveExplanation.textContent = midiSustainPedal ? "MIDI Sustain Pedal down." : "MIDI Sustain Pedal up.";
    }
    return;
  }

  if (command === 0xE0) {
    const value14Bit = (data2 << 7) | data1;
    midiPitchBendSemitones = ((value14Bit - 8192) / 8192) * 2;
    els.liveExplanation.textContent = `MIDI Pitch Bend: ${midiPitchBendSemitones.toFixed(2)} st.`;
  }
}

function bindMidiInput(input) {
  if (!input || midiInputCleanup.has(input.id)) return;
  const listener = (event) => handleMidiMessage(event);
  input.addEventListener("midimessage", listener);
  midiInputCleanup.set(input.id, () => input.removeEventListener("midimessage", listener));
}

function unbindDisconnectedMidiInputs() {
  if (!midiAccess) return;
  midiInputCleanup.forEach((cleanup, inputId) => {
    const input = midiAccess.inputs.get(inputId);
    if (!input || input.state !== "connected") {
      cleanup();
      midiInputCleanup.delete(inputId);
    }
  });
}

function bindConnectedMidiInputs() {
  if (!midiAccess) return;
  [...midiAccess.inputs.values()].forEach((input) => {
    if (input.state === "connected") bindMidiInput(input);
  });
  unbindDisconnectedMidiInputs();
  refreshMidiStatus();
}

async function enableMidi() {
  if (typeof navigator === "undefined" || typeof navigator.requestMIDIAccess !== "function") {
    refreshMidiStatus();
    return;
  }
  try {
    initAudio();
    if (audioContext?.state === "suspended") {
      await audioContext.resume();
    }
    if (els.audioToggle) {
      els.audioToggle.textContent = "Audio Ready";
    }
    setAppGridLocked(false);
    midiAccess = await navigator.requestMIDIAccess();
    midiAccess.onstatechange = () => {
      bindConnectedMidiInputs();
    };
    bindConnectedMidiInputs();
    els.liveExplanation.textContent = getConnectedMidiInputNames().length > 0
      ? "MIDI connected. External notes now trigger the synth directly."
      : "MIDI enabled. Connect a controller to start playing.";
  } catch {
    setMidiStatus("MIDI access was blocked.");
    updateMidiToggleButton();
    els.liveExplanation.textContent = "MIDI access was blocked by the browser.";
  }
}

function bindMidiSupport() {
  refreshMidiStatus();
  if (!els.midiToggle) return;
  els.midiToggle.addEventListener("click", () => {
    if (midiAccess) {
      disableMidi();
      return;
    }
    enableMidi();
  });
}

function bindWavRecording() {
  updateWavRecordButton();
  setWavRecordStatus("Ready to record the master output.");
  if (!els.wavRecordToggle) return;
  els.wavRecordToggle.addEventListener("click", async () => {
    if (!audioContext) {
      initAudio();
    }
    if (audioContext?.state === "suspended") {
      await audioContext.resume();
    }
    if (els.audioToggle && audioContext) {
      els.audioToggle.textContent = "Audio Ready";
    }
    setAppGridLocked(false);
    if (isRecordingWav) {
      stopWavRecording();
      return;
    }
    startWavRecording();
  });
}

function applyPreset(id) {
  const preset = presets.find((entry) => entry.id === id);
  if (!preset) return;
  const next = normalizeStateTree(cloneState(preset.state));
  activeShapeEditor = null;
  endKnobInteraction();
  Object.keys(state).forEach((key) => delete state[key]);
  Object.assign(state, next);
  activePresetId = id;
  renderControls();
  redrawAllVisuals();
  renderPerformancePads();
  els.presetName.textContent = preset.name;
  els.presetSummary.textContent = preset.summary;
  els.liveExplanation.textContent = preset.summary;
  syncPresetButtons();
  syncEffects();
  rebuildHeldVoices();
}

function bindKeyboardInput() {
  const lookup = new Map(["1", "2", "3", "4", "5", "6", "7", "8"].map((key, index) => [key, index]));
  const octaveLookup = new Map([
    [",", -1],
    ["<", -1],
    [".", 1],
    [">", 1],
  ]);
  const shouldIgnoreKeyboardShortcut = (target) => {
    return target instanceof HTMLInputElement
      || target instanceof HTMLTextAreaElement
      || target instanceof HTMLSelectElement
      || target?.isContentEditable === true
  };
  const updateArrowModifier = (key, isActive) => {
    if (key === "ArrowRight") arrowModifiers.right = isActive;
    if (key === "ArrowLeft") arrowModifiers.left = isActive;
    if (key === "ArrowDown") arrowModifiers.down = isActive;
    if (key === "ArrowUp") arrowModifiers.up = isActive;
    if (getPerformanceMode() === "chords") {
      buildChordPads();
      if (heldChordDegrees.size > 0 || pointerHeldChordDegree != null) {
        refreshHeldChordPlayback();
        const degreeIndex = getPrimaryHeldChordDegree();
        if (degreeIndex != null) {
          els.liveExplanation.textContent = describeChordDegree(degreeIndex);
        }
      }
    } else {
      if (heldKeyDegrees.size > 0 || pointerHeldKeyDegree != null) {
        if (key === "ArrowUp" || key === "ArrowDown") {
          refreshHeldKeyPlayback();
        } else {
          const degreeIndex = getPrimaryHeldKeyDegree();
          if (degreeIndex != null) {
            els.liveExplanation.textContent = describeKeyDegree(degreeIndex);
          }
        }
      }
      updatePerformanceStatus();
    }
  };
  const interceptChordShortcut = (event) => {
    if (isAppGridLocked()) return false;
    if (shouldIgnoreKeyboardShortcut(event.target)) return false;
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      return true;
    }
    if (octaveLookup.has(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      return true;
    }
    if (lookup.has(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      return true;
    }
    return false;
  };

  document.addEventListener("keydown", (event) => {
    interceptChordShortcut(event);
  }, { capture: true });
  document.addEventListener("keyup", (event) => {
    interceptChordShortcut(event);
  }, { capture: true });

  window.addEventListener("keydown", (event) => {
    const target = event.target;
    if (isAppGridLocked()) return;
    if (shouldIgnoreKeyboardShortcut(target)) return;
    if (hasConnectedMidiInput() && lookup.has(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (hasConnectedMidiInput() && (octaveLookup.has(event.key) || ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key))) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (octaveLookup.has(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) {
        shiftPerformanceOctave(octaveLookup.get(event.key));
      }
      return;
    }
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      if (!event.repeat) {
        updateArrowModifier(event.key, true);
      }
      return;
    }
    const degreeIndex = lookup.get(event.key);
    if (degreeIndex == null) return;
    event.preventDefault();
    event.stopPropagation();
    if (getPerformanceMode() === "keys") {
      if (event.repeat || heldKeyDegrees.has(degreeIndex)) return;
      heldKeyDegrees.add(degreeIndex);
      playKeyDegree(degreeIndex);
      return;
    }
    if (event.repeat || heldChordDegrees.has(degreeIndex)) return;
    heldChordDegrees.add(degreeIndex);
    playChordDegree(degreeIndex);
  }, { capture: true });
  window.addEventListener("keyup", (event) => {
    const target = event.target;
    if (isAppGridLocked()) return;
    if (shouldIgnoreKeyboardShortcut(target)) return;
    if (hasConnectedMidiInput() && lookup.has(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (hasConnectedMidiInput() && (octaveLookup.has(event.key) || ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key))) {
      event.preventDefault();
      event.stopPropagation();
      return;
    }
    if (octaveLookup.has(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      updatePerformanceStatus();
      return;
    }
    if (["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp"].includes(event.key)) {
      event.preventDefault();
      event.stopPropagation();
      updateArrowModifier(event.key, false);
      return;
    }
    const degreeIndex = lookup.get(event.key);
    if (degreeIndex == null) return;
    event.preventDefault();
    event.stopPropagation();
    if (getPerformanceMode() === "keys") {
      heldKeyDegrees.delete(degreeIndex);
      if (activeKeyDegree === degreeIndex) {
        releaseActiveKey();
      }
      return;
    }
    heldChordDegrees.delete(degreeIndex);
    if (activeChordDegree === degreeIndex) {
      refreshHeldChordPlayback();
    }
  }, { capture: true });
}

els.audioToggle.addEventListener("click", async () => {
  initAudio();
  if (audioContext.state === "suspended") await audioContext.resume();
  els.audioToggle.textContent = "Audio Ready";
  setAppGridLocked(false);
  updateWavRecordButton();
  els.liveExplanation.textContent = "Audio is on. The knobs, spectrum, and modulation visuals are now linked to the same synth state, so the UI should teach the architecture directly.";
});

normalizeStateTree(state);
renderControls();
buildPresetButtons();
renderUserPatches();
bindChordControls();
bindControls();
bindKnobs();
bindKeyboardInput();
bindMidiSupport();
bindWavRecording();
syncPerformanceToggle();
setAppGridLocked(true);
applyPreset("single-osc");
