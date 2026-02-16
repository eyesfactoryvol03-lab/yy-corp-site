"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Tag, ArrowLeft } from "lucide-react";
import CTASection from "@/components/CTASection";

export default function BlogArticleContent() {
  const params = useParams();
  const slug = params.slug as string;

  // 将来的にCMSから取得するサンプルコンテンツ
  return (
    <>
      {/* ヒーロー */}
      <section className="pt-32 pb-8 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link
              href="/blog"
              className="flex items-center gap-1 text-text-sub text-sm hover:text-accent transition-colors mb-6"
            >
              <ArrowLeft size={14} />
              ブログ一覧に戻る
            </Link>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-accent text-xs border border-accent px-2 py-0.5 rounded">
                お知らせ
              </span>
              <span className="flex items-center gap-1 text-text-sub text-xs">
                <Calendar size={12} />
                2026.02.10
              </span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold mb-4">
              ブログ記事タイトル
            </h1>
            <div className="flex flex-wrap gap-2">
              <span className="flex items-center gap-1 text-text-sub text-xs">
                <Tag size={10} />
                タグ1
              </span>
              <span className="flex items-center gap-1 text-text-sub text-xs">
                <Tag size={10} />
                タグ2
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 記事本文 */}
      <section className="py-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.article
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-invert prose-lg max-w-none"
          >
            {/* サムネイルプレースホルダー */}
            <div className="aspect-[16/9] bg-surface border border-border rounded-lg flex items-center justify-center mb-8 not-prose">
              <span className="text-text-sub text-sm">記事サムネイル画像</span>
            </div>

            <div className="bg-secondary border border-border rounded-lg p-8 text-center">
              <p className="text-text-sub">
                この記事はCMS連携後に表示されます。
                <br />
                <span className="text-accent text-sm">記事スラッグ: {slug}</span>
              </p>
              <p className="text-text-sub text-sm mt-4">
                microCMS または Newt との連携により、
                <br />
                ここに記事コンテンツが動的に表示されます。
              </p>
            </div>
          </motion.article>
        </div>
      </section>

      <CTASection />
      <div className="h-14 lg:hidden" />
    </>
  );
}
