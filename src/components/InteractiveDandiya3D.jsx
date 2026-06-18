import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Play, Drum, AudioLines, Music } from 'lucide-react';
import { audioEngine } from '../utils/audioEngine';

/**
 * InteractiveDandiya3D - Upgraded into "Gujarati Heritage Rhythm Instrument & Visualizer"
 * Fully responsive, high-performance, offering 3 interactive modes:
 * - DANDIYA (wooden sound + spark collisions)
 * - DHOL DRUM (deep synthesized drum beat + concentric shockwave waves)
 * - TAALI CLAP (authentic woodblock clap + star flares)
 */
export default function InteractiveDandiya3D() {
  const [activeMode, setActiveMode] = useState('dandiya'); // 'dandiya' | 'dhol' | 'taali'
  const [isStriking, setIsStriking] = useState(false);
  const [triggerCount, setTriggerCount] = useState(0);
  const [ripples, setRipples] = useState([]);
  const canvasRef = useRef(null);

  // Safe Web Audio API synthesizers for Dhol / Clap
  const playCustomSound = (type) => {
    try {
      // Use parent app's audioEngine context if initialized
      audioEngine.init();
      const ctx = audioEngine.ctx;
      if (!ctx) {
        // Fallback or double guard
        if (type === 'dandiya') audioEngine.playClashSound();
        return;
      }

      const now = ctx.currentTime;

      if (type === 'dandiya') {
        audioEngine.playClashSound();
      } else if (type === 'dhol') {
        // Synthesizing a powerful deep Indian Dhol bass beat
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = 'sine';
        // Fast pitch envelope from 145Hz down to 55Hz represents dynamic drum head stretch
        osc.frequency.setValueAtTime(145, now);
        osc.frequency.exponentialRampToValueAtTime(55, now + 0.14);

        gainNode.gain.setValueAtTime(0.5, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.35);

        // Add a secondary snap (stick strike on the wood rim)
        const snapOsc = ctx.createOscillator();
        const snapGain = ctx.createGain();
        snapOsc.type = 'triangle';
        snapOsc.frequency.setValueAtTime(450, now);
        snapGain.gain.setValueAtTime(0.12, now);
        snapGain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        snapOsc.connect(snapGain);
        snapGain.connect(ctx.destination);

        osc.start(now);
        snapOsc.start(now);

        osc.stop(now + 0.4);
        snapOsc.stop(now + 0.05);
      } else if (type === 'taali') {
        // Synthesizing a crisp manual clap echo
        const osc = ctx.createOscillator();
        const gainNode = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(320, now);
        osc.frequency.exponentialRampToValueAtTime(180, now + 0.08);

        gainNode.gain.setValueAtTime(0.4, now);
        gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

        osc.connect(gainNode);
        gainNode.connect(ctx.destination);

        osc.start(now);
        osc.stop(now + 0.15);
      }
    } catch (e) {
      console.warn('Audio synthesis failed or was blocked by browser autoplay policy:', e);
    }
  };

  const handleActionTrigger = (e) => {
    if (isStriking) return;
    setIsStriking(true);
    setTriggerCount((prev) => prev + 1);

    // Play corresponding optimized audio output
    playCustomSound(activeMode);

    // If canvas is available, trigger a particle spurt
    const canvas = canvasRef.current;
    if (canvas) {
      const gl = canvas.getContext('2d');
      if (gl) {
        // Add dynamic visual shockwave ripple
        const rect = canvas.getBoundingClientRect();
        const interactionX = e ? (e.clientX - rect.left) : (rect.width / 2);
        const interactionY = e ? (e.clientY - rect.top) : (rect.height / 2);

        setRipples((prev) => [
          ...prev,
          { id: Date.now(), x: interactionX, y: interactionY, scale: 0 }
        ]);
      }
    }

    // Reset strike states
    setTimeout(() => {
      setIsStriking(false);
    }, activeMode === 'dhol' ? 200 : 350);
  };

  // Keep visual concentric ripples neat and cleaned up
  useEffect(() => {
    if (ripples.length > 0) {
      const timer = setTimeout(() => {
        setRipples((prev) => prev.slice(1));
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [ripples]);

  return (
    <div
      className="relative flex flex-col w-full max-w-lg h-[400px] sm:h-[460px] rounded-3xl bg-gradient-to-b from-[#0e1830] via-[#081226] to-[#040915] border border-white/10 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)] overflow-hidden"
      id="cultural-interactive-dashboard"
    >
      {/* 1. Header Navigation Bar of Instruments */}
      <div className="flex border-b border-white/[0.08] bg-white/[0.02]">
        {[
          { id: 'dandiya', label: 'Dandiya Sticks', icon: Music },
          { id: 'dhol', label: 'Double Side Dhol', icon: Drum },
          { id: 'taali', label: 'Rhythm Taali', icon: AudioLines },
        ].map((mode) => {
          const Icon = mode.icon;
          return (
            <button
              key={mode.id}
              onClick={() => {
                setActiveMode(mode.id);
                setTriggerCount(0);
              }}
              className={`flex-1 py-3.5 flex flex-col items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider transition-all border-b-2 cursor-pointer ${
                activeMode === mode.id
                  ? 'border-[#F4C95D] text-[#F4C95D] bg-[#F4C95D]/5'
                  : 'border-transparent text-gray-400 hover:text-[#FFF8EC] hover:bg-white/[0.01]'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{mode.label}</span>
            </button>
          );
        })}
      </div>

      {/* 2. Interactive Audio Sandbox Canvas Interface */}
      <div
        className="flex-grow relative flex items-center justify-center cursor-pointer select-none group touch-none"
        onClick={handleActionTrigger}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === ' ' || e.key === 'Enter') {
            e.preventDefault();
            handleActionTrigger();
          }
        }}
      >
        {/* Subtle geometric glowing backdrop inside instrumental cell */}
        <div className="absolute inset-x-0 bottom-4 h-28 bg-[#F4C95D]/5 rounded-full filter blur-3xl" />
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />

        {/* Dynamic Multi-mode rendering content */}
        <AnimatePresence mode="wait">
          {activeMode === 'dandiya' && (
            <motion.div
              key="dandiya-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex items-center justify-center"
            >
              {/* Left Stick (Crimson Gold) */}
              <motion.div
                animate={
                  isStriking
                    ? { x: [0, 45, 0], y: [0, 20, 0], rotate: [-25, 10, -25] }
                    : { x: [0, -2, 0], y: [0, -4, 0], rotate: [-24, -28, -24] }
                }
                transition={{
                  duration: isStriking ? 0.28 : 6,
                  repeat: isStriking ? 0 : Infinity,
                  ease: isStriking ? 'easeOut' : 'easeInOut',
                }}
                className="absolute origin-bottom-left left-[22%] bottom-14 w-5 sm:w-6 h-[200px] sm:h-[260px] rounded-t-full bg-gradient-to-r from-[#D13B8A] via-[#E11D48] to-[#9D1D49] border-l border-white/20 shadow-[0_15px_30px_rgba(225,29,72,0.25)] flex flex-col justify-between py-4"
              >
                <div className="w-full h-6 bg-gradient-to-r from-[#FFF2D4] via-[#F4C95D] to-[#E5A93B] border-y border-white/20" />
                <div className="space-y-4 flex flex-col items-center">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2.5 rounded-full bg-white/90 border border-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                  ))}
                </div>
                <div className="w-full h-4 bg-gradient-to-r from-[#F4C95D] to-[#D89E23] rounded-b-md" />
              </motion.div>

              {/* Right Stick (Emerald Gold) */}
              <motion.div
                animate={
                  isStriking
                    ? { x: [0, -45, 0], y: [0, 20, 0], rotate: [25, -10, 25] }
                    : { x: [0, 2, 0], y: [0, -4, 0], rotate: [24, 28, 24] }
                }
                transition={{
                  duration: isStriking ? 0.28 : 6,
                  repeat: isStriking ? 0 : Infinity,
                  ease: isStriking ? 'easeOut' : 'easeInOut',
                }}
                className="absolute origin-bottom-right right-[22%] bottom-14 w-5 sm:w-6 h-[200px] sm:h-[260px] rounded-t-full bg-gradient-to-r from-[#0EA5A8] via-[#0D9488] to-[#115E59] border-r border-white/20 shadow-[0_15px_30px_rgba(13,148,136,0.25)] flex flex-col justify-between py-4"
              >
                <div className="w-full h-6 bg-gradient-to-r from-[#FFF2D4] via-[#F4C95D] to-[#E5A93B] border-y border-white/20" />
                <div className="space-y-4 flex flex-col items-center">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-2.5 h-2.5 rounded-full bg-white/90 border border-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
                  ))}
                </div>
                <div className="w-full h-4 bg-gradient-to-r from-[#F4C95D] to-[#D89E23] rounded-b-md" />
              </motion.div>
            </motion.div>
          )}

          {activeMode === 'dhol' && (
            <motion.div
              key="dhol-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col items-center justify-center p-8"
            >
              <div className="relative">
                {/* Traditional Drum wooden barrel outline silhouette */}
                <motion.div
                  animate={isStriking ? { scale: [1, 1.06, 1], rotate: [0, -3, 0] } : {}}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="w-44 h-44 rounded-full bg-radial from-[#4e2206] to-[#1d0d02] border-[6px] border-[#F4C95D] shadow-[0_20px_45px_rgba(244,201,93,0.15)] flex flex-col items-center justify-center relative p-1 group-hover:border-amber-400 transition-colors"
                >
                  <div className="absolute inset-4 rounded-full border-2 border-dashed border-[#F4C95D]/30" />
                  <span className="font-mono text-[8px] uppercase tracking-[0.25em] text-[#F4C95D]/60 mb-2">DHOL SKIN</span>
                  <span className="font-sans text-xs font-black text-[#FFF8EC] uppercase tracking-wider text-center">
                    TAP CENTER TO<br />DRUM BEAT
                  </span>
                  
                  {/* Outer ropes and loop holders decoration */}
                  {[...Array(8)].map((_, i) => {
                    const angle = (i * Math.PI) / 4;
                    return (
                      <div
                        key={i}
                        className="absolute w-3 h-3 bg-[#E5A93B]/80 rounded-full border border-black"
                        style={{
                          left: `${50 + Math.cos(angle) * 51}%`,
                          top: `${50 + Math.sin(angle) * 51}%`,
                          transform: 'translate(-50%, -50%)',
                        }}
                      />
                    );
                  })}
                </motion.div>

                {/* Left drum mallet */}
                <motion.div
                  animate={isStriking ? { rotate: [-10, -35, -10], y: [0, 8, 0] } : {}}
                  transition={{ duration: 0.18 }}
                  className="absolute origin-bottom-right -left-12 top-6 w-14 h-3 bg-[#FFF8EC] rounded-full border border-[#4e2206] shadow-md flex items-center justify-end pr-1"
                >
                  <div className="w-4 h-4 rounded-full bg-[#E11D48] border border-white" />
                </motion.div>

                {/* Right stick mallet */}
                <motion.div
                  animate={isStriking ? { rotate: [10, 35, 10], y: [0, 8, 0] } : {}}
                  transition={{ duration: 0.18 }}
                  className="absolute origin-bottom-left -right-12 top-6 w-14 h-2.5 bg-[#FFF8EC] rounded-full border border-[#4e2206] shadow-md flex items-center justify-start pl-1"
                >
                  <div className="w-3.5 h-3.5 rounded-full bg-[#F4C95D]" />
                </motion.div>
              </div>
            </motion.div>
          )}

          {activeMode === 'taali' && (
            <motion.div
              key="taali-view"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="absolute inset-0 flex flex-col items-center justify-center"
            >
              <div className="relative flex items-center gap-12 sm:gap-16">
                {/* Left Hand Silhouette */}
                <motion.div
                  animate={
                    isStriking
                      ? { x: [0, 40, 0], rotate: [0, 8, 0] }
                      : { x: [0, -3, 0], y: [0, -4, 0] }
                  }
                  transition={{ duration:isStriking ? 0.2 : 4, ease: 'easeOut', repeat: isStriking ? 0 : Infinity }}
                  className="w-16 h-28 bg-[#FFF8EC]/5 border border-white/10 rounded-t-full rounded-r-3xl flex items-center justify-center shadow-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="font-mono text-[9px] uppercase font-bold text-[#F4C95D] tracking-widest -rotate-90">TAALI ✦</span>
                </motion.div>

                {/* Right Hand Silhouette */}
                <motion.div
                  animate={
                    isStriking
                      ? { x: [0, -40, 0], rotate: [0, -8, 0] }
                      : { x: [0, 3, 0], y: [0, -4, 0] }
                  }
                  transition={{ duration: isStriking ? 0.2 : 4, ease: 'easeOut', repeat: isStriking ? 0 : Infinity }}
                  className="w-16 h-28 bg-[#FFF8EC]/5 border border-white/10 rounded-t-full rounded-l-3xl flex items-center justify-center shadow-lg hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <span className="font-mono text-[9px] uppercase font-bold text-emerald-400 tracking-widest rotate-90">✦ TAALI</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 3. Concentric Dynamic Flash/Ripples upon tap stroke */}
        <AnimatePresence>
          {ripples.map((rip) => (
            <motion.div
              key={rip.id}
              initial={{ scale: 0.2, opacity: 1 }}
              animate={{ scale: 2.8, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className="absolute w-24 h-24 rounded-full border-2 border-[#F4C95D] pointer-events-none"
              style={{
                left: rip.x - 48,
                top: rip.y - 48,
                boxShadow: '0 0 15px rgba(244,201,93,0.3)',
              }}
            />
          ))}
        </AnimatePresence>

        {isStriking && activeMode === 'dandiya' && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            {/* Outward flying mini sparks */}
            {[...Array(6)].map((_, i) => {
              const angle = (i * Math.PI) / 3;
              const distance = 70 + Math.random() * 40;
              const dx = Math.cos(angle) * distance;
              const dy = Math.sin(angle) * distance;
              return (
                <motion.div
                  key={i}
                  initial={{ x: 0, y: 0, scale: 1.2, opacity: 1 }}
                  animate={{ x: dx, y: dy, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut' }}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    backgroundColor: i % 2 === 0 ? '#F4C95D' : '#E11D48',
                    boxShadow: '0 0 8px rgba(244,201,93,0.8)',
                  }}
                />
              );
            })}
          </div>
        )}
      </div>

      {/* 4. Console Bottom Bar with play count indicator */}
      <div className="py-3 px-5 border-t border-white/[0.08] bg-black/40 flex items-center justify-between">
        <span className="font-mono text-[9px] text-[#F4C95D] font-extrabold uppercase tracking-widest flex items-center gap-1.5 leading-none">
          <Play className="w-2.5 h-2.5 fill-[#F4C95D] animate-pulse" />
          {triggerCount > 0 ? `Interactive Loop Claps: ${triggerCount}` : 'Click / Tap Panel to Jam'}
        </span>
        <span className="font-mono text-[8px] text-gray-500 uppercase tracking-widest">
          AUTHENTIC SYNTH • LATENCY-FREE
        </span>
      </div>
    </div>
  );
}
