import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Star, Send, ArrowRight, MessageSquare, CheckCircle } from 'lucide-react';

/**
 * RegistrationCTA - An elegant, highly performant, accessible registration intake sheet
 * that redirects directly to WhatsApp with pre-filled enrollment data, ensuring real utility.
 */
export default function RegistrationCTA() {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNo: '',
    selectedBatch: '7:00 p.m. to 9:00 p.m.',
    selectedStyle: 'Garba Core',
  });
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phoneNo) {
      alert('Please fill out your full name and contact phone number.');
      return;
    }

    // Build standard WhatsApp API pre-formatted message
    const waBase = 'https://wa.me/919913311569';
    const msg = `Hare Krishna! %0A%0AI would like to register for Murlidhar Garba Classes.%0A%0A*Name:* ${encodeURIComponent(formData.fullName)}%0A*Phone:* ${encodeURIComponent(formData.phoneNo)}%0A*Batch:* ${encodeURIComponent(formData.selectedBatch)}%0A*Syllabus:* ${encodeURIComponent(formData.selectedStyle)}`;
    const fullURL = `${waBase}?text=${msg}`;

    setIsSuccess(true);
    setTimeout(() => {
      // Redirect safely to WhatsApp
      window.open(fullURL, '_blank', 'noopener,noreferrer');
      setIsSuccess(false);
    }, 1200);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto select-none" id="registration">
      <div className="absolute top-1/2 left-10 w-64 h-64 bg-[#0ea589]/5 rounded-full filter blur-3xl pointer-events-none" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column: Copywriting callout */}
        <div className="lg:col-span-5 space-y-6">
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#F4C95D] font-extrabold flex items-center gap-1.5">
            <Star className="w-3.5 h-3.5 fill-[#F4C95D]" /> Secure Your Slot
          </span>
          <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] leading-tight tracking-tight">
            Ready to Dance <br />
            with <span className="text-[#E11D48]">Absolute Confidence?</span>
          </h2>
          <p className="font-sans text-sm md:text-base text-gray-300 leading-relaxed">
            Our limited batches fill up extremely fast, especially as Navratri draws near. Murlidhar Garba Classes welcomes all dancers, from complete beginners with zero experience to professional dancers chasing stage awards.
          </p>

          <div className="pt-4 border-t border-white/[0.05] space-y-3 font-sans text-xs text-gray-400">
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block" />
              Perfect 5-Star reputation trusted by 140+ dancers.
            </p>
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 block" />
              Flexible morning, evening, afternoon batches open.
            </p>
            <p className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E11D48] block animate-pulse" />
              Located above SBI Bank, Super Mall 1, Gandhinagar.
            </p>
          </div>
        </div>

        {/* Right Column: Intake sheet */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-3xl bg-[#081428]/95 border border-[#F4C95D]/25 shadow-[0_4px_30px_rgba(244,201,93,0.06)] backdrop-blur-xl relative overflow-hidden"
          >
            {/* Top gold line */}
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#F4C95D] to-transparent" />

            <h3 className="font-sans text-xl md:text-2xl font-black text-[#FFF8EC] mb-1">
              Easy Enrollment Intake
            </h3>
            <p className="font-sans text-xs text-slate-400 mb-6">
              Complete the details below to instantly pre-fill your enrollment ticket and send to Master Nilay on WhatsApp.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] uppercase tracking-widest text-[#F4C95D] font-extrabold" htmlFor="fullName">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  required
                  placeholder="e.g. Priyesh Patel"
                  value={formData.fullName}
                  aria-label="Your Full Name"
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/5 text-[#FFF8EC] text-sm focus:border-[#F4C95D]/60 focus:outline-none transition-colors"
                />
              </div>

              {/* Phone No */}
              <div className="flex flex-col gap-1.5">
                <label className="font-mono text-[9px] uppercase tracking-widest text-[#F4C95D] font-extrabold" htmlFor="phoneNo">
                  Contact Phone Number *
                </label>
                <input
                  type="tel"
                  id="phoneNo"
                  required
                  placeholder="e.g. +91 99000 88888"
                  value={formData.phoneNo}
                  aria-label="Contact Phone Number"
                  onChange={(e) => setFormData({ ...formData, phoneNo: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/5 text-[#FFF8EC] text-sm focus:border-[#F4C95D]/60 focus:outline-none transition-colors"
                />
              </div>

              {/* Two columns: Batch and Preferred Styles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] uppercase tracking-widest text-[#F4C95D] font-extrabold" htmlFor="batch">
                    Preferred Batch Slot
                  </label>
                  <select
                    id="batch"
                    value={formData.selectedBatch}
                    aria-label="Preferred Batch Slot"
                    onChange={(e) => setFormData({ ...formData, selectedBatch: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-[#FFF8EC] text-xs focus:border-[#F4C95D] focus:outline-none focus:ring-0 cursor-pointer"
                  >
                    <option value="7:00 a.m. to 8:00 a.m.">Morning — 7:00 AM to 8:00 AM</option>
                    <option value="8:00 a.m. to 9:00 a.m.">Morning — 8:00 AM to 9:00 AM</option>
                    <option value="9:00 a.m. to 10:00 a.m.">Morning — 9:00 AM to 10:00 AM</option>
                    <option value="3:00 p.m. to 5:00 p.m.">Afternoon — 3:00 PM to 5:00 PM</option>
                    <option value="5:00 p.m. to 7:00 p.m.">Evening — 5:00 PM to 7:00 PM</option>
                    <option value="7:00 p.m. to 9:00 p.m.">Evening — 7:00 PM to 9:00 PM</option>
                    <option value="9:00 p.m. to 11:00 p.m.">Night — 9:00 PM to 11:00 PM</option>
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="font-mono text-[9px] uppercase tracking-widest text-[#F4C95D] font-extrabold" htmlFor="style">
                    Desired Syllabus Focus
                  </label>
                  <select
                    id="style"
                    value={formData.selectedStyle}
                    aria-label="Desired Syllabus Focus"
                    onChange={(e) => setFormData({ ...formData, selectedStyle: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-slate-950 border border-white/10 text-[#FFF8EC] text-xs focus:border-[#F4C95D] focus:outline-none focus:ring-0 cursor-pointer"
                  >
                    <option value="Garba Core">Garba Core Basics</option>
                    <option value="Classic Dodhiya">Classic Dodhiya Rhythms</option>
                    <option value="Dandiya Raas">Dandiya Raas Loops</option>
                    <option value="Advanced Stunts">Barrel Jumps &amp; Acrobatics</option>
                    <option value="Freestyle Choreo">Freestyle Choreography</option>
                  </select>
                </div>
              </div>

              {/* Send Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#F4C95D] via-[#FF9F1C] to-[#E5A93B] hover:shadow-[0_4px_25px_rgba(244,201,93,0.35)] text-[#081428] font-bold text-center flex items-center justify-center gap-2.5 transition-all text-sm cursor-pointer select-none"
                  aria-label="Submit intake sheet via WhatsApp"
                  id="submit-register-btn"
                >
                  {isSuccess ? (
                    <>
                      <CheckCircle className="w-5 h-5 text-[#081428] animate-bounce" /> Securing Your Batch Spot...
                    </>
                  ) : (
                    <>
                      Secure My Batch Slot on WhatsApp <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
