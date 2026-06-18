import React, { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageSquare, Clock, Landmark, Navigation, Train, Copy, Check, ShieldCheck, Award, Sparkles } from 'lucide-react';

/**
 * ContactMap - Displays certified location, landmark benchmarks, of the 5.0-star academy.
 * Equipped with active WhatsApp, Phone links, and a real interactive Google Map iframe.
 */
export default function ContactMap() {
  const [copied, setCopied] = useState(false);

  const addressInfo = {
    studio: '421/A, 4th Floor, Above SBI Bank, Super Mall 1, Infocity, Gandhinagar, Gujarat 382007, India',
    office: '421/L, 4th Floor, Super Mall 1, Above SBI Bank, Infocity, Gandhinagar, Gujarat, India',
    landmark: 'Above SBI Bank, Super Mall 1, Infocity',
    station: 'Gandhinagar Railway Station (~2.68 km away)',
    phone: '+91 99133 11569',
    whatsapp: 'https://wa.me/919913311569',
    googleMaps: 'https://maps.google.com/maps?q=Murlidhar%20Garba%20Classes,%20Super%20Mall%201,%20Infocity,%20Gandhinagar,%20Gujarat&t=&z=16&ie=UTF8&iwloc=&output=embed',
    googleMapsURL: 'https://maps.app.goo.gl/WteVidkgNhAbCqAe9',
    coordinates: '23.1962708, 72.6339294',
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(addressInfo.studio);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto relative" id="contact-section">
      {/* Visual background atmospheric elements */}
      <div className="absolute top-1/4 -left-12 w-64 h-64 bg-[#D13B8A]/10 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-12 w-64 h-64 bg-[#F4C95D]/10 rounded-full filter blur-3xl pointer-events-none" />

      <div className="text-center mb-16 select-none" id="contact-header">
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#F4C95D] font-extrabold">
          Locate the Celebration
        </span>
        <h2 className="font-sans text-3xl md:text-5xl font-extrabold text-[#FFF8EC] mt-3 tracking-tight">
          Where Tradition Meets <span className="text-[#E11D48]">Gandhinagar</span>
        </h2>
        <div className="w-16 h-1.5 bg-[#E11D48] mx-auto mt-6 rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Side: Business cards & connection paths */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-6 md:p-8 rounded-2xl bg-[#081428]/80 border border-white/[0.05] shadow-xl backdrop-blur-md flex-grow flex flex-col justify-between"
          >
            <div>
              <h3 className="font-sans text-xl font-bold text-[#F4C95D] flex items-center gap-2 mb-6 border-b border-white/[0.05] pb-4">
                <Landmark className="w-5 h-5" /> Studio Presence
              </h3>

              <div className="space-y-6">
                {/* Main Address */}
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#E11D48]/10 border border-[#E11D48]/20 flex items-center justify-center flex-shrink-0 animate-subtle-glow">
                    <MapPin className="w-5 h-5 text-[#E11D48]" />
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-gray-400 flex items-center justify-between">
                      <span>Main Academy Address</span>
                      <button
                        onClick={copyToClipboard}
                        className="text-[#F4C95D] hover:text-[#FFF8EC] transition-colors flex items-center gap-1 cursor-pointer font-mono text-[9px] uppercase font-bold bg-white/5 px-2 py-0.5 rounded border border-white/5 hover:border-white/20"
                        title="Copy address to clipboard"
                        id="copy-address-btn"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" /> Copy
                          </>
                        )}
                      </button>
                    </h4>
                    <p className="font-sans text-sm text-[#FFF8EC] mt-1.5 leading-relaxed">
                      {addressInfo.studio}
                    </p>
                  </div>
                </div>

                {/* Embedded Call Helpline inside Studio Presence */}
                <a
                  href={`tel:${addressInfo.phone.replace(/ /g, '')}`}
                  className="flex gap-4 border-t border-white/[0.04] pt-5 group cursor-pointer hover:bg-white/[0.02] p-2 -mx-2 rounded-xl transition-all"
                  aria-label={`Call helpline: ${addressInfo.phone}`}
                >
                  <div className="w-10 h-10 rounded-lg bg-[#F4C95D]/10 border border-[#F4C95D]/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5 text-[#F4C95D]" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-gray-400 group-hover:text-[#F4C95D] transition-colors">
                      Official Helpline Support
                    </h4>
                    <p className="font-mono text-base text-[#FFF8EC] font-bold mt-1">
                      {addressInfo.phone}
                    </p>
                    <span className="text-[10px] text-emerald-400 mt-1 block font-sans">
                      ✦ Click to Dial • Open Daily 7 AM - 11 PM
                    </span>
                  </div>
                </a>

                {/* Embedded WhatsApp Support inside Studio Presence */}
                <a
                  href={addressInfo.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 border-t border-white/[0.04] pt-5 group cursor-pointer hover:bg-white/[0.02] p-2 -mx-2 rounded-xl transition-all"
                  aria-label="Chat with Murlidhar Academy on WhatsApp"
                >
                  <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <h4 className="font-sans font-semibold text-xs uppercase tracking-wider text-gray-400 group-hover:text-emerald-400 transition-colors">
                      Instant WhatsApp Channel
                    </h4>
                    <p className="font-sans text-sm text-[#FFF8EC] mt-1 font-medium">
                      One-Click Chat Integration
                    </p>
                    <span className="text-[10px] text-emerald-400 mt-1 block font-sans font-bold">
                      ✦ Click to Start Chat Instantly
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Added Studio Facilities block to balance layout and spacing, resolving any empty space */}
            <div className="mt-8 pt-5 border-t border-white/[0.05]">
              <span className="font-mono text-[9px] uppercase tracking-widest text-[#F4C95D] font-extrabold block mb-3">
                ✦ Studio Facilities & Infrastructure
              </span>
              <div className="grid grid-cols-2 gap-2 text-xs text-gray-400 font-sans">
                <div className="flex items-center gap-1.5 py-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span>CCTV Secure Arena</span>
                </div>
                <div className="flex items-center gap-1.5 py-0.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#F4C95D] flex-shrink-0" />
                  <span>Air-Conditioned Hall</span>
                </div>
                <div className="flex items-center gap-1.5 py-0.5">
                  <Award className="w-3.5 h-3.5 text-indigo-400 flex-shrink-0" />
                  <span>Professional Wood Floor</span>
                </div>
                <div className="flex items-center gap-1.5 py-0.5">
                  <Clock className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                  <span>Double Batch Slots</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Side: Interactive Real Google Maps Component */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-6 rounded-2xl bg-[#081428]/80 border border-white/[0.05] shadow-xl backdrop-blur-md h-full flex flex-col justify-between"
          >
            {/* Map Header with GMap anchor */}
            <div className="flex items-center justify-between mb-4 select-none">
              <span className="font-mono text-[10px] text-emerald-400 font-bold uppercase tracking-widest flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping block" />
                Live Interactive Google Map
              </span>
              <a
                href={addressInfo.googleMapsURL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[10px] text-[#F4C95D] hover:underline flex items-center gap-1"
                aria-label="View Murlidhar Garba Academy location on Google Maps"
              >
                Open Google Maps App ↗
              </a>
            </div>

            {/* Real Embedded Google Map pointing to Super Mall 1, Infocity Gandhinagar */}
            <div className="relative h-96 md:h-[420px] bg-slate-950 rounded-xl overflow-hidden border border-white/10 shadow-inner group">
              <iframe
                title="Murlidhar Garba Classes Google Maps Embed"
                src={addressInfo.googleMaps}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(0.6) contrast(1.1) invert(0.9) hue-rotate(180deg)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full rounded-xl opacity-90 hover:opacity-100 transition-opacity"
              />
              <div className="absolute bottom-3 left-3 bg-[#081428]/90 border border-white/10 px-2.5 py-1 rounded text-[9px] text-[#F4C95D] font-mono tracking-wider pointer-events-none uppercase">
                Interactive Map - Click to Drag & Zoom
              </div>
            </div>

            {/* Quick stats panel */}
            <div className="grid grid-cols-2 gap-4 mt-4 border-t border-white/5 pt-4 text-center">
              <div>
                <span className="font-sans text-xs text-gray-400 block font-semibold">Google Rating</span>
                <span className="font-mono text-sm text-emerald-400 font-extrabold uppercase mt-0.5 block">
                  5.0 ★ Excellent Reviews
                </span>
              </div>
              <div>
                <span className="font-sans text-xs text-gray-400 block font-semibold">Operating Hours</span>
                <span className="font-mono text-sm text-[#F4C95D] font-extrabold mt-0.5 block">
                  7:00 AM - 11:00 PM
                </span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
