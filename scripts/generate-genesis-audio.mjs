import fs from 'fs';
import path from 'path';

// Generate 16-bit PCM Stereo WAV file
const SAMPLE_RATE = 44100;
const DURATION = 7.2; // 7.2 seconds
const TOTAL_SAMPLES = Math.floor(SAMPLE_RATE * DURATION);

const leftChannel = new Float32Array(TOTAL_SAMPLES);
const rightChannel = new Float32Array(TOTAL_SAMPLES);

// Utilities
const PI2 = Math.PI * 2;

// Soft saturation / limiter
function softClip(x) {
  return Math.tanh(x);
}

// Noise generator
function whiteNoise() {
  return Math.random() * 2 - 1;
}

// Envelope helper
function getEnvelope(t, attack, decay, sustain, release, duration) {
  if (t < attack) return t / attack;
  if (t < attack + decay) return 1.0 - (1.0 - sustain) * ((t - attack) / decay);
  if (t < duration - release) return sustain;
  if (t < duration) return sustain * (1.0 - (t - (duration - release)) / release);
  return 0;
}

console.log('Synthesizing cinematic hybrid layers...');

// ========================================================
// LAYER 1: Deep Atmospheric Reactor Hum & Sub Drone (0.0s - 6.5s)
// ========================================================
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const t = i / SAMPLE_RATE;
  if (t > 6.5) continue;

  // Swell envelope: quiet at dormant, builds during ignition & sync
  let amp = 0.18;
  if (t < 1.0) {
    amp = 0.14 * (0.5 + 0.5 * Math.sin(t * PI2 * 0.8)); // breathing
  } else if (t < 2.5) {
    amp = 0.14 + ((t - 1.0) / 1.5) * 0.16;
  } else if (t < 6.0) {
    amp = 0.30 + ((t - 2.5) / 3.5) * 0.25;
  } else {
    amp = 0.55 * (1.0 - (t - 6.0) / 0.5); // fade into impact
  }

  // Pitch slowly rises from 44Hz to 58Hz
  const freq = 44 + Math.min(t, 6.0) * 2.3;
  const lfo = 1.0 + 0.15 * Math.sin(t * PI2 * 1.6);

  // Sub bass (sine)
  const sub = Math.sin(t * PI2 * freq) * 0.65;
  // Detuned stereo pair for wide cinematic field
  const subL = Math.sin(t * PI2 * (freq * 0.998)) * 0.35;
  const subR = Math.sin(t * PI2 * (freq * 1.002)) * 0.35;

  // Warm rich harmonic overtone (laptop speaker presence)
  const harm1 = Math.sin(t * PI2 * (freq * 2)) * 0.28;
  const harm2 = Math.sin(t * PI2 * (freq * 3)) * 0.12;

  const totalHumL = (sub + subL + harm1 + harm2) * amp * lfo;
  const totalHumR = (sub + subR + harm1 + harm2) * amp * lfo;

  leftChannel[i] += totalHumL;
  rightChannel[i] += totalHumR;
}

// ========================================================
// LAYER 2: Futuristic Electronic Startup Signals (1.0s - 2.2s)
// Clean crystalline holographic telemetry chimes
// ========================================================
const chimes = [
  { start: 1.05, freq: 587.33, dur: 0.65, gain: 0.12, pan: -0.3 }, // D5
  { start: 1.25, freq: 880.00, dur: 0.75, gain: 0.14, pan: 0.3 },  // A5
  { start: 1.48, freq: 1174.66, dur: 0.90, gain: 0.15, pan: 0.0 }, // D6
  { start: 1.70, freq: 1396.91, dur: 0.80, gain: 0.10, pan: 0.2 }, // F6
];

chimes.forEach(({ start, freq, dur, gain, pan }) => {
  const startSample = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  for (let j = 0; j < len; j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const env = Math.exp(-tLocal * 4.5); // bell-like natural decay
    // Pure crystal sine + subtle shimmer overtone
    const val = (Math.sin(tLocal * PI2 * freq) * 0.85 + Math.sin(tLocal * PI2 * freq * 2) * 0.15) * env * gain;
    leftChannel[idx] += val * (1 - pan);
    rightChannel[idx] += val * (1 + pan);
  }
});

