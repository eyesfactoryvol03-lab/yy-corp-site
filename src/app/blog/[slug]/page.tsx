import type { Metadata } from "next";
import BlogArticleContent from "./BlogArticleContent";

// 将来的にCMSからデータ取得
export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "ブログ記事",
    description: "YY株式会社のブログ記事詳細",
  };
}

export default function BlogArticlePage() {
  return <BlogArticleContent />;
}
