import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, HeartPulse, Globe } from 'lucide-react';

const caseStudies = [
  {
    title: "GenAI Virtual Assistant & AI Summarization",
    org: "Experian",
    icon: <Sparkles className="w-5 h-5 text-blue-600" />,
    problem:
      "Customer support teams handled high-volume inquiries around credit scores and complex financial reporting.",
    approach:
      "Architected and deployed a GenAI/RAG virtual assistant and a high-concurrency AI summarization engine, backed by a real-time journey analytics pipeline (Snowplow, Snowflake, Fivetran, dbt, Mixpanel) with database-level consent enforcement.",
    result:
      "Reduced support volume by 600K+ calls/month and drove 53% customer adoption growth (30K to 46K)."
  },
  {
    title: "EHR-Integrated Diagnostic Scheduling",
    org: "HCA Healthcare",
    icon: <HeartPulse className="w-5 h-5 text-sky-600" />,
    problem:
      "Patient no-show rates of 40–45% delayed diagnostic workflows and impacted hospital scheduling efficiency.",
    approach:
      "Architected EHR-integrated diagnostic scheduling solutions with multi-stage automated notifications to streamline booking and payments across hospital facilities.",
    result:
      "Cut patient no-shows from 40–45% to 25–30% across 180+ hospitals."
  },
  {
    title: "GCC Operating Model Transformation",
    org: "Global Capability Center",
    icon: <Globe className="w-5 h-5 text-indigo-600" />,
    problem:
      "Global-heavy engineering ownership (20:80 India:Global) slowed architectural decision-making and increased cloud infrastructure overhead.",
    approach:
      "Shifted the engineering ratio from 20:80 to 80:20, establishing standardized operating models, performance management, and succession planning for a 100+ member global team.",
    result:
      "Positioned Hyderabad as the primary architectural engine, avoided $228K/year in database costs, and lowered cloud spend by 15%."
  }
];

const CaseStudies = () => {
  return (
    <section id="case-studies">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 text-cloud-900">
          <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
          Case Studies
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, idx) => (
            <div
              key={idx}
              className="glass-panel bg-white p-6 hover:border-blue-500/30 transition-colors flex flex-col space-y-4"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 bg-cloud-50 rounded-lg border border-cloud-200 shrink-0">
                  {study.icon}
                </div>
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-blue-600">
                    {study.org}
                  </span>
                  <h3 className="text-lg font-bold text-cloud-900 leading-snug">
                    {study.title}
                  </h3>
                </div>
              </div>

              <div className="space-y-3 text-sm text-cloud-700 leading-relaxed flex-grow">
                <div>
                  <span className="font-semibold text-cloud-900">Problem: </span>
                  {study.problem}
                </div>
                <div>
                  <span className="font-semibold text-cloud-900">Approach: </span>
                  {study.approach}
                </div>
                <div className="pt-2 border-t border-cloud-100">
                  <span className="font-semibold text-blue-700">Result: </span>
                  <span className="font-medium text-cloud-900">{study.result}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CaseStudies;
