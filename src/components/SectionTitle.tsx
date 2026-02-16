"use client";

import { motion } from "framer-motion";

interface SectionTitleProps {
  enTitle: string;
  jpTitle: string;
  description?: string;
  align?: "center" | "left";
}

export default function SectionTitle({
  enTitle,
  jpTitle,
  description,
  align = "center",
}: SectionTitleProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6 }}
      className={`mb-12 ${align === "center" ? "text-center" : "text-left"}`}
    >
      <span className="text-accent text-sm tracking-[0.3em] font-[family-name:var(--font-heading-en)] block mb-2">
        {enTitle}
      </span>
      <h2 className="text-3xl sm:text-4xl font-bold mb-4">{jpTitle}</h2>
      {description && (
        <p className="text-text-sub max-w-2xl mx-auto">{description}</p>
      )}
      <div
        className={`mt-4 w-16 h-0.5 gold-gradient ${
          align === "center" ? "mx-auto" : ""
        }`}
      />
    </motion.div>
  );
}
