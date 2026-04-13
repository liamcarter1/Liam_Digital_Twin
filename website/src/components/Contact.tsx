"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="relative py-32 px-6">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent-secondary/[0.03] rounded-full blur-[120px]" />

      <div className="relative max-w-4xl mx-auto text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm">06</span>
            <div className="h-px w-12 bg-accent/30" />
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              Contact
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="text-text-muted max-w-lg mx-auto mb-12 leading-relaxed">
            Interested in AI-driven quality management solutions, collaboration
            opportunities, or just want to talk tech? I&apos;d love to hear from
            you.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="mailto:liam.carter1@ntlworld.com"
            className="px-8 py-3.5 rounded-md bg-gradient-to-r from-accent to-accent-secondary text-black font-semibold hover:opacity-90 transition-opacity"
          >
            Send an Email
          </a>
          <a
            href="https://www.linkedin.com/in/liam-carter-82391325"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 rounded-md border border-white/10 text-foreground hover:border-accent/30 hover:bg-accent/5 transition-all flex items-center gap-2"
          >
            <svg
              className="w-4 h-4"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn Profile
          </a>
        </motion.div>

        {/* Contact cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="grid sm:grid-cols-3 gap-4"
        >
          <div className="p-6 rounded-lg border border-white/5 bg-surface/30">
            <div className="text-accent text-xl mb-3">&#9993;</div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Email
            </h4>
            <p className="text-xs text-text-muted font-mono">
              liam.carter1@ntlworld.com
            </p>
          </div>
          <div className="p-6 rounded-lg border border-white/5 bg-surface/30">
            <div className="text-accent text-xl mb-3">&#128205;</div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Location
            </h4>
            <p className="text-xs text-text-muted font-mono">
              Greater Portsmouth Area, UK
            </p>
          </div>
          <div className="p-6 rounded-lg border border-white/5 bg-surface/30">
            <div className="text-accent text-xl mb-3">&#128188;</div>
            <h4 className="text-sm font-semibold text-foreground mb-1">
              Current Role
            </h4>
            <p className="text-xs text-text-muted font-mono">
              Quality Manager @ Danfoss
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
