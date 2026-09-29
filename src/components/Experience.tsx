import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const experiences = [
  {
    role: "Director – Product Development",
    company: "HCA Healthcare",
    period: "Jul 2026 – Present",
    location: "Hyderabad",
    bullets: [
      "HealthTrust Supply Chain: $30-35B annual inventory across 180+ hospitals — end-to-end tracking, barcode scanning, Pyxis integration for patient-level drug administration.",
      "Nurse Workforce Platforms: 100K+ nurse “Hire-to-Retire” platform with 45K monthly transactions; credentialing, gap analysis, barcode-enabled shift planning enabling 6-week advance scheduling.",
      "Facility & Support Services: Blueprint repository and asset management with automated maintenance workflows for proactive site technician notification.",
      "EHR-Integrated Online Scheduling: Diagnostic scheduling integrated with hospital EHRs; automated reminders (T-10, T-5, T-2) reduced patient no-shows from 40-45% to 25-30%.",
      "Operating Model Consolidation: Architected 3 standardized operating models (BAU, Modernization, Enhancements) establishing SOPs, governance, and capability boundaries for Hyderabad GCC."
    ]
  },
  {
    role: "Head of Product Engineering",
    company: "Experian",
    period: "May 2024 – Jun 2026",
    location: "Hyderabad (Global Innovation Center)",
    bullets: [
      "Product Growth: Increased customer adoption by 53% (30K → 46K) through data-driven enhancements and high-velocity A/B testing.",
      "AI Transformation: Architected and deployed a GenAI Virtual Assistant using RAG, reducing support volume by 600K+ calls/month.",
      "Score-Reporting AI Summarization: Built a high-concurrency AI summarization engine enabling thousands of simultaneous users to instantly digest complex financial metrics.",
      "Cost Governance: Avoided $19K/month ($228K/year) via cross-region Neptune DB; reduced cloud spends 15% via EC2 to EKS/ECS Fargate migrations.",
      "Engineering Culture & Talent: Mentored engineers and interns, led tech talks, championed analytics-driven development."
    ]
  },
  {
    role: "Engineering Manager",
    company: "Outplay",
    period: "May 2022 – May 2024",
    location: "Hyderabad",
    bullets: [
      "SaaS Scale: Led 40-member team on a multi-tenant SaaS platform for 1M+ users with Kafka-driven microservices for real-time event processing.",
      "Quality & Delivery: Strengthened CI/CD pipelines and automated testing, achieving 30% reduction in production defect leakage; mentored senior engineers."
    ]
  },
  {
    role: "Technical Architect",
    company: "Coforge",
    period: "Nov 2021 – May 2022",
    location: "Hyderabad",
    bullets: [
      "Architected and optimized a hospital payment transaction processing system; achieved 15% performance improvement through query tuning and database optimization.",
      "Designed API-first, event-driven microservices for real-time transactions at scale."
    ]
  },
  {
    role: "Project Lead / Solution Architect",
    company: "Applied Info Services",
    period: "Dec 2014 – Nov 2021",
    location: "Hyderabad",
    bullets: [
      "Cloud Migration & Modernization: Migrated 2 legacy monolithic .NET applications into 6 cloud-native microservices hosted on Azure App Services.",
      "Enterprise Azure Solutions: Delivered enterprise-grade Azure PaaS solutions and cross-platform mobile applications (Xamarin).",
      "Automation & Team Productivity: Built MS Teams workflow automation and intelligent alert systems, enabling 24/7 operational visibility."
    ]
  },
  {
    role: "Programmer Analyst",
    company: "Franklin Templeton Investments",
    period: "Sep 2011 – Dec 2014",
    location: "Hyderabad",
    bullets: [
      "Built scalable web applications (ASP.NET MVC, SQL Server) for fund management; modernized legacy VB6 apps to .NET.",
      "Developed automated notification systems for print order workflows."
    ]
  },
  {
    role: "IT Engineer",
    company: "CMC Ltd.",
    period: "Aug 2006 – Sep 2011",
    location: "Hyderabad",
    bullets: [
      "Developed enterprise Windows and Web applications using the .NET framework supporting internal business operations."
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
