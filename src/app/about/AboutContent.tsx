"use client";

import { motion } from "framer-motion";
import SectionTitle from "@/components/SectionTitle";
import CTASection from "@/components/CTASection";
import { COMPANY_INFO, SITE_CONFIG } from "@/lib/constants";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

export default function AboutContent() {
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
              ABOUT US
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold">会社概要</h1>
          </motion.div>
        </div>
      </section>

      {/* 代表挨拶 */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* 写真プレースホルダー */}
            <motion.div
              {...fadeInUp}
              className="aspect-[4/3] bg-surface border border-border rounded-lg flex items-center justify-center"
            >
              <span className="text-text-sub text-sm">代表者写真</span>
            </motion.div>

            <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.2 }}>
              <span className="text-accent text-sm tracking-[0.3em] font-[family-name:var(--font-heading-en)] block mb-2">
                MESSAGE
              </span>
              <h2 className="text-3xl font-bold mb-6">代表挨拶</h2>
              <div className="space-y-4 text-text-sub leading-relaxed">
                <p>
                  YY株式会社のホームページをご覧いただき、誠にありがとうございます。
                  代表の田中崇でございます。
                </p>
                <p>
                  私たちは、お客様の大切なお車を「最高の状態」でお返しすることをモットーに、
                  カーコーティング事業を展開しております。
                </p>
                <p>
                  最新のコーティング技術と新コーティング剤の採用により、
                  従来よりも長期間にわたって効果が持続するコーティングを実現いたしました。
                  一台一台、丁寧に施工することで、お客様のカーライフがより豊かになるよう
                  努めてまいります。
                </p>
                <p className="text-text-main font-bold">
                  代表取締役　{SITE_CONFIG.representative}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 企業理念 */}
      <section className="py-24 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle enTitle="PHILOSOPHY" jpTitle="企業理念" />
          <motion.div {...fadeInUp}>
            <p className="text-2xl sm:text-3xl font-bold leading-relaxed">
              すべてのお車に、
              <br />
              <span className="gold-gradient-text">最高の輝き</span>を。
            </p>
            <p className="text-text-sub mt-6 max-w-2xl mx-auto">
              技術と品質にこだわり、お客様に「任せてよかった」と思っていただける
              サービスを追求し続けます。
            </p>
          </motion.div>
        </div>
      </section>

      {/* 会社情報テーブル */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle enTitle="COMPANY" jpTitle="会社情報" />
          <motion.div {...fadeInUp}>
            <table className="w-full">
              <tbody>
                {COMPANY_INFO.map((info) => (
                  <tr key={info.label} className="border-b border-border">
                    <th className="py-4 pr-8 text-left text-accent text-sm font-bold w-32 sm:w-40 align-top">
                      {info.label}
                    </th>
                    <td className="py-4 text-text-sub text-sm">{info.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>
        </div>
      </section>

      {/* Google Maps */}
      <section className="py-24 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            enTitle="ACCESS"
            jpTitle="アクセス"
            description={SITE_CONFIG.address}
          />
          <motion.div {...fadeInUp} className="rounded-lg overflow-hidden border border-border">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.8!2d139.35!3d35.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDM0JzQ4LjAiTiAxMznCsDIxJzAwLjAiRQ!5e0!3m2!1sja!2sjp!4v1"
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="YY株式会社 所在地"
            />
          </motion.div>
          <motion.div {...fadeInUp} className="mt-6 text-center">
            <p className="text-text-sub text-sm">
              ※ 駐車場完備。お車でお越しの際はお気軽にお立ち寄りください。
            </p>
          </motion.div>
        </div>
      </section>

      <CTASection />
      <div className="h-14 lg:hidden" />
    </>
  );
}
