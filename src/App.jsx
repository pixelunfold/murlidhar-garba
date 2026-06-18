import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Compass, Volume2, HelpCircle, Phone, MapPin, Calendar, Clock, Image, ArrowRight, BookOpen, AlertCircle, Menu, X, Landmark, Star, MessageSquare } from 'lucide-react';
import ParticleHeroCanvas from './components/ParticleHeroCanvas';
import InteractiveDandiya3D from './components/InteractiveDandiya3D';
import StorybookAbout from './components/StorybookAbout';
import GlassCardsWhyChoose from './components/GlassCardsWhyChoose';
import GarbaExperienceArena from './components/GarbaExperienceArena';
import MentorsTrainers from './components/MentorsTrainers';
import TimingClock from './components/TimingClock';
import StudentSuccessWall from './components/StudentSuccessWall';
import GalleryTunnel from './components/GalleryTunnel';
import CrystalTestimonials from './components/CrystalTestimonials';
import RegistrationCTA from './components/RegistrationCTA';
import ContactMap from './components/ContactMap';
import MurlidharLogo from './components/MurlidharLogo';
import BackgroundVideo from './components/BackgroundVideo';

/**
 * App - Main component of Murlidhar Garba Classes.
 * Fully responsive, optimized for Page Speed, highly accessible (WCAG 2.1), and matches the brand-new logo style.
 */
