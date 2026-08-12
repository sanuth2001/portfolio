"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar, ChevronRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import { experiences } from "@/lib/data";

export default function Experience() {
  return (
    <SectionWrapper id="experience">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label mb-4 inline-flex">Experience</span>
          <h2
            className="text-3xl md:text-4xl font-bold mt-4"
            style={{ color: "var(--text-primary)" }}
          >
            Professional{" "}
            <span className="gradient-text">Journey</span>
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto text-base"
            style={{ color: "var(--text-secondary)" }}
          >
            Building real-world solutions across full-stack development, AI
            systems, and mobile applications.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px"
            style={{
              background:
                "linear-gradient(to bottom, transparent, rgba(99,102,241,0.4) 15%, rgba(34,211,238,0.3) 85%, transparent)",
            }}
          />

          <div className="space-y-10">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className="relative pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-0 top-6 flex items-center justify-center w-12 h-12">
                  <motion.div
                    className="w-4 h-4 rounded-full border-2 border-indigo-500 bg-[#050810]"
                    style={{ boxShadow: "0 0 12px rgba(99,102,241,0.5)" }}
                    whileInView={{ scale: [0, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.15 + 0.2 }}
                  />
                </div>

                {/* Card */}
                <div className="glass rounded-2xl p-7 hover:border-indigo-500/25 transition-all duration-300 group">
                  {/* Header */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <h3
                        className="text-lg font-bold mb-1"
                        style={{ color: "var(--text-primary)" }}
                      >
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2">
                        <MapPin
                          size={13}
                          className="text-indigo-400 shrink-0"
                        />
                        <span className="text-indigo-400 font-semibold text-sm">
                          {exp.company}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] shrink-0 self-start">
                      <Calendar size={12} className="text-slate-500" />
                      <span className="text-xs font-medium text-slate-400">
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2.5">
                    {exp.highlights.map((highlight, hi) => (
                      <motion.li
                        key={hi}
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 + hi * 0.04 }}
                        className="flex items-start gap-2.5 text-sm"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        <ChevronRight
                          size={14}
                          className="text-indigo-500 mt-0.5 shrink-0"
                        />
                        {highlight}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
