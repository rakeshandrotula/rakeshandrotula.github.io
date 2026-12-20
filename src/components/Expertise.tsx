import React from 'react';
import { motion } from 'framer-motion';
import { LineChart, HeartPulse, Cpu, ShieldCheck } from 'lucide-react';

const expertiseData = [
  {
    category: "Leadership & Scale",
    icon: <LineChart className="w-5 h-5 text-indigo-500" />,
    skills: [
      "100+ Global Team",
      "GCC Operating Models",
      "Global Mandate Ownership",
      "Performance Management",
      "Succession Planning",
      "Talent Retention",
      "Organisational Scaling",
      "OKR Development & Execution",
      "Budget & Resource Management"
    ]
  },
  {
    category: "Healthcare & Fintech Platforms",
    icon: <HeartPulse className="w-5 h-5 text-blue-600" />,
    skills: [
      "Healthcare Supply Chain",
      "Clinical Workforce Platforms",
      "EHR-Integrated Scheduling",
      "Facility & Asset Logistics",
      "High-Availability Systems",
      "Payment Transaction Processing",
      "Consent-Based Data Tracking",
      "GDPR & CCPA Compliance"
    ]
  },
  {
    category: "AI & Cloud Engineering",
    icon: <Cpu className="w-5 h-5 text-emerald-600" />,
    skills: [
      "Generative AI & RAG",
      "AI Summarization",
      "Spec-Driven Development",
      "GitHub Copilot & Local Gemma",
      "AWS, Azure & GCP",
      "Microservices & API Design",
      "Kafka & Event Streaming",
      "Snowplow, Snowflake, Fivetran, dbt, Mixpanel",
      ".NET & Flutter"
    ]
  },
  {
    category: "DevSecOps & Reliability",
    icon: <ShieldCheck className="w-5 h-5 text-sky-600" />,
    skills: [
      "DevSecOps (SAST/DAST Pipelines)",
      "Kubernetes (EKS/ECS Fargate)",
      "Docker",
      "CI/CD Automation",
      "Dynatrace, Datadog & App Insights",
      "Infrastructure Cost Optimisation",
      "Deployment Cadence"
    ]
  }
];

const Expertise = () => {
  return (
    <section id="expertise">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-2xl md:text-3xl font-bold mb-8 flex items-center gap-3 text-cloud-900">
          <span className="w-8 h-[2px] bg-blue-500 rounded-full"></span>
          Core Expertise
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertiseData.map((exp, index) => (
            <div key={index} className="glass-panel bg-white p-6 hover:border-cloud-300 transition-colors">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-cloud-50 rounded-lg border border-cloud-200">
                  {exp.icon}
                </div>
                <h3 className="text-lg font-semibold text-cloud-900">{exp.category}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {exp.skills.map((skill, sIdx) => (
                  <span
                    key={sIdx}
                    className="px-3 py-1 text-sm bg-cloud-50 text-cloud-700 border border-cloud-200 rounded-md"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Expertise;
