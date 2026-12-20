import React from 'react';
import { motion } from 'framer-motion';
import { Award, GraduationCap } from 'lucide-react';

const expertiseData = [
  {
    index: '01',
    category: 'Executive Leadership & Scale',
    summary: 'Building durable global capability centers and high-trust engineering organizations.',
    skills: [
      '100+ Global Team',
      'GCC Operating Models',
      'Global Mandate Ownership',
      'Performance Management',
      'Succession Planning',
      'Talent Retention',
      'Organisational Scaling',
      'OKR Development & Execution',
      'Budget & Resource Management',
    ],
  },
  {
    index: '02',
    category: 'Healthcare & Fintech Platforms',
    summary: 'Mission-critical regulated systems across hospital networks and consumer finance.',
    skills: [
      'Healthcare Supply Chain',
      'Clinical Workforce Platforms',
      'EHR-Integrated Scheduling',
      'Facility & Asset Logistics',
      'High-Availability Systems',
      'Payment Transaction Processing',
      'Consent-Based Data Tracking',
      'GDPR & CCPA Compliance',
    ],
  },
  {
    index: '03',
    category: 'AI & Cloud Engineering',
    summary: 'Pragmatic enterprise GenAI adoption backed by modern data and cloud foundations.',
    skills: [
      'Generative AI & RAG',
      'AI Summarization',
      'Spec-Driven Development',
      'GitHub Copilot & Local Gemma',
      'AWS, Azure & GCP',
      'Microservices & API Design',
      'Kafka & Event Streaming',
      'Snowplow, Snowflake, Fivetran, dbt',
      '.NET & Flutter',
    ],
  },
  {
    index: '04',
    category: 'DevSecOps & Reliability',
    summary: 'Security-by-design delivery pipelines, observability, and FinOps cost governance.',
    skills: [
      'DevSecOps (SAST/DAST Pipelines)',
      'Kubernetes (EKS/ECS Fargate)',
      'Docker',
      'CI/CD Automation',
      'Dynatrace, Datadog & App Insights',
      'Infrastructure Cost Optimisation',
      'Deployment Cadence',
    ],
  },
];

const credentials = [
  'AZ-300: Microsoft Azure Architect Technologies',
  '70-480: HTML5, JavaScript & CSS3',
  '70-486: ASP.NET MVC Web Applications',
];

const Expertise = () => {
  return (
    <section id="expertise" aria-labelledby="expertise-heading" className="scroll-mt-24">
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
              Domain Depth
            </p>
            <h2
              id="expertise-heading"
              className="text-3xl md:text-4xl font-medium text-obsidian-900"
            >
              Core Capabilities &amp; Credentials
            </h2>
          </div>
          <p className="text-sm text-ink-500 max-w-sm leading-relaxed">
            Strategic leadership balanced with deep architectural judgment across regulated enterprise environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertiseData.map((item) => (
            <div key={item.index} className="exec-card p-6 md:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 mb-2">
                  <h3 className="text-xl font-medium text-obsidian-900">
                    {item.category}
                  </h3>
                  <span className="font-serif text-base text-brass-600 tabular-nums font-medium">
                    {item.index}
                  </span>
                </div>
                <p className="text-xs text-ink-500 leading-relaxed mb-5">
                  {item.summary}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 text-[12px] font-medium bg-ivory-50 text-ink-700 border border-ivory-200 rounded"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Education & Certifications Strip */}
        <div className="mt-6 exec-card p-6 md:px-7 bg-white grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex items-start gap-3.5">
            <div className="p-2.5 rounded-md bg-ivory-100 border border-ivory-200 text-obsidian-900 shrink-0">
              <GraduationCap className="w-5 h-5 text-brass-600" aria-hidden="true" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brass-600">
                Education
              </div>
              <div className="font-serif text-lg font-medium text-obsidian-900 leading-snug mt-0.5">
                B.Tech., Intell Engineering College
              </div>
              <div className="text-xs text-ink-500 mt-0.5">
                Affiliated to JNTU Hyderabad
              </div>
            </div>
          </div>

          <div className="md:col-span-7 md:border-l md:border-ivory-200 md:pl-6 flex items-start gap-3.5">
            <div className="p-2.5 rounded-md bg-ivory-100 border border-ivory-200 text-obsidian-900 shrink-0">
              <Award className="w-5 h-5 text-brass-600" aria-hidden="true" />
            </div>
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brass-600 mb-1.5">
                Certifications
              </div>
              <div className="flex flex-wrap gap-2">
                {credentials.map((cert) => (
                  <span
                    key={cert}
                    className="text-xs font-medium text-obsidian-900 bg-ivory-50 border border-ivory-200 px-2.5 py-1 rounded"
                  >
                    {cert}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Expertise;