// ========================================================
// LAYER 3: Mechanical Vault & Servo Machinery (1.0s - 5.8s)
// Servo spin up at 1.0s + Heavy Clamp release at 2.5s + Iris whirr at 4.0s
// ========================================================
// 3A. Servo rotation whirr (1.0s - 3.2s)
{
  const start = 1.0;
  const dur = 2.2;
  const startSample = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  for (let j = 0; j < len; j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const env = Math.sin((tLocal / dur) * Math.PI) * 0.08;
    const servoFreq = 140 + tLocal * 80;
    const val = (Math.sin(tLocal * PI2 * servoFreq) + 0.3 * Math.sin(tLocal * PI2 * servoFreq * 1.5)) * env;
    leftChannel[idx] += val * 0.9;
    rightChannel[idx] += val * 1.1;
  }
}

// 3B. Mechanical Clamp Release Lock (at 2.5s)
// Sharp titanium latch snap + pneumatic hydraulic hiss + heavy iron thud
{
  const start = 2.5;
  const startSample = Math.floor(start * SAMPLE_RATE);
  
  // 1. Titanium Snap Click (50ms)
  for (let j = 0; j < Math.floor(0.06 * SAMPLE_RATE); j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const env = Math.exp(-tLocal * 75);
    const snap = Math.sin(tLocal * PI2 * (1400 - tLocal * 12000)) * env * 0.35;
    leftChannel[idx] += snap;
    rightChannel[idx] += snap;
  }

  // 2. Heavy Iron Hydraulic Thud (280ms)
  for (let j = 0; j < Math.floor(0.35 * SAMPLE_RATE); j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const env = Math.exp(-tLocal * 12);
    const thudFreq = 150 * Math.exp(-tLocal * 10) + 42;
    const thud = Math.sin(tLocal * PI2 * thudFreq) * env * 0.42;
    leftChannel[idx] += thud;
    rightChannel[idx] += thud;
  }

  // 3. Pneumatic Air Release Hiss (400ms filtered noise)
  let noiseFilter = 0;
  for (let j = 0; j < Math.floor(0.45 * SAMPLE_RATE); j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const env = (1.0 - tLocal / 0.45) * Math.min(1.0, tLocal * 30) * 0.09;
    noiseFilter = noiseFilter * 0.85 + whiteNoise() * 0.15; // lowpass noise
    leftChannel[idx] += noiseFilter * env;
    rightChannel[idx] += noiseFilter * env;
  }
}

// 3C. Mechanical Iris Opening Aperture Whirr (at 4.0s - 5.6s)
{
  const start = 4.0;
  const dur = 1.6;
  const startSample = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);
  for (let j = 0; j < len; j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const env = Math.sin((tLocal / dur) * Math.PI) * 0.12;
    // Layered mechanical aperture flutter
    const flutter = Math.sin(tLocal * PI2 * 18);
    const irisFreq = 160 + (tLocal / dur) * 120 + flutter * 15;
    const val = Math.sin(tLocal * PI2 * irisFreq) * env;
    leftChannel[idx] += val * (1 + flutter * 0.2);
    rightChannel[idx] += val * (1 - flutter * 0.2);
  }
}

// ========================================================
// LAYER 4: Orchestral Tension Swell (3.0s - 6.0s)
// Dark cinematic bowed drone in D-minor (D2, A2, D3, F3)
// ========================================================
{
  const start = 3.0;
  const dur = 3.0;
  const startSample = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);

  const notes = [
    { f: 73.42, g: 0.16 }, // D2 (deep cello root)
    { f: 110.0, g: 0.14 }, // A2 (fifth)
    { f: 146.83, g: 0.15 },// D3 (octave)
    { f: 174.61, g: 0.13 },// F3 (minor third)
  ];

  for (let j = 0; j < len; j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    // Exponential tension buildup curve
    const tensionEnv = Math.pow(tLocal / dur, 1.8) * 0.32;
    const vibrato = 1.0 + 0.008 * Math.sin(tLocal * PI2 * 4.8);

    let chordL = 0;
    let chordR = 0;

    notes.forEach(({ f, g }, nIdx) => {
      const oscFreq = f * vibrato;
      // Rich bowed harmonic profile
      const s1 = Math.sin(tLocal * PI2 * oscFreq);
      const s2 = Math.sin(tLocal * PI2 * oscFreq * 2) * 0.45;
      const s3 = Math.sin(tLocal * PI2 * oscFreq * 3) * 0.25;
      const s4 = Math.sin(tLocal * PI2 * oscFreq * 4) * 0.12;
      const combined = (s1 + s2 + s3 + s4) * g;
      const pan = (nIdx % 2 === 0) ? -0.25 : 0.25;
      chordL += combined * (1 - pan);
      chordR += combined * (1 + pan);
    });

    leftChannel[idx] += chordL * tensionEnv;
    rightChannel[idx] += chordR * tensionEnv;
  }
}

