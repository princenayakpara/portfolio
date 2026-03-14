"use client";

import { motion } from "framer-motion";

const badges = [
  "Problem Solving",
  "UI/UX Design",
  "Scalable Systems",
  "Clean Code",
  "REST APIs",
  "Responsive Design",
];

export default function About() {
  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950" />
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-3xl -translate-y-1/2" />

      <div className="relative max-w-4xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-neon-cyan text-sm"
        >
          // About
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mt-2 mb-8"
        >
          About Me
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="glass rounded-2xl p-8 md:p-10 border border-white/5"
        >
          <p className="text-slate-400 leading-relaxed mb-6">
            I'm Prince Nayakpara, a Full Stack Developer and UI/UX Designer based in India. I focus on
            building scalable web applications that are fast, accessible, and a pleasure to use.
          </p>
          <p className="text-slate-400 leading-relaxed mb-8">
            I combine strong problem-solving skills with an eye for design—from system architecture and
            APIs to pixel-perfect interfaces. Whether it's a dashboard, an e-commerce platform, or an AI-powered
            tool, I aim for clean code and scalable systems that grow with the product.
          </p>
          <div className="flex flex-wrap gap-3">
            {badges.map((badge, i) => (
              <motion.span
                key={badge}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.05 * i }}
                className="px-4 py-2 rounded-lg glass border border-white/10 text-slate-300 text-sm font-medium"
              >
                {badge}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
