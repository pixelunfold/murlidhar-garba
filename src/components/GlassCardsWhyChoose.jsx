import React from 'react';
import { motion } from 'motion/react';
import { Star, ShieldCheck, Flame, Users, Calendar, MapPin, Sparkles } from 'lucide-react';

/**
 * GlassCardsWhyChoose - Highlights the genuine, audited USPs of Murlidhar Garba Classes
 */
export default function GlassCardsWhyChoose() {
  const features = [
    {
      icon: <Star className="w-6 h-6 text-[#F4C95D]" />,
      title: 'Perfect 5.0 Star Rating',
      desc: 'Flawless 5.0/5.0 review standing across 140 audited student reviews—the highest and most praised dance school in Gandhinagar.',
      badge: '140+ Reviews',
    },
    {
      icon: <Flame className="w-6 h-6 text-[#E11D48]" />,
      title: '12+ Traditional styles',
      desc: 'Comprehensive syllabus covering Garba, Dodhiya, Dandiya Raas, Hinch, Hudo, Barrel Jump (acrobatic), Bethak, Dakla, Langdi, Kutchi style, Popatiyu, and Freestyle.',
      badge: 'All Skill Levels',
    },
    {
      icon: <Users className="w-6 h-6 text-[#0ea589]" />,
      title: 'Family-Like Atmosphere',
      desc: 'Repeatedly celebrated by students as a warm, welcoming, and safe learning space where trainees and teachers support each other like family.',
      badge: 'Safe & Supportive',
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-indigo-400" />,
      title: 'Certified Expert Mentors',
      desc: 'Led by highly praised instructors Nileh, Nayan, Yogesh, Nilesh, and Abhishek who teach technical dance postures with infinite patience.',
      badge: 'Expert Trainers',
    },
    {
      icon: <Calendar className="w-6 h-6 text-amber-500" />,
      title: 'Open All 7 Days',
      desc: 'We are active seven days a week with wide operating schedules from 7:00 AM to 11:00 PM, making it easy to fit into busy student or professional lives.',
      badge: '7 AM - 11 PM',
    },
    {
      icon: <MapPin className="w-6 h-6 text-emerald-400" />,
      title: 'Premier Infocity Venue',
      desc: 'Centrally located on the 4th Floor of Super Mall 1, Gandhinagar. Extremely convenient transit access with close proximity to the railway station.',
      badge: 'Above SBI Bank',
    },
  ];

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative select-none" id="why-choose-us">
      <div className="text-center mb-16">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#0ea589] font-extrabold">
          The Academy Advantage
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          Why Murlidhar Stands <span className="text-[#F4C95D]">Out</span>
        </h2>
        <div className="w-16 h-1.5 bg-[#F4C95D] mx-auto mt-6 rounded-full" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
            className="group relative p-6 sm:p-8 rounded-2xl bg-[#081428]/85 border border-white/[0.04] hover:border-[#F4C95D]/30 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(244,201,93,0.06)] backdrop-blur-md overflow-hidden flex flex-col justify-between"
          >
            {/* Soft decorative visual gradient backlighting */}
            <div className="absolute -top-10 -right-10 w-24 h-24 bg-gradient-to-br from-[#F4C95D]/5 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500" />
            
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/[0.02] border border-white/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                  {item.icon}
                </div>
                <span className="font-mono text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-white/[0.04] border border-white/5 text-gray-400 group-hover:text-[#F4C95D] group-hover:border-[#F4C95D]/20 transition-colors">
                  {item.badge}
                </span>
              </div>

              <h3 className="font-sans text-lg font-bold text-[#FFF8EC] group-hover:text-[#F4C95D] transition-colors leading-snug">
                {item.title}
              </h3>
              
              <p className="font-sans text-xs sm:text-sm text-gray-400 mt-3.5 leading-relaxed group-hover:text-gray-300 transition-colors">
                {item.desc}
              </p>
            </div>

            {/* Micro decorative bottom underline on hover */}
            <div className="w-0 h-[2px] bg-[#F4C95D] absolute bottom-0 left-0 group-hover:w-full transition-all duration-300" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
