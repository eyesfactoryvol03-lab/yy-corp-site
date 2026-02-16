"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, Gem, Sparkles, ChevronRight, Check } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import { SERVICES, WORKFLOW_STEPS } from "@/lib/constants";

const iconMap: Record<string, React.ReactNode> = {
  Shield: <Shield size={48} />,
  Gem: <Gem size={48} />,
  Sparkles: <Sparkles size={48} />,
};

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

const serviceDetails = [
  {
    id: "glass-coating",
    features: ["高硬度ガラス被膜による塗装保護", "深みのある上質な艶", "3〜5年の長期持続効果", "紫外線・酸性雨から塗装を守る", "洗車がラクになる撥水効果"],
    suitable: ["新車購入時のコーティング", "日常的に屋外駐車されるお車", "艶と保護を両立したい方"],
  },
  {
    id: "ceramic-coating",
    features: ["最高峰の防汚性・撥水性", "5年以上の超長期持続", "圧倒的な光沢感", "耐薬品性・耐スクラッチ性", "セルフクリーニング効果"],
    suitable: ["最高品質を求める方", "高級車・輸入車オーナー", "長期間メンテナンスフリーを希望される方"],
  },
  {
    id: "maintenance-coating",
    features: ["既存コーティングの効果復活", "細かなキズの補修", "撥水性・光沢の回復", "定期メンテナンスで最高の状態を維持", "リーズナブルな価格設定"],
    suitable: ["コーティング施工済みのお車", "効果が薄れてきたと感じる方", "定期的なケアを希望される方"],
  },
];

export default function ServicesContent() {
  return (
    <>
      {/* ヒーロー */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-accent text-sm tracking-[0.3em] font-[family-name:var(--font-heading-en)] block mb-2">
              SERVICES
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">サービス紹介</h1>
            <p className="text-text-sub max-w-2xl">
              お客様のお車とご要望に合わせた最適なコーティングプランをご提案いたします。
              料金は100,000円〜200,000円（お見積り制）となっております。
            </p>
          </motion.div>
        </div>
      </section>

      {/* サービス詳細 */}
      {SERVICES.map((service, index) => {
        const detail = serviceDetails[index];
        const isEven = index % 2 === 0;
        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-24 ${isEven ? "bg-secondary" : "bg-primary"}`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                {/* 画像プレースホルダー */}
                <motion.div
                  {...fadeInUp}
                  className={`aspect-[4/3] bg-surface border border-border rounded-lg flex items-center justify-center ${
                    isEven ? "" : "lg:order-2"
                  }`}
                >
                  <div className="text-center">
                    <div className="text-accent mb-2">{iconMap[service.icon]}</div>
                    <span className="text-text-sub text-sm">施工イメージ</span>
                  </div>
                </motion.div>

                {/* コンテンツ */}
                <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}>
                  <span className="text-accent text-sm tracking-[0.2em] font-[family-name:var(--font-heading-en)] block mb-2">
                    SERVICE {String(index + 1).padStart(2, "0")}
                  </span>
                  <h2 className="text-3xl font-bold mb-2">{service.title}</h2>
                  <p className="text-accent text-2xl font-bold mb-4">{service.price}</p>
                  <p className="text-text-sub leading-relaxed mb-8">{service.description}</p>

                  {/* 特徴リスト */}
                  <h3 className="text-sm font-bold text-accent mb-3">特徴</h3>
                  <ul className="space-y-2 mb-8">
                    {detail.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-text-sub text-sm">
                        <Check size={16} className="text-accent mt-0.5 shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* おすすめ */}
                  <h3 className="text-sm font-bold text-accent mb-3">こんな方におすすめ</h3>
                  <ul className="space-y-2 mb-8">
                    {detail.suitable.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-text-sub text-sm">
                        <ChevronRight size={16} className="text-accent mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-block gold-gradient text-primary px-8 py-3 font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
                  >
                    このサービスで見積り
                  </Link>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 施工フロー */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            enTitle="FLOW"
            jpTitle="施工の流れ"
            description="ご相談からお引き渡しまで、丁寧にサポートいたします"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WORKFLOW_STEPS.map((step, index) => (
              <motion.div
                key={step.step}
                {...fadeInUp}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="text-center relative"
              >
                <div className="w-20 h-20 mx-auto mb-4 rounded-full border-2 border-accent flex items-center justify-center">
                  <span className="text-accent text-2xl font-bold font-[family-name:var(--font-heading-en)]">
                    {String(step.step).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">{step.title}</h3>
                <p className="text-text-sub text-sm">{step.description}</p>
                {index < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 -right-4 text-border">
                    <ChevronRight size={24} />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
      <div className="h-14 lg:hidden" />
    </>
  );
}
