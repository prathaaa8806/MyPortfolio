import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, Volume1, VolumeX, FastForward, Sparkles, Radio, Sliders } from 'lucide-react';
import { GenesisSceneEngine } from './GenesisSceneEngine';
import { GenesisSoundFX } from './GenesisSoundFX';
import SignatureCoreLogo from '../SignatureCoreLogo';

export default function GenesisIntro({ onComplete }) {
  const mountRef = useRef(null);
  const engineRef = useRef(null);
  const soundRef = useRef(null);

  const [currentPhase, setCurrentPhase] = useState('dormant');
  const [isAudioMuted, setIsAudioMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);
  const [isTransitioningOut, setIsTransitioningOut] = useState(false);
  const [statusMessage, setStatusMessage] = useState('GENESIS CORE DORMANT // STANDBY INDICATOR ACTIVE');
  const [telemetryPercent, setTelemetryPercent] = useState(0);
  const [needsUserGesture, setNeedsUserGesture] = useState(false);

  useEffect(() => {
    const isReduced = typeof window !== 'undefined' && 
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Lock page scroll during cinematic intro
    document.body.style.overflow = 'hidden';

    // Initialize audio synthesizer instance
    soundRef.current = new GenesisSoundFX();
    setIsAudioMuted(soundRef.current.isMuted);
    setVolume(soundRef.current.getVolume());
    soundRef.current.startCinematicSequence();

    const container = mountRef.current;
    if (!container) return;

    // Initialize 3D Scene Engine
    engineRef.current = new GenesisSceneEngine(container, {
      isReducedMotion: isReduced,
      onProgress: (percent) => {
        setTelemetryPercent(percent);
      },
      onPhaseChange: (phase) => {
        setCurrentPhase(phase);

        if (phase === 'dormant') {
          setStatusMessage('GENESIS CORE DORMANT // STANDBY PROTOCOL ACTIVE');
          soundRef.current?.startCinematicSequence();
        } else if (phase === 'ignition') {
          setStatusMessage('GENESIS CORE INITIALIZING // ROTATIONAL POWER ON');
          soundRef.current?.ensureContext();
        } else if (phase === 'sync') {
          setStatusMessage('ENERGY SYNCHRONIZATION // MECHANICAL LOCKS RELEASED');
        } else if (phase === 'orbit_opening') {
          setStatusMessage('CAPSULE VAULT OPENING // ARC REACTOR STABILIZED');
        } else if (phase === 'entry') {
          setStatusMessage('TRANSIT INITIATED // THE SYSTEM AWAKENS');
          setTimeout(() => {
            setIsTransitioningOut(true);
          }, 380);
        }
      },
      onComplete: () => {
        handleFinish();
      }
    });

    // Check if browser suspended audio context
    if (soundRef.current?.ctx && soundRef.current.ctx.state === 'suspended') {
      setNeedsUserGesture(true);
    }

    const handleResize = () => {
      if (engineRef.current && container) {
        engineRef.current.handleResize(container.clientWidth, container.clientHeight);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === ' ') {
        handleSkip();
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      if (engineRef.current) {
        engineRef.current.dispose();
        engineRef.current = null;
      }
      if (soundRef.current) {
        soundRef.current.stopAll();
        soundRef.current = null;
      }
    };
  }, [onComplete]);

  // Clean finish handler
  const handleFinish = () => {
    document.body.style.overflow = '';
    onComplete?.();
  };

  // Immediate Skip handler with instantaneous audio cutoff
  const handleSkip = () => {
    setIsTransitioningOut(true);
    soundRef.current?.stopAll();
    setTimeout(() => {
      handleFinish();
    }, 350);
  };

  // Screen click handler for browser autoplay restriction release
  const handleUserScreenClick = () => {
    if (soundRef.current) {
      soundRef.current.ensureContext();
      if (soundRef.current.ctx && soundRef.current.ctx.state === 'running') {
        setNeedsUserGesture(false);
      }
    }
  };

  // Toggle Mute
  const toggleSound = (e) => {
    e.stopPropagation();
    if (soundRef.current) {
      soundRef.current.init();
      soundRef.current.ensureContext();
      const muted = soundRef.current.toggleMute();
      setIsAudioMuted(muted);
      setNeedsUserGesture(false);
    }
  };

  // Volume Change
  const handleVolumeChange = (e) => {
    e.stopPropagation();
    const newVol = parseFloat(e.target.value);
    setVolume(newVol);
    if (soundRef.current) {
      soundRef.current.setVolume(newVol);
      if (isAudioMuted && newVol > 0) {
        const muted = soundRef.current.toggleMute();
        setIsAudioMuted(muted);
      }
    }
  };

  // Map Genesis 3D timeline phases to Signature Core 6-stage reveal
  const signatureStage =
    currentPhase === 'dormant'
      ? 'glow'
      : currentPhase === 'ignition'
      ? 'assemble'
      : currentPhase === 'sync'
      ? 'core'
      : currentPhase === 'orbit_opening'
      ? 'sweep'
      : 'settle';

  return (
    <div 
      onClick={handleUserScreenClick}
      className="fixed inset-0 z-[100] bg-[#0B0B0E] text-[#F8F8F8] overflow-hidden select-none font-mono cursor-default"
    >
      {/* 3D WebGL Canvas Viewport */}
      <div ref={mountRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Vignette & Scanlines */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle at center, transparent 35%, rgba(11, 11, 14, 0.78) 100%)'
        }}
      />

      {/* Signature Core Crest Reveal Synchronized with Genesis Ignition & Awakening */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{
          opacity:
            currentPhase === 'dormant'
              ? 0.14
              : currentPhase === 'ignition'
              ? 0.36
              : currentPhase === 'sync' || currentPhase === 'orbit_opening'
              ? 0.72
              : 0.92,
          scale: currentPhase === 'entry' ? 1.06 : 1
        }}
        transition={{ duration: 0.65, ease: 'easeOut' }}
        className="pointer-events-none absolute inset-0 flex items-center justify-center z-[5]"
      >
        <SignatureCoreLogo
          variant="master"
          size={132}
          assemblyStage={signatureStage}
          className="w-24 h-24 sm:w-32 sm:h-32 drop-shadow-[0_0_24px_rgba(215,38,56,0.35)]"
          alt="PM Signature Core Awakening"
        />
      </motion.div>

      {/* Top Left Header HUD */}
      <div className="absolute top-6 left-6 sm:top-8 sm:left-8 z-10 flex items-center gap-3 pointer-events-none">
        <div className="relative flex items-center justify-center shrink-0">
          <SignatureCoreLogo
            variant="compact"
            size={36}
            assemblyStage={signatureStage}
            className="w-8 h-8 sm:w-9 sm:h-9 drop-shadow-[0_0_10px_rgba(215,38,56,0.45)]"
            alt="PM Signature Core"
          />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold tracking-widest text-[#D72638]">PROJECT GENESIS</span>
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#D72638] animate-ping" />
          </div>
          <div className="text-[11px] text-[#A0A0A8] tracking-wider uppercase">
            3D ARC REACTOR TIME CAPSULE
          </div>
        </div>
      </div>

      {/* Top Right Controls: Enhanced Sound FX & Volume Module */}
      <div className="absolute top-6 right-6 sm:top-8 sm:right-8 z-20 flex items-center gap-2">
        
        {/* Interactive Volume Control Capsule */}
        <div 
          className="relative flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#1E1E24]/90 border border-[#2A2A34] hover:border-[#D72638]/60 text-xs font-bold text-[#E8DCC6] backdrop-blur-md transition-all shadow-md group"
          onMouseEnter={() => setShowVolumeSlider(true)}
          onMouseLeave={() => setShowVolumeSlider(false)}
        >
          {/* Mute / Unmute Button */}
          <button
            type="button"
            onClick={toggleSound}
            className="flex items-center gap-1.5 hover:text-[#D72638] transition-colors cursor-pointer"
            title={isAudioMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {isAudioMuted || volume === 0 ? (
              <VolumeX className="w-4 h-4 text-[#A0A0A8]" />
            ) : volume < 0.5 ? (
              <Volume1 className="w-4 h-4 text-[#D72638]" />
            ) : (
              <Volume2 className="w-4 h-4 text-[#D72638]" />
            )}
            <span className="hidden sm:inline-block font-mono text-[11px]">
              {isAudioMuted ? 'MUTED' : `${Math.round(volume * 100)}%`}
            </span>
          </button>

          {/* Smooth Slider Dropdown / Popout */}
          <div className="flex items-center gap-2 pl-1 border-l border-[#2A2A34]">
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={isAudioMuted ? 0 : volume}
              onChange={handleVolumeChange}
              onClick={(e) => e.stopPropagation()}
              className="w-16 sm:w-20 h-1 bg-[#2A2A34] rounded-lg appearance-none cursor-pointer accent-[#D72638]"
              title={`Master Volume: ${Math.round(volume * 100)}%`}
            />
          </div>
        </div>

      </div>

      {/* Center Top Philosophy Quote Tag */}
      <div className="absolute top-16 sm:top-8 inset-x-0 mx-auto w-fit z-10 pointer-events-none text-center px-4">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1E1E24]/85 border border-[#D72638]/30 backdrop-blur-sm text-[11px] tracking-widest text-[#E8DCC6] shadow-lg"
        >
          <Sparkles className="w-3 h-3 text-[#D72638]" />
          <span>THE SYSTEM DOESN'T LOAD. IT AWAKENS.</span>
        </motion.div>
      </div>

      {/* Autoplay Standby Prompt (Disappears on first click or when audio resumes) */}
      <AnimatePresence>
        {needsUserGesture && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-28 inset-x-0 mx-auto w-fit z-10 pointer-events-none text-center px-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#1E1E24]/90 border border-[#D72638]/50 text-[10px] text-[#E8DCC6] tracking-wider animate-pulse shadow-md">
              <Radio className="w-3 h-3 text-[#D72638]" />
              <span>CLICK ANYWHERE TO ENGAGE CINEMATIC AUDIO</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom Center Sci-Fi Telemetry & Synchronization Status HUD */}
      <div className="absolute bottom-6 sm:bottom-10 inset-x-0 mx-auto max-w-lg px-6 z-10 pointer-events-none text-center">
        <div className="space-y-2.5">
          {/* Status Message */}
          <div className="text-xs sm:text-sm font-bold tracking-widest text-[#F8F8F8] flex items-center justify-center gap-2">
            <Radio className="w-3.5 h-3.5 text-[#D72638] shrink-0 animate-pulse" />
            <span className="truncate">{statusMessage}</span>
          </div>

          {/* 5-Step Phase Micro-Indicators */}
          <div className="grid grid-cols-5 gap-1.5 text-[8.5px] font-mono text-[#A0A0A8]">
            <span className={telemetryPercent >= 0 ? "text-[#E8DCC6] font-bold" : "opacity-40"}>
              DORMANT
            </span>
            <span className={telemetryPercent >= 16 ? "text-[#E8DCC6] font-bold" : "opacity-40"}>
              IGNITION
            </span>
            <span className={telemetryPercent >= 40 ? "text-[#E8DCC6] font-bold" : "opacity-40"}>
              SYNC
            </span>
            <span className={telemetryPercent >= 65 ? "text-[#E8DCC6] font-bold" : "opacity-40"}>
              OPENING
            </span>
            <span className={telemetryPercent >= 95 ? "text-[#D72638] font-bold" : "opacity-40"}>
              AWAKEN
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-1.5 bg-[#1E1E24] rounded-full overflow-hidden border border-[#2A2A34] p-[1px]">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-[#D72638] via-[#C49A55] to-[#E8DCC6]"
              animate={{ width: `${telemetryPercent}%` }}
              transition={{ ease: 'linear', duration: 0.1 }}
            />
          </div>

          <div className="flex items-center justify-between text-[10px] text-[#A0A0A8] tracking-widest">
            <span>SYS: PRATHA MORE // v5.0</span>
            <span className="text-[#E8DCC6] font-bold">{telemetryPercent}% SYNCHRONIZED</span>
          </div>
        </div>
      </div>

      {/* Bottom Right Minimal SKIP INTRO Button */}
      <div className="absolute bottom-6 right-6 sm:bottom-8 sm:right-8 z-20">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleSkip();
          }}
          className="group inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#1E1E24]/90 hover:bg-[#D72638] border border-[#2A2A34] hover:border-[#D72638] text-xs font-bold text-[#F8F8F8] backdrop-blur-md transition-all shadow-lg hover:shadow-[#D72638]/30 cursor-pointer"
        >
          <span className="tracking-wider">SKIP INTRO</span>
          <FastForward className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          <kbd className="hidden sm:inline-block text-[9px] px-1.5 py-0.5 rounded bg-black/40 text-[#A0A0A8] border border-[#2A2A34]">
            ESC
          </kbd>
        </button>
      </div>

      {/* Phase 5 Blinding White / Gold / Crimson Energy Transition Screen */}
      <AnimatePresence>
        {isTransitioningOut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: 'easeInOut' }}
            className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center bg-gradient-radial from-[#FFFFFF] via-[#E8DCC6] to-[#0B0B0E]"
          >
            <div className="w-72 h-72 rounded-full bg-[#E8DCC6] blur-3xl opacity-80 animate-ping" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
