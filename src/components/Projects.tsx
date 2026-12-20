import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const GithubIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="15"
    height="15"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
    aria-hidden="true"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.06 5.06 0 0 0-.14-3.83s-1.18-.38-3.91 1.44a13.38 13.38 0 0 0-7 0C4.68 2.06 3.5 2.44 3.5 2.44a5.06 5.06 0 0 0-.14 3.83A5.5 5.5 0 0 0 2 12c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
  </svg>
);

const Projects = () => {
  return (
    <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-ivory-200 pb-6">
          <div className="space-y-2.5">
            <p className="exec-eyebrow flex items-center gap-2.5">
              <span className="section-rule" aria-hidden="true" />
              Applied AI
            </p>
            <h2
              id="projects-heading"
              className="text-3xl md:text-4xl font-medium text-obsidian-900"
            >
              Hands-On Engineering
            </h2>
          </div>
          <p className="text-sm text-ink-500 max-w-sm leading-relaxed">
            Staying technically grounded by building practical AI workflows outside of executive leadership.
          </p>
        </div>

        <article className="exec-card overflow-hidden grid grid-cols-1 md:grid-cols-12 group">
          <div className="relative md:col-span-5 aspect-video md:aspect-auto overflow-hidden bg-ivory-100 border-b md:border-b-0 md:border-r border-ivory-200">
            <img
              src="/job-scout-ai-dashboard.png"
              alt="Job Scout AI — Python and GenAI resume-tailoring and job-matching dashboard"
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="absolute top-3.5 left-3.5 text-[10px] font-semibold tracking-[0.12em] text-ivory-50 bg-obsidian-900/90 px-2.5 py-1 rounded uppercase">
              Open Source Build
            </span>
          </div>

          <div className="md:col-span-7 p-6 md:p-9 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <h3 className="text-2xl font-medium text-obsidian-900">
                Job Scout AI
              </h3>
              <p className="text-sm md:text-[15px] text-ink-700 leading-relaxed">
                A Python and GenAI resume-tailoring and job-matching pipeline that analyzes role requirements, scores alignment against candidate experience, and generates tailored resumes and cover letters in a unified Streamlit dashboard.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Python', 'Streamlit', 'GenAI', 'Resume Tailoring', 'Job Matching'].map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-medium text-ink-700 bg-ivory-50 border border-ivory-200 px-2.5 py-1 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-ivory-200 flex items-center justify-between">
              <a
                href="https://github.com/rakeshandrotula/JobScout-AI"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-obsidian-900 bg-white hover:bg-ivory-100 border border-ivory-300 rounded-md transition-colors"
              >
                <GithubIcon />
                View Source on GitHub
                <ArrowUpRight className="w-3.5 h-3.5 text-brass-600" />
              </a>
            </div>
          </div>
        </article>
      </motion.div>
    </section>
  );
};

export default Projects;
