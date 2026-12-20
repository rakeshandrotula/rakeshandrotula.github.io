import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  scope?: string;
  bullets: React.ReactNode[];
}

const primaryExperiences: ExperienceItem[] = [
  {
    role: 'Director – Software Engineering',
    company: 'HCA Healthcare',
    period: '07/2026 – Present',
    location: 'Hyderabad, India',
    scope: '7 EMs · 40+ Microservices · 180+ Hospitals',
    bullets: [
      <>Direct enterprise supply chain operations ($30–35B annual POs), inventory tracking, Pyxis-driven medication delivery, and facility asset logistics with predictive maintenance across <strong>180+ hospitals</strong>.</>,
      <>Spearhead the clinical workforce platform for <strong>100K+ nurses</strong>, processing <strong>45K monthly transactions</strong> across credentialing and shift scheduling.</>,
      <>Architect EHR-integrated diagnostic scheduling solutions, leveraging multi-stage automated notifications to cut patient no-shows from <strong>40–45% to 25–30%</strong>.</>,
      <>Manage <strong>7 Engineering Managers</strong>, leading a <strong>16-person</strong> core platform engineering team governing <strong>40+ microservices</strong> with full ownership of performance management, succession planning, and retention.</>,
      <>Establish DevSecOps security posture via automated SAST/DAST pipelines; resolve vulnerability scans within <strong>48 hours</strong> and push hotfixes within <strong>24 hours</strong>.</>,
      <>Pioneer spec-driven development using GenAI (GitHub Copilot, local Gemma) with human-in-the-loop review, parsing documentation into validated code specifications.</>,
    ],
  },
  {
    role: 'Head of Product Engineering',
    company: 'Experian',
    period: '05/2024 – 06/2026',
    location: 'Hyderabad, India',
    scope: '4 EMs · GenAI/RAG · 600K+ Calls Reduced',
    bullets: [
      <>Architected and deployed a GenAI virtual assistant (RAG) and a high-concurrency AI summarization engine, cutting monthly support calls by <strong>600K+</strong>.</>,
      <>Drove <strong>53% adoption growth</strong> (<strong>30K to 46K</strong>) and designed a real-time journey analytics pipeline (Snowplow, Snowflake, Fivetran, dbt, Mixpanel) with database-level consent enforcement.</>,
      <>Converted native mobile apps to Flutter cross-platform architecture and migrated workloads to cross-region Neptune DB and AWS EKS/ECS Fargate, avoiding <strong>$228K/year</strong> in database costs and lowering cloud spend by <strong>15%</strong>.</>,
      <>Led <strong>4 Engineering Managers</strong> across customer-facing product delivery, driving data-driven A/B testing, mentorship, university hiring, succession planning, and optimized deployment cadences.</>,
    ],
  },
];

const earlierExperiences: ExperienceItem[] = [
  {
    role: 'Engineering Manager',
    company: 'Outplay',
    period: '05/2022 – 05/2024',
    location: 'Hyderabad, India',
    scope: '40-Member Team · 1M+ Users',
    bullets: [
      <>Delivered Kafka-driven microservices for real-time event processing on a <strong>1M+ user</strong> multi-tenant SaaS platform.</>,
      <>Strengthened CI/CD pipelines and automated testing across engineering teams, cutting production defect leakage by <strong>30%</strong>.</>,
      <>Owned performance management, succession planning, and retention for a <strong>40-member team</strong>, mentoring senior engineers toward leadership.</>,
    ],
  },
  {
    role: 'Technical Architect',
    company: 'Coforge',
    period: '11/2021 – 05/2022',
    location: 'Hyderabad, India',
    bullets: [
      <>Architected and optimized a hospital payment transaction processing system; achieved <strong>15% performance improvement</strong> via query tuning, DB optimization, and event-driven microservices.</>,
    ],
  },
  {
    role: 'Project Lead / Solution Architect',
    company: 'Applied Info Services',
    period: '12/2014 – 11/2021',
    location: 'Hyderabad, India',
    bullets: [
      <>Migrated legacy .NET monoliths into <strong>6 Azure microservices</strong>, reducing infrastructure costs and improving deployment velocity.</>,
    ],
  },
  {
    role: 'Programmer Analyst',
    company: 'Franklin Templeton Investments',
    period: '09/2011 – 12/2014',
    location: 'Hyderabad, India',
    bullets: [
      <>Built scalable web applications (ASP.NET MVC, SQL Server) for fund management and modernized legacy VB6 applications to .NET.</>,
    ],
  },
  {
    role: 'IT Engineer',
    company: 'CMC Ltd.',
    period: '08/2006 – 09/2011',
    location: 'Hyderabad, India',
    bullets: [
      <>Developed enterprise Windows and Web applications using the .NET framework supporting internal business operations across multiple departments.</>,
    ],
  },
];

