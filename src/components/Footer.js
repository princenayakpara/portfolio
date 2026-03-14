"use client";

import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

const socials = [
  { icon: Github, label: "GitHub", href: "https://github.com/princenayakpara" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/prince-nayakpara-7846b337b" },
  { icon: Mail, label: "Email", href: "mailto:prince.nayakpara.cg@gmail.com" },
];

export default function Footer() {
  return (
    <footer className="relative py-16 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-500 text-sm">
            © {new Date().getFullYear()} Prince Nayakpara. Built with Next.js & Tailwind.
          </p>
          <div className="flex items-center gap-6">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                target={label === "Email" ? undefined : "_blank"}
                rel={label === "Email" ? undefined : "noopener noreferrer"}
                className="text-slate-400 hover:text-neon-cyan transition-colors"
                aria-label={label}
              >
                <Icon size={22} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
