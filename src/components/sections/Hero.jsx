"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import Button from "@/components/ui/Button";
import Badge from "@/components/ui/Badge";

const stack = ["React", "Next.js", "Node.js", "Express", "MongoDB", "Tailwind CSS"];

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,184,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.06) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.12 } } }}
        >
          <motion.div
            variants={{ hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
            className="mb-5 flex flex-wrap items-center gap-3"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-success/40 px-3 py-1 text-xs text-success">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              {siteConfig.availability.label}
            </span>
            <span className="inline-flex items-center gap-1.5 text-xs text-muted">
              <MapPin size={13} /> {siteConfig.location}
            </span>
          </motion.div>

          <motion.h1
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-3 font-mono text-lg text-accent"
          >
            {siteConfig.role}
          </motion.p>

          <motion.p
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted"
          >
            I build web applications end-to-end with the MERN stack — from React interfaces to
            Node/Express APIs. Currently a Computer Engineering student, sharpening data
            structures &amp; algorithms in C++, and looking for a Full-Stack or SDE internship
            where I can work on production code with a team.
          </motion.p>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-8 flex flex-wrap gap-2"
          >
            {stack.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </motion.div>

          <motion.div
            variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button href="/projects" variant="primary" size="lg">
              View projects
            </Button>
            {siteConfig.resumeUrl ? (
              <Button href={siteConfig.resumeUrl} external variant="secondary" size="lg">
                Resume
              </Button>
            ) : (
              <Button href="/contact" variant="secondary" size="lg">
                Contact me
              </Button>
            )}
            <div className="flex items-center gap-4 pl-2 text-muted">
              <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors duration-200 hover:text-accent">
                <Github size={20} />
              </a>
              <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors duration-200 hover:text-accent">
                <Linkedin size={20} />
              </a>
              <a href={`mailto:${siteConfig.email}`} aria-label="Email" className="transition-colors duration-200 hover:text-accent">
                <Mail size={20} />
              </a>
            </div>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="mx-auto w-full max-w-sm"
        >
          <div className="overflow-hidden rounded-xl border border-border-color bg-surface">
            <div className="relative aspect-square w-full">
              <Image
                src="/profile.jpg"
                alt={siteConfig.name}
                fill
                priority
                sizes="(max-width: 1024px) 60vw, 320px"
                className="object-cover"
              />
            </div>
            <div className="space-y-1.5 border-t border-border-color p-4 font-mono text-xs text-muted">
              <p><span className="text-accent">$</span> whoami</p>
              <p className="text-foreground">{siteConfig.name.toLowerCase().replace(" ", "_")}</p>
              <p><span className="text-accent">$</span> status</p>
              <p className="text-success">available_for_internship = true</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}