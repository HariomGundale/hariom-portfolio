"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export default function Footer() {
  const [showTopBtn, setShowTopBtn] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 400);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <footer className="border-t border-border-color bg-background">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 py-16 md:grid-cols-3">
        <div className="flex flex-col gap-4">
          <h2 className="text-base font-semibold text-foreground">{siteConfig.name}</h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted">
            {siteConfig.role} building full-stack web applications with the MERN stack.
          </p>
          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-border-color px-3 py-1 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-success" />
            {siteConfig.availability.label}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-foreground">Quick links</h2>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            {siteConfig.nav.map((link) => (
              <li key={link.name}>
                <Link href={link.href} className="transition-colors duration-200 hover:text-accent">
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-foreground">Connect</h2>
          <ul className="flex flex-col gap-3 text-sm text-muted">
            <li>
              <a href={`mailto:${siteConfig.email}`} className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-accent">
                <Mail size={16} /> Email
              </a>
            </li>
            <li>
              <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-accent">
                <Github size={16} /> GitHub
              </a>
            </li>
            <li>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors duration-200 hover:text-accent">
                <Linkedin size={16} /> LinkedIn
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border-color">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-6 text-xs text-muted sm:flex-row">
          <span>© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</span>
          <span className="font-mono">Built with Next.js, Tailwind CSS &amp; Framer Motion</span>
        </div>
      </div>

      {showTopBtn && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 rounded-full border border-border-color bg-surface p-3 text-muted transition-colors duration-200 hover:text-accent"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </footer>
  );
}