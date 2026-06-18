import React from 'react';
import { motion } from 'motion/react';
import { Image, Sparkles, ZoomIn, Heart } from 'lucide-react';

/**
 * GalleryTunnel - A highly responsive, highly performant, bento-grid memory showcase.
 * Replaces heavy, laggy 3D CSS render loops with lightweight styles, perfect alt attributes,
 * and lazy-loading support for maximum Page Speed scores.
 */
export default function GalleryTunnel() {
  const memories = [
    {
      title: 'Navratri Group Formation',
      category: 'Stage prep',
      desc: 'Nilay Sir choreographing the final 4-step Dodhiya coordination for our competitive mega-batches.',
      img: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600',
      size: 'md:col-span-2 h-72',
    },
    {
      title: 'Dandiya Raas Class',
      category: 'Social Circle',
      desc: 'Trainees weaving spectacular concentric loops during our weekend practice sessions.',
      img: 'https://images.unsplash.com/photo-1545128485-c400e7702796?auto=format&fit=crop&q=80&w=500',
      size: 'h-72',
    },
    {
      title: 'Children Folk Workshop',
      category: 'Heritage',
      desc: 'Nurturing the pride of Gujarat folk roots in Gadhinagar youngsters. Earthy, playful steps.',
      img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=500',
      size: 'h-72',
    },
    {
      title: 'Acrobatic Barrel Jumps',
      category: 'Elite stunts',
      desc: 'Full-speed, athletic performance routines by our advanced stage champions.',
      img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600',
      size: 'md:col-span-2 h-72',
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto select-none" id="gallery-section">
      <div className="text-center mb-16" id="gallery-intro">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#0ea589] font-extrabold flex items-center justify-center gap-1.5">
          Captured Moments
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          Academy <span className="text-[#F4C95D]">Memories</span>
        </h2>
        <div className="w-16 h-1.5 bg-[#0ea589] mx-auto mt-6 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {memories.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.08 }}
            className={`group relative rounded-2xl overflow-hidden bg-[#081428] border border-white/5 shadow-md flex flex-col justify-end p-6 ${card.size}`}
          >
            {/* Background image optimized with lazy load, safety referrers */}
            <img
              src={card.img}
              alt={card.title}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:scale-105 transition-transform duration-500 pointer-events-none"
            />

            {/* Gradient Mask for high contrast text readability */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent z-0 pointer-events-none" />

            {/* Floating zoom indicator overlay */}
            <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-[#F4C95D] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <Heart className="w-4 h-4 fill-current" />
            </div>

            <div className="relative z-10 space-y-2">
              <span className="font-mono text-[9px] font-extrabold uppercase tracking-widest text-[#F4C95D] px-2.5 py-1 rounded bg-[#F4C95D]/10 border border-[#F4C95D]/20 inline-block">
                {card.category}
              </span>
              <h3 className="font-sans text-lg font-extrabold text-[#FFF8EC]">
                {card.title}
              </h3>
              <p className="font-sans text-xs text-gray-300 leading-relaxed max-w-md line-clamp-2">
                {card.desc}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
