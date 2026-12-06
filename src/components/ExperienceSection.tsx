import React from 'react';
import { motion } from 'framer-motion';
import { FadingVideo } from './FadingVideo';

interface TimelineItem {
  year: string;
  role: string;
  focus: string;
  description: string;
  metrics: string;
}

const milestones: TimelineItem[] = [
  {
    year: '2026 — Present',
    role: 'Lead Systems Architect & Product Engineer',
    focus: 'Jarvis Runtime & ZTChat Cluster',
    description: 'Designed local-agent runtime and distributed WebSocket communication protocols reaching 1,000+ deployments globally.',
    metrics: '1,000+ Systems Active',
  },
  {
    year: '2025 — 2026',
    role: 'Full-Stack & Developer Tooling Specialist',
    focus: 'GitAura & Code Tokenizers',
    description: 'Spearheaded repository AST parsing tools to bridge multi-repo codebases with next-generation LLM prompt pipelines.',
    metrics: '99.98% Parse Reliability',
  },
  {
    year: '2024 — 2025',
    role: 'Creative Technologist & UI Engineer',
    focus: 'Design Systems & Interactive 3D',
    description: 'Crafted liquid glass design systems, high-framerate motion interactions, and accessible component libraries from zero.',
    metrics: '3+ Years Continuous Craft',
  },
];

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative min-h-screen w-full bg-[#000000] flex flex-col justify-between py-24 px-8 md:px-16 lg:px-20 overflow-hidden border-t border-white/5"
    >
      {/* Background video (full-bleed) */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_051048_5ef213b5-26db-4da8-b604-7ef823760b6b.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between flex-1">
        {/* Header */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-12"
        >
          <div className="text-sm font-body text-white/80 mb-6 font-mono tracking-wider">
            // Track Record & Production Scale
          </div>
          <h2 className="font-heading italic text-white text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px]">
            Experience.
            <br />
            Compounded.
          </h2>
          <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl font-body font-light leading-relaxed">
            Over 3+ years of building production-grade software. From local automation runtimes to global real-time networks.
          </p>
        </motion.div>

        {/* Timeline Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-auto">
          {milestones.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
              className="liquid-glass rounded-[1.5rem] p-7 flex flex-col justify-between min-h-[380px] border border-white/10 group hover:border-white/25 transition-all"
            >
              {/* Header */}
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs text-white/50 tracking-wider">
                    {item.year}
                  </span>
                  <span className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-mono">
                    {item.metrics}
                  </span>
                </div>
                <h3 className="font-heading italic text-2xl md:text-3xl text-white mb-1 leading-snug">
                  {item.role}
                </h3>
                <div className="text-xs text-white/60 font-mono mb-4">
                  {item.focus}
                </div>
                <p className="text-sm text-white/85 font-body font-light leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Bottom Telemetry */}
              <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/50 font-mono">
                <span>Phase 0{index + 1}</span>
                <span className="text-white/80 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-white/70" />
                  Deployed
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Global Impact Summary Bar */}
        <div className="mt-12 liquid-glass rounded-[1.5rem] p-6 border border-white/15 flex flex-wrap items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center font-heading italic text-xl text-white">
              3+
            </div>
            <div>
              <div className="text-sm font-medium text-white font-body">Production Longevity</div>
              <div className="text-xs text-white/60 font-light font-body">3+ Years Building High-Performance Code</div>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden md:block" />

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center font-heading italic text-xl text-white">
              1K+
            </div>
            <div>
              <div className="text-sm font-medium text-white font-body">Scale Reached</div>
              <div className="text-xs text-white/60 font-light font-body">1,000+ Global Systems & Instances</div>
            </div>
          </div>

          <div className="h-8 w-px bg-white/10 hidden md:block" />

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full liquid-glass flex items-center justify-center font-heading italic text-xl text-white">
              0
            </div>
            <div>
              <div className="text-sm font-medium text-white font-body">Compromises Made</div>
              <div className="text-xs text-white/60 font-light font-body">Pixel Precision & Latency Focused</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
