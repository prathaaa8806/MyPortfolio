// Project Genesis - Hybrid Cinematic Audio Engine
// Complete replacement: deep reactor ambience, mechanical vault clanks, electronic startup signals,
// orchestral tension swell, and controlled cinematic sub-boom ignition.

export class GenesisSoundFX {
  constructor() {
    this.ctx = null;
    this.audioBuffer = null;
    this.sourceNode = null;
    this.masterGain = null;
    this.compressor = null;
    this.fallbackAudio = null;

    this.isMuted = false;
    this.volume = 0.85; // Default 85% volume
    this.isPlaying = false;
    this.isLoaded = false;
    this.loadPromise = null;

    // Restore volume and mute states from current session
    if (typeof window !== 'undefined') {
      const savedVol = sessionStorage.getItem('genesis_audio_vol');
      if (savedVol !== null) {
        const parsed = parseFloat(savedVol);
        if (!isNaN(parsed) && parsed >= 0 && parsed <= 1) {
          this.volume = parsed;
        }
      }
      const savedMute = sessionStorage.getItem('genesis_audio_muted');
      if (savedMute === 'true') {
        this.isMuted = true;
      }
    }

    // Preload audio asset immediately
    this.preload();
  }

  // Preload and decode audio data for zero-latency instant playback
  preload() {
    if (typeof window === 'undefined') return;

    this.loadPromise = (async () => {
      try {
        const response = await fetch('/audio/genesis-cinematic.wav?v=ai_synth_v2');
        if (!response.ok) throw new Error('Audio asset fetch failed');
        const arrayBuffer = await response.arrayBuffer();

        this.initContext();
        if (this.ctx) {
          this.audioBuffer = await this.ctx.decodeAudioData(arrayBuffer);
          this.isLoaded = true;
        }
      } catch (err) {
        // Fallback to HTMLAudioElement if WebAudio decoding fails
        try {
          this.fallbackAudio = new Audio('/audio/genesis-cinematic.wav?v=ai_synth_v2');
          this.fallbackAudio.preload = 'auto';
          this.isLoaded = true;
        } catch {}
      }
    })();
  }

  initContext() {
    if (this.ctx || typeof window === 'undefined') return;
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();

      // Master Limiter / Compressor for consistent cinematic punch across devices
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.setValueAtTime(-12, this.ctx.currentTime);
      this.compressor.knee.setValueAtTime(6, this.ctx.currentTime);
      this.compressor.ratio.setValueAtTime(4, this.ctx.currentTime);
      this.compressor.attack.setValueAtTime(0.003, this.ctx.currentTime);
      this.compressor.release.setValueAtTime(0.2, this.ctx.currentTime);

      // Master Gain Node
      this.masterGain = this.ctx.createGain();
      const currentTargetGain = this.isMuted ? 0 : this.volume;
      this.masterGain.gain.setValueAtTime(currentTargetGain, this.ctx.currentTime);

      this.compressor.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);
    } catch {}
  }

  init() {
    this.initContext();
    this.ensureContext();
  }

  ensureContext() {
    if (!this.ctx) {
      this.initContext();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this.isPlaying && this.isLoaded && !this._startingSequence) {
      this.startCinematicSequence();
    }
  }

  // Starts the master synchronized cinematic sound design from 0.0s
  async startCinematicSequence() {
    if (this.isPlaying || this._startingSequence) return;
    this._startingSequence = true;
    try {
      this.initContext();
      if (this.ctx && this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }

      if (!this.isLoaded && this.loadPromise) {
        await this.loadPromise;
      }

      if (this.ctx && this.audioBuffer && this.compressor) {
        // Stop any prior source
        if (this.sourceNode) {
          try { this.sourceNode.stop(); } catch {}
          this.sourceNode.disconnect();
          this.sourceNode = null;
        }

        this.sourceNode = this.ctx.createBufferSource();
        this.sourceNode.buffer = this.audioBuffer;
        this.sourceNode.connect(this.compressor);

        this.sourceNode.onended = () => {
          this.isPlaying = false;
        };

        this.sourceNode.start(0);
        this.isPlaying = true;
      } else if (this.fallbackAudio) {
        this.fallbackAudio.volume = this.isMuted ? 0 : this.volume;
        this.fallbackAudio.currentTime = 0;
        this.fallbackAudio.play().catch(() => {});
        this.isPlaying = true;
      }
    } catch {} finally {
      this._startingSequence = false;
    }
  }

  // Phase-specific triggers (for compatibility with GenesisIntro timeline hooks)
  startReactorHum() {
    this.startCinematicSequence();
  }

  startMechanicalRotation() {
    this.startCinematicSequence();
  }

  playIgnitionFlare() {
    this.startCinematicSequence();
  }

  playMechanicalRelease() {
    this.startCinematicSequence();
  }

  playIrisOpening() {
    this.startCinematicSequence();
  }

  playWarpSurge() {
    this.startCinematicSequence();
  }

  // Volume control (0.0 to 1.0)
  setVolume(newVol) {
    this.volume = Math.max(0, Math.min(1, newVol));
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('genesis_audio_vol', this.volume.toString());
    }

    const targetGain = this.isMuted ? 0 : this.volume;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.05);
    }
    if (this.fallbackAudio) {
      this.fallbackAudio.volume = targetGain;
    }
  }

  getVolume() {
    return this.volume;
  }

  // Toggle Mute
  toggleMute() {
    this.isMuted = !this.isMuted;
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('genesis_audio_muted', this.isMuted ? 'true' : 'false');
    }

    const targetGain = this.isMuted ? 0 : this.volume;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(targetGain, this.ctx.currentTime + 0.05);
    }
    if (this.fallbackAudio) {
      this.fallbackAudio.volume = targetGain;
    }
    return this.isMuted;
  }

  // Immediate full audio stop and resource cleanup (used by Skip Intro & intro completion)
  stopAll() {
    this.isPlaying = false;
    try {
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, this.ctx.currentTime);
        this.masterGain.gain.linearRampToValueAtTime(0.0001, this.ctx.currentTime + 0.05);
      }
      if (this.sourceNode) {
        try { this.sourceNode.stop(); } catch {}
        this.sourceNode.disconnect();
        this.sourceNode = null;
      }
      if (this.fallbackAudio) {
        this.fallbackAudio.pause();
        this.fallbackAudio.currentTime = 0;
      }
      if (this.ctx && this.ctx.state !== 'closed') {
        this.ctx.close().catch(() => {});
      }
    } catch {}
  }
}
