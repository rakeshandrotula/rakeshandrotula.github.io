import React from 'react';
import { motion } from 'framer-motion';

const caseStudies = [
  {
    index: '01',
    org: 'Experian · Fintech & GenAI',
    title: 'GenAI Virtual Assistant & AI Summarization',
    headlineMetric: '600K+',
    metricLabel: 'monthly support calls reduced',
    problem:
      'Customer support teams handled high-volume inquiries around credit scores and complex financial reporting, driving heavy operational load.',
    approach:
      'Architected and deployed a GenAI/RAG virtual assistant and high-concurrency AI summarization engine, backed by a real-time journey analytics pipeline (Snowplow, Snowflake, Fivetran, dbt, Mixpanel) with database-level consent enforcement.',
    result:
      'Cut support volume by 600K+ calls/month and drove 53% customer adoption growth (30K to 46K).',
  },
  {
    index: '02',
    org: 'HCA Healthcare · Clinical Ops',
    title: 'EHR-Integrated Diagnostic Scheduling',
    headlineMetric: '40–45% → 25–30%',
    metricLabel: 'patient no-show reduction',
    problem:
      'Patient no-show rates of 40–45% delayed diagnostic workflows and eroded scheduling efficiency across hospital facilities.',
    approach:
      'Architected EHR-integrated diagnostic scheduling solutions with multi-stage automated notifications to streamline booking, reminders, and payments across the care network.',
    result:
      'Reduced patient no-shows from 40–45% to 25–30% across 180+ hospitals.',
  },
  {
    index: '03',
    org: 'Global Capability Center',
    title: 'GCC Operating Model Transformation',
    headlineMetric: '20:80 → 80:20',
    metricLabel: 'Global : India ownership shift',
    problem:
      'Global-heavy engineering ownership (20:80) slowed architectural decision-making and drove unnecessary cloud infrastructure overhead.',
    approach:
      'Shifted the engineering ratio from 20:80 to 80:20 (Global:India), establishing standardized operating models, performance management, and succession planning for a 100+ member global team.',
    result:
      'Positioned Hyderabad as the primary architectural engine, avoided $228K/year in database costs, and lowered cloud spend by 15%.',
  },
];

const CaseStudies = () => {
  return (
    <section id="case-studies" aria-labelledby="case-studies-heading" className="scroll-mt-24">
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
              Strategic Impact
            </p>
            <h2
              id="case-studies-heading"
              className="text-3xl md:text-4xl font-medium text-obsidian-900"
            >
              Selected Executive Case Studies
            </h2>
          </div>
          <p className="text-sm text-ink-500 max-w-sm leading-relaxed">
            High-leverage transformations spanning enterprise GenAI, hospital operations, and global engineering operating models.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.map((study) => (
            <article
              key={study.index}
              className="exec-card p-6 md:p-7 flex flex-col justify-between relative overflow-hidden"
            >
              {/* Top subtle brass hairline */}
              <div
                className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-obsidian-900 via-brass-500 to-obsidian-900 opacity-85"
                aria-hidden="true"
              />

              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brass-600">
                    {study.org}
                  </span>
                  <span className="font-serif text-lg text-ivory-300 tabular-nums font-medium">
                    {study.index}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl font-medium text-obsidian-900 leading-snug">
                    {study.title}
                  </h3>
                  <div className="mt-4 py-3 px-4 rounded-md bg-ivory-50 border border-ivory-200">
                    <div className="font-serif text-2xl font-medium text-obsidian-900 tabular-nums leading-tight">
                      {study.headlineMetric}
                    </div>
                    <div className="text-[11px] font-medium uppercase tracking-[0.08em] text-ink-500 mt-1">
                      {study.metricLabel}
                    </div>
                  </div>
                </div>

                <dl className="space-y-3.5 text-[13.5px] leading-relaxed text-ink-700">
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-obsidian-900 mb-0.5">
                      Challenge
                    </dt>
                    <dd>{study.problem}</dd>
                  </div>
                  <div>
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-obsidian-900 mb-0.5">
                      Execution
                    </dt>
                    <dd>{study.approach}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-ivory-200">
                <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-brass-600 mb-1">
                  Business Outcome
                </div>
                <p className="text-sm font-medium text-obsidian-900 leading-snug">
                  {study.result}
                </p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CaseStudies;
