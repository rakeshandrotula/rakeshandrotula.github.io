import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    tag: 'Product Strategy',
    date: 'Recent Reflection',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7496400713204318208/',
    text: 'For over a decade, most of my product strategy was tied to upsells, conversion funnels, and subscription hooks. For the first time in a long while, I get to build purely for the user — creating applications where the only goal is adding real value, with zero paywalls in the way.',
  },
  {
    id: 2,
    tag: 'Leadership Update',
    date: 'HCA Healthcare',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7485782696061837312/',
    text: "Thrilled to share that I've joined HCA Healthcare - India as Director of Product Engineering. HCA plays an incredible role in shaping the future of healthcare technology, building systems that improve patient lives and empower care teams.",
  },
  {
    id: 3,
    tag: 'GCC Scaling',
    date: 'Experian Chapter',
    link: 'https://www.linkedin.com/feed/update/urn:li:activity:7485298478621970432/',
    text: 'As my chapter at Experian came to a close, I reflected on the journey over the last couple of years. Joining during a foundational phase to help build and scale the product engineering team in Hyderabad has been an immensely rewarding experience.',
  },
];

export default function LinkedInPosts() {
  return (
    <section id="insights" aria-labelledby="insights-heading" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 border-b border-ivory-200 pb-6">
          <div className="space-y-2.5">
            <p className="exec-eyebrow flex items-center gap-2.5">
              <span className="section-rule" aria-hidden="true" />
              Thought Leadership
            </p>
            <h2
              id="insights-heading"
              className="text-3xl md:text-4xl font-medium text-obsidian-900"
            >
              Notes &amp; Perspectives on LinkedIn
            </h2>
          </div>
          <a
            href="https://www.linkedin.com/in/rakeshandrotula/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.1em] text-obsidian-900 hover:text-brass-600 transition-colors shrink-0"
          >
            Follow on LinkedIn
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {posts.map((post) => (
            <a
              key={post.id}
              href={post.link}
              target="_blank"
              rel="noopener noreferrer"
              className="exec-card p-6 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-[0.1em] mb-4">
                  <span className="text-brass-600">{post.tag}</span>
                  <span className="text-ink-400">{post.date}</span>
                </div>
                <p className="text-[14px] text-ink-700 leading-relaxed font-serif italic">
                  &ldquo;{post.text}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-ivory-200 flex items-center justify-between text-xs font-semibold text-obsidian-900 group-hover:text-brass-600 transition-colors">
                <span>Read full post on LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
