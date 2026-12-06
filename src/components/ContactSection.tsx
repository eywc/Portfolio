import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadingVideo } from './FadingVideo';
import { ArrowUpRightIcon, XIcon } from './Icons';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('advikyadav263@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="contact"
      className="relative min-h-screen w-full bg-[#000000] flex flex-col justify-between py-24 px-8 md:px-16 lg:px-20 overflow-hidden border-t border-white/5"
    >
      {/* Background video (full-bleed) */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260908_073327_03643c0a-db33-417a-ae8f-4a39259c7f9c.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      <div className="relative z-10 max-w-5xl mx-auto w-full flex flex-col justify-between flex-1 text-center">
        {/* Header */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-8"
        >
          <div className="text-sm font-body text-white/80 mb-6 font-mono tracking-wider">
            // Direct Channel
          </div>
          <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6.5rem] leading-[0.85] tracking-[-4px]">
            Let's build
            <br />
            something exceptional.
          </h2>
          <p className="mt-6 text-sm md:text-base text-white/80 max-w-xl mx-auto font-body font-light leading-relaxed">
            Available for principal architecture, high-impact contract engineering, and bespoke system advisory.
          </p>
        </motion.div>

        {/* Central Contact Card */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          className="liquid-glass rounded-[2rem] p-8 md:p-12 my-auto max-w-2xl mx-auto w-full border border-white/15 shadow-2xl flex flex-col items-center gap-6"
        >
          <div className="text-xs uppercase font-mono tracking-widest text-white/60">
            Official Transmission Address
          </div>

          <a
            href="mailto:advikyadav263@gmail.com"
            className="font-mono text-xl md:text-2xl text-white font-medium hover:text-white/80 transition-colors underline decoration-white/30 underline-offset-8 break-all"
          >
            advikyadav263@gmail.com
          </a>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-2 w-full">
            <button
              type="button"
              onClick={handleCopy}
              className="liquid-glass-strong rounded-full px-6 py-3 text-sm font-medium text-white hover:bg-white/10 active:scale-95 transition cursor-pointer flex items-center gap-2"
            >
              {copied ? (
                <>
                  <span className="text-emerald-400">✓</span>
                  <span>Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <span>Copy Email Address</span>
                </>
              )}
            </button>

            <a
              href="mailto:advikyadav263@gmail.com?subject=Project%20Collaboration%20with%20Advik"
              className="bg-white text-black font-body font-medium rounded-full px-7 py-3 text-sm flex items-center justify-center gap-2 hover:bg-white/90 active:scale-95 transition cursor-pointer"
            >
              <span>Compose Email</span>
              <ArrowUpRightIcon className="w-4 h-4 text-black" />
            </a>
          </div>

          <div className="pt-6 border-t border-white/10 w-full flex items-center justify-between text-xs text-white/60 font-body">
            <span>Direct Response within 24 Hours</span>
            <a
              href="https://x.com/advik_web"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors flex items-center gap-1.5"
            >
              <span>Follow @advik_web</span>
              <XIcon className="w-3 h-3 text-white" />
            </a>
          </div>
        </motion.div>

        {/* Footer info */}
        <div className="pt-8 text-xs text-white/40 font-mono flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5">
          <div>© {new Date().getFullYear()} Advik. All rights reserved.</div>
          <div className="flex items-center gap-6">
            <span>3+ Years Craft</span>
            <span>·</span>
            <span>1K+ Systems Reached</span>
            <span>·</span>
            <span>Liquid Glass Architecture</span>
          </div>
        </div>
      </div>
    </section>
  );
}
