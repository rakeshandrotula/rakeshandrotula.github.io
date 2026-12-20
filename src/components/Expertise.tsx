import React from 'react';
import { motion } from 'framer-motion';
import { Server, Code2, LineChart, GraduationCap } from 'lucide-react';

const expertiseData = [
  {
    category: "Strategic Leadership",
    icon: <LineChart className="w-5 h-5 text-indigo-500" />,
    skills: [
      "GCC Operating Models",
      "Global Mandate Ownership",
      "Operating Model Design",
      "Team Building",
      "Mentorship",
      "Performance Management",
      "Succession Planning",
      "Talent Retention",
      "Organisational Scaling",
      "Stakeholder Communication",
      "OKR Development & Execution",
      "Budget & Resource Management"
    ]
  },
  {
    category: "Technical Expertise",
    icon: <Server className="w-5 h-5 text-cyan-500" />,
    skills: [
      "Cloud-Native Architecture (AWS, Azure, GCP)",
      "Microservices & API Design",
      "Kafka & Event Streaming",
      "Gen AI/ML (RAG, AI Summarization)",
      "CI/CD & DevSecOps",
      "Kubernetes (EKS/ECS Fargate)",
      "Docker, Linux, Windows",
      "Azure App Services & .NET",
      "Xamarin & Flutter",
      "Dynatrace, Datadog, App Insights",
      "Snowplow, Snowflake, Fivetran, dbt, Mixpanel",
      "Spec-Driven Development",
      "GitHub Copilot & Gemma4 (Ollama)"
    ]
  },
  {
    category: "Product & Operations",
    icon: <Code2 className="w-5 h-5 text-emerald-500" />,
    skills: [
      "Agile, Lean & SAFe",
      "Customer Engagement",
      "Analytics & A/B Testing",
      "Infrastructure Cost Optimisation",
      "Deployment Cadence",
      "Consent-Based Data Tracking",
      "GDPR & CCPA Compliance"
    ]
  },
  {
    category: "Education & Certifications",
    icon: <GraduationCap className="w-5 h-5 text-blue-600" />,
    skills: [
      "B.Tech. – Intell Engineering College (JNTU Hyderabad)",
      "AZ-300: Microsoft Azure Architect Technologies",
      "70-480: Programming in HTML5 with JS & CSS3",
      "70-486: Developing ASP.NET MVC Web Applications"
    ]
  }
];

const Expertise = () => {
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
          Core Expertise
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {expertiseData.map((exp, index) => (
            <div key={index} className="glass-panel p-6 hover:border-cloud-300 transition-colors">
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
                    className="px-3 py-1 text-sm bg-white text-cloud-600 border border-cloud-200 rounded-md shadow-sm"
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
