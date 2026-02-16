"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Shield, Gem, Sparkles, ChevronRight, ArrowRight, Clock, Award, Droplets } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import { SERVICES, WORKFLOW_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={40} />,
  Gem: <Gem size={40} />,
  Sparkles: <Sparkles size={40} />,
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

export default function Home() {
  return (
    <>
      {/* ===== ヒーローセクション ===== */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* 背景画像プレースホルダー */}
        <div className="absolute inset-0 bg-gradient-to-b from-primary via-primary/80 to-primary">
          <div className="absolute inset-0 bg-[url('/hero-placeholder.jpg')] bg-cover bg-center opacity-40" />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-primary/50" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-accent text-sm tracking-[0.4em] font-[family-name:var(--font-heading-en)] mb-6">
              CAR COATING SPECIALIST
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight mb-8"
          >
            愛車の輝き、
            <br />
            <span className="gold-gradient-text">長く守る。</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-text-sub text-lg sm:text-xl max-w-2xl mx-auto mb-10"
          >
            新コーティング剤による長期間効果で、
            <br className="hidden sm:block" />
            新車の輝きをいつまでも。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              href="/contact"
              className="gold-gradient text-primary px-10 py-4 text-lg font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
            >
              無料お見積り
            </Link>
            <Link
              href="/services"
              className="flex items-center gap-2 border border-text-sub text-text-main px-10 py-4 text-lg tracking-wide rounded hover:border-accent hover:text-accent transition-colors"
            >
              サービス一覧
              <ChevronRight size={20} />
            </Link>
          </motion.div>
        </div>

        {/* スクロール誘導 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-6 h-10 border-2 border-text-sub rounded-full flex justify-center pt-2"
          >
            <div className="w-1 h-2 bg-accent rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* ===== サービス概要セクション ===== */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            enTitle="SERVICES"
            jpTitle="サービス概要"
            description="お客様のお車に最適なコーティングプランをご提案いたします"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICES.map((service, index) => (
              <motion.div
                key={service.id}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-secondary border border-border rounded-lg p-8 group hover:border-accent/30 transition-all duration-300"
              >
                <div className="text-accent mb-6">{iconMap[service.icon]}</div>
                <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                <p className="text-text-sub text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-accent font-bold text-lg">{service.price}</span>
                  <span className="text-text-sub text-sm">施工期間: {service.duration}</span>
                </div>
                <Link
                  href="/services"
                  className="flex items-center gap-1 text-accent text-sm mt-4 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  詳しく見る <ArrowRight size={14} />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 強みセクション ===== */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            enTitle="STRENGTH"
            jpTitle="私たちの強み"
            description="新コーティング剤による長期間効果が最大の強みです"
          />

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              {
                icon: <Droplets size={48} />,
                number: "5年+",
                title: "長期間効果",
                description: "新コーティング剤により、施工後5年以上の持続効果を実現。お車の美しさを長期間守ります。",
              },
              {
                icon: <Award size={48} />,
                number: "1000台+",
                title: "豊富な実績",
                description: "これまでに1000台以上の施工実績。高級車からファミリーカーまで幅広く対応いたします。",
              },
              {
                icon: <Clock size={48} />,
                number: "丁寧",
                title: "プロの技術",
                description: "熟練の技術者が一台一台丁寧に施工。細部まで妥協しない仕上がりをお約束します。",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center"
              >
                <div className="text-accent mb-4 flex justify-center">{item.icon}</div>
                <div className="text-accent text-4xl font-bold font-[family-name:var(--font-heading-en)] mb-2">
                  {item.number}
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-text-sub text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 施工実績ハイライト ===== */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            enTitle="WORKS"
            jpTitle="施工実績"
            description="Before/After でコーティングの効果をご確認ください"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item, index) => (
              <motion.div
                key={item}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="bg-secondary border border-border rounded-lg overflow-hidden group"
              >
                {/* プレースホルダー画像 */}
                <div className="relative aspect-[4/3] bg-surface overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-text-sub">
                    <div className="text-center">
                      <div className="w-16 h-16 border-2 border-border rounded-full flex items-center justify-center mx-auto mb-2">
                        <Sparkles size={24} className="text-accent" />
                      </div>
                      <span className="text-xs">施工事例 {item}</span>
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-accent text-xs border border-accent px-2 py-0.5 rounded">
                      ガラスコーティング
                    </span>
                  </div>
                  <h3 className="font-bold mb-1">施工事例タイトル</h3>
                  <p className="text-text-sub text-sm">車種名 | コーティング種別</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeInUp} className="text-center mt-12">
            <Link
              href="/works"
              className="inline-flex items-center gap-2 border border-accent text-accent px-8 py-3 tracking-wide rounded hover:bg-accent hover:text-primary transition-all"
            >
              施工実績をもっと見る
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== 施工フロー ===== */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            enTitle="FLOW"
            jpTitle="施工の流れ"
            description="ご相談からお引き渡しまでの流れ"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORKFLOW_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center relative"
              >
                <div className="text-accent text-5xl font-bold font-[family-name:var(--font-heading-en)] mb-4 opacity-30">
                  {String(step.step).padStart(2, "0")}
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-text-sub text-sm">{step.description}</p>
                {index < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 -right-4 text-border">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA セクション ===== */}
      <CTASection />

      {/* モバイル固定ボタン分のスペース */}
      <div className="h-14 lg:hidden" />
    </>
  );
}
