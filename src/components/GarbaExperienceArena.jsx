import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Star, Sparkles, ChevronRight, Bookmark } from 'lucide-react';

/**
 * GarbaExperienceArena - Showcases the 12+ official folk styles taught under Lord Krishna's blessing.
 * Simple, accessible tabs with fluid, performance-optimized animations.
 */
export default function GarbaExperienceArena() {
  const [selectedCategory, setSelectedCategory] = useState('traditional');

  const danceStyles = {
    traditional: {
      tag: 'Classic Roots',
      title: 'Traditional Folk Core',
      desc: 'The original communal celebrations embodying Gujarat’s ancient heartbeat. Taught from the absolute basics up to complete stage maturity.',
      items: [
        { name: 'Traditional Garba', detail: 'Graceful multi-clap circular steps and standard synchronised group pivots.' },
        { name: 'Classic Dodhiya', detail: 'The absolute staple of Navratri—elaborate 2-step, 4-step, and multi-step patterns.' },
        { name: 'Dandiya Raas', detail: 'Rhythmic stick play with complex weaving paths, partner exchanges, and elegant lines.' },
        { name: 'Kutchi Style Garba', detail: 'Earthy, ground-vibrating regional rhythms originating from the Kutch culture.' },
      ],
      color: '#F4C95D',
    },
    energetic: {
      tag: 'High Speed Beats',
      title: 'Communal & Rhythmic',
      desc: 'High-intensity communal folk steps requiring rigorous rhythm control and immense stamina. Taught with perfect posture pacing.',
      items: [
        { name: 'Hinch Rhythms', detail: 'Fast, heavy-clapping cyclic loops typically starting in slow strides and speeding up.' },
        { name: 'Hudo Traditional', detail: 'Robust folk dance mimicking bird flaps, heavy leg stomps, and highly spirited hand slaps.' },
        { name: 'Dakla Performance', detail: 'Mystic devotional tempos typically performed to high-tempo and hypnotic dhol beats.' },
        { name: 'Langdi Style', detail: 'Single-leg balancing circular folk hops requiring immaculate control and balance.' },
      ],
      color: '#E11D48',
    },
    performance: {
      tag: 'Elite Showcase',
      title: 'Acrobatic & Freestyle',
      desc: 'Advanced stage styling and acrobatic maneuvers that make performers stand out in premium Navratri competitions and mega stages.',
      items: [
        { name: 'Barrel Jump', detail: 'A spectacular acrobatic leap and twist over colleagues, a signature elite Garba stunt.' },
        { name: 'Bethak Postures', detail: 'Extremely physical rapid squat jumps and circular sweeps, showing flexibility.' },
        { name: 'Popatiyu Choreography', detail: 'Playful, modern fast footwork with rapid pivots and stylized hand gestures.' },
        { name: 'Freestyle Garba', detail: 'Custom choreography blending traditional templates with contemporary showmanship.' },
      ],
      color: '#0ea589',
    },
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto select-none" id="garba-experience">
      <div className="text-center mb-16" id="arena-title-block">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#E11D48] font-extrabold flex items-center justify-center gap-1.5">
          Level-Up Your Dancing
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          Explore Our <span className="text-[#F4C95D]">Twelve Folk Styles</span>
        </h2>
        <div className="w-16 h-1.5 bg-[#E11D48] mx-auto mt-6 rounded-full" />
      </div>

      {/* Responsive Filter Grid */}
      <div className="flex flex-col sm:flex-row justify-center gap-3 mb-12">
        {Object.keys(danceStyles).map((slug) => (
          <button
            key={slug}
            onClick={() => setSelectedCategory(slug)}
            className={`px-5 py-3 rounded-full font-mono text-[10px] font-extrabold uppercase tracking-widest transition-all cursor-pointer border ${
              selectedCategory === slug
                ? 'bg-[#F4C95D] text-[#081428] border-[#F4C95D] shadow-[0_4px_15px_rgba(244,201,93,0.25)]'
                : 'bg-[#081428]/60 text-gray-300 border-white/[0.08] hover:border-white/20 hover:text-white'
            }`}
            aria-label={`Show ${danceStyles[slug].title}`}
          >
            {danceStyles[slug].title}
          </button>
        ))}
      </div>

      {/* Styled Deck Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch min-h-[380px]">
        {/* Category Description Board */}
        <div className="lg:col-span-5 p-8 rounded-2xl bg-[#081428]/85 border border-white/[0.04] shadow-xl backdrop-blur-md flex flex-col justify-between">
          <div className="space-y-6">
            <span
              className="px-3 py-1 rounded text-[8px] font-mono uppercase font-black tracking-widest border"
              style={{
                color: danceStyles[selectedCategory].color,
                borderColor: `${danceStyles[selectedCategory].color}40`,
                backgroundColor: `${danceStyles[selectedCategory].color}0a`,
              }}
            >
              {danceStyles[selectedCategory].tag}
            </span>
            <h3 className="font-sans text-2xl md:text-3xl font-black text-[#FFF8EC]">
              {danceStyles[selectedCategory].title}
            </h3>
            <p className="font-sans text-sm text-gray-300 leading-relaxed">
              {danceStyles[selectedCategory].desc}
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.05] flex items-center justify-between">
            <span className="font-mono text-[9px] uppercase tracking-widest text-[#F4C95D] font-bold">
              ★ Traditional & Freestyle
            </span>
            <span className="font-mono text-[9px] text-gray-400">
              Murlidhar Syllabus
            </span>
          </div>
        </div>

        {/* Detailed Item List */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AnimatePresence mode="popLayout">
            {danceStyles[selectedCategory].items.map((item, idx) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2, delay: idx * 0.05 }}
                className="p-5 sm:p-6 rounded-2xl bg-[#081428]/80 border border-white/[0.04] flex flex-col justify-between hover:border-white/10 transition-colors"
              >
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Bookmark className="w-3.5 h-3.5 text-gray-400" />
                    <h4 className="font-sans font-bold text-sm sm:text-base text-[#FFF8EC]">
                      {item.name}
                    </h4>
                  </div>
                  <p className="font-sans text-xs text-gray-400 leading-relaxed">
                    {item.detail}
                  </p>
                </div>
                <div className="flex items-center gap-1.5 mt-4 text-[9px] font-mono text-[#F4C95D] uppercase font-bold">
                  <span>Learn with Nilay Sir</span>
                  <ChevronRight className="w-3 h-3" />
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
