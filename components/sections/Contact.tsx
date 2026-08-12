"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/SocialIcons";
import SectionWrapper from "@/components/ui/SectionWrapper";

const contactCards = [
  {
    id: "contact-email",
    icon: "mail" as const,
    label: "Email Me",
    value: "sanuthda@gmail.com",
    href: "mailto:sanuthda@gmail.com",
    color: "text-indigo-400",
    bg: "bg-indigo-500/10",
    border: "border-indigo-500/20",
    primary: true,
  },
  {
    id: "contact-linkedin",
    icon: "linkedin" as const,
    label: "LinkedIn",
    value: "sanuth-dasanayaka",
    href: "https://www.linkedin.com/in/sanuth-dasanayaka-386836266",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
    border: "border-cyan-500/20",
    primary: false,
  },
  {
    id: "contact-github",
    icon: "github" as const,
    label: "GitHub",
    value: "sanuth2001",
    href: "https://github.com/sanuth2001",
    color: "text-violet-400",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    primary: false,
  },
  {
    id: "contact-phone",
    icon: "phone" as const,
    label: "Phone",
    value: "+94 77 927 5387",
    href: "tel:+94779275387",
    color: "text-emerald-400",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    primary: false,
  },
];

type ContactIcon = "mail" | "linkedin" | "github" | "phone";

function ContactIconComponent({
  icon,
  size,
  className,
}: {
  icon: ContactIcon;
  size: number;
  className: string;
}) {
  if (icon === "mail") return <Mail size={size} className={className} />;
  if (icon === "linkedin")
    return <LinkedinIcon size={size} className={className} />;
  if (icon === "github") return <GithubIcon size={size} className={className} />;
  return <Phone size={size} className={className} />;
}

export default function Contact() {
  return (
    <SectionWrapper id="contact" className="bg-[#0d1117]/60">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex justify-center mb-6"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center bg-indigo-500/10 border border-indigo-500/20"
              style={{ boxShadow: "0 0 30px rgba(99,102,241,0.2)" }}
            >
              <Sparkles size={26} className="text-indigo-400" />
            </div>
          </motion.div>

          <span className="section-label mb-4 inline-flex">Get In Touch</span>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mt-4 leading-tight"
            style={{ color: "var(--text-primary)" }}
          >
            Let&apos;s Build Something{" "}
            <span className="gradient-text">Intelligent</span>
          </h2>
          <p
            className="mt-5 max-w-xl mx-auto text-base leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            Interested in building scalable software, AI-powered applications,
            or intelligent agent systems? Let&apos;s connect.
          </p>
        </div>

        {/* Contact cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {contactCards.map((card, i) => (
            <motion.a
              key={card.id}
              id={card.id}
              href={card.href}
              target={card.href.startsWith("http") ? "_blank" : undefined}
              rel={
                card.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
              className={`glass rounded-2xl p-6 border ${card.border} text-center group transition-all duration-300 hover:border-opacity-50 ${
                card.primary ? "ring-1 ring-indigo-500/30" : ""
              }`}
              style={
                card.primary
                  ? { boxShadow: "0 0 30px rgba(99,102,241,0.1)" }
                  : {}
              }
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.bg} mx-auto mb-4 group-hover:scale-110 transition-transform duration-200`}
              >
                <ContactIconComponent
                  icon={card.icon}
                  size={22}
                  className={card.color}
                />
              </div>
              <p
                className="font-semibold text-sm mb-1"
                style={{ color: "var(--text-primary)" }}
              >
                {card.label}
              </p>
              <p
                className="text-xs truncate"
                style={{ color: "var(--text-muted)" }}
              >
                {card.value}
              </p>
            </motion.a>
          ))}
        </div>

        {/* Final note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12 text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          Based in Sri Lanka · Open to remote opportunities worldwide
        </motion.p>
      </div>
    </SectionWrapper>
  );
}