export default function App() {
  const currentYear = new Date().getFullYear();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  React.useEffect(() => {
    // Add custom IntersectionObserver to track scroll intersection and highlight navigation items
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -55% 0px',
      threshold: 0,
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    const ids = [
      'about-section',
      'why-choose-us',
      'garba-experience',
      'trainers-section',
      'timing-section',
      'gallery-section',
      'contact-section',
    ];

    ids.forEach((id) => {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { label: 'About', href: '#about-section' },
    { label: 'Advantages', href: '#why-choose-us' },
    { label: 'Arena', href: '#garba-experience' },
    { label: 'Trainers', href: '#trainers-section' },
    { label: 'Timings', href: '#timing-section' },
    { label: 'Memories', href: '#gallery-section' },
    { label: 'Location', href: '#contact-section' },
  ];

  return (
    <div className="bg-[#081428] text-[#FFF8EC] min-h-screen relative font-sans overflow-x-hidden selection:bg-[#F4C95D] selection:text-[#081428] scroll-smooth">
      
      {/* 3D ATMOSPHERIC PARTICLE BACKGROUND CANVAS (Active in hero section) */}
      <ParticleHeroCanvas />

      {/* SEAMLESS SCROLL BACKGROUND VIDEO LOOP (Lazy loaded and extremely performant) */}
      <BackgroundVideo />

      {/* 1. BRAND NAVIGATION HEADER */}
      <header className="fixed top-0 inset-x-0 bg-[#081428]/95 lg:bg-gradient-to-b lg:from-black/85 lg:to-transparent backdrop-blur-md z-40 border-b border-white/[0.05]">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          
          {/* Brand Logo and custom vector branding */}
          <MurlidharLogo showText={true} />

          {/* Desktop Nav link bars */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link, idx) => (
              <a
                key={idx}
                href={link.href}
                className={`font-mono text-[10px] uppercase font-bold tracking-[0.25em] transition-all hover:scale-105 ${
                  activeSection === link.href ? 'text-[#F4C95D] font-extrabold filter drop-shadow-[0_0_8px_rgba(244,201,93,0.4)]' : 'text-gray-300 hover:text-[#F4C95D]'
                }`}
                aria-label={`Jump to ${link.label}`}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#registration"
              className="px-5 py-2.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider bg-[#FFF8EC] text-[#081428] hover:bg-[#F4C95D] hover:shadow-[0_0_15px_rgba(244,201,93,0.3)] transition-all flex items-center gap-1.5 cursor-pointer shadow-md select-none"
              aria-label="Enroll and register for sessions"
            >
              Enroll <ArrowRight className="w-3 h-3" />
            </a>
          </nav>

          {/* Mobile Hamburger Toggle */}
          <div className="flex items-center lg:hidden gap-3">
            <a
              href="#registration"
              className="px-3.5 py-2 rounded-full font-mono text-[9px] font-bold uppercase tracking-wider bg-[#F4C95D] text-[#081428] flex items-center gap-1"
              aria-label="Enroll online"
            >
              Enroll <ArrowRight className="w-2.5 h-2.5" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-gray-300 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>

        {/* Mobile Menu Drawer Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="fixed inset-x-0 top-20 bg-[#081428]/98 backdrop-blur-2xl border-b border-white/[0.08] z-30 lg:hidden overflow-hidden flex flex-col py-4 px-6 gap-2 shadow-2xl"
            >
              {navLinks.map((link, idx) => (
                <a
                  key={idx}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`font-mono text-[10px] uppercase font-bold tracking-[0.2em] transition-colors py-3 border-b border-white/5 last:border-none ${
                    activeSection === link.href ? 'text-[#F4C95D] font-extrabold' : 'text-gray-300 hover:text-[#F4C95D]'
                  }`}
                  aria-label={`Navigate to ${link.label}`}
                >
                  {link.label}
                </a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 2. CINEMATIC HERO HERO SPACE */}
      <section className="relative min-h-screen pt-28 pb-16 flex flex-col justify-center items-center overflow-hidden" id="hero-section">
        
        {/* Soft background light cone spotlights */}
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[700px] h-[550px] bg-gradient-to-t from-[#1D1B4F]/15 via-transparent to-transparent pointer-events-none -z-10 rounded-full filter blur-xl" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* L: IMMERSIVE TITLE & BRAND CORE */}
          <div className="text-left relative z-20 flex flex-col justify-center order-2 lg:order-1 pt-6 lg:pt-0">
            
            {/* Tagline Badge indicator */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FFF8EC]/5 border border-[#F4C95D]/30 w-max mb-6 select-none shadow-md backdrop-blur-xl"
            >
              <Sparkles className="w-4 h-4 text-[#F4C95D] animate-spin-slow" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em] text-[#F4C95D] font-extrabold">
                ‖ कृष्ण सदा सहायते ‖
              </span>
            </motion.div>

            {/* Giant Display Header */}
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl md:text-7xl font-sans font-black tracking-tight leading-none text-[#FFF8EC]"
            >
              Dance to the <br className="hidden md:block" />
              <span className="bg-gradient-to-r from-[#F4C95D] via-[#FF9F1C] to-[#E11D48] bg-clip-text text-transparent italic">Rhythm of</span> <br />
              Devotion
            </motion.h2>

            {/* Sub-headings captions */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-gray-300 text-sm md:text-md font-sans max-w-lg mt-6 leading-relaxed bg-black/5 backdrop-blur-sm rounded-xl py-2"
            >
              Step into Gandhinagar's most loved 5-star folk academy. Learn 12+ styles including Dodhiya, Dandiya Raas, Hudo, and acrobatic Barrel Jumps above SBI Bank, Infocity.
            </motion.p>

            {/* CTA action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 mt-8 md:items-center"
            >
              <a
                href="#registration"
                className="px-8 py-3.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-[#F4C95D] via-[#FF9F1C] to-[#E11D48] text-black hover:scale-[1.03] hover:shadow-[0_15px_30px_rgba(245,158,11,0.25)] transition-all text-center cursor-pointer shadow-lg select-none"
                aria-label="Secure online batch ticket"
              >
                Inquire Batch Slot
              </a>

              <a
                href="#timing-section"
                className="px-8 py-3.5 rounded-full font-mono text-[10px] font-bold uppercase tracking-wider text-gray-300 border border-white/10 hover:border-white/40 hover:bg-white/5 transition-all text-center cursor-pointer select-none"
                aria-label="Jump down to view batch timings"
              >
                View Daily Schedules
              </a>
            </motion.div>

          </div>

          {/* R: IMMERSIVE 3D DANDIYA INTERACTIVE ARENA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="order-1 lg:order-2 flex justify-center items-center"
          >
            <InteractiveDandiya3D />
          </motion.div>

        </div>
      </section>

      {/* 3. STORYBOOK ABOUT HISTORY SECTION */}
      <StorybookAbout />

      {/* 4. WHY CHOOSE SYSTEM ADVANTAGES */}
      <GlassCardsWhyChoose />

      {/* 5. VIRTUAL INTERACTIVE GARBA ARENA */}
      <GarbaExperienceArena />

      {/* 6. MENTORS & TRAINERS */}
      <MentorsTrainers />

      {/* 7. CIRCADIAN TIMING CLOCK */}
      <TimingClock />

      {/* 8. STUDENT SUCCESS PORTFOLIO WALL */}
      <StudentSuccessWall />

      {/* 9. SWAYING CHAINS GALLERY TUNNEL */}
      <GalleryTunnel />

      {/* 10. CRYSTAL OSCILLOSCOPE TESTIMONIALS */}
      <CrystalTestimonials />

      {/* 11. REGISTRATION GATEWAY */}
      <RegistrationCTA />

      {/* 12. GLOWING NAVIGATION MAPS */}
      <ContactMap />

      {/* 14. MAGICAL MOON-FLIGHT FOOTER FOOTER */}
      <footer className="relative py-20 px-6 bg-gradient-to-b from-[#081428] to-black overflow-hidden border-t border-white/[0.04] text-center select-none" id="footer-section">
        
        {/* Background decorative circles */}
        <div className="absolute inset-x-0 bottom-0 top-0 h-full pointer-events-none z-0 opacity-20">
          <div className="absolute top-[30%] left-[12%] w-1.5 h-1.5 rounded-full bg-[#F4C95D] animate-pulse" />
          <div className="absolute bottom-[20%] right-[15%] w-1 h-1.5 bg-[#E11D48] animate-pulse" />
        </div>

        <div className="max-w-6xl mx-auto relative z-10 flex flex-col items-center">
          
          {/* Emblems vector */}
          <MurlidharLogo showText={true} className="mb-4" />

          {/* Core navigational links */}
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 mt-4 max-w-xl">
            {[
              { label: 'About Us', href: '#about-section' },
              { label: 'Advantage', href: '#why-choose-us' },
              { label: 'Our Syllabus', href: '#garba-experience' },
              { label: 'Schedules', href: '#timing-section' },
              { label: 'Reviews', href: '#gallery-section' },
              { label: 'Intake Ticket', href: '#registration' },
              { label: 'Our Coordinates', href: '#contact-section' },
            ].map((footLink, fIdx) => (
              <a
                key={fIdx}
                href={footLink.href}
                className="font-mono text-[9px] uppercase font-semibold tracking-wider text-gray-500 hover:text-[#FFF8EC] transition-colors"
                aria-label={`Navigate to ${footLink.label}`}
              >
                {footLink.label}
              </a>
            ))}
          </div>

          {/* Slogan */}
          <p className="text-xs text-gray-400 font-sans max-w-sm leading-relaxed mb-8">
            Teaching Gujarat the rhythms of traditional and freestyle Garba, Dodhiya, and Dandiya Raas in a warm, welcoming, family atmosphere. Guided by ‖ कृष्ण सदा सहायते ‖.
          </p>

          {/* Social connections */}
          <div className="flex gap-6 mb-8 text-[#F4C95D] justify-center font-mono text-[10px] font-bold">
            <a
              href="https://www.instagram.com/murlidhar_garba_classes/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
              aria-label="Visit Murlidhar Classes Instagram Profile"
            >
              📸 Instagram
            </a>
            <a
              href="https://www.facebook.com/Murlidhargarbaclasses/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
              aria-label="Visit Murlidhar Classes Facebook Page"
            >
              ⏺️ Facebook Page
            </a>
            <a
              href="https://wa.me/919913311569"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline flex items-center gap-1"
              aria-label="Contact us on WhatsApp"
            >
              💬 WhatsApp
            </a>
          </div>

          {/* Copyright lines */}
          <div className="pt-8 border-t border-white/5 w-full flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-600 font-mono text-[9px]">
            <span>© {currentYear} Murlidhar Garba, Dance & Performing Art Academy. All rights reserved.</span>
            <span>Upper Mall 1, InfoCity, Gandhinagar, Gujarat</span>
          </div>

        </div>
      </footer>

    </div>
  );
}
