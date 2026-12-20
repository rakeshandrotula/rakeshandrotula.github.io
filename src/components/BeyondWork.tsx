import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const hobbies = [
  {
    title: "Lucky Person Picker",
    description: "Canvas-based random selection tool with smooth animations.",
    link: "https://rakeshandrotula.co.in/lucky-person/",
    label: "Launch"
  },
  {
    title: "CSS 3D Coin Toss",
    description: "Interactive CSS 3D coin flipping simulator with roll statistics.",
    link: "https://rakeshandrotula.co.in/coin-toss/",
    label: "Launch"
  },
  {
    title: "Android ROM Modding (XDA)",
    description: "Custom ROMs, GSI flashing, kernel testing, and AOSP experimentation.",
    link: "https://xdaforums.com/m/rakesh-androtula.5113824/",
    label: "XDA Profile"
  }
];

const BeyondWork = () => {
  return (
    <section id="beyond-work">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-xl md:text-2xl font-bold mb-6 flex items-center gap-3 text-cloud-900">
          <span className="w-6 h-[2px] bg-blue-500 rounded-full"></span>
          Beyond Work
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {hobbies.map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="glass-panel bg-white p-5 hover:border-blue-500/30 transition-colors flex flex-col justify-between gap-3 group"
            >
              <div>
                <h3 className="text-base font-semibold text-cloud-900 group-hover:text-blue-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-cloud-600 mt-1.5 leading-relaxed">
                  {item.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-blue-600">
                {item.label} <ExternalLink className="w-3 h-3" />
              </span>
            </a>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default BeyondWork;
