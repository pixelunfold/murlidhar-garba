import React from 'react';
import { motion } from 'motion/react';

/**
 * BackgroundVideo - Repurposed as RoyalFestiveUniverse.
 * Renders an ultra-luxurious, state-of-the-art deep-velvet background.
 * Excludes heavy/clunky video assets. Includes slow-breathing royal-crimson and
 * gold ambient radial aura spotlights, custom sacred geometry patterns, and an elegant layout.
 */
export default function BackgroundVideo() {
  return (
    <div className="fixed inset-0 w-full h-full pointer-events-none z-[-10] overflow-hidden bg-[#040a17]" id="festive-scrolled-background">
      {/* 1. Deep Celestial Base Gradient */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#020612] via-[#051026] to-[#0d0413]" />

      {/* 2. Soft Breathing Royal Crimson Aura Spotlight (Slightly shifted on right) */}
      <motion.div
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.38, 0.48, 0.38],
          x: [0, 40, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-radial from-rose-950/40 via-transparent to-transparent filter blur-3xl pointer-events-none"
      />

      {/* 3. Soft Breathing Indigo & Turquoise Aura Spotlight (Left side) */}
      <motion.div
        animate={{
          scale: [1.1, 0.95, 1.1],
          opacity: [0.25, 0.35, 0.25],
          x: [0, -30, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute bottom-[-10%] left-[-10%] w-[700px] h-[700px] rounded-full bg-radial from-teal-950/25 via-transparent to-transparent filter blur-3xl pointer-events-none"
      />

      {/* 4. Elegant Sacred Geometry Backdrop Grid & Traditional Mandala Lines */}
      <div className="absolute inset-0 opacity-15 mix-blend-color-dodge select-none" style={{ backgroundImage: 'radial-gradient(rgba(244, 201, 93, 0.08) 1.5px, transparent 1.5px)', backgroundSize: '36px 36px' }} />

      {/* Traditional Indian luxury pattern outline silhouettes around corners */}
      <div className="absolute inset-0 opacity-10 mix-blend-screen pointer-events-none">
        {/* Top-left corner design border border line */}
        <svg className="absolute top-0 left-0 w-32 h-32 text-[#F4C95D]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <path d="M 0,0 L 0,80 Q 0,0 80,0 Z" />
          <path d="M 0,0 L 0,60 Q 0,0 60,0 Z" />
          <circle cx="20" cy="20" r="4" />
          <circle cx="40" cy="40" r="2" />
        </svg>

        {/* Top-right corner design border line */}
        <svg className="absolute top-0 right-0 w-32 h-32 text-[#F4C95D] transform scale-x-[-1]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <path d="M 0,0 L 0,80 Q 0,0 80,0 Z" />
          <path d="M 0,0 L 0,60 Q 0,0 60,0 Z" />
          <circle cx="20" cy="20" r="4" />
        </svg>
      </div>

      {/* 5. Fine Layer of Premium Luxury Ambient Shimmer Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#040a17]/95 via-transparent to-[#040a17]/98 pointer-events-none z-0" />
    </div>
  );
}
