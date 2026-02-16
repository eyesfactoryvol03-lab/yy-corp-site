import type { Metadata } from "next";
import BlogContent from "./BlogContent";

export const metadata: Metadata = {
  title: "ブログ",
  description: "YY株式会社のブログ。カーコーティングに関する最新情報、技術記事、メンテナンス情報をお届けします。",
};

export default function BlogPage() {
  return <BlogContent />;
}