const ExperienceEntry = ({ exp, muted = false }: { exp: ExperienceItem; muted?: boolean }) => (
  <article
    className={`grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-ivory-200 last:border-b-0 ${
      muted ? 'opacity-95' : ''
    }`}
  >
    {/* Left column: Period & Org */}
    <div className="md:col-span-4 space-y-1.5">
      <div className="text-xs font-semibold uppercase tracking-[0.12em] text-brass-600 tabular-nums">
        {exp.period}
      </div>
      <div className="font-serif text-xl font-medium text-obsidian-900">
        {exp.company}
      </div>
      <div className="text-xs text-ink-500">{exp.location}</div>
      {exp.scope && (
        <div className="pt-1.5">
          <span className="inline-block text-[11px] font-medium text-obsidian-800 bg-ivory-100 border border-ivory-200 px-2.5 py-1 rounded">
            {exp.scope}
          </span>
        </div>
      )}
    </div>

    {/* Right column: Role & Impact */}
    <div className="md:col-span-8 space-y-3.5">
      <h3 className="text-xl font-medium text-obsidian-900 leading-snug">
        {exp.role}
      </h3>
      <ul className="space-y-2.5">
        {exp.bullets.map((bullet, idx) => (
          <li
            key={idx}
            className="text-[14px] text-ink-700 leading-relaxed flex items-start gap-3"
          >
            <span
              className="w-1.5 h-1.5 rounded-full bg-brass-500 mt-2 shrink-0"
              aria-hidden="true"
            />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  </article>
);

const Experience = () => {
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.12 }}
        transition={{ duration: 0.55 }}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-ivory-200 pb-6">
          <div className="space-y-2.5">
            <p className="exec-eyebrow flex items-center gap-2.5">
              <span className="section-rule" aria-hidden="true" />
              Career Record
            </p>
            <h2
              id="experience-heading"
              className="text-3xl md:text-4xl font-medium text-obsidian-900"
            >
              Executive Leadership Experience
            </h2>
          </div>
          <p className="text-sm text-ink-500 tabular-nums">
            2006 – Present · 20+ Years Progressive Leadership
          </p>
        </div>

        <div className="exec-card px-6 md:px-9 py-2">
          {primaryExperiences.map((exp, idx) => (
            <ExperienceEntry key={idx} exp={exp} />
          ))}

          {/* Keep earlier roles in DOM for SEO crawlers; visually toggle via accessible container */}
          <div
            id="earlier-roles"
            className={showEarlier ? 'block border-t border-ivory-200' : 'hidden'}
            aria-hidden={!showEarlier}
          >
            {earlierExperiences.map((exp, idx) => (
              <ExperienceEntry key={`earlier-${idx}`} exp={exp} muted />
            ))}
          </div>
        </div>

        <div className="mt-5 flex justify-start">
          <button
            type="button"
            onClick={() => setShowEarlier((prev) => !prev)}
            aria-expanded={showEarlier}
            aria-controls="earlier-roles"
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold tracking-wide text-obsidian-900 bg-white hover:bg-ivory-100 border border-ivory-300 rounded-md transition-colors cursor-pointer"
          >
            {showEarlier ? (
              <>
                <ChevronUp className="w-4 h-4 text-brass-600" />
                Hide earlier career roles
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4 text-brass-600" />
                View earlier career roles (Outplay, Coforge &amp; 3 more · 2006–2024)
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
