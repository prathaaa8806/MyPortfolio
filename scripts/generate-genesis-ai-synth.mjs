import fs from 'fs';
import path from 'path';

// AI Awakening x Premium Digital Synth Audio Generator
// Sample rate: 44.1kHz, 16-bit stereo PCM WAV, Duration: 7.2 seconds
const SAMPLE_RATE = 44100;
const DURATION = 7.2;
const TOTAL_SAMPLES = Math.floor(SAMPLE_RATE * DURATION);

const left = new Float32Array(TOTAL_SAMPLES);
const right = new Float32Array(TOTAL_SAMPLES);

const PI2 = Math.PI * 2;

// Soft saturation / mastering limiter
function tanh(x) {
  return Math.tanh(x);
}

// Lowpass filter single-pole helper
class Lowpass {
  constructor(cutoff, sampleRate) {
    this.alpha = (PI2 * cutoff) / sampleRate;
    this.val = 0;
  }
  process(sample) {
    this.val += this.alpha * (sample - this.val);
    return this.val;
  }
}

console.log('Generating AI Awakening x Premium Digital Synth audio...');

// ========================================================
// 1. DORMANT REACTOR (0.0s - 1.0s -> continues quietly to 6.0s)
// Deep, clean electronic ambient tone. Peaceful, warm synthetic hum.
// ========================================================
{
  for (let i = 0; i < TOTAL_SAMPLES; i++) {
    const t = i / SAMPLE_RATE;
    if (t > 6.2) continue;

    // Amplitude envelope: starts peaceful at 0.12, gently expands as power climbs
    let amp = 0.12;
    if (t < 1.0) {
      // Gentle breathing pulse
      amp = 0.10 * (0.6 + 0.4 * Math.sin(t * PI2 * 0.75));
    } else if (t < 4.0) {
      amp = 0.10 + ((t - 1.0) / 3.0) * 0.14;
    } else {
      amp = 0.24 * (1.0 - (t - 4.0) / 2.2); // graceful fade before final ignition
    }

    // Clean fundamental tone (D1 = 36.7Hz, D2 = 73.4Hz, A2 = 110Hz)
    const f1 = 36.7;
    const f2 = 73.4;
    const f3 = 110.0;

    // Stereo phase modulation for lush spatial width
    const s1L = Math.sin(t * PI2 * f1);
    const s1R = Math.sin(t * PI2 * f1 + 0.3);

    const s2L = Math.sin(t * PI2 * f2) * 0.45;
    const s2R = Math.sin(t * PI2 * f2 + 0.5) * 0.45;

    const s3L = Math.sin(t * PI2 * f3) * 0.20;
    const s3R = Math.sin(t * PI2 * f3 + 0.2) * 0.20;

    left[i] += (s1L + s2L + s3L) * amp;
    right[i] += (s1R + s2R + s3R) * amp;
  }
}

// ========================================================
// 2. SYSTEM INITIALIZATION (1.0s - 2.5s)
// Crisp digital activation tones & elegant electronic startup signals
// Futuristic chord: Dmaj9 (D4, F#4, A4, C#5, E5) with FM glass chime timbre
// ========================================================
{
  const chordNotes = [
    { freq: 293.66, delay: 0.00, gain: 0.18, pan: 0.0 },   // D4
    { freq: 369.99, delay: 0.08, gain: 0.16, pan: -0.25 }, // F#4
    { freq: 440.00, delay: 0.16, gain: 0.18, pan: 0.25 },  // A4
    { freq: 554.37, delay: 0.24, gain: 0.15, pan: -0.35 }, // C#5
    { freq: 659.25, delay: 0.32, gain: 0.16, pan: 0.35 },  // E5
  ];

  const startTime = 1.0;

  chordNotes.forEach(({ freq, delay, gain, pan }) => {
    const noteStart = startTime + delay;
    const noteDur = 1.4;
    const startIdx = Math.floor(noteStart * SAMPLE_RATE);
    const len = Math.floor(noteDur * SAMPLE_RATE);

    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const tLocal = j / SAMPLE_RATE;

      // Bell-like smooth exponential decay
      const env = Math.exp(-tLocal * 3.2);

      // 2-operator FM synthesis: Modulator index decays for glassy electric chime
      const modIndex = 1.5 * Math.exp(-tLocal * 4.0);
      const modulator = Math.sin(tLocal * PI2 * (freq * 2.0)) * modIndex;
      const carrier = Math.sin(tLocal * PI2 * freq + modulator);

      // Subtle second harmonic for warm sheen
      const shimmer = Math.sin(tLocal * PI2 * freq * 3.0) * 0.15 * Math.exp(-tLocal * 5.0);

      const val = (carrier + shimmer) * env * gain;
      left[idx] += val * (1.0 - pan);
      right[idx] += val * (1.0 + pan);
    }
  });

  // Rhythmic soft synthetic micro-pulses during initialization (1.4s - 2.4s)
  const pulseTimes = [1.45, 1.70, 1.95, 2.20];
  pulseTimes.forEach((pt, pIdx) => {
    const pStartIdx = Math.floor(pt * SAMPLE_RATE);
    const pLen = Math.floor(0.12 * SAMPLE_RATE);
    const pFreq = 880 + pIdx * 110;

    for (let j = 0; j < pLen; j++) {
      const idx = pStartIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const tLocal = j / SAMPLE_RATE;
      const env = Math.exp(-tLocal * 35.0);
      const val = Math.sin(tLocal * PI2 * pFreq) * env * 0.08;
      left[idx] += val * 0.9;
      right[idx] += val * 1.1;
    }
  });
}

