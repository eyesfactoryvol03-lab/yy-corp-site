import type { Metadata } from "next";
import { SITE_CONFIG } from "@/lib/constants";

export const metadata: Metadata = {
  title: "プライバシーポリシー",
  description: "YY株式会社の個人情報保護方針",
};

export default function PrivacyPage() {
  return (
    <>
      {/* ヒーロー */}
      <section className="pt-32 pb-16 bg-primary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-accent text-sm tracking-[0.3em] font-[family-name:var(--font-heading-en)] block mb-2">
            PRIVACY POLICY
          </span>
          <h1 className="text-4xl sm:text-5xl font-bold">プライバシーポリシー</h1>
        </div>
      </section>

      {/* 本文 */}
      <section className="py-24 bg-secondary">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-12 text-text-sub leading-relaxed">
            <div>
              <p>
                {SITE_CONFIG.name}（以下「当社」といいます）は、お客様の個人情報の保護を重要な経営課題と認識し、以下のとおりプライバシーポリシーを定め、個人情報の適切な取り扱いに努めてまいります。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">1. 個人情報の定義</h2>
              <p>
                本プライバシーポリシーにおいて「個人情報」とは、個人情報保護法に定める個人情報を指し、生存する個人に関する情報であって、当該情報に含まれる氏名、生年月日、住所、電話番号、メールアドレスその他の記述等により特定の個人を識別できるものをいいます。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">2. 個人情報の収集方法</h2>
              <p>
                当社は、お問い合わせフォーム、お見積りフォーム等を通じて、お客様の個人情報を収集することがあります。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">3. 個人情報の利用目的</h2>
              <p>当社が個人情報を収集・利用する目的は、以下のとおりです。</p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>サービスに関するお問い合わせへの対応</li>
                <li>お見積りの作成・送付</li>
                <li>サービスの提供・改善</li>
                <li>新サービス、キャンペーン等のご案内</li>
                <li>その他上記利用目的に付随する目的</li>
              </ul>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">4. 個人情報の第三者提供</h2>
              <p>
                当社は、以下の場合を除き、あらかじめお客様の同意を得ることなく、第三者に個人情報を提供することはありません。
              </p>
              <ul className="list-disc pl-6 mt-2 space-y-1">
                <li>法令に基づく場合</li>
                <li>人の生命、身体または財産の保護のために必要がある場合</li>
                <li>公衆衛生の向上または児童の健全な育成の推進のために特に必要がある場合</li>
                <li>
                  国の機関もしくは地方公共団体またはその委託を受けた者が法令の定める事務を遂行することに対して協力する必要がある場合
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">5. 個人情報の安全管理</h2>
              <p>
                当社は、個人情報の正確性および安全性を確保するために、セキュリティに対して必要かつ適切な措置を講じ、個人情報の漏洩、滅失またはき損の防止に努めます。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">6. Cookieの使用について</h2>
              <p>
                当社のウェブサイトでは、お客様の利便性向上およびアクセス解析のためにCookieを使用しています。お客様はブラウザの設定によりCookieの受け取りを拒否することができますが、その場合、一部のサービスがご利用いただけない場合があります。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">7. アクセス解析ツール</h2>
              <p>
                当社のウェブサイトでは、Googleによるアクセス解析ツール「Google Analytics 4」を使用しています。Google Analyticsはトラフィックデータの収集のためにCookieを使用しています。このトラフィックデータは匿名で収集されており、個人を特定するものではありません。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">8. プライバシーポリシーの変更</h2>
              <p>
                当社は、必要に応じて本プライバシーポリシーを変更することがあります。変更後のプライバシーポリシーは、当ウェブサイトに掲載した時点から効力を生じるものとします。
              </p>
            </div>

            <div>
              <h2 className="text-text-main text-xl font-bold mb-4">9. お問い合わせ窓口</h2>
              <p>
                個人情報の取り扱いに関するお問い合わせは、下記までご連絡ください。
              </p>
              <div className="mt-4 p-6 bg-primary border border-border rounded-lg">
                <p className="font-bold text-text-main mb-2">{SITE_CONFIG.name}</p>
                <p>所在地: {SITE_CONFIG.address}</p>
                <p>電話番号: {SITE_CONFIG.tel}</p>
                <p>メール: {SITE_CONFIG.email}</p>
              </div>
            </div>

            <div className="text-right text-sm">
              <p>制定日: 2026年2月11日</p>
              <p>{SITE_CONFIG.name}</p>
              <p>代表取締役 {SITE_CONFIG.representative}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="h-14 lg:hidden" />
    </>
  );
}
