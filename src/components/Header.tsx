"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { NAVIGATION, SITE_CONFIG } from "@/lib/constants";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // スクロール時にbodyのスクロールを制御
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-primary/95 backdrop-blur-md border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* ロゴ */}
            <Link href="/" className="flex items-center gap-2 group">
              <span className="text-2xl font-bold tracking-wider font-[family-name:var(--font-heading-en)] gold-gradient-text">
                YY
              </span>
              <span className="text-sm text-text-sub group-hover:text-accent transition-colors hidden sm:block">
                CORPORATION
              </span>
            </Link>

            {/* デスクトップナビ */}
            <nav className="hidden lg:flex items-center gap-8">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm tracking-wide transition-colors hover:text-accent ${
                    pathname === item.href ? "text-accent" : "text-text-sub"
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* デスクトップ右側 */}
            <div className="hidden lg:flex items-center gap-4">
              <a
                href={`tel:${SITE_CONFIG.tel}`}
                className="flex items-center gap-2 text-sm text-text-sub hover:text-accent transition-colors"
              >
                <Phone size={16} />
                <span>{SITE_CONFIG.tel}</span>
              </a>
              <Link
                href="/contact"
                className="gold-gradient text-primary px-6 py-2.5 text-sm font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
              >
                お問い合わせ
              </Link>
            </div>

            {/* ハンバーガーメニュー */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden text-text-main p-2"
              aria-label="メニュー"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* モバイルドロワー */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.3 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-primary border-l border-border z-50 lg:hidden"
            >
              <div className="flex flex-col h-full p-8 pt-24">
                <nav className="flex flex-col gap-6">
                  {NAVIGATION.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`text-lg tracking-wide transition-colors hover:text-accent ${
                        pathname === item.href ? "text-accent" : "text-text-sub"
                      }`}
                    >
                      {item.label}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto flex flex-col gap-4">
                  <a
                    href={`tel:${SITE_CONFIG.tel}`}
                    className="flex items-center gap-2 text-text-sub hover:text-accent transition-colors"
                  >
                    <Phone size={18} />
                    <span>{SITE_CONFIG.tel}</span>
                  </a>
                  <Link
                    href="/contact"
                    className="gold-gradient text-primary text-center px-6 py-3 font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
                  >
                    お問い合わせ
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
