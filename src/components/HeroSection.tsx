import React from 'react';
import { motion } from 'framer-motion';
import { FadingVideo } from './FadingVideo';
import { BlurText } from './BlurText';
import { ArrowUpRightIcon, XIcon, ClockIcon, GlobeIcon } from './Icons';

export interface HeroSectionProps {
  onStartVoyage?: () => void;
  onViewLiftoff?: () => void;
}

export function HeroSection({ onStartVoyage }: HeroSectionProps = {}) {
  return (
    <section className="relative min-h-screen w-full bg-black flex flex-col justify-between overflow-hidden">
      {/* Background video (120% width/height, top-aligned, centered horizontally) */}
      <FadingVideo
        src="https://yourimageshare.com/ib/y46yN5jLKB.mp4"
        fallbackSrc="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        className="absolute left-1/2 top-0 -translate-x-1/2 object-cover object-top z-0 pointer-events-none"
        style={{ width: '120%', height: '120%', maxWidth: 'none' }}
      />

      {/* Hero content (flex-1, centered) */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center pt-28 pb-16 px-4 max-w-5xl mx-auto w-full">
        {/* Badge (delay 0.4s) */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="liquid-glass rounded-full inline-flex items-center p-1 pr-3 gap-2.5 mb-5 cursor-default"
        >
          <span className="bg-white text-black px-3 py-1 text-xs font-semibold rounded-full font-body">
            Advik
          </span>
          <span className="text-sm text-white/90 font-body pr-1 tracking-tight">
            Precision engineering meets craft. Pro beyond measure.
          </span>
        </motion.div>

        {/* Headline — BlurText component in Apple 3-beat rhythm */}
        <BlurText
          text="Advik. Design refined. Engineering perfected."
          className="text-6xl md:text-7xl lg:text-[5.5rem] font-heading italic text-white leading-[0.8] max-w-2xl justify-center tracking-[-4px]"
        />

        {/* Subheading (delay 0.8s) - Apple style short punchy sentences */}
        <motion.p
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8, ease: 'easeOut' }}
          className="mt-4 text-sm md:text-base text-white max-w-2xl font-body font-light leading-tight text-center"
        >
          Obsessively designed. Relentlessly optimized. I craft digital products and resilient software architectures that feel as fluid as they are powerful.
        </motion.p>

        {/* CTAs (delay 1.1s) */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.1, ease: 'easeOut' }}
          className="flex items-center justify-center gap-6 mt-6 flex-wrap"
        >
          {/* Primary CTA: Tells them to email advikyadav263@gmail.com */}
          <button
            type="button"
            onClick={onStartVoyage}
            className="liquid-glass-strong rounded-full px-5 py-2.5 text-sm font-medium text-white flex items-center gap-2 group cursor-pointer hover:bg-white/5 active:scale-[0.98] transition-transform"
          >
            <span>Explore the Work</span>
            <ArrowUpRightIcon className="w-5 h-5 text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          {/* Secondary CTA: View X profile redirects to https://x.com/advik_web */}
          <a
            href="https://x.com/advik_web"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white text-sm font-medium flex items-center gap-2 hover:text-white/80 transition-colors cursor-pointer bg-transparent border-none p-0 font-body group"
          >
            <span>View X profile</span>
            <XIcon className="w-3.5 h-3.5 text-white transition-transform group-hover:scale-110" />
          </a>
        </motion.div>

        {/* Stats row (delay 1.3s) - 3+ Years and 1K+ Global Systems Reached */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 20 }}
          animate={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.3, ease: 'easeOut' }}
          className="flex items-stretch justify-center gap-4 mt-8 flex-wrap"
        >
          {/* Card 1: 3+ Years */}
          <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] flex flex-col justify-between text-left">
            <div className="mb-6">
              <ClockIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">
                3+ Years
              </div>
              <div className="text-xs text-white font-body font-light mt-2 tracking-tight">
                Production Craft & Scale
              </div>
            </div>
          </div>

          {/* Card 2: 1K+ Global Systems Reached */}
          <div className="liquid-glass p-5 w-[220px] rounded-[1.25rem] flex flex-col justify-between text-left">
            <div className="mb-6">
              <GlobeIcon className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="font-heading italic text-white text-4xl tracking-[-1px] leading-none">
                1K+
              </div>
              <div className="text-xs text-white font-body font-light mt-2 tracking-tight">
                Global Systems Reached
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

if (typeof window !== 'undefined') {
  (window as unknown as { HeroSection: typeof HeroSection }).HeroSection = HeroSection;
}
