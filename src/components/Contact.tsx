import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, Check, Copy, ArrowUpRight, MapPin } from 'lucide-react';

const EMAIL = 'rakesh.androtula@gmail.com';

const engagementAreas = [
  'Executive Engineering Leadership',
  'GCC Operating Model & Scaling',
  'Enterprise GenAI & Architecture Advisory',
  'Speaking & Industry Panels',
];

const Contact = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState(engagementAreas[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nTopic: ${topic}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="rounded-xl bg-obsidian-900 border border-obsidian-800 overflow-hidden shadow-[0_24px_60px_-28px_rgba(9,18,32,0.55)] relative"
      >
        <div
          className="h-[3px] w-full bg-gradient-to-r from-obsidian-900 via-brass-400 to-obsidian-900"
          aria-hidden="true"
        />

        <div className="p-7 md:p-11 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left narrative */}
          <div className="lg:col-span-5 space-y-6 text-ivory-50">
            <div className="space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brass-300 flex items-center gap-2.5">
                <span className="w-6 h-[1.5px] bg-brass-400" aria-hidden="true" />
                Executive Engagement
              </p>
              <h2
                id="contact-heading"
                className="text-3xl md:text-4xl font-medium text-ivory-50 leading-tight"
              >
                Start a Conversation
              </h2>
              <p className="text-sm text-ivory-200/75 leading-relaxed">
                Open to selective conversations on executive engineering leadership, GCC transformation, enterprise GenAI strategy, and industry panels.
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brass-300">
                Areas of Discussion
              </div>
              <ul className="space-y-1.5 text-sm text-ivory-200/85">
                {engagementAreas.map((area) => (
                  <li key={area} className="flex items-center gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-brass-400 shrink-0" aria-hidden="true" />
                    {area}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-obsidian-700/80 space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${EMAIL}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ivory-50 hover:text-brass-300 transition-colors"
                >
                  <Mail className="w-4 h-4 text-brass-300" aria-hidden="true" />
                  {EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-[11px] font-semibold bg-obsidian-800 hover:bg-obsidian-700 text-ivory-200 border border-obsidian-700 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-brass-300" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3 h-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-5 text-xs text-ivory-200/65">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-brass-300" aria-hidden="true" />
                  Hyderabad, India (IST)
                </span>
                <a
                  href="https://www.linkedin.com/in/rakeshandrotula/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-brass-300 hover:underline font-medium"
                >
                  Connect on LinkedIn
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-obsidian-800/70 border border-obsidian-700/80 rounded-lg p-6 md:p-7 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/85 mb-1.5"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full px-3.5 py-2.5 text-sm bg-obsidian-950/70 border border-obsidian-700 rounded-md text-ivory-50 placeholder:text-ivory-200/35 focus:outline-none focus:border-brass-400"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/85 mb-1.5"
                >
                  Work Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@organization.com"
                  className="w-full px-3.5 py-2.5 text-sm bg-obsidian-950/70 border border-obsidian-700 rounded-md text-ivory-50 placeholder:text-ivory-200/35 focus:outline-none focus:border-brass-400"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-topic"
                className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/85 mb-1.5"
              >
                Topic
              </label>
              <select
                id="contact-topic"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian-950/70 border border-obsidian-700 rounded-md text-ivory-50 focus:outline-none focus:border-brass-400"
              >
                {engagementAreas.map((area) => (
                  <option key={area} value={area} className="bg-obsidian-900 text-ivory-50">
                    {area}
                  </option>
                ))}
                <option value="General Inquiry" className="bg-obsidian-900 text-ivory-50">
                  General Inquiry
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-ivory-200/85 mb-1.5"
              >
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Briefly share context on how we can collaborate..."
                className="w-full px-3.5 py-2.5 text-sm bg-obsidian-950/70 border border-obsidian-700 rounded-md text-ivory-50 placeholder:text-ivory-200/35 focus:outline-none focus:border-brass-400"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <button
                type="submit"
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-brass-400 hover:bg-brass-300 text-obsidian-950 text-xs font-bold uppercase tracking-[0.1em] rounded-md transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Send via Email
              </button>
              {submitted && (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brass-300">
                  <Check className="w-4 h-4" />
                  Draft opened in your email client
                </span>
              )}
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default Contact;
