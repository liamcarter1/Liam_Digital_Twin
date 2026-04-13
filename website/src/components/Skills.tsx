"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "AI & Machine Learning",
    skills: [
      "LLM Engineering",
      "RAG Pipelines",
      "Fine-Tuning (QLoRA)",
      "Agent Orchestration",
      "NLP",
      "Vector Databases",
      "Prompt Engineering",
    ],
  },
  {
    title: "Programming & Frameworks",
    skills: [
      "Python",
      "TypeScript",
      "React",
      "Node.js",
      "Flask",
      "Django",
      "Next.js",
    ],
  },
  {
    title: "Data & Visualisation",
    skills: [
      "NumPy",
      "Pandas",
      "Scikit-Learn",
      "Plotly",
      "Dash",
      "Matplotlib",
      "SQL",
    ],
  },
  {
    title: "Quality & Operations",
    skills: [
      "Six Sigma Green Belt",
      "ISO9001:2015",
      "IATF16949:2016",
      "PFMEA",
      "8D Problem Solving",
      "APQP",
      "Lean Manufacturing",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "n8n Automation",
      "LangChain",
      "OpenAI API",
      "Hugging Face",
      "SAP",
      "Git/GitHub",
      "VS Code",
    ],
  },
];

const certifications = [
  "AI Engineer Core Track: LLM Engineering, RAG, QLoRA, Agents",
  "AI Automation: Build LLM Apps & AI Agents with n8n",
  "100 Days of Code: Complete Python Pro Bootcamp",
  "ChatGPT Complete Course \u2014 Prompt Engineering",
  "Interactive Python Dashboards with Plotly & Dash",
  "Lean Six Sigma Green Belt",
  "Machine Learning, Data Science & AI Engineering (In Progress)",
  "RAG for Professionals with LangChain & LangGraph (In Progress)",
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="relative py-32 px-6">
      {/* Background accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/[0.02] rounded-full blur-[100px]" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm">03</span>
            <div className="h-px w-12 bg-accent/30" />
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              Skills
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Technical <span className="gradient-text">Arsenal</span>
          </h2>
        </motion.div>

        {/* Skill categories */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {skillCategories.map((cat, catIdx) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * catIdx }}
              className="p-6 rounded-lg border border-white/5 bg-surface/30 card-hover"
            >
              <h3 className="text-sm font-mono text-accent uppercase tracking-wider mb-4">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs rounded-md bg-white/[0.03] border border-white/[0.06] text-text-muted hover:text-foreground hover:border-accent/20 transition-all cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="text-accent">&#9632;</span> Certifications &
            Training
          </h3>
          <div className="grid md:grid-cols-2 gap-3">
            {certifications.map((cert) => (
              <div
                key={cert}
                className="flex items-start gap-3 p-4 rounded-lg border border-white/5 bg-surface/20 hover:border-accent/15 transition-all"
              >
                <span className="text-accent shrink-0 mt-0.5">&#10003;</span>
                <span className="text-sm text-text-muted">
                  {cert}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
