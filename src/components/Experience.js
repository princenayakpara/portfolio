"use client";

import { motion } from "framer-motion";
import { Code2, Rocket, Trophy } from "lucide-react";

const timeline = [
  {
    icon: Code2,
    title: "Learning Programming",
    description:
      "Started with fundamentals—data structures, algorithms, and web technologies. Built a strong foundation in JavaScript, React, and Node.js.",
    period: "Foundation",
  },
  {
    icon: Rocket,
    title: "Building Full Stack Projects",
    description:
      "Shipped production-ready apps: e-commerce clones, dashboards, and AI-powered tools. Focus on scalability, clean architecture, and UX.",
    period: "Growth",
  },
  {
    icon: Trophy,
    title: "Hackathons & Open Source",
    description:
      "Participating in hackathons and contributing to open source. Collaborating with developers worldwide and shipping under deadlines.",
    period: "Now",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-cyan/5 rounded-full blur-3xl" />

      <div className="relative max-w-3xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-neon-cyan text-sm"
        >
          // Journey
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mt-2 mb-16"
        >
          Experience & Learning
        </motion.h2>

        <div className="space-y-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="relative flex gap-6"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl glass border border-neon-cyan/30 text-neon-cyan"
              >
                <item.icon size={26} />
              </motion.div>
              <div className="glass rounded-2xl p-6 border border-white/5 flex-1">
                <span className="font-mono text-xs text-neon-purple">{item.period}</span>
                <h3 className="text-lg font-semibold text-white mt-1">{item.title}</h3>
                <p className="text-slate-400 text-sm mt-2 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
