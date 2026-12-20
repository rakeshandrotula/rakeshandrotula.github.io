import React from 'react';
import { motion } from 'framer-motion';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.06 5.06 0 0 0-.14-3.83s-1.18-.38-3.91 1.44a13.38 13.38 0 0 0-7 0C4.68 2.06 3.5 2.44 3.5 2.44a5.06 5.06 0 0 0-.14 3.83A5.5 5.5 0 0 0 2 12c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
  </svg>
);

const Projects = () => {
  return (
    <section id="projects">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-8"
      >
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3 text-cloud-900">
            <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
            Personal Project
          </h2>
          <p className="text-cloud-600 text-sm md:text-base max-w-2xl pl-11">
            Hands-on AI engineering outside of executive leadership.
          </p>
        </div>

        <div className="glass-panel overflow-hidden flex flex-col md:flex-row hover:border-blue-500/30 transition-all duration-300 group bg-white">
          <div className="relative md:w-5/12 aspect-video md:aspect-auto overflow-hidden bg-cloud-50 border-b md:border-b-0 md:border-r border-cloud-200">
            <img
              src="/job-scout-ai-dashboard.png"
              alt="Job Scout AI"
              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wider text-blue-800 bg-white/90 border border-blue-200 shadow-sm px-2 py-0.5 rounded uppercase">
              Personal Project
            </span>
          </div>

          <div className="p-6 md:p-8 flex flex-col flex-1 space-y-4">
            <h3 className="text-xl font-bold text-cloud-900 group-hover:text-blue-600 transition-colors">
              Job Scout AI
            </h3>

            <p className="text-cloud-700 text-sm leading-relaxed flex-grow">
              A Python and GenAI resume-tailoring and job-matching pipeline that analyzes role requirements, scores alignment against candidate experience, and generates tailored resumes and cover letters in a unified Streamlit dashboard.
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {["Python", "Streamlit", "GenAI", "Resume Tailoring", "Job Matching"].map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-semibold text-blue-800 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-cloud-200 mt-auto">
              <a
                href="https://github.com/rakeshandrotula/JobScout-AI"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-cloud-700 bg-white hover:bg-cloud-50 border border-cloud-300 rounded-lg hover:text-cloud-900 transition-all shadow-sm"
              >
                <GithubIcon />
                Code
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
