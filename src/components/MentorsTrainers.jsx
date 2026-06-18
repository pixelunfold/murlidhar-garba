import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Flame, Users, Sparkles, Star } from 'lucide-react';

/**
 * MentorsTrainers - Displays the loved coaching legends of the academy:
 * Nilay, Nayan, Yogesh, Nilesh, and Abhishek.
 */
export default function MentorsTrainers() {
  const trainers = [
    {
      name: 'Nilay Sir',
      role: 'Lead Mentor & Founder',
      specialty: 'Traditional Garba, Dodhiya, & Freestyle choreography. Famous across 5-star student reviews for infinite teaching patience and deep skill.',
      stat: '10+ Yrs Exp',
      color: '#F4C95D',
    },
    {
      name: 'Nayan Sir',
      role: 'Rythmic Raas Coach',
      specialty: 'Master of Dandiya Raas, Hinch rhythm, and Dakla traditional steps. Specializes in building confident sync coordinate postures.',
      stat: 'Expert sync',
      color: '#E11D48',
    },
    {
      name: 'Yogesh Sir',
      role: 'Dynamic Folk Trainer',
      specialty: 'Choreographs Hudo, regional Kutchi folk styles, and advanced Popatiyu varieties. Highly praised for energizing classrooms.',
      stat: 'Folk master',
      color: '#0ea589',
    },
    {
      name: 'Nilesh Sir',
      role: 'Acrobatic Garba Specialist',
      specialty: 'Master trainer for Barrel Jump and Bethak. Instructs athletic postures safely for stage and competition tiers.',
      stat: 'Acrobatic Expert',
      color: 'RGB(99 102 241)',
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative select-none" id="trainers-section">
      <div className="absolute top-1/3 right-10 w-64 h-64 bg-[#E11D48]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="text-center mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#E11D48] font-extrabold flex items-center justify-center gap-1.5">
          <Star className="w-3.5 h-3.5 fill-[#E11D48]" /> The Coaching Legends
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          Meet Your Dedicated <span className="text-[#F4C95D]">Mentors</span>
        </h2>
        <p className="font-sans text-xs sm:text-sm text-gray-400 max-w-2xl mx-auto mt-4 leading-relaxed">
          Celebrated throughout Gandhinagar for their friendly, welcoming, and "family-like" teaching approach, ensuring dancers of all ages learn traditional footwork with ease.
        </p>
        <div className="w-16 h-1.5 bg-[#E11D48] mx-auto mt-6 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
        {trainers.map((coach, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className={`group relative p-6 rounded-2xl bg-[#081428]/85 border border-white/[0.04] transition-all duration-300 hover:shadow-xl hover:border-white/15 backdrop-blur-md flex flex-col justify-between overflow-hidden ${
              coach.name === 'Nilay Sir' ? 'ring-1 ring-[#F4C95D]/30 border-[#F4C95D]/20 shadow-[0_0_20px_rgba(244,201,93,0.04)]' : ''
            }`}
          >
            {/* Visual background badge accent */}
            <div
              className="absolute -top-10 -right-10 w-24 h-24 rounded-full opacity-5 group-hover:opacity-10 transition-all duration-300"
              style={{ backgroundColor: coach.color }}
            />

            <div>
              <div className="flex items-center justify-between mb-4">
                <span
                  className="font-mono text-[8px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
                  style={{ backgroundColor: `${coach.color}25`, border: `1px solid ${coach.color}35` }}
                >
                  {coach.stat}
                </span>
                {coach.name === 'Nilay Sir' && (
                  <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#F4C95D] flex items-center gap-1 bg-white/[0.02] border border-[#F4C95D]/20 px-2 py-0.5 rounded">
                    ★ Students Favorite
                  </span>
                )}
              </div>

              {/* Avatar placeholder style inspired by video gold/traditional theme */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#081428] to-slate-900 border border-white/5 flex items-center justify-center text-xl font-bold mb-5 group-hover:scale-105 transition-transform duration-300 relative">
                <span style={{ color: coach.color }}>{coach.name.charAt(0)}</span>
                {/* Accent marker */}
                <div
                  className="absolute bottom-1 right-1 w-2.5 h-2.5 rounded-full border border-[#081428]"
                  style={{ backgroundColor: coach.color }}
                />
              </div>

              <h3 className="font-sans text-lg font-bold text-[#FFF8EC] group-hover:text-[#F4C95D] transition-all leading-tight">
                {coach.name}
              </h3>
              <p className="font-sans text-[10px] uppercase font-bold tracking-wider text-gray-400 mt-1">
                {coach.role}
              </p>

              <p className="font-sans text-xs text-gray-300 mt-4 leading-relaxed line-clamp-4">
                {coach.specialty}
              </p>
            </div>

            {/* Micro decorative bottom stroke */}
            <div
              className="w-0 h-[3px] absolute bottom-0 left-0 group-hover:w-full transition-all duration-300"
              style={{ backgroundColor: coach.color }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
