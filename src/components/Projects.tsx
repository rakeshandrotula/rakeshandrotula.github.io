import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Play, Info } from 'lucide-react';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.06 5.06 0 0 0-.14-3.83s-1.18-.38-3.91 1.44a13.38 13.38 0 0 0-7 0C4.68 2.06 3.5 2.44 3.5 2.44a5.06 5.06 0 0 0-.14 3.83A5.5 5.5 0 0 0 2 12c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
  </svg>
);

const projects = [
  {
    title: "Job Scout AI",
    description: "An automated Python & GenAI pipeline for job hunting—scouting positions, tailoring resumes/cover letters to matches, and applying automatically via a unified Streamlit dashboard.",
    tags: ["Python", "Streamlit", "GenAI", "Automation"],
    github: "https://github.com/rakeshandrotula/JobScout-AI",
    demo: null,
    image: "/job-scout-ai-dashboard.png",
    type: "Personal Project"
  },
  {
    title: "Lucky Person Picker",
    description: "A highly animated, engaging canvas-based selection tool built to randomly select a person from a custom list with smooth, premium transition effects.",
    tags: ["HTML5", "CSS3", "JavaScript", "Animations"],
    github: "https://github.com/rakeshandrotula/lucky-person",
    demo: "https://rakeshandrotula.co.in/lucky-person/",
    image: "/lucky-person.png",
    type: "Interactive Tool"
  },
  {
    title: "CSS 3D Coin Toss",
    description: "A beautifully crafted, high-fidelity CSS 3D coin flipping simulator featuring realistic physics, rotation animations, and live roll statistics tracking.",
    tags: ["HTML5", "CSS 3D", "JavaScript", "Physics"],
    github: "https://github.com/rakeshandrotula/coin-toss",
    demo: "https://rakeshandrotula.co.in/coin-toss/",
    image: "/coin-toss.png",
    type: "Interactive Tool"
  },
  {
    title: "GenAI Virtual Assistant",
    description: "Architected and deployed a large-scale RAG-based virtual assistant at Experian, handling high-volume queries and reducing support call center load by 600K+ calls/month.",
    tags: ["Python", "Generative AI", "RAG", "LLMs"],
    github: null,
    demo: null,
    image: "/apps-showcase.png",
    type: "Enterprise Solution"
  },
  {
    title: "Sample RAG",
    description: "An open-source reference implementation of a Retrieval-Augmented Generation pipeline showcasing modern vector search and context orchestration.",
    tags: ["Python", "RAG", "Vector DB", "LLMs"],
    github: "https://github.com/rakeshandrotula",
    demo: null,
    image: null,
    type: "Open Source"
  },
  {
    title: "Android ROM Modding",
    description: "Porting, building, and testing custom Generic System Images (GSI) and custom kernels for popular Android devices to optimize performance and battery life.",
    tags: ["AOSP", "GSI", "Kernel", "Testing"],
    github: null,
    demo: "https://xdaforums.com/m/rakesh-androtula.5113824/",
    image: null,
    type: "Developer Community"
  }
];

const Projects = () => {
  return (
    <section id="projects">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="space-y-10"
      >
        <div className="space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold flex items-center gap-3 text-cloud-900">
            <span className="w-8 h-[2px] bg-blue-500 rounded-full animate-pulse"></span>
            Featured Projects & Products
          </h2>
          <p className="text-cloud-600 text-sm md:text-base max-w-xl pl-11">
            A selection of enterprise deployments, open-source utilities, and interactive experiments I have built and scaled.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-panel overflow-hidden flex flex-col h-full hover:border-blue-500/30 hover:shadow-blue-500/10 transition-all duration-300 group bg-white"
            >
              {/* Visual Thumbnail / Placeholder */}
              <div className="relative aspect-video overflow-hidden bg-cloud-50 border-b border-cloud-200">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-cloud-100 to-white flex flex-col items-center justify-center p-6 text-center select-none">
                    <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mb-3 border border-blue-200">
                      <GithubIcon />
                    </div>
                    <span className="text-xs text-blue-800 font-semibold tracking-wider uppercase">
                      {project.type}
                    </span>
                  </div>
                )}
                {/* Project Type Badge */}
                {project.image && (
                  <span className="absolute top-3 left-3 text-[10px] font-semibold tracking-wider text-blue-800 bg-white/90 border border-blue-200 shadow-sm px-2 py-0.5 rounded uppercase">
                    {project.type}
                  </span>
                )}
              </div>

              {/* Card Body */}
              <div className="p-6 md:p-8 flex flex-col flex-grow space-y-4">
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-cloud-900 group-hover:text-blue-600 transition-colors">
                    {project.title}
                  </h3>
                </div>

                <p className="text-cloud-700 text-sm leading-relaxed flex-grow">
                  {project.description}
                </p>

                {/* Tag list */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold text-blue-800 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Actions Footer */}
                <div className="flex items-center gap-3 pt-4 border-t border-cloud-200 mt-auto">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-cloud-700 bg-white hover:bg-cloud-50 border border-cloud-300 rounded-lg hover:text-cloud-900 transition-all shadow-sm"
                    >
                      <GithubIcon />
                      Code
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg shadow-blue-600/20 transition-all"
                    >
                      {project.demo.includes('xdaforums') ? (
                        <>
                          <Info className="w-3.5 h-3.5" />
                          Thread
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3 fill-current" />
                          Launch
                        </>
                      )}
                    </a>
                  )}

                  {!project.github && !project.demo && (
                    <span className="flex items-center gap-1.5 text-xs text-cloud-500 font-semibold italic">
                      <Info className="w-3.5 h-3.5" />
                      Proprietary Enterprise Solution
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Projects;
