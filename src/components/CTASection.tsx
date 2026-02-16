"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import { SITE_CONFIG } from "@/lib/constants";

interface CTASectionProps {
  title?: string;
  description?: string;
}

export default function CTASection({
  title = "無料お見積り・ご相談はこちら",
  description = "お車のコーティングについて、お気軽にお問い合わせください。\n専門スタッフが丁寧にご対応いたします。",
}: CTASectionProps) {
  return (
    <section className="py-20 bg-secondary relative overflow-hidden">
      {/* 装飾背景 */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent rounded-full blur-3xl" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">{title}</h2>
          <p className="text-text-sub mb-10 whitespace-pre-line">{description}</p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact"
              className="gold-gradient text-primary px-10 py-4 text-lg font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
            >
              お問い合わせフォーム
            </Link>
            <a
              href={`tel:${SITE_CONFIG.tel}`}
              className="flex items-center gap-2 border border-accent text-accent px-10 py-4 text-lg font-bold tracking-wide rounded hover:bg-accent hover:text-primary transition-all"
            >
              <Phone size={20} />
              {SITE_CONFIG.tel}
            </a>
          </div>

          <p className="text-text-sub text-sm mt-6">
            営業時間: {SITE_CONFIG.businessHours}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
