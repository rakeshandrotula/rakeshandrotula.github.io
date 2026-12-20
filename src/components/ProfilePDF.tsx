import React from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, FileText } from 'lucide-react';

const PDF_URL = '/Rakesh%20Androtula_Excutive%20Profile.pdf';

export default function ProfilePDF() {
  return (
    <section id="executive-brief" aria-labelledby="brief-heading" className="scroll-mt-24">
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
              Curriculum Vitae
            </p>
            <h2
              id="brief-heading"
              className="text-3xl md:text-4xl font-medium text-obsidian-900"
            >
              Executive Profile Dossier
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={PDF_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-obsidian-900 bg-white hover:bg-ivory-100 border border-ivory-300 rounded-md transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-brass-600" />
              Open Fullscreen
            </a>
            <a
              href={PDF_URL}
              download
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide bg-obsidian-900 hover:bg-obsidian-800 text-ivory-50 rounded-md transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-brass-300" />
              Download PDF
            </a>
          </div>
        </div>

        <div className="exec-card overflow-hidden">
          <div className="bg-obsidian-900 px-5 py-3 flex items-center justify-between text-xs text-ivory-200/85 border-b border-obsidian-800">
            <span className="inline-flex items-center gap-2 font-medium">
              <FileText className="w-3.5 h-3.5 text-brass-300" aria-hidden="true" />
              Rakesh Androtula — Executive Profile (PDF)
            </span>
            <span className="text-[11px] uppercase tracking-[0.1em] text-brass-300 hidden sm:inline">
              Director – Software Engineering
            </span>
          </div>
          <div className="w-full aspect-[4/5] sm:aspect-[16/10] bg-ivory-100">
            <iframe
              src={PDF_URL}
              className="w-full h-full border-none"
              title="Rakesh Androtula Executive Profile PDF"
              loading="lazy"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
