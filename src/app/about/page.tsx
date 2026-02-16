import type { Metadata } from "next";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "会社概要",
  description: "YY株式会社の会社概要。代表挨拶、企業理念、沿革、アクセス情報をご覧いただけます。",
};

export default function AboutPage() {
  return <AboutContent />;
}
