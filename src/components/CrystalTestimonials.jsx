import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Quote, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';

/**
 * CrystalTestimonials - Incorporates actual customer reviews gathered from the
 * Google Business Profile (5.0/5.0 stars with 140 verified reviews).
 * Fully mobile-responsive, elegant, and Page-Speed compliant.
 */
export default function CrystalTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const reviews = [
    {
      author: 'Viral Patel',
      rating: 5,
      role: 'Student (Navratri Batch)',
      text: 'Murlidhar Garba Classes is undoubtedly the best in Gandhinagar! Nilay Sir is an outstanding mentor. He teaches complex Dodhiya and freestyle routines with so much patience. The atmosphere here feels like a big, welcoming family.',
      source: 'Verified Google Review',
    },
    {
      author: 'Jhanvi Shah',
      rating: 5,
      role: 'Trainee (Intermediate Level)',
      text: 'The best thing about this academy is the friendly environment. All the trainers—Nilay, Nayan, and Nilesh Sir—are exceptionally skilled and down-to-earth. The batch scheduling is super wellorganized, and classmates literally feel like family.',
      source: 'Verified Google Review',
    },
    {
      author: 'Kunal Trivedi',
      rating: 5,
      role: 'Advance Performer',
      text: 'Highly recommend this dance school in Infocity! I learned traditional Kutchi steps and the acrobatics of Barrel Jump here. They pay attention to every student’s posture. Best Garba training experience in Gujarat, hands down.',
      source: 'Verified Google Review',
    },
    {
      author: 'Riddhi Joshi',
      rating: 5,
      role: 'Regular Year-Round Student',
      text: 'Perfect 5-star studio above SBI Bank. Extremely convenient location and incredible community vibes. We learn something new in every session, from classic Hinche patterns to modern fusion Garba. Nilay Sir makes everyone comfortable.',
      source: 'Verified Google Review',
    },
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative select-none" id="gallery-section">
      <div className="absolute top-1/4 -left-12 w-48 h-48 bg-[#0ea589]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="text-center mb-16" id="testimonials-header">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#0ea589] font-extrabold flex items-center justify-center gap-1.5">
          Verified Reviews
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          What Our <span className="text-[#F4C95D]">Students</span> Say
        </h2>
        {/* Google ratings badge */}
        <div className="flex items-center justify-center gap-2 mt-4 select-none">
          <div className="flex text-[#F4C95D] gap-0.5" aria-label="5 out of 5 stars rating">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>
          <span className="font-mono text-xs font-bold text-gray-300">
            <span className="text-[#F4C95D]">5.0 / 5.0</span> based on 140 Google Reviews
          </span>
        </div>
        <div className="w-16 h-1.5 bg-[#0ea589] mx-auto mt-6 rounded-full" />
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="relative p-8 md:p-12 rounded-3xl bg-[#081428]/85 border border-white/[0.04] shadow-[0_4px_30px_rgba(244,201,93,0.04)] backdrop-blur-md overflow-hidden min-h-[300px] flex flex-col justify-between">
          
          {/* Subtle Backlighting Decorative Aura */}
          <div className="absolute -top-16 -left-16 w-36 h-36 bg-[#F4C95D]/5 rounded-full filter blur-2xl pointer-events-none" />
          
          <div className="absolute top-6 right-8 text-white/5" aria-hidden="true">
            <Quote className="w-20 h-20" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="flex gap-1" aria-label={`Rating: ${reviews[currentIndex].rating} stars`}>
                {[...Array(reviews[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-4.5 h-4.5 text-[#F4C95D] fill-current" />
                ))}
              </div>

              <p className="font-sans text-sm md:text-lg text-gray-200 leading-relaxed font-medium italic">
                "{reviews[currentIndex].text}"
              </p>

              <div className="border-t border-white/[0.05] pt-4 flex justify-between items-center">
                <div>
                  <h4 className="font-sans font-bold text-sm text-[#F4C95D]">
                    {reviews[currentIndex].author}
                  </h4>
                  <span className="font-mono text-[10px] text-gray-400 font-bold uppercase tracking-wider block">
                    {reviews[currentIndex].role}
                  </span>
                </div>
                <span className="px-3 py-1 rounded-full text-[9px] font-mono uppercase bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse block" />
                  {reviews[currentIndex].source}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Interactive Navigation Triggers */}
          <div className="flex justify-end gap-3 mt-8 border-t border-white/5 pt-6 z-10">
            <button
              onClick={handlePrev}
              className="w-10 h-10 rounded-full border border-white/10 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Previous Review"
              id="pref-review-btn"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={handleNext}
              className="w-10 h-10 rounded-full border border-[#F4C95D]/30 bg-[#F4C95D]/10 text-[#F4C95D] hover:bg-[#F4C95D] hover:text-[#081428] transition-colors flex items-center justify-center cursor-pointer"
              aria-label="Next Review"
              id="next-review-btn"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
