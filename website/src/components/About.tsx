"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

function FadeIn({
  children,
  delay = 0,
}: {
  children: React.ReactNode;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <FadeIn>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm">01</span>
            <div className="h-px w-12 bg-accent/30" />
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              About
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Where Quality Meets{" "}
            <span className="gradient-text">Intelligence</span>
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-16">
          <FadeIn delay={0.2}>
            <div className="space-y-6 text-text-muted leading-relaxed">
              <p>
                I&apos;m a dynamic and results-driven Quality Manager with 12+
                years of expertise in driving operational excellence, quality
                assurance, and customer satisfaction. Certified Six Sigma Green
                Belt with a proven track record of reducing process variation,
                minimising waste, and implementing effective problem-solving
                strategies.
              </p>
              <p>
                Recognised as a Subject Matter Expert in Quality and Operational
                Assessments, I bring hands-on experience in SAP and IQOS for
                Quality Management and metrics. My previous experience in product
                development and design provides a well-rounded approach to
                achieving business objectives.
              </p>
              <p>
                Now, as an{" "}
                <span className="text-accent font-semibold">AI Champion</span>,
                I&apos;m passionate about leveraging artificial intelligence to
                transform business processes, improve productivity, and deliver
                measurable ROI. I see AI as a game-changer for manufacturing
                &mdash; automating routine tasks, predicting issues before they
                happen, and turning data into actionable insights.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.4}>
            <div className="space-y-6">
              {[
                {
                  icon: "&#9670;",
                  title: "Quality Leadership",
                  desc: "ISO9001:2015 & IATF16949:2016 certified. Led organisations through complex compliance transitions and sustained high-performing quality systems.",
                },
                {
                  icon: "&#9671;",
                  title: "Continuous Improvement",
                  desc: "Six Sigma Green Belt driving error-proofing strategies, PFMEA, and CoPQ reduction with measurable impact on the bottom line.",
                },
                {
                  icon: "&#9674;",
                  title: "AI Innovation",
                  desc: "200+ hours of hands-on AI/ML training. Building RAG pipelines, LLM applications, and autonomous AI agents for enterprise use.",
                },
                {
                  icon: "&#10070;",
                  title: "People & Culture",
                  desc: "Accomplished leader in mentoring, performance management, and fostering a culture of continuous improvement across teams.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="group p-5 rounded-lg border border-white/5 bg-surface/50 hover:border-accent/20 transition-all"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="text-accent text-lg mt-0.5"
                      dangerouslySetInnerHTML={{ __html: item.icon }}
                    />
                    <div>
                      <h3 className="font-semibold text-foreground mb-1 group-hover:text-accent transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-sm text-text-muted">{item.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
