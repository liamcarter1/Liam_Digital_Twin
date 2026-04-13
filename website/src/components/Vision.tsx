"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const readingList = [
  "AI Engineering \u2014 Chip Huyen",
  "AI Strategic Framework for Business Leaders \u2014 David M Patel",
  "Building LLM Powered Applications \u2014 Valentina Alto",
  "Python Machine Learning by Example \u2014 Liu, Yuxi",
  "The Coming Wave: AI, Power and our Future \u2014 Mustafa Suleyman",
  "Machine Learning with Python \u2014 Oliver Theobald",
  "The Book of Dash \u2014 Adam Schroeder",
];

export default function Vision() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-32 px-6 overflow-hidden">
      {/* Background gradient sweep */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent/[0.02] to-transparent" />

      <div className="relative max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          {/* Large quote block */}
          <div className="relative p-8 md:p-12 rounded-xl border border-accent/10 bg-surface/20">
            <div className="absolute -top-4 left-8 px-3 py-1 bg-background text-accent font-mono text-xs uppercase tracking-widest">
              AI Vision
            </div>

            <div className="text-lg md:text-xl text-text-muted leading-relaxed space-y-4">
              <p>
                I see AI as a{" "}
                <span className="text-accent font-semibold">game-changer</span>{" "}
                for our division. By automating routine tasks and simplifying
                decision-making, we can free up time for people to focus on
                innovation and problem-solving.
              </p>
              <p>
                AI will help us improve quality by{" "}
                <span className="text-foreground font-medium">
                  reducing defects and predicting issues before they happen
                </span>
                , making our processes more reliable. It can also speed up
                operations, shortening sales cycles and accelerating engineering
                projects.
              </p>
              <p>
                Most importantly, AI will give us the power to turn data into{" "}
                <span className="gradient-text font-semibold">
                  actionable insights
                </span>
                , helping teams make better decisions and drive continuous
                improvement to directly improve EBIT and Contribution Margin.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Reading & Learning */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-lg font-bold mb-6 flex items-center gap-3">
            <span className="text-accent">&#9632;</span> Continuous Learning
            <span className="text-xs font-mono text-text-muted ml-2">
              Daily: The AI Daily Brief \u2014 Nathan Whittemore
            </span>
          </h3>
          <div className="flex flex-wrap gap-2">
            {readingList.map((book) => (
              <span
                key={book}
                className="px-3 py-1.5 text-xs rounded-md bg-surface/40 border border-white/5 text-text-muted hover:border-accent/15 transition-all cursor-default"
              >
                {book}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
