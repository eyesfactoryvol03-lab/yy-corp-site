import type { Metadata } from "next";
import ServicesContent from "./ServicesContent";

export const metadata: Metadata = {
  title: "サービス",
  description: "YY株式会社のカーコーティングサービス。ガラスコーティング、セラミックコーティング、メンテナンスコーティングなど、各種メニューと料金をご案内します。",
};

export default function ServicesPage() {
  return <ServicesContent />;
}
