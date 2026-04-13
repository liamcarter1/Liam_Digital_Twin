"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const timeline = [
  {
    period: "Aug 2021 - Present",
    role: "Quality Manager",
    company: "Danfoss Power Solutions",
    location: "Havant, England",
    highlights: [
      "Guided organisation through ISO9001:2015 certifications and seamless transition to IATF16949:2016 conformance",
      "Consistently achieved annual Cost of Poor Quality (CoPQ) reduction targets",
      "Championing AI adoption across the division as AI Champion",
      "Entered Race to the Moon AI idea for a Sales Feasibility Assistant integrating SAP with Teams",
      "Developed Generative AI training course for employees across the business",
    ],
    accent: true,
  },
  {
    period: "Feb 2011 - Aug 2021",
    role: "Quality Manager ACQI SSGB",
    company: "Eaton Corporation",
    location: "",
    highlights: [
      "Executed multiple Six Sigma projects, significantly reducing process variation",
      "Led Continuous Improvement initiatives with error-proofing strategies",
      "Achieved 50% improvement in Customer DPPM within two quarters",
      "Complete ownership of Quality Systems, ISO audits, and metrics",
      "Lead Assessor in Quality for Operations Assessments",
    ],
    accent: false,
  },
  {
    period: "Apr 2003 - Feb 2011",
    role: "Quality Engineer",
    company: "Eaton Corporation",
    location: "",
    highlights: [
      "Full product and engineering experience",
      "Managing 8D, PFMEA, Control Plan, Error proofing, and Standard Work systems",
      "Working with SCM team through APQP and supplier liaison",
    ],
    accent: false,
  },
];

const education = [
  {
    degree: "BA (Hons) Business & Management",
    school: "University of Portsmouth",
    period: "2012 - 2017",
    note: "First Class Honours",
  },
  {
    degree: "HNC Electrical & Electronic Engineering",
    school: "Highbury College of FE",
    period: "",
    note: "",
  },
  {
    degree: "ONC Electrical & Electronic Engineering",
    school: "SouthDowns College of FE",
    period: "",
    note: "",
  },
];

function TimelineItem({
  item,
  index,
}: {
  item: (typeof timeline)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.1 * index }}
      className="relative pl-8 md:pl-12 pb-12 last:pb-0"
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-accent-secondary/20 to-transparent" />

      {/* Timeline dot */}
      <div
        className={`absolute left-0 top-1 w-2.5 h-2.5 rounded-full -translate-x-1/2 ${
          item.accent
            ? "bg-accent shadow-[0_0_12px_rgba(0,212,255,0.5)]"
            : "bg-accent-secondary/60"
        }`}
      />

      <div
        className={`p-6 rounded-lg border ${
          item.accent
            ? "border-accent/20 bg-accent/[0.03] glow-box"
            : "border-white/5 bg-surface/30"
        }`}
      >
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <span className="font-mono text-xs text-accent">{item.period}</span>
          {item.accent && (
            <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-accent/10 text-accent rounded-full border border-accent/20">
              Current
            </span>
          )}
        </div>
        <h3 className="text-xl font-bold text-foreground">{item.role}</h3>
        <p className="text-accent/80 font-medium mb-4">
          {item.company}
          {item.location ? ` \u2014 ${item.location}` : ""}
        </p>
        <ul className="space-y-2">
          {item.highlights.map((h) => (
            <li
              key={h}
              className="text-sm text-text-muted flex items-start gap-2"
            >
              <span className="text-accent/50 mt-1.5 shrink-0">&#9656;</span>
              {h}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

export default function Career() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="career" className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-accent text-sm">02</span>
            <div className="h-px w-12 bg-accent/30" />
            <span className="font-mono text-text-muted text-sm uppercase tracking-widest">
              Career
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-16">
            Professional <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="mb-20">
          {timeline.map((item, i) => (
            <TimelineItem key={item.role + item.company} item={item} index={i} />
          ))}
        </div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="text-accent">&#9632;</span> Education
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {education.map((edu) => (
              <div
                key={edu.degree}
                className="p-5 rounded-lg border border-white/5 bg-surface/30 card-hover"
              >
                <h4 className="font-semibold text-foreground text-sm">
                  {edu.degree}
                </h4>
                <p className="text-accent/70 text-sm mt-1">{edu.school}</p>
                {edu.period && (
                  <p className="font-mono text-xs text-text-muted mt-2">
                    {edu.period}
                  </p>
                )}
                {edu.note && (
                  <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-accent-secondary/10 text-accent-secondary rounded-full">
                    {edu.note}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
