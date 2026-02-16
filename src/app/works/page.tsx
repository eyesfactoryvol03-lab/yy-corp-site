import type { Metadata } from "next";
import WorksContent from "./WorksContent";

export const metadata: Metadata = {
  title: "実績・事例",
  description: "YY株式会社の施工実績・事例ギャラリー。Before/Afterで施工効果をご確認いただけます。",
};

export default function WorksPage() {
  return <WorksContent />;
}
