import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: "Director – Software Engineering",
    company: "HCA Healthcare",
    period: "Jul 2026 – Present",
    location: "Hyderabad, India",
    bullets: [
      "Direct enterprise supply chain operations, inventory tracking, Pyxis-driven medication delivery, and facility asset logistics with predictive maintenance across 180+ hospitals.",
      "Spearhead the clinical workforce platform for 100K+ nurses, processing 45K monthly transactions across credentialing and shift scheduling.",
      "Architect EHR-integrated diagnostic scheduling solutions, leveraging multi-stage automated notifications to accelerate booking and payments.",
      "Manage 7 Engineering Managers, leading a 16-person core platform engineering team governing 40+ microservices; own performance management, succession planning, and retention.",
      "Establish DevSecOps security posture via automated SAST/DAST pipelines; resolve vulnerability scans within 48 hours and push hotfixes within 24 hours.",
      "Pioneer spec-driven development using GenAI (GitHub Copilot, local Gemma) with human-in-the-loop review, parsing documentation into validated code specifications."
    ]
  },
  {
    role: "Head of Product Engineering",
    company: "Experian",
    period: "May 2024 – Jun 2026",
    location: "Hyderabad, India",
    bullets: [
      "Architected and deployed a GenAI virtual assistant (RAG) and a high-concurrency AI summarisation engine, cutting monthly support calls by 600K+.",
      "Designed a real-time journey analytics pipeline (Snowplow, Snowflake, Fivetran, dbt, Mixpanel) with database-level consent enforcement to enable targeted user segmentation.",
      "Converted native mobile apps to Flutter cross-platform architecture and migrated workloads to cross-region Neptune DB and AWS EKS/ECS Fargate.",
      "Led 4 Engineering Managers, driving data-driven A/B testing, mentorship, university hiring, and optimized deployment cadences.",
      "Led customer-facing product delivery, using customer feedback, support data, and A/B test results to prioritise the roadmap; ran performance management, succession planning, and retention for 4 Engineering Managers."
    ]
  },
  {
    role: "Engineering Manager",
    company: "Outplay",
    period: "May 2022 – May 2024",
    location: "Hyderabad, India",
    bullets: [
      "Delivered Kafka-driven microservices for real-time event processing on the multi-tenant SaaS platform.",
      "Strengthened CI/CD pipelines and automated testing across engineering teams.",
      "Worked directly with customers and support teams to resolve platform issues and shape the roadmap for a 1M+ user SaaS product.",
      "Handled performance management, succession planning, and retention for a 40-member team, mentoring senior engineers toward leadership."
    ]
  },
  {
    role: "Technical Architect",
    company: "Coforge",
    period: "Nov 2021 – May 2022",
    location: "Hyderabad, India",
    bullets: [
      "Architected and optimized a hospital payment transaction processing system; achieved 15% performance improvement via query tuning, DB optimization, and event-driven microservices."
    ]
  },
  {
    role: "Project Lead / Solution Architect",
    company: "Applied Info Services",
    period: "Dec 2014 – Nov 2021",
    location: "Hyderabad, India",
    bullets: [
      "Migrated legacy .NET monoliths into 6 Azure microservices, reducing infrastructure costs and improving deployment velocity."
    ]
  },
  {
    role: "Programmer Analyst",
    company: "Franklin Templeton Investments",
    period: "Sep 2011 – Dec 2014",
    location: "Hyderabad, India",
    bullets: [
      "Built scalable web applications (ASP.NET MVC, SQL Server) for fund management and modernized legacy VB6 applications to .NET."
    ]
  },
  {
    role: "IT Engineer",
    company: "CMC Ltd.",
    period: "Aug 2006 – Sep 2011",
    location: "Hyderabad, India",
    bullets: [
      "Developed enterprise Windows and Web applications using the .NET framework supporting internal business operations across multiple departments."
    ]
  }
];

const Experience = () => {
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
          Professional Experience
        </h2>
        
        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:ml-[8.5rem] md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-cloud-300 before:to-transparent">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-cloud-300 bg-white text-cloud-500 group-hover:text-blue-600 group-hover:border-blue-500/50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 transition-colors z-10">
                <Briefcase className="w-4 h-4" />
              </div>
              
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-panel bg-white p-6 hover:border-cloud-300 transition-colors">
                <div className="flex flex-col xl:flex-row xl:items-baseline xl:justify-between mb-2 gap-2">
                  <h3 className="font-bold text-cloud-900 text-lg">{exp.role}</h3>
                  <span className="text-sm font-medium text-blue-700 bg-blue-100 px-2 py-0.5 rounded w-fit whitespace-nowrap lg:shrink-0">
                    {exp.period}
                  </span>
                </div>
                <div className="text-cloud-600 font-medium mb-4">
                  {exp.company} <span className="text-cloud-400 px-1">•</span> <span className="text-sm">{exp.location}</span>
                </div>
                <ul className="space-y-2">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="text-cloud-700 text-sm leading-relaxed flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-cloud-400 mt-1.5 shrink-0 group-hover:bg-blue-500/50 transition-colors"></span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Experience;