// ========================================================
// 3. ENERGY SYNCHRONIZATION (2.5s - 4.0s)
// Layered digital synth pulses, rhythmic electronic signals & deep clean bass
// ========================================================
{
  const syncStartTime = 2.5;
  const syncDuration = 1.5;

  // 3A. Deep clean electronic bass pulse at 2.5s (latching lock event)
  {
    const startIdx = Math.floor(syncStartTime * SAMPLE_RATE);
    const len = Math.floor(0.6 * SAMPLE_RATE);
    for (let j = 0; j < len; j++) {
      const idx = startIdx + j;
      if (idx >= TOTAL_SAMPLES) break;
      const tLocal = j / SAMPLE_RATE;
      const env = Math.exp(-tLocal * 6.5);
      // Clean 808 sub-pitch slide: 95Hz -> 50Hz
      const pitch = 50 + 45 * Math.exp(-tLocal * 15.0);
      const sub = Math.sin(tLocal * PI2 * pitch) * env * 0.38;
      // Soft digital click transient
      const click = Math.sin(tLocal * PI2 * 1200) * Math.exp(-tLocal * 120.0) * 0.18;
      left[idx] += (sub + click);
      right[idx] += (sub + click);
    }
  }

  // 3B. High-tech rhythmic digital synth arpeggiator (2.6s - 3.9s)
  // Clean, melodic 16th-note pulses climbing up
  const arpNotes = [220, 293.66, 369.99, 440, 554.37, 659.25, 739.98, 880];
  const arpInterval = 0.15; // 150ms per step
  arpNotes.forEach((f, idx) => {
    const noteTime = 2.65 + idx * arpInterval;
    const startIdx = Math.floor(noteTime * SAMPLE_RATE);
    const len = Math.floor(0.18 * SAMPLE_RATE);
    const pan = ((idx % 2 === 0) ? -1 : 1) * 0.3;

    for (let j = 0; j < len; j++) {
      const sampleIdx = startIdx + j;
      if (sampleIdx >= TOTAL_SAMPLES) break;
      const tLocal = j / SAMPLE_RATE;
      const env = Math.exp(-tLocal * 18.0) * (0.09 + (idx / arpNotes.length) * 0.08);

      // Clean digital square/sine blend
      const tone = Math.sin(tLocal * PI2 * f) * 0.75 + Math.sin(tLocal * PI2 * f * 2) * 0.25;
      left[sampleIdx] += tone * env * (1.0 - pan);
      right[sampleIdx] += tone * env * (1.0 + pan);
    }
  });
}

// ========================================================
// 4. REACTOR AWAKENING (4.0s - 6.0s)
// Distinctive futuristic AI activation sound:
// Rich electronic synth pad swell + silky rising lowpass resonant sweep
// ========================================================
{
  const start = 4.0;
  const dur = 2.0;
  const startIdx = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);

  // AI Awakening Polyphonic Synth Chords (D2, A2, F#3, D4, E4, A4)
  const synthVoices = [73.42, 110.0, 185.0, 293.66, 329.63, 440.0];

  for (let j = 0; j < len; j++) {
    const idx = startIdx + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const progress = tLocal / dur;

    // Smooth exponential swell envelope
    const env = Math.pow(progress, 1.6) * 0.28;

    // Subtle stereo detune chorus
    const detune = 1.0 + 0.004 * Math.sin(tLocal * PI2 * 3.5);

    let chordL = 0;
    let chordR = 0;

    synthVoices.forEach((vFreq, vIdx) => {
      // Warm analog-style saw/pulse hybrid
      const phase1 = (tLocal * vFreq) % 1.0;
      const phase2 = (tLocal * vFreq * detune + 0.25) % 1.0;
      const saw1 = (2.0 * phase1 - 1.0) * 0.5;
      const saw2 = (2.0 * phase2 - 1.0) * 0.5;

      const pan = (vIdx % 2 === 0 ? -0.25 : 0.25);
      chordL += (saw1 + saw2) * (1.0 - pan);
      chordR += (saw1 + saw2) * (1.0 + pan);
    });

    // Clean rising energy sweep (sine frequency sweep 180Hz -> 750Hz)
    const sweepFreq = 180 * Math.pow(750 / 180, progress);
    const sweepTone = Math.sin(tLocal * PI2 * sweepFreq) * 0.12 * Math.pow(progress, 2.0);

    left[idx] += (chordL * 0.18 + sweepTone) * env;
    right[idx] += (chordR * 0.18 + sweepTone) * env;
  }
}

