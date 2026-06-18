import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Feather, ShieldAlert, Compass } from 'lucide-react';

/**
 * StorybookAbout - Renders the authentic story of Murlidhar Garba Classes.
 * Uses interactive, fast-tabs with zero weight to keep the page highly performant.
 */
export default function StorybookAbout() {
  const [activeTab, setActiveTab] = useState('lore');

  const tabsInfo = {
    lore: {
      title: 'Our Sacred Lore',
      heading: '‖ कृष्ण सदा सहायते ‖',
      sub: 'Krishna is Always Our Support',
      text: "At Murlidhar Garba Classes, we believe Garba is more than a dance—it's a living thread of Gujarati folk devotion, cultural celebration, and communal heartbeat. Named affectionately after the flute-playing Lord Krishna, we operate under the protective philosophy of 'Krishna Sada Sahayate'. We pass down the sacred art of traditional movements, syncing steps with the rhythm of the cosmos and the joy of life.",
      badge: 'Cultural Legacy',
    },
    mission: {
      title: 'The Folk Quest',
      heading: 'Preserving Sacred Rhythms',
      sub: 'Spreading Traditional Mastery in Gandhinagar',
      text: 'Our mission is to safeguard, perfect, and pass down the detailed steps of Gujarati folk traditions. From classic Garba and Dodhiya rhythm patterns to high-energy regional styles like Hudo, Kutchi folk, and acrobatic Barrel Jump exercises, we teach with flawless technique and pure joy. We transform enthusiasts into performers ready for the grand stage of Navratri and competitive festivals.',
      badge: 'Preservation',
    },
    spirit: {
      title: 'The Studio Spirit',
      heading: 'Friendly. Family-Like. Fulfilling.',
      sub: 'Our Students Call Us Family',
      text: 'What truly sets our Infocity academy apart in reviews is our environment. We promote a non-intimidating, immensely warm space where every beginner feels safe, respected, and motivated. Our expert coaches don’t just correct footwork—they build self-confidence, build lifelong friendships, and create a tight-knit community that practices, dines, and celebrates together.',
      badge: 'Active Communtiy',
    },
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative select-none" id="about-section">
      <div className="absolute top-1/2 left-12 w-48 h-48 bg-[#0ea589]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Side: Layout Text & Interactive tabs */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#E11D48] font-extrabold flex items-center gap-2">
              <Compass className="w-4 h-4 animate-spin-slow" /> Discover Our Roots
            </span>
            <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
              A Cultural Oasis in <br />
              <span className="bg-gradient-to-r from-[#F4C95D] to-[#E11D48] bg-clip-text text-transparent">
                Infocity, Gandhinagar
              </span>
            </h2>
            <div className="w-16 h-1 bg-[#E11D48] mt-6 rounded-full" />
          </div>

          {/* Quick tab controllers */}
          <div className="flex flex-wrap gap-2.5 border-b border-white/[0.05] pb-1">
            {Object.keys(tabsInfo).map((tabKey) => (
              <button
                key={tabKey}
                onClick={() => setActiveTab(tabKey)}
                className={`px-4 py-2.5 rounded-t-lg font-mono text-[10px] font-bold uppercase tracking-wider transition-all cursor-pointer border-b-2 ${
                  activeTab === tabKey
                    ? 'border-[#F4C95D] text-[#F4C95D] bg-white/[0.02]'
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
                aria-label={`Show ${tabsInfo[tabKey].title}`}
              >
                {tabsInfo[tabKey].title}
              </button>
            ))}
          </div>

          {/* Animating tab contents - lightweight fade */}
          <div className="min-h-[220px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <div className="flex items-center gap-3">
                  <span className="font-sans text-xl md:text-2xl font-black text-[#F4C95D]">
                    {tabsInfo[activeTab].heading}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[8px] font-mono uppercase bg-[#E11D48]/10 border border-[#E11D48]/20 text-[#E11D48] font-extrabold">
                    {tabsInfo[activeTab].badge}
                  </span>
                </div>
                <h4 className="font-sans font-semibold text-xs text-slate-300 italic">
                  {tabsInfo[activeTab].sub}
                </h4>
                <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed pt-2">
                  {tabsInfo[activeTab].text}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Traditional Graphic frame */}
        <div className="lg:col-span-6 flex justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative w-full max-w-[420px] aspect-square rounded-2xl bg-[#081428]/90 border border-[#F4C95D]/20 shadow-[0_4px_30px_rgba(244,201,93,0.08)] flex items-center justify-center p-8 overflow-hidden group"
          >
            {/* Background rotating gears representing standard traditional wheels */}
            <div className="absolute inset-4 rounded-full border border-[#FFF8EC]/10 animate-spin-slow" aria-hidden="true" />
            <div className="absolute inset-8 rounded-full border border-[#F4C95D]/5 animate-spin-reverse" aria-hidden="true" />

            <div className="text-center space-y-6 z-10">
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-tr from-[#E11D48] to-[#FF9F1C] flex items-center justify-center shadow-[0_0_20px_rgba(225,29,72,0.3)]">
                <Feather className="w-8 h-8 text-[#FFF8EC]" />
              </div>
              <h3 className="font-sans text-2xl font-extrabold text-[#FFF8EC]">
                Murlidhar Heritage
              </h3>
              <p className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-widest leading-relaxed">
                Rating: <span className="text-[#F4C95D]">5.0 ★ (140 Reviews)</span>
                <br />
                Instructors: <span className="text-gray-200">Led by Nilay</span>
                <br />
                Syllabus: <span className="text-[#0ea589]">12+ Style Varieties</span>
              </p>
              <div className="pt-2">
                <span className="inline-block px-4 py-1.5 rounded-full border border-white/5 font-mono text-[9px] uppercase tracking-wider text-gray-300 bg-white/[0.02]">
                  Gandhinagar's Premier Folk School
                </span>
              </div>
            </div>

            {/* Glowing borders */}
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#F4C95D] to-transparent group-hover:scale-150 transition-transform duration-500" />
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#E11D48] to-transparent group-hover:scale-150 transition-transform duration-500" />
          </motion.div>
        </div>

      </div>
    </section>
  );
}
