"use client";

import { motion } from "framer-motion";
import { Code2, Server, Wrench } from "lucide-react";

const skillGroups = [
  {
    title: "Frontend",
    icon: Code2,
    skills: ["React", "Next.js", "Tailwind CSS", "JavaScript", "HTML/CSS"],
    color: "neon-cyan",
  },
  {
    title: "Backend",
    icon: Server,
    skills: ["Node.js", "Express", "MongoDB"],
    color: "neon-purple",
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: ["Git", "Figma", "Vercel"],
    color: "neon-pink",
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 overflow-hidden">
      <div className="absolute inset-0 bg-dark-900" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-cyan/5 rounded-full blur-3xl" />

      <div className="relative max-w-6xl mx-auto px-6">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-mono text-neon-cyan text-sm"
        >
          // Skills
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-white mt-2 mb-14"
        >
          Tech Stack
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * groupIndex }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-8 border border-white/5 hover:border-white/10 transition-colors"
            >
              <div
                className={`inline-flex p-3 rounded-xl mb-6 ${
                  group.color === "neon-cyan"
                    ? "bg-neon-cyan/10 text-neon-cyan"
                    : group.color === "neon-purple"
                    ? "bg-neon-purple/10 text-neon-purple"
                    : "bg-neon-pink/10 text-neon-pink"
                }`}
              >
                <group.icon size={28} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-6">{group.title}</h3>
              <ul className="space-y-4">
                {group.skills.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.05 * i }}
                    className="flex items-center gap-3 text-slate-400"
                  >
                    <span
                      className={
                        group.color === "neon-cyan"
                          ? "text-neon-cyan"
                          : group.color === "neon-purple"
                          ? "text-neon-purple"
                          : "text-neon-pink"
                      }
                    >
                      ▹
                    </span>
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
