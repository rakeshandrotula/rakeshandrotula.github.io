import React from 'react';
import { ArrowUp } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-ivory-200 bg-white">
      <div className="max-w-6xl mx-auto px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded bg-obsidian-900 text-brass-300 font-serif font-semibold text-xs flex items-center justify-center tracking-wider">
            RA
          </span>
          <div className="text-sm">
            <div className="font-serif font-medium text-obsidian-900">
              Rakesh Androtula
            </div>
            <div className="text-xs text-ink-500">
              © {new Date().getFullYear()} · Hyderabad, India
            </div>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-ink-500">
          <a href="#case-studies" className="hover:text-obsidian-900 transition-colors">Case Studies</a>
          <a href="#experience" className="hover:text-obsidian-900 transition-colors">Experience</a>
          <a href="#expertise" className="hover:text-obsidian-900 transition-colors">Capabilities</a>
          <a href="#insights" className="hover:text-obsidian-900 transition-colors">Insights</a>
          <a
            href="https://www.linkedin.com/in/rakeshandrotula/"
            target="_blank"
            rel="noreferrer"
            className="hover:text-obsidian-900 transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://github.com/rakeshandrotula"
            target="_blank"
            rel="noreferrer"
            className="hover:text-obsidian-900 transition-colors"
          >
            GitHub
          </a>
        </nav>

        <a
          href="#top"
          aria-label="Back to top"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-obsidian-900 hover:text-brass-600 transition-colors"
        >
          Back to top
          <ArrowUp className="w-3.5 h-3.5" />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
