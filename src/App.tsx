import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ArchitectureSection } from './components/ArchitectureSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { ArrowUpRightIcon } from './components/Icons';

export default function App() {
  const [reservationModalOpen, setReservationModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('advikyadav263@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-black text-white min-h-screen selection:bg-white/20 selection:text-white relative">
      {/* Top Fixed Navbar */}
      <Navbar onClaimSpot={() => setReservationModalOpen(true)} />

      {/* Main Content Sections (5 Full Cinematic Pages) */}
      <main>
        {/* Page 1: Hero Overview */}
        <div id="home">
          <HeroSection onStartVoyage={() => setReservationModalOpen(true)} />
        </div>

        {/* Page 2: Projects (Jarvis, ZTChat, GitAura) */}
        <div id="series">
          <CapabilitiesSection />
        </div>

        {/* Page 3: Architecture & Engineering Deep-Dive */}
        <div id="architecture">
          <ArchitectureSection />
        </div>

        {/* Page 4: Experience & Production Scale (3+ Years, 1K+ Systems) */}
        <div id="experience">
          <ExperienceSection />
        </div>

        {/* Page 5: Direct Contact & Manifesto */}
        <div id="contact">
          <ContactSection />
        </div>
      </main>

      {/* Email Contact Modal for "Explore the Work" & "Get in Touch" */}
      {reservationModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="liquid-glass-strong rounded-[1.75rem] p-8 max-w-md w-full relative border border-white/10 shadow-2xl text-center">
            <button
              type="button"
              onClick={() => {
                setReservationModalOpen(false);
                setCopied(false);
              }}
              className="absolute top-5 right-5 w-8 h-8 rounded-full liquid-glass flex items-center justify-center text-white/70 hover:text-white cursor-pointer transition-colors"
            >
              ✕
            </button>

            <span className="text-xs uppercase tracking-widest text-white/50 font-body font-mono">
              Direct Contact
            </span>
            <h3 className="font-heading italic text-3xl md:text-4xl text-white mt-1 mb-3">
              Get in Touch with Advik
            </h3>
            <p className="text-sm text-white/80 font-body font-light mb-6 leading-relaxed">
              For project collaborations, engineering inquiries, or exploring dedicated work, reach out directly via email:
            </p>

            {/* Prominent Email Pill */}
            <div className="liquid-glass rounded-2xl p-4 mb-6 border border-white/15 flex flex-col items-center gap-3">
              <span className="text-xs text-white/60 font-body uppercase tracking-wider font-mono">
                Primary Inquiries
              </span>
              <a
                href="mailto:advikyadav263@gmail.com"
                className="font-mono text-base md:text-lg text-white font-medium hover:text-white/80 transition-colors underline decoration-white/30 underline-offset-4 break-all"
              >
                advikyadav263@gmail.com
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="liquid-glass rounded-full px-4 py-1.5 text-xs font-medium font-body text-white/90 hover:text-white hover:bg-white/10 active:scale-95 transition cursor-pointer flex items-center gap-1.5"
              >
                {copied ? (
                  <>
                    <span className="text-emerald-400">✓</span> Copied to Clipboard
                  </>
                ) : (
                  <>
                    <span>Copy Email Address</span>
                  </>
                )}
              </button>
            </div>

            {/* Direct Mail Action Button */}
            <div className="flex flex-col gap-2.5">
              <a
                href="mailto:advikyadav263@gmail.com"
                className="w-full bg-white text-black font-body font-medium rounded-full py-3 text-sm flex items-center justify-center gap-2 hover:bg-white/90 active:scale-[0.98] transition cursor-pointer"
              >
                <span>Compose Email Now</span>
                <ArrowUpRightIcon className="w-4 h-4 text-black" />
              </a>
              <a
                href="https://x.com/advik_web"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-white/60 hover:text-white transition-colors pt-1"
              >
                Or message on X: @advik_web →
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

if (typeof window !== 'undefined') {
  (window as unknown as { App: typeof App }).App = App;
}
