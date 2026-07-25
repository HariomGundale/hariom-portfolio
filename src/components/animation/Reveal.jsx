"use client";

import { motion } from "framer-motion";

/**
 * Wraps children in a single fade+rise reveal, triggered once when scrolled
 * into view. `delay` lets callers stagger a handful of these manually
 * without needing a full stagger-container for simple cases.
 */
export default function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}