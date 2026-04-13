"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function Portfolio() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="portfolio" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm">05</span>
            <div className="h-px w-12 bg-accent/30" />
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              Portfolio
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Work <span className="gradient-text">Showcase</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative rounded-xl border border-dashed border-accent/20 bg-accent/[0.02] p-12 md:p-20 text-center"
        >
          {/* Corner accents */}
          <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-accent/30 rounded-tl-sm" />
          <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-accent/30 rounded-tr-sm" />
          <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-accent/30 rounded-bl-sm" />
          <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-accent/30 rounded-br-sm" />

          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-2xl">&#128640;</span>
          </div>

          <h3 className="text-2xl font-bold text-foreground mb-3">
            Coming Soon
          </h3>
          <p className="text-text-muted max-w-md mx-auto mb-8 leading-relaxed">
            A curated collection of case studies, live demos, and detailed
            write-ups of AI implementations in enterprise quality management.
            Watch this space.
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {[
              "Case Studies",
              "Live Demos",
              "Code Samples",
              "Technical Write-ups",
            ].map((item) => (
              <span
                key={item}
                className="px-4 py-2 text-sm rounded-md bg-surface/50 border border-white/5 text-text-muted"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
