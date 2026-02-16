"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles } from "lucide-react";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";

// サンプルデータ（将来的にCMSから取得）
const CATEGORIES = ["すべて", "ガラスコーティング", "セラミックコーティング", "メンテナンス"];

const WORKS_DATA = [
  { id: 1, title: "トヨタ クラウン", category: "ガラスコーティング", description: "新車購入時にガラスコーティングを施工。深みのある艶と長期間の保護を実現。" },
  { id: 2, title: "BMW 3シリーズ", category: "セラミックコーティング", description: "最高峰のセラミックコーティングで圧倒的な光沢感を実現。5年以上の効果持続。" },
  { id: 3, title: "メルセデス Cクラス", category: "セラミックコーティング", description: "輸入車に最適なセラミックコーティング。紫外線からの塗装保護も万全。" },
  { id: 4, title: "日産 セレナ", category: "ガラスコーティング", description: "ファミリーカーにもガラスコーティング。洗車が楽になる撥水効果。" },
  { id: 5, title: "レクサス RX", category: "セラミックコーティング", description: "高級SUVにふさわしい最高品質のコーティング。" },
  { id: 6, title: "ホンダ フィット", category: "メンテナンス", description: "既存コーティングのメンテナンス。艶と撥水性を復活させました。" },
];

export default function WorksContent() {
  const [selectedCategory, setSelectedCategory] = useState("すべて");

  const filteredWorks =
    selectedCategory === "すべて"
      ? WORKS_DATA
      : WORKS_DATA.filter((work) => work.category === selectedCategory);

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
              WORKS
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">実績・事例</h1>
            <p className="text-text-sub max-w-2xl">
              これまでの施工事例をご紹介します。Before/Afterでコーティングの効果をご確認ください。
            </p>
          </motion.div>
        </div>
      </section>

      {/* フィルター & ギャラリー */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* カテゴリフィルター */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-wrap gap-3 mb-12 justify-center"
          >
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 text-sm rounded border transition-all ${
                  selectedCategory === category
                    ? "bg-accent text-primary border-accent font-bold"
                    : "border-border text-text-sub hover:border-accent hover:text-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* ギャラリーグリッド */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredWorks.map((work) => (
                <motion.div
                  key={work.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="bg-primary border border-border rounded-lg overflow-hidden group cursor-pointer"
                >
                  {/* Before/After プレースホルダー */}
                  <div className="relative aspect-[4/3] bg-surface overflow-hidden">
                    <div className="absolute inset-0 flex">
                      <div className="flex-1 border-r border-border/50 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-text-sub text-xs block mb-1">Before</span>
                          <div className="w-12 h-12 border border-border rounded-full flex items-center justify-center mx-auto">
                            <Sparkles size={16} className="text-text-sub" />
                          </div>
                        </div>
                      </div>
                      <div className="flex-1 flex items-center justify-center">
                        <div className="text-center">
                          <span className="text-accent text-xs block mb-1">After</span>
                          <div className="w-12 h-12 border border-accent rounded-full flex items-center justify-center mx-auto">
                            <Sparkles size={16} className="text-accent" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-300" />
                  </div>

                  <div className="p-6">
                    <span className="text-accent text-xs border border-accent px-2 py-0.5 rounded">
                      {work.category}
                    </span>
                    <h3 className="font-bold mt-2 mb-1">{work.title}</h3>
                    <p className="text-text-sub text-sm">{work.description}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {filteredWorks.length === 0 && (
            <p className="text-center text-text-sub py-12">
              該当する施工事例はありません。
            </p>
          )}
        </div>
      </section>

      <CTASection />
      <div className="h-14 lg:hidden" />
    </>
  );
}
