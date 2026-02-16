"use client";

import { Phone, MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";
import Link from "next/link";

export default function MobileFixedCTA() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-primary/95 backdrop-blur-md border-t border-border">
      <div className="flex items-stretch">
        <a
          href={`tel:${SITE_CONFIG.tel}`}
          className="flex-1 flex items-center justify-center gap-2 py-3 text-accent border-r border-border hover:bg-secondary transition-colors"
        >
          <Phone size={18} />
          <span className="text-sm font-bold">電話する</span>
        </a>
        <Link
          href="/contact"
          className="flex-1 flex items-center justify-center gap-2 py-3 gold-gradient text-primary hover:opacity-90 transition-opacity"
        >
          <MessageCircle size={18} />
          <span className="text-sm font-bold">お問い合わせ</span>
        </Link>
      </div>
    </div>
  );
}
