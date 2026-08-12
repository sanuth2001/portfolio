"use client";

import { motion } from "framer-motion";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { approachSteps } from "@/lib/data";

const stepColors = [
  "from-indigo-500/15 to-indigo-600/5 border-indigo-500/20",
  "from-violet-500/15 to-violet-600/5 border-violet-500/20",
  "from-cyan-500/15 to-cyan-600/5 border-cyan-500/20",
  "from-emerald-500/15 to-emerald-600/5 border-emerald-500/20",
  "from-orange-500/15 to-orange-600/5 border-orange-500/20",
  "from-pink-500/15 to-pink-600/5 border-pink-500/20",
];

const stepAccent = [
  "text-indigo-400",
  "text-violet-400",
  "text-cyan-400",
  "text-emerald-400",
  "text-orange-400",
  "text-pink-400",
];

export default function EngineeringApproach() {
  return (
    <SectionWrapper id="approach" className="bg-[#0d1117]/60">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 inline-flex">Process</span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            Engineering{" "}
            <span className="gradient-text">Approach</span>
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            How I approach every software project — from first principles to
            production deployment and beyond.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {approachSteps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`relative glass rounded-2xl p-7 bg-gradient-to-br ${stepColors[i]} group cursor-default overflow-hidden`}
            >
              {/* Big number watermark */}
              <div
                className={`absolute -right-3 -top-5 text-8xl font-black opacity-[0.04] select-none pointer-events-none ${stepAccent[i]}`}
              >
                {step.number}
              </div>

              <div className="relative z-10">
                <span
                  className={`font-mono text-xs font-bold tracking-widest mb-4 block ${stepAccent[i]}`}
                >
                  {step.number}
                </span>
                <h3
                  className="text-lg font-bold mb-3"
                  style={{ color: "var(--text-primary)" }}
                >
                  {step.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
