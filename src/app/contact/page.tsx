import type { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "YY株式会社へのお問い合わせ。カーコーティングの無料お見積り・ご相談はこちらから。",
};

export default function ContactPage() {
  return <ContactContent />;
}
