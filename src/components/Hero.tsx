import React from 'react';
import { motion } from 'framer-motion';
import { Mail, FileText, ChevronRight } from 'lucide-react';

const GithubIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.24c3-.34 6-1.53 6-6.76a5.5 5.5 0 0 0-1.5-3.89 5.06 5.06 0 0 0-.14-3.83s-1.18-.38-3.91 1.44a13.38 13.38 0 0 0-7 0C4.68 2.06 3.5 2.44 3.5 2.44a5.06 5.06 0 0 0-.14 3.83A5.5 5.5 0 0 0 2 12c0 5.22 3 6.42 6 6.76a4.8 4.8 0 0 0-1 3.24v4" />
  </svg>
);

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Hero = () => {
  return (
    <section className="relative pt-12 md:pt-20 flex flex-col md:flex-row items-center gap-12">
      <motion.div 
        className="flex-1 space-y-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 text-sm font-medium">
          <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
          Director – Software Engineering | Head of Product Engineering
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold leading-tight text-cloud-900">
          Scaling <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-sky-500">Healthcare, Fintech</span> &<br /> 
          high-availability <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-500 to-indigo-600">platforms.</span>
        </h1>
        
        <p className="text-cloud-600 text-lg md:text-xl max-w-2xl leading-relaxed">
          Technology executive with 20+ years leading large-scale Healthcare, Fintech, and SaaS platforms. 
          Directing HCA Healthcare&apos;s core product portfolio across 180+ hospitals—covering clinical workforce management, 
          supply chain, facility logistics, diagnostic integration, and shared platform services.
        </p>

        <div className="flex flex-wrap gap-2.5 pt-1">
          {[
            "16M+ Active Users",
            "180+ Hospitals",
            "100K+ Nurses",
            "600K+ Calls Reduced (GenAI)",
            "100+ Global Team"
          ].map((stat) => (
            <span
              key={stat}
              className="px-3 py-1 text-xs font-semibold bg-white/80 text-cloud-700 border border-cloud-200 rounded-full shadow-sm"
            >
              {stat}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-4 pt-4">
          <a href="mailto:rakesh.androtula@gmail.com" className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors">
            <Mail className="w-4 h-4" />
            Get in touch
          </a>
          <a href="/Rakesh Androtula_Excutive Profile.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-cloud-50 text-cloud-800 border border-cloud-200 shadow-sm rounded-lg font-medium transition-colors">
            <FileText className="w-4 h-4" />
            Executive Profile
          </a>
        </div>

        <div className="flex items-center gap-6 pt-6 text-cloud-500">
          <a href="https://github.com/rakeshandrotula" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">
            <span className="sr-only">GitHub</span>
            <GithubIcon />
          </a>
          <a href="https://www.linkedin.com/in/rakeshandrotula/" target="_blank" rel="noreferrer" className="hover:text-blue-600 transition-colors">
            <span className="sr-only">LinkedIn</span>
            <LinkedinIcon />
          </a>
          <a href="https://xdaforums.com/m/rakesh-androtula.5113824/" target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-blue-600 transition-colors flex items-center gap-1">
            XDA <ChevronRight className="w-3 h-3" />
          </a>
        </div>
      </motion.div>

      <motion.div 
        className="w-48 h-48 md:w-72 md:h-72 shrink-0 relative"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-2xl"></div>
        <img 
          src="/profile.jpg" 
          alt="Rakesh Androtula" 
          className="relative z-10 w-full h-full object-cover rounded-full border-4 border-white shadow-xl"
          onError={(e) => {
            e.target.src = 'https://ui-avatars.com/api/?name=Rakesh+Androtula&background=0f172a&color=fff&size=256';
          }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
