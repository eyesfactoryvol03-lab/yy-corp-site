"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { useState } from "react";
import { SITE_CONFIG } from "@/lib/constants";

const contactSchema = z.object({
  name: z.string().min(1, "お名前を入力してください"),
  email: z.string().email("正しいメールアドレスを入力してください"),
  phone: z.string().optional(),
  carModel: z.string().optional(),
  service: z.string().optional(),
  message: z.string().min(1, "お問い合わせ内容を入力してください"),
});

type ContactFormData = z.infer<typeof contactSchema>;

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.6 },
};

export default function ContactContent() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    // 将来的にResend/SendGridでメール送信
    console.log("Form data:", data);
    // 仮の送信処理
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
  };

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
              CONTACT
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">お問い合わせ</h1>
            <p className="text-text-sub max-w-2xl">
              カーコーティングの無料お見積り・ご相談はお気軽にお問い合わせください。
            </p>
          </motion.div>
        </div>
      </section>

      {/* コンタクト情報 + フォーム */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* 左側: コンタクト情報 */}
            <motion.div {...fadeInUp} className="lg:col-span-1">
              <h2 className="text-2xl font-bold mb-8">お問い合わせ方法</h2>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-primary border border-border rounded-lg">
                  <Phone size={24} className="text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">お電話</h3>
                    <a
                      href={`tel:${SITE_CONFIG.tel}`}
                      className="text-accent text-lg font-bold hover:opacity-80 transition-opacity"
                    >
                      {SITE_CONFIG.tel}
                    </a>
                    <p className="text-text-sub text-sm mt-1">
                      営業時間: {SITE_CONFIG.businessHours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-primary border border-border rounded-lg">
                  <Mail size={24} className="text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">メール</h3>
                    <a
                      href={`mailto:${SITE_CONFIG.email}`}
                      className="text-accent hover:opacity-80 transition-opacity text-sm break-all"
                    >
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-primary border border-border rounded-lg">
                  <MapPin size={24} className="text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">所在地</h3>
                    <p className="text-text-sub text-sm">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-primary border border-border rounded-lg">
                  <Clock size={24} className="text-accent shrink-0 mt-1" />
                  <div>
                    <h3 className="font-bold mb-1">営業時間</h3>
                    <p className="text-text-sub text-sm">{SITE_CONFIG.businessHours}</p>
                  </div>
                </div>
              </div>

              {/* Google Maps */}
              <div className="mt-8 rounded-lg overflow-hidden border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3244.8!2d139.35!3d35.58!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzXCsDM0JzQ4LjAiTiAxMznCsDIxJzAwLjAiRQ!5e0!3m2!1sja!2sjp!4v1"
                  width="100%"
                  height="200"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="YY株式会社 所在地"
                />
              </div>
            </motion.div>

            {/* 右側: お問い合わせフォーム */}
            <motion.div
              {...fadeInUp}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="lg:col-span-2"
            >
              <div className="bg-primary border border-border rounded-lg p-8 sm:p-10">
                <h2 className="text-2xl font-bold mb-2">お問い合わせフォーム</h2>
                <p className="text-text-sub text-sm mb-8">
                  以下のフォームに必要事項をご入力の上、送信してください。
                  <span className="text-accent">*</span> は必須項目です。
                </p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-16"
                  >
                    <CheckCircle size={64} className="text-accent mx-auto mb-4" />
                    <h3 className="text-2xl font-bold mb-2">
                      送信完了しました
                    </h3>
                    <p className="text-text-sub">
                      お問い合わせいただきありがとうございます。
                      <br />
                      内容を確認の上、折り返しご連絡いたします。
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* お名前 */}
                    <div>
                      <label className="block text-sm font-bold mb-2">
                        お名前 <span className="text-accent">*</span>
                      </label>
                      <input
                        {...register("name")}
                        type="text"
                        placeholder="山田 太郎"
                        className="w-full bg-secondary border border-border rounded px-4 py-3 text-text-main placeholder:text-text-sub/50 focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.name && (
                        <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    {/* メールアドレス */}
                    <div>
                      <label className="block text-sm font-bold mb-2">
                        メールアドレス <span className="text-accent">*</span>
                      </label>
                      <input
                        {...register("email")}
                        type="email"
                        placeholder="example@email.com"
                        className="w-full bg-secondary border border-border rounded px-4 py-3 text-text-main placeholder:text-text-sub/50 focus:outline-none focus:border-accent transition-colors"
                      />
                      {errors.email && (
                        <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>
                      )}
                    </div>

                    {/* 電話番号 & 車種 */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold mb-2">電話番号</label>
                        <input
                          {...register("phone")}
                          type="tel"
                          placeholder="090-1234-5678"
                          className="w-full bg-secondary border border-border rounded px-4 py-3 text-text-main placeholder:text-text-sub/50 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-bold mb-2">車種</label>
                        <input
                          {...register("carModel")}
                          type="text"
                          placeholder="トヨタ クラウン"
                          className="w-full bg-secondary border border-border rounded px-4 py-3 text-text-main placeholder:text-text-sub/50 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    </div>

                    {/* 希望サービス */}
                    <div>
                      <label className="block text-sm font-bold mb-2">希望サービス</label>
                      <select
                        {...register("service")}
                        className="w-full bg-secondary border border-border rounded px-4 py-3 text-text-main focus:outline-none focus:border-accent transition-colors"
                      >
                        <option value="">選択してください</option>
                        <option value="glass">ガラスコーティング</option>
                        <option value="ceramic">セラミックコーティング</option>
                        <option value="maintenance">メンテナンスコーティング</option>
                        <option value="other">その他・相談</option>
                      </select>
                    </div>

                    {/* お問い合わせ内容 */}
                    <div>
                      <label className="block text-sm font-bold mb-2">
                        お問い合わせ内容 <span className="text-accent">*</span>
                      </label>
                      <textarea
                        {...register("message")}
                        rows={6}
                        placeholder="お見積り・ご質問等、お気軽にご記入ください"
                        className="w-full bg-secondary border border-border rounded px-4 py-3 text-text-main placeholder:text-text-sub/50 focus:outline-none focus:border-accent transition-colors resize-vertical"
                      />
                      {errors.message && (
                        <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>
                      )}
                    </div>

                    {/* 送信ボタン */}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full gold-gradient text-primary py-4 text-lg font-bold tracking-wide rounded hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      <Send size={20} />
                      {isSubmitting ? "送信中..." : "送信する"}
                    </button>

                    <p className="text-text-sub text-xs text-center">
                      送信いただいた情報は
                      <a href="/privacy" className="text-accent hover:underline">
                        プライバシーポリシー
                      </a>
                      に基づき取り扱います。
                    </p>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="h-14 lg:hidden" />
    </>
  );
}