// ========================================================
// LAYER 5: Cinematic Riser / Energy Charge Build-up (4.0s - 6.0s)
// Exponential whoosh rising into the impact
// ========================================================
{
  const start = 4.0;
  const dur = 2.0;
  const startSample = Math.floor(start * SAMPLE_RATE);
  const len = Math.floor(dur * SAMPLE_RATE);

  let noiseL = 0;
  let noiseR = 0;

  for (let j = 0; j < len; j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;
    const progress = tLocal / dur;
    const env = Math.pow(progress, 2.2) * 0.26;

    // Filtered noise riser opening up
    const filterAlpha = 0.02 + progress * 0.25;
    noiseL = noiseL * (1 - filterAlpha) + whiteNoise() * filterAlpha;
    noiseR = noiseR * (1 - filterAlpha) + whiteNoise() * filterAlpha;

    // Tonal energy sweep
    const sweepFreq = 120 * Math.pow(800 / 120, progress);
    const tonal = Math.sin(tLocal * PI2 * sweepFreq) * 0.15;

    leftChannel[idx] += (noiseL * 0.7 + tonal) * env;
    rightChannel[idx] += (noiseR * 0.7 + tonal) * env;
  }
}

// ========================================================
// LAYER 6: Final Ignition Impact & Cinematic Sub Boom (6.0s - 7.2s)
// Powerful punchy impact, warm sub boom & cinematic hero transition
// ========================================================
{
  const start = 6.0;
  const startSample = Math.floor(start * SAMPLE_RATE);
  const dur = 1.2;
  const len = Math.floor(dur * SAMPLE_RATE);

  for (let j = 0; j < len; j++) {
    const idx = startSample + j;
    if (idx >= TOTAL_SAMPLES) break;
    const tLocal = j / SAMPLE_RATE;

    // 1. Initial Impact Punch (0 - 80ms)
    const punchEnv = Math.exp(-tLocal * 25);
    const punch = Math.sin(tLocal * PI2 * (110 - tLocal * 450)) * punchEnv * 0.55;

    // 2. Heavy Sub Boom Tail (45Hz decaying to 28Hz)
    const boomEnv = Math.exp(-tLocal * 3.2);
    const boomFreq = 50 * Math.exp(-tLocal * 1.5) + 26;
    const boom = (
      Math.sin(tLocal * PI2 * boomFreq) * 0.7 + 
      Math.sin(tLocal * PI2 * boomFreq * 2) * 0.25
    ) * boomEnv * 0.65;

    // 3. Smooth Hero Transition Atmospheric Breath
    const breathEnv = Math.sin(Math.min(1.0, tLocal / 0.9) * Math.PI) * (1 - tLocal / dur) * 0.15;
    const breath = (Math.sin(tLocal * PI2 * 220) + Math.sin(tLocal * PI2 * 330) * 0.5) * breathEnv;

    const finalVal = (punch + boom + breath);
    leftChannel[idx] += finalVal;
    rightChannel[idx] += finalVal;
  }
}

// ========================================================
// MASTERING & NORMALIZATION:
// Peak limiting, gentle soft saturation, and 16-bit PCM conversion
// ========================================================
let maxPeak = 0;
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  leftChannel[i] = softClip(leftChannel[i]);
  rightChannel[i] = softClip(rightChannel[i]);
  const pL = Math.abs(leftChannel[i]);
  const pR = Math.abs(rightChannel[i]);
  if (pL > maxPeak) maxPeak = pL;
  if (pR > maxPeak) maxPeak = pR;
}

const targetPeak = 0.92; // -0.7 dBFS headroom
const normalizeScale = maxPeak > 0 ? targetPeak / maxPeak : 1.0;

const pcmData = new Int16Array(TOTAL_SAMPLES * 2);
for (let i = 0; i < TOTAL_SAMPLES; i++) {
  const sL = Math.max(-1, Math.min(1, leftChannel[i] * normalizeScale));
  const sR = Math.max(-1, Math.min(1, rightChannel[i] * normalizeScale));
  pcmData[i * 2] = sL < 0 ? sL * 0x8000 : sL * 0x7FFF;
  pcmData[i * 2 + 1] = sR < 0 ? sR * 0x8000 : sR * 0x7FFF;
}

// Build WAV Header
function createWavHeader(sampleRate, numChannels, bitsPerSample, numSamples) {
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = numSamples * numChannels * (bitsPerSample / 8);
  const buffer = Buffer.alloc(44);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16); // Subchunk1Size
  buffer.writeUInt16LE(1, 20);  // AudioFormat (PCM)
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

console.log(`Successfully generated cinematic audio file: ${outputPath} (${(fs.statSync(outputPath).size / 1024).toFixed(1)} KB)`);
