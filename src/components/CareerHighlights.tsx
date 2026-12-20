import React from 'react';
import { motion } from 'framer-motion';
import { HeartPulse, Sparkles, TrendingUp, Globe, ShieldCheck } from 'lucide-react';

const highlights = [
  {
    title: "Healthcare Platform Leadership",
    metric: "$30–35B Annual POs • 180+ Hospitals",
    description:
      "Directing enterprise healthcare operations across 180+ hospitals; EHR-integrated diagnostic scheduling cut patient no-shows from 40–45% to 25–30%.",
    icon: <HeartPulse className="w-5 h-5 text-blue-600" />
  },
  {
    title: "AI Platform Innovation",
    metric: "600K+ Calls/Month Reduced",
    description:
      "Reduced support volume by 600K+ calls/month with a GenAI/RAG assistant; originated an RCA agent for ServiceNow incident remediation and led human-in-the-loop spec-driven development.",
    icon: <Sparkles className="w-5 h-5 text-sky-500" />
  },
  {
    title: "Growth & ROI",
    metric: "53% Adoption • $228K/yr Saved",
    description:
      "Drove 53% customer adoption growth (30K to 46K), avoided $228K/year in database costs, and lowered cloud spend by 15%.",
    icon: <TrendingUp className="w-5 h-5 text-emerald-600" />
  },
  {
    title: "GCC Transformation",
    metric: "20:80 → 80:20 (Global:India)",
    description:
      "Shifted engineering ownership ratio from 20:80 to 80:20 (Global:India), positioning Hyderabad as the primary architectural engine.",
    icon: <Globe className="w-5 h-5 text-indigo-600" />
  },
  {
    title: "Engineering Scale & Quality",
    metric: "40-Member Team • 30% Fewer Defects",
    description:
      "Managed a 40-member engineering organization on a 1M+ user SaaS platform, cutting production defect leakage by 30%.",
    icon: <ShieldCheck className="w-5 h-5 text-amber-600" />
  }
];

const CareerHighlights = () => {
  return (
    <section>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 text-cloud-900">
          <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
          Career Highlights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {highlights.map((item, idx) => (
            <div
              key={idx}
              className="glass-panel bg-white p-6 hover:border-blue-500/30 transition-colors flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-cloud-50 rounded-lg border border-cloud-200">
                    {item.icon}
                  </div>
                  <h3 className="text-base font-semibold text-cloud-900">
                    {item.title}
                  </h3>
                </div>
                <div className="text-xs font-semibold text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-md w-fit mb-3">
                  {item.metric}
                </div>
                <p className="text-sm text-cloud-700 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default CareerHighlights;
