import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const hobbies = [
  {
    title: 'Lucky Person Picker',
    description: 'Canvas-based random selection tool with smooth animations.',
    link: 'https://rakeshandrotula.co.in/lucky-person/',
    label: 'Launch Tool',
  },
  {
    title: 'CSS 3D Coin Toss',
    description: 'Interactive CSS 3D coin flipping simulator with roll statistics.',
    link: 'https://rakeshandrotula.co.in/coin-toss/',
    label: 'Launch Tool',
  },
  {
    title: 'Android ROM Modding (XDA)',
    description: 'Custom ROMs, GSI flashing, kernel testing, and AOSP experimentation.',
    link: 'https://xdaforums.com/m/rakesh-androtula.5113824/',
    label: 'XDA Profile',
  },
];

const BeyondWork = () => {
  return (
    <section id="beyond-work" aria-labelledby="beyond-heading" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-5">
          <span className="section-rule" aria-hidden="true" />
          <h2
            id="beyond-heading"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-500 font-sans"
          >
            Beyond Work
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {hobbies.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="exec-card p-5 flex flex-col justify-between gap-3 group"
            >
              <div>
                <h3 className="text-base font-medium text-obsidian-900 group-hover:text-brass-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-ink-500 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-obsidian-900 group-hover:text-brass-600 transition-colors">
                {item.label}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default BeyondWork;
