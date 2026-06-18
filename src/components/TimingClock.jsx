import React from 'react';
import { motion } from 'motion/react';
import { Clock, Sun, Moon, ArrowRight, MessageSquare, ShieldCheck } from 'lucide-react';

/**
 * TimingClock - Features our official daily operation hours (4:00 AM - 11:00 PM, 7 days a week)
 * beautifully structured into Morning and Evening Batches as requested.
 * Includes instant dynamic WhatsApp inquiry links for each slot.
 */
export default function TimingClock() {
  const morningBatches = [
    {
      time: '7:00 a.m. to 8:00 a.m.',
      label: 'Early Devotional',
      detail: 'Focuses on traditional folk core, classical hand clap rhythms, and authentic posture pacing.',
    },
    {
      time: '8:00 a.m. to 9:00 a.m.',
      label: 'Earthy Dodhiya Core',
      detail: 'The absolute staple of Navratri—perfect for mastering concentric loops and circular sweeps.',
    },
    {
      time: '9:00 a.m. to 10:00 a.m.',
      label: 'Morning Heritage Special',
      detail: 'Tailored for slow-tempo devotional steps, comfort coordination, and general rhythmic wellness.',
    },
  ];

  const eveningBatches = [
    {
      time: '3:00 p.m. to 5:00 p.m.',
      label: 'Afternoon Exclusive',
      detail: 'Safe, comfortable, and highly lively custom choreography focusing on coordination and active footwork.',
    },
    {
      time: '5:00 p.m. to 7:00 p.m.',
      label: 'Navratri Youth Drill',
      detail: 'Concentrated session on high-tempo rhythms, speed paces, and maximum agility controls.',
    },
    {
      time: '7:00 p.m. to 9:00 p.m.',
      label: 'Mega Primetime Showcase',
      detail: 'Freestyle Garba fusion, advanced Dandiya Raas, and stage-level synchronisation placements.',
    },
    {
      time: '9:00 p.m. to 11:00 p.m.',
      label: 'Competitive Elite Drills',
      detail: 'Athletic folk styles, Barrel Jumps, and maximum flexibility routines with Nilay & Nilesh Sir.',
    },
  ];

  const handleInquireSlot = (timeSlot) => {
    const textMessage = `Hello, I would like to inquire about the batch timing: ${timeSlot}`;
    const targetURL = `https://wa.me/919913311569?text=${encodeURIComponent(textMessage)}`;
    window.open(targetURL, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto select-none" id="timing-section">
      <div className="absolute top-1/4 -right-12 w-48 h-48 bg-[#F4C95D]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="text-center mb-16" id="schedule-title-area">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#F4C95D] font-extrabold flex items-center justify-center gap-1.5">
          Join a Batch Today
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          Flexible Daily <span className="text-[#E11D48]">Schedules</span>
        </h2>
        {/* Hours badge */}
        <div className="inline-flex items-center gap-1.5 px-4 py-1.5 border border-[#F4C95D]/20 bg-[#F4C95D]/5 text-[#F4C95D] text-[10px] font-mono uppercase font-bold rounded-full mt-4">
          <Clock className="w-3.5 h-3.5" />
          Active 7:00 AM - 11:00 PM Daily (Mon - Sun)
        </div>
        <div className="w-16 h-1.5 bg-[#F4C95D] mx-auto mt-6 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start" id="schedules-grid">
        
        {/* Morning Batches Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
            <div className="p-2.5 rounded-xl bg-[#F4C95D]/10 border border-[#F4C95D]/30 text-[#F4C95D]">
              <Sun className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-[#FFF8EC]">Morning Batches</h3>
              <p className="font-sans text-xs text-slate-400">Energizing sessions to kickstart your day</p>
            </div>
          </div>

          <div className="space-y-4">
            {morningBatches.map((batch, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-2xl bg-[#081428]/80 border border-white/[0.04] hover:border-[#F4C95D]/30 shadow-md backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] uppercase font-black text-amber-500 tracking-widest bg-amber-500/5 border border-amber-500/20 px-2 py-0.5 rounded">
                    {batch.label}
                  </span>
                  <h4 className="font-sans text-lg font-extrabold text-[#FFF8EC]">
                    {batch.time}
                  </h4>
                  <p className="font-sans text-xs text-gray-300 max-w-md">
                    {batch.detail}
                  </p>
                </div>

                <button
                  onClick={() => handleInquireSlot(batch.time)}
                  className="w-full sm:w-auto flex-shrink-0 px-4 py-2.5 rounded-xl font-mono text-[10px] text-[#081428] font-black uppercase tracking-wider bg-[#F4C95D] hover:bg-[#FFE094] shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none"
                  aria-label={`Inquire batch timing ${batch.time}`}
                >
                  Inquire Slot <MessageSquare className="w-3.5 h-3.5 fill-[#081428]" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Evening Batches Column */}
        <div className="space-y-6">
          <div className="flex items-center gap-3 border-b border-white/[0.08] pb-4">
            <div className="p-2.5 rounded-xl bg-purple-500/10 border border-purple-500/30 text-purple-400">
              <Moon className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-sans text-xl font-bold text-[#FFF8EC]">Evening Batches</h3>
              <p className="font-sans text-xs text-slate-400">Vibrant, high-tempo primetime celebrations</p>
            </div>
          </div>

          <div className="space-y-4">
            {eveningBatches.map((batch, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-2xl bg-[#081428]/80 border border-white/[0.04] hover:border-[#F4C95D]/30 shadow-md backdrop-blur-md transition-all duration-300 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
              >
                <div className="space-y-1.5">
                  <span className="font-mono text-[9px] uppercase font-black text-purple-400 tracking-widest bg-purple-400/5 border border-purple-400/20 px-2 py-0.5 rounded">
                    {batch.label}
                  </span>
                  <h4 className="font-sans text-lg font-extrabold text-[#FFF8EC]">
                    {batch.time}
                  </h4>
                  <p className="font-sans text-xs text-gray-300 max-w-md">
                    {batch.detail}
                  </p>
                </div>

                <button
                  onClick={() => handleInquireSlot(batch.time)}
                  className="w-full sm:w-auto flex-shrink-0 px-4 py-2.5 rounded-xl font-mono text-[10px] text-[#081428] font-black uppercase tracking-wider bg-[#F4C95D] hover:bg-[#FFE094] shadow transition-all flex items-center justify-center gap-1.5 cursor-pointer select-none"
                  aria-label={`Inquire batch timing ${batch.time}`}
                >
                  Inquire Slot <MessageSquare className="w-3.5 h-3.5 fill-[#081428]" />
                </button>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
