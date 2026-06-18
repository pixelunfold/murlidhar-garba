import React from 'react';
import { motion } from 'motion/react';
import { Star, Flame, Trophy, Award, Clock, Users } from 'lucide-react';

/**
 * StudentSuccessWall - Captures our verified metrics in lightweight bento-cards.
 * Fully responsive and optimized to protect Page Speed loading scores.
 */
export default function StudentSuccessWall() {
  const stats = [
    {
      icon: <Star className="w-8 h-8 text-[#F4C95D] fill-[#F4C95D]" />,
      value: '5.0 / 5.0 ★',
      label: 'Verified Google Rating',
      detail: 'Flawless rating across 140 genuine local student reviews.',
    },
    {
      icon: <Flame className="w-8 h-8 text-[#E11D48]" />,
      value: '12+ Styles',
      label: 'Traditional Folk Syllabus',
      detail: 'Comprehensive curriculum including Dodhiya, Hudo, Barrel Jump, & Dakla.',
    },
    {
      icon: <Clock className="w-8 h-8 text-[#0ea589]" />,
      value: '7 Days',
      label: 'Weekly Operating Window',
      detail: 'Open Monday through Sunday from 7:00 AM to 11:00 PM.',
    },
    {
      icon: <Users className="w-8 h-8 text-indigo-400" />,
      value: '100% Family',
      label: 'Warm Community Environment',
      detail: 'Universally praised as the friendliest, safest academy in Gandhinagar.',
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto select-none" id="student-success-wall-section">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="p-6 md:p-8 rounded-2xl bg-[#081428]/80 border border-white/[0.04] shadow-lg backdrop-blur-md hover:border-[#F4C95D]/20 transition-all duration-300 flex flex-col justify-between"
          >
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                {stat.icon}
              </div>
              <span className="font-mono text-[9px] uppercase font-bold tracking-widest text-[#F4C95D] bg-white/[0.04] border border-white/5 px-2.5 py-1 rounded">
                Verified Facts
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-sans text-3xl font-black text-[#FFF8EC] tracking-tight">
                {stat.value}
              </h3>
              <h4 className="font-sans font-bold text-sm text-[#F4C95D]">
                {stat.label}
              </h4>
              <p className="font-sans text-xs text-gray-400 leading-relaxed pt-1">
                {stat.detail}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
