import React from 'react';
import { motion } from 'framer-motion';
import { FileText, ArrowRight, MapPin } from 'lucide-react';

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="1.9"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.06 5.06 0 0 0-.14-3.83s-1.18-.38-3.91 1.44a13.38 13.38 0 0 0-7 0C4.68 2.06 3.5 2.44 3.5 2.44a5.06 5.06 0 0 0-.14 3.83A5.5 5.5 0 0 0 2 12c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    stroke="currentColor"
    strokeWidth="1.9"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
    aria-hidden="true"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const executiveMetrics = [
  { value: '20+', label: 'Years Experience', sub: 'Healthcare, Fintech & SaaS' },
  { value: '180+', label: 'Hospitals', sub: 'Supply chain & clinical ops' },
  { value: '$30–35B', label: 'Annual POs', sub: 'Enterprise platform scale' },
  { value: '100K+', label: 'Nurses Supported', sub: 'Workforce platform' },
  { value: '600K+', label: 'Calls Cut / Mo', sub: 'GenAI & RAG automation' },
  { value: '100+', label: 'Global Team', sub: '80:20 GCC ownership' },
];

const Hero = () => {
  return (
    <section id="top" className="pt-10 md:pt-16">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-12 md:pb-16">
          {/* Editorial Copy */}
          <motion.div
            className="lg:col-span-8 space-y-6"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <span className="exec-eyebrow inline-flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-brass-500" aria-hidden="true" />
                Director – Software Engineering · HCA Healthcare
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-500">
                <MapPin className="w-3.5 h-3.5 text-brass-500" aria-hidden="true" />
                Hyderabad, India
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-medium leading-[1.08] tracking-tight text-obsidian-900">
              Scaling <em className="italic font-normal text-obsidian-800">healthcare platforms</em>,
              GenAI transformation, and global engineering organizations.
            </h1>

            <p className="text-ink-500 text-base md:text-[1.125rem] max-w-2xl leading-[1.7]">
              I&apos;m <strong className="font-semibold text-obsidian-900">Rakesh Androtula</strong> — a technology executive directing HCA Healthcare&apos;s core product portfolio across 180+ hospitals, spanning clinical workforce management, supply chain, facility logistics, and diagnostic integration. Previously led GenAI transformations cutting 600K+ monthly support calls and shifted GCC ownership to an 80:20 model across a 100+ member global team.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="/Rakesh%20Androtula_Excutive%20Profile.pdf"
                download
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-obsidian-900 hover:bg-obsidian-800 text-ivory-50 rounded-md text-sm font-semibold tracking-wide transition-colors shadow-sm"
              >
                <FileText className="w-4 h-4 text-brass-300" />
                Download Executive Brief
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-ivory-100 text-obsidian-900 border border-ivory-300 rounded-md text-sm font-semibold transition-colors"
              >
                Request a Conversation
                <ArrowRight className="w-4 h-4 text-brass-600" />
              </a>
            </div>

            {/* Secondary Executive Profiles */}
            <div className="flex flex-wrap items-center gap-6 pt-3 text-sm font-medium text-ink-500">
              <a
                href="https://www.linkedin.com/in/rakeshandrotula/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-obsidian-900 transition-colors"
              >
                <LinkedinIcon />
                LinkedIn
              </a>
              <a
                href="https://github.com/rakeshandrotula"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 hover:text-obsidian-900 transition-colors"
              >
                <GithubIcon />
                GitHub
              </a>
              <span className="text-xs text-ink-400">
                16M+ active users across platforms led
              </span>
            </div>
          </motion.div>

          {/* Architectural Framed Portrait */}
          <motion.div
            className="lg:col-span-4 flex justify-start lg:justify-end"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
          >
            <div className="relative w-56 sm:w-64 lg:w-72">
              {/* Offset brass architectural frame */}
              <div
                className="absolute -bottom-3.5 -right-3.5 w-full h-full rounded-lg border border-brass-400/70 pointer-events-none"
                aria-hidden="true"
              />
              <div className="relative z-10 aspect-square overflow-hidden rounded-lg border border-ivory-300 bg-obsidian-900 shadow-[0_20px_50px_-20px_rgba(12,24,41,0.35)]">
                <img
                  src="/profile.jpg"
                  alt="Rakesh Androtula, Director of Software Engineering at HCA Healthcare"
                  width="400"
                  height="400"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src =
                      'https://ui-avatars.com/api/?name=Rakesh+Androtula&background=0c1829&color=f6f4ef&size=400';
                  }}
                />
              </div>
              <div className="mt-6 flex items-center justify-between text-[11px] uppercase tracking-[0.12em] text-ink-500 font-medium">
                <span>Rakesh Androtula</span>
                <span className="text-brass-600">Est. 2006</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Signature Obsidian Executive Metrics Band */}
      <div className="bg-obsidian-900 border-y border-obsidian-800 relative overflow-hidden">
        <div
          className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-brass-400/80 to-transparent"
          aria-hidden="true"
        />
        <div className="max-w-6xl mx-auto px-6 py-8 md:py-10">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-7 gap-x-6">
            {executiveMetrics.map((metric) => (
              <div
                key={metric.label}
                className="border-l border-obsidian-700/80 pl-4 first:border-l-0 first:pl-0 sm:[&:nth-child(4)]:border-l-0 sm:[&:nth-child(4)]:pl-0 lg:[&:nth-child(4)]:border-l lg:[&:nth-child(4)]:pl-4"
              >
                <div className="font-serif text-2xl md:text-[1.85rem] font-medium text-ivory-50 leading-none tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-brass-300">
                  {metric.label}
                </div>
                <div className="mt-0.5 text-[11px] text-ivory-200/65 leading-snug">
                  {metric.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
