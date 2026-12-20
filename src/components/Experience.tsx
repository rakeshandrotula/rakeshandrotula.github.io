import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, ChevronDown, ChevronUp } from 'lucide-react';

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: React.ReactNode[];
}

const primaryExperiences: ExperienceItem[] = [
  {
    role: "Director – Software Engineering",
    company: "HCA Healthcare",
    period: "07/2026 – Present",
    location: "Hyderabad, India",
    bullets: [
      <>Direct enterprise supply chain operations, inventory tracking, Pyxis-driven medication delivery, and facility asset logistics with predictive maintenance across <strong>180+ hospitals</strong>.</>,
      <>Spearhead the clinical workforce platform for <strong>100K+ nurses</strong>, processing <strong>45K monthly transactions</strong> across credentialing and shift scheduling.</>,
      <>Architect EHR-integrated diagnostic scheduling solutions, leveraging multi-stage automated notifications to cut patient no-shows from <strong>40–45% to 25–30%</strong>.</>,
      <>Manage <strong>7 Engineering Managers</strong>, leading a <strong>16-person</strong> core platform engineering team governing <strong>40+ microservices</strong>.</>,
      <>Own performance management, succession planning, and retention for <strong>7 Engineering Managers</strong> and their teams.</>,
      <>Establish DevSecOps security posture via automated SAST/DAST pipelines; resolve vulnerability scans within <strong>48 hours</strong> and push hotfixes within <strong>24 hours</strong>.</>,
      <>Pioneer spec-driven development using GenAI (GitHub Copilot, local Gemma) with human-in-the-loop review, parsing documentation into validated code specifications.</>
    ]
  },
  {
    role: "Head of Product Engineering",
    company: "Experian",
    period: "05/2024 – 06/2026",
    location: "Hyderabad, India",
    bullets: [
      <>Architected and deployed a GenAI virtual assistant (RAG) and a high-concurrency AI summarisation engine, cutting monthly support calls by <strong>600K+</strong>.</>,
      <>Drove <strong>53% adoption growth</strong> (<strong>30K to 46K</strong>) and designed a real-time journey analytics pipeline (Snowplow, Snowflake, Fivetran, dbt, Mixpanel) with database-level consent enforcement.</>,
      <>Converted native mobile apps to Flutter cross-platform architecture and migrated workloads to cross-region Neptune DB and AWS EKS/ECS Fargate, avoiding <strong>$228K/year</strong> in database costs and lowering cloud spend by <strong>15%</strong>.</>,
      <>Led <strong>4 Engineering Managers</strong>, driving data-driven A/B testing, mentorship, university hiring, and optimized deployment cadences.</>,
      <>Led customer-facing product delivery and ran performance management, succession planning, and retention for <strong>4 Engineering Managers</strong>.</>
    ]
  }
];

const earlierExperiences: ExperienceItem[] = [
  {
    role: "Engineering Manager",
    company: "Outplay",
    period: "05/2022 – 05/2024",
    location: "Hyderabad, India",
    bullets: [
      <>Delivered Kafka-driven microservices for real-time event processing on a <strong>1M+ user</strong> multi-tenant SaaS platform.</>,
      <>Strengthened CI/CD pipelines and automated testing across engineering teams, cutting production defect leakage by <strong>30%</strong>.</>,
      <>Handled performance management, succession planning, and retention for a <strong>40-member team</strong>, mentoring senior engineers toward leadership.</>
    ]
  },
  {
    role: "Technical Architect",
    company: "Coforge",
    period: "11/2021 – 05/2022",
    location: "Hyderabad, India",
    bullets: [
      <>Architected and optimized a hospital payment transaction processing system; achieved <strong>15% performance improvement</strong> via query tuning, DB optimization, and event-driven microservices.</>
    ]
  },
  {
    role: "Project Lead / Solution Architect",
    company: "Applied Info Services",
    period: "12/2014 – 11/2021",
    location: "Hyderabad, India",
    bullets: [
      <>Migrated legacy .NET monoliths into <strong>6 Azure microservices</strong>, reducing infrastructure costs and improving deployment velocity.</>
    ]
  },
  {
    role: "Programmer Analyst",
    company: "Franklin Templeton Investments",
    period: "09/2011 – 12/2014",
    location: "Hyderabad, India",
    bullets: [
      <>Built scalable web applications (ASP.NET MVC, SQL Server) for fund management and modernized legacy VB6 applications to .NET.</>
    ]
  },
  {
    role: "IT Engineer",
    company: "CMC Ltd.",
    period: "08/2006 – 09/2011",
    location: "Hyderabad, India",
    bullets: [
      <>Developed enterprise Windows and Web applications using the .NET framework supporting internal business operations across multiple departments.</>
    ]
  }
];

const ExperienceCard = ({ exp }: { exp: ExperienceItem }) => (
  <div className="relative pl-12 group">
    <div className="absolute left-0 top-1 flex items-center justify-center w-9 h-9 rounded-full border border-cloud-300 bg-white text-cloud-500 group-hover:text-blue-600 group-hover:border-blue-500/50 shadow-sm transition-colors z-10">
      <Briefcase className="w-4 h-4" />
    </div>

    <div className="glass-panel bg-white p-6 hover:border-cloud-300 transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between mb-2 gap-2">
        <h3 className="font-bold text-cloud-900 text-lg">{exp.role}</h3>
        <span className="text-sm font-medium text-blue-700 bg-blue-50 border border-blue-100 px-2.5 py-0.5 rounded w-fit whitespace-nowrap shrink-0">
          {exp.period}
        </span>
      </div>
      <div className="text-cloud-600 font-medium mb-4">
        {exp.company} <span className="text-cloud-400 px-1">•</span> <span className="text-sm">{exp.location}</span>
      </div>
      <ul className="space-y-2">
        {exp.bullets.map((bullet, bIdx) => (
          <li key={bIdx} className="text-cloud-700 text-sm leading-relaxed flex items-start gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/70 mt-2 shrink-0"></span>
            <span>{bullet}</span>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const Experience = () => {
  const [showEarlier, setShowEarlier] = useState(false);

  return (
    <section id="experience">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 text-cloud-900">
          <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
          Work Experience
        </h2>

        <div className="relative space-y-6 before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-blue-500/40 before:via-cloud-300 before:to-transparent">
          {primaryExperiences.map((exp, idx) => (
            <ExperienceCard key={idx} exp={exp} />
          ))}

          {showEarlier &&
            earlierExperiences.map((exp, idx) => (
              <ExperienceCard key={`earlier-${idx}`} exp={exp} />
            ))}
        </div>

        <div className="mt-6 pl-12">
          <button
            type="button"
            onClick={() => setShowEarlier((prev) => !prev)}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-blue-700 bg-white hover:bg-cloud-100 border border-cloud-200 rounded-lg shadow-sm transition-colors cursor-pointer"
          >
            {showEarlier ? (
              <>
                <ChevronUp className="w-4 h-4" />
                Hide earlier roles
              </>
            ) : (
              <>
                <ChevronDown className="w-4 h-4" />
                Show earlier roles (Outplay, Coforge &amp; 3 more, 2006–2024)
              </>
            )}
          </button>
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