// ========================================================
// 5. FINAL IGNITION (6.0s - 6.5s)
// Short, powerful synthetic energy burst + deep electronic bass impact
// Satisfying, controlled, modern (no distorted generic boom)
// ========================================================
{
  const start = 6.0;
  const startIdx = Math.floor(start * SAMPLE_RATE);
  const dur = 1.2;
  const len = Math.floor(dur * SAMPLE_RATE);

  for (let j = 0; j < len; j++) {
    const idx = startIdx + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;

    // 5A. Clean punchy synthetic transient (0 - 60ms)
    const punchEnv = Math.exp(-tLocal * 35.0);
    const punchPitch = 120 * Math.exp(-tLocal * 40.0) + 40;
    const punch = Math.sin(tLocal * PI2 * punchPitch) * punchEnv * 0.48;

    // 5B. Pure deep electronic sub-bass (42Hz round sine, zero distortion)
    const subEnv = Math.exp(-tLocal * 3.8);
    const sub = Math.sin(tLocal * PI2 * 42.0) * subEnv * 0.62;

    // 5C. Warm electronic octave harmonic (84Hz) for phone/laptop speakers
    const warmHarmonic = Math.sin(tLocal * PI2 * 84.0) * subEnv * 0.25;

    // 5D. Shimmering digital release tail (D6 = 1174Hz, A5 = 880Hz soft pad decay)
    const tailEnv = Math.exp(-tLocal * 2.2) * (1.0 - Math.exp(-tLocal * 15.0));
    const tailTone = (
      Math.sin(tLocal * PI2 * 1174.66) * 0.5 + 
      Math.sin(tLocal * PI2 * 880.00) * 0.5
    ) * tailEnv * 0.15;

    const burst = punch + sub + warmHarmonic + tailTone;
    left[idx] += burst;
    right[idx] += burst;
  }
}

// ========================================================
// 6. HERO TRANSITION (6.5s - 7.2s)
// Smooth digital transition sound gradually fading into silence
// ========================================================
{
  const start = 6.4;
  const dur = 0.8;
  const startIdx = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);

  for (let j = 0; j < len; j++) {
    const idx = startIdx + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    // Cosine ease-out into absolute silence
    const fadeOut = 0.5 * (1.0 + Math.cos((tLocal / dur) * Math.PI));
    left[idx] *= fadeOut;
    right[idx] *= fadeOut;
  }

  // Ensure absolute silence at the end
  const silenceStart = Math.floor(7.15 * SAMPLE_RATE);
  for (let i = silenceStart; i < TOTAL_SAMPLES; i++) {
    left[i] = 0;
    right[i] = 0;
  }
}

// ========================================================
// MASTERING & NORMALIZATION
// ========================================================
let maxPeak = 0;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  left[i] = tanh(left[i]);
  right[i] = tanh(right[i]);
  const pL = Math.abs(left[i]);
  const pR = Math.abs(right[i]);
  if (pL > maxPeak) maxPeak = pL;
  if (pR > maxPeak) maxPeak = pR;
}

const targetPeak = 0.90; // -0.9 dBFS headroom
const scale = maxPeak > 0 ? targetPeak / maxPeak : 1.0;

const pcmData = new Int16Array(TOTAL_SAMPLES * 2);
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const sL = Math.max(-1, Math.min(1, left[i] * scale));
  const sR = Math.max(-1, Math.min(1, right[i] * scale));
  pcmData[i * 2] = sL < 0 ? sL * 0x8000 : sL * 0x7FFF;
  pcmData[i * 2 + 1] = sR < 0 ? sR * 0x8000 : sR * 0x7FFF;
}

// WAV Header Builder
function createWavHeader(sampleRate, numChannels, bitsPerSample, numSamples) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = numSamples * numChannels * (bitsPerSample / 8);
  const buffer = Buffer.alloc(44);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20); // PCM
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  return buffer;
}

const wavHeader = createWavHeader(SAMPLE_RATE, 2, 16, TOTAL_SAMPLES);
const audioBuffer = Buffer.from(pcmData.buffer);

const outputDir = path.resolve('public/audio');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'genesis-cinematic.wav');
fs.writeFileSync(outputPath, Buffer.concat([wavHeader, audioBuffer]));

console.log(`Successfully generated AI Awakening x Digital Synth audio: ${outputPath} (${(fs.statSync(outputPath).size / 1024).toFixed(1)} KB)`);
