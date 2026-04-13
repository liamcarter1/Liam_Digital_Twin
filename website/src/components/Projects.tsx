"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const projects = [
  {
    title: "AI-Powered PFMEA Generator",
    description:
      "Generates Process Failure Mode Effects and Analysis documents from a process map using computer vision, improving quality processes and reducing manual effort.",
    tags: ["Python", "Computer Vision", "LLM", "Quality"],
    icon: "\u2699",
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  {
    title: "AI Root Cause Analysis App",
    description:
      "Streamlines RCA for manufacturing issues with AI-powered analysis. Planned for company-wide deployment to accelerate problem resolution.",
    tags: ["Python", "NLP", "Manufacturing", "Analytics"],
    icon: "\u{1F50D}",
    gradient: "from-purple-500/20 to-pink-500/20",
  },
  {
    title: "n8n Agent with RAG Chatbot",
    description:
      "Answers detailed questions from a knowledge base using Retrieval-Augmented Generation, providing accurate enterprise-grade responses.",
    tags: ["n8n", "RAG", "LangChain", "Vector DB"],
    icon: "\u{1F916}",
    gradient: "from-emerald-500/20 to-teal-500/20",
  },
  {
    title: "Website Chatbot with RAG",
    description:
      "Provides intelligent, context-aware responses for site visitors with sales lead storage in Google Sheets for automated lead capture.",
    tags: ["RAG", "TypeScript", "React", "Google Sheets"],
    icon: "\u{1F4AC}",
    gradient: "from-orange-500/20 to-amber-500/20",
  },
  {
    title: "AI Voice Agent",
    description:
      "Uses GPT-4o to answer questions, send emails, and summarise communications through natural voice interaction.",
    tags: ["GPT-4o", "Voice AI", "Email Automation"],
    icon: "\u{1F399}",
    gradient: "from-rose-500/20 to-red-500/20",
  },
  {
    title: "Web Scraping Application",
    description:
      "Collects and curates the latest tech news for trend analysis, keeping teams informed about emerging technologies.",
    tags: ["Python", "BeautifulSoup", "Selenium", "Data"],
    icon: "\u{1F310}",
    gradient: "from-indigo-500/20 to-violet-500/20",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm">04</span>
            <div className="h-px w-12 bg-accent/30" />
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              Projects
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            AI Projects & <span className="gradient-text">Builds</span>
          </h2>
          <p className="text-text-muted mb-16 max-w-xl">
            Real-world AI applications built to solve enterprise challenges in
            quality management, automation, and business intelligence.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.08 * i }}
              className="group relative p-6 rounded-lg border border-white/5 bg-surface/30 card-hover overflow-hidden"
            >
              {/* Gradient overlay on hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <div className="relative z-10">
                <span className="text-3xl mb-4 block">{project.icon}</span>
                <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-text-muted mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-[10px] font-mono uppercase tracking-wider rounded bg-white/[0.04] border border-white/[0.06] text-text-muted"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
