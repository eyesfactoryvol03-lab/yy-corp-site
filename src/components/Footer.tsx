import Link from "next/link";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { NAVIGATION, SITE_CONFIG } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* 会社情報 */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-bold tracking-wider font-[family-name:var(--font-heading-en)] gold-gradient-text">
                YY
              </span>
            </Link>
            <p className="text-text-sub text-sm leading-relaxed mb-4">
              {SITE_CONFIG.name}
              <br />
              カーコーティング専門
            </p>
            <p className="text-text-sub text-xs">
              新コーティング剤による長期間効果で
              <br />
              愛車の輝きを守ります。
            </p>
          </div>

          {/* ナビゲーション */}
          <div>
            <h3 className="text-accent text-sm font-bold tracking-wider mb-4 font-[family-name:var(--font-heading-en)]">
              NAVIGATION
            </h3>
            <nav className="flex flex-col gap-3">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-text-sub text-sm hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="text-text-sub text-sm hover:text-accent transition-colors"
              >
                お問い合わせ
              </Link>
              <Link
                href="/privacy"
                className="text-text-sub text-sm hover:text-accent transition-colors"
              >
                プライバシーポリシー
              </Link>
            </nav>
          </div>

          {/* 営業情報 */}
          <div>
            <h3 className="text-accent text-sm font-bold tracking-wider mb-4 font-[family-name:var(--font-heading-en)]">
              INFORMATION
            </h3>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-3">
                <MapPin size={16} className="text-accent mt-1 shrink-0" />
                <span className="text-text-sub text-sm">{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-accent shrink-0" />
                <a
                  href={`tel:${SITE_CONFIG.tel}`}
                  className="text-text-sub text-sm hover:text-accent transition-colors"
                >
                  {SITE_CONFIG.tel}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-accent shrink-0" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-text-sub text-sm hover:text-accent transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={16} className="text-accent shrink-0" />
                <span className="text-text-sub text-sm">{SITE_CONFIG.businessHours}</span>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div>
            <h3 className="text-accent text-sm font-bold tracking-wider mb-4 font-[family-name:var(--font-heading-en)]">
              CONTACT
            </h3>
            <p className="text-text-sub text-sm mb-4">
              お見積り・ご相談は
              <br />
              お気軽にお問い合わせください。
            </p>
            <Link
              href="/contact"
              className="inline-block gold-gradient text-primary px-6 py-3 text-sm font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
            >
              無料お見積り
            </Link>
          </div>
        </div>

        {/* コピーライト */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-text-sub text-xs">
            &copy; {new Date().getFullYear()} {SITE_CONFIG.name} All Rights Reserved.
          </p>
          <Link
            href="/privacy"
            className="text-text-sub text-xs hover:text-accent transition-colors"
          >
            プライバシーポリシー
          </Link>
        </div>
      </div>
    </footer>
  );
}
