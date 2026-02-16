"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Tag, ArrowRight } from "lucide-react";

// サンプルデータ（将来的にCMSから取得）
const BLOG_CATEGORIES = ["すべて", "お知らせ", "技術記事", "メンテナンス"];

const BLOG_POSTS = [
  {
    slug: "new-coating-agent",
    title: "新コーティング剤を導入しました",
    excerpt: "従来の製品を上回る持続力と光沢感を実現する、新しいコーティング剤の取り扱いを開始しました。",
    category: "お知らせ",
    date: "2026.02.10",
    tags: ["新商品", "コーティング剤"],
  },
  {
    slug: "coating-maintenance-tips",
    title: "コーティング後のメンテナンス方法",
    excerpt: "コーティング施工後の正しいメンテナンス方法をご紹介。効果を長持ちさせるためのポイントを解説します。",
    category: "メンテナンス",
    date: "2026.02.05",
    tags: ["メンテナンス", "洗車"],
  },
  {
    slug: "glass-vs-ceramic",
    title: "ガラスコーティングとセラミックコーティングの違い",
    excerpt: "それぞれの特徴、メリット・デメリットを詳しく比較。あなたのお車に最適なコーティングはどちら？",
    category: "技術記事",
    date: "2026.01.28",
    tags: ["ガラスコーティング", "セラミックコーティング", "比較"],
  },
  {
    slug: "winter-car-care",
    title: "冬場のカーケアで気をつけたいこと",
    excerpt: "冬の厳しい環境からお車を守るためのポイント。融雪剤対策やコーティングの効果的な活用法をご紹介。",
    category: "メンテナンス",
    date: "2026.01.20",
    tags: ["冬", "カーケア", "メンテナンス"],
  },
  {
    slug: "grand-opening",
    title: "YY株式会社 公式サイトオープン",
    excerpt: "このたび、YY株式会社の公式ホームページをオープンいたしました。最新情報をお届けしてまいります。",
    category: "お知らせ",
    date: "2026.01.15",
    tags: ["お知らせ"],
  },
];

export default function BlogContent() {
  const [selectedCategory, setSelectedCategory] = useState("すべて");

  const filteredPosts =
    selectedCategory === "すべて"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === selectedCategory);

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
              BLOG
            </span>
            <h1 className="text-4xl sm:text-5xl font-bold mb-4">ブログ</h1>
            <p className="text-text-sub max-w-2xl">
              カーコーティングに関する最新情報、技術記事、メンテナンス情報をお届けします。
            </p>
          </motion.div>
        </div>
      </section>

      {/* ブログ一覧 */}
      <section className="py-24 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* カテゴリフィルター */}
          <div className="flex flex-wrap gap-3 mb-12">
            {BLOG_CATEGORIES.map((category) => (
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
          </div>

          {/* 記事グリッド */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-primary border border-border rounded-lg overflow-hidden group"
              >
                {/* サムネイルプレースホルダー */}
                <div className="aspect-[16/9] bg-surface flex items-center justify-center">
                  <span className="text-text-sub text-xs">サムネイル画像</span>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-accent text-xs border border-accent px-2 py-0.5 rounded">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-text-sub text-xs">
                      <Calendar size={12} />
                      {post.date}
                    </span>
                  </div>
                  <h2 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">
                    <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                  </h2>
                  <p className="text-text-sub text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="flex items-center gap-1 text-text-sub text-xs"
                      >
                        <Tag size={10} />
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-center gap-1 text-accent text-sm hover:gap-2 transition-all"
                  >
                    続きを読む <ArrowRight size={14} />
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <p className="text-center text-text-sub py-12">
              該当する記事はありません。
            </p>
          )}
        </div>
      </section>

      <div className="h-14 lg:hidden" />
    </>
  );
}
