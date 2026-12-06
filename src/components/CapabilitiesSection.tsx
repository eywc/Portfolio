import React from 'react';
import { motion } from 'framer-motion';
import { FadingVideo } from './FadingVideo';
import { JarvisIcon, ChatIcon, GitIcon } from './Icons';

interface CapabilityCard {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

const capabilities: CapabilityCard[] = [
  {
    title: 'Jarvis',
    description:
      'Personal AI assistant designed to interact with my PC, automate tasks, browse the web, and work through a plugin system.',
    icon: <JarvisIcon className="w-6 h-6 text-white" />,
    tags: ['Personal AI', 'PC Automation', 'Web Agent', 'Plugin System'],
  },
  {
    title: 'ZTChat',
    description:
      'Discord-like communication platform with servers, channels, DMs, and authentication.',
    icon: <ChatIcon className="w-6 h-6 text-white" />,
    tags: ['Discord Architecture', 'Real-Time WebSockets', 'Channels & DMs', 'Auth System'],
  },
  {
    title: 'GitAura',
    description:
      'A GitHub repository-to-prompt tool designed to turn code repositories into structured prompts that AI tools can understand and work with.',
    icon: <GitIcon className="w-6 h-6 text-white" />,
    tags: ['Repo-to-Prompt', 'GitHub Tool', 'AI Context Engine', 'Code Analysis'],
  },
];

export function CapabilitiesSection() {
  return (
    <section
      id="series"
      className="relative min-h-screen w-full bg-[#000000] flex flex-col justify-between overflow-hidden"
    >
      {/* Background video (full-bleed, no 120% scale) with pure black base */}
      <FadingVideo
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260418_094631_d30ab262-45ee-4b7d-99f3-5d5848c8ef13.mp4"
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
      />

      {/* Content */}
      <div className="relative z-10 px-8 md:px-16 lg:px-20 pt-24 pb-12 flex flex-col min-h-screen justify-between w-full max-w-7xl mx-auto">
        {/* Header (mb-auto) */}
        <motion.div
          initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="mb-auto"
        >
          <div className="text-sm font-body text-white/80 mb-6 font-mono tracking-wider">
            // Capabilities & Craft
          </div>
          <h2 className="font-heading italic text-white text-6xl md:text-7xl lg:text-[6rem] leading-[0.9] tracking-[-3px]">
            Performance.
            <br />
            Elevated.
          </h2>
        </motion.div>

        {/* Three cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
          {capabilities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ filter: 'blur(10px)', opacity: 0, y: 30 }}
              whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: 'easeOut' }}
              className="liquid-glass rounded-[1.25rem] p-6 min-h-[360px] flex flex-col justify-between group hover:border-white/20 transition-all"
            >
              {/* Top row of card */}
              <div className="flex items-start justify-between gap-4">
                {/* 44x44 nested liquid-glass square */}
                <div className="w-11 h-11 rounded-[0.75rem] liquid-glass flex items-center justify-center shrink-0">
                  {item.icon}
                </div>

                {/* Tag pills */}
                <div className="flex flex-wrap justify-end gap-1.5 max-w-[70%]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="liquid-glass rounded-full px-3 py-1 text-[11px] text-white/90 font-body whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Middle flex-1 spacer */}
              <div className="flex-1 min-h-12" />

              {/* Bottom of card */}
              <div className="mt-6">
                <h3 className="font-heading italic text-white text-3xl md:text-4xl tracking-[-1px] leading-none">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm text-white/90 font-body font-light leading-snug max-w-[32ch]">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

if (typeof window !== 'undefined') {
  (window as unknown as { CapabilitiesSection: typeof CapabilitiesSection }).CapabilitiesSection = CapabilitiesSection;
}
