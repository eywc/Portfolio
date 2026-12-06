import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FadingVideo } from './FadingVideo';

interface TechStackItem {
  name: string;
  category: string;
  description: string;
  details: string[];
}

const techStacks: TechStackItem[] = [
  {
    name: 'Autonomous Agent Runtime',
    category: 'Jarvis Core',
    description: 'Local execution engine interfacing with OS hooks, browser automation, and hot-reloadable Python/Node plugins.',
    details: ['Sub-20ms local hook execution', 'Sandboxed plugin lifecycle', 'Multi-modal vision & web scrapers', 'Zero cloud telemetry mode'],
  },
  {
    name: 'Distributed Real-Time Protocol',
    category: 'ZTChat Architecture',
    description: 'High-concurrency WebSocket cluster with distributed pub/sub channels, presence synchronization, and end-to-end auth.',
    details: ['Sub-15ms message propagation', 'Redis clustered event bus', 'WebRTC voice & video pipeline', 'Zero-packet-drop sync'],
  },
  {
    name: 'AST Code Synthesis Engine',
    category: 'GitAura Engine',
    description: 'High-speed repository scanner transforming multi-language source trees into structured LLM context tokens.',
    details: ['Tree-sitter semantic parsing', 'Token compression algorithms', 'Multi-repo dependency graphs', 'Markdown prompt generation'],
  },
  {
    name: 'Tactile Motion & Design Systems',
    category: 'Frontend Engineering',
    description: 'Hardware-accelerated rendering pipelines delivering 60fps micro-interactions with zero layout thrashing.',
    details: ['Liquid-glass specular shaders', 'Framer Motion spring physics', 'Sub-10ms UI interaction latency', 'Accessible semantic DOM'],
  },
];

export function ArchitectureSection() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section
      id="architecture"
      className="relative min-h-screen w-full bg-[#000000] flex flex-col justify-between py-24 px-8 md:px-16 lg:px-20 overflow-hidden border-t border-white/5"
    >
      {/* Background video (full-bleed) */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260702_135039_b04d00db-6ee2-4e2a-a7f5-b2dfd3d24fd2.mp4"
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
            // Engineering & System Internals
          </div>
          <h2 className="font-heading italic text-white text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.9] tracking-[-3px]">
            Architecture.
            <br />
            Uncompromising.
          </h2>
          <p className="mt-4 text-sm md:text-base text-white/80 max-w-2xl font-body font-light leading-relaxed">
            Every product in Advik's ecosystem is engineered with extreme care for latency, memory footprint, and architectural resilience.
          </p>
        </motion.div>

        {/* Interactive Architecture Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch my-auto">
          {/* Left Column: System Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {techStacks.map((item, index) => {
              const isSelected = activeTab === index;
              return (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveTab(index)}
                  className={`text-left p-5 rounded-[1.25rem] transition-all cursor-pointer ${
                    isSelected
                      ? 'liquid-glass-strong border border-white/30 translate-x-1'
                      : 'liquid-glass opacity-70 hover:opacity-100 hover:border-white/10'
                  }`}
                >
                  <div className="text-[11px] font-mono tracking-wider text-white/60 uppercase">
                    {item.category}
                  </div>
                  <h3 className="font-heading italic text-xl md:text-2xl text-white mt-1 leading-snug">
                    {item.name}
                  </h3>
                </button>
              );
            })}
          </div>

          {/* Right Column: Deep-Dive Panel */}
          <div className="lg:col-span-7 liquid-glass rounded-[1.75rem] p-8 md:p-10 flex flex-col justify-between border border-white/15">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-white/10">
                <span className="font-mono text-xs text-white/60 uppercase tracking-widest">
                  System Blueprint 0{activeTab + 1}
                </span>
                <span className="liquid-glass rounded-full px-3 py-1 text-xs text-white/90 font-mono">
                  Production Verified
                </span>
              </div>

              <h3 className="font-heading italic text-3xl md:text-4xl text-white mt-6 mb-4">
                {techStacks[activeTab].name}
              </h3>
              <p className="text-base text-white/85 font-body font-light leading-relaxed mb-8">
                {techStacks[activeTab].description}
              </p>

              {/* Benchmarks & Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {techStacks[activeTab].details.map((detail) => (
                  <div
                    key={detail}
                    className="liquid-glass rounded-xl p-3.5 flex items-center gap-3 text-sm text-white/90 font-body"
                  >
                    <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                    <span>{detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Terminal Snippet Box */}
            <div className="mt-8 liquid-glass rounded-xl p-4 font-mono text-xs text-white/70 bg-black/60 border border-white/10">
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/10 text-white/40">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                <span className="ml-2 text-[10px]">advik-core // diagnostics</span>
              </div>
              <div className="text-emerald-400">$ benchmark run --profile=production</div>
              <div className="text-white/80 mt-1">✓ Status: 1K+ systems nominal | Latency: 4.8ms | Thread safety: verified</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
