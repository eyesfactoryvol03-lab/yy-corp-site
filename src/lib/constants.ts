// サイト全体の定数定義

export const SITE_CONFIG = {
  name: "YY株式会社",
  nameEn: "YY Corporation",
  description: "カーコーティング専門 | 新コーティング剤による長期間効果",
  url: "https://yy-corp.jp",
  tel: "042-111-2222",
  email: "tanakasan@gmail.com",
  address: "神奈川県相模原市緑区田名2266-11",
  businessHours: "8:00〜19:00",
  representative: "田中 崇",
  established: "2020年5月22日",
  business: "カーコーティング事業",
} as const;

export const NAVIGATION = [
  { label: "トップ", href: "/" },
  { label: "サービス", href: "/services" },
  { label: "実績・事例", href: "/works" },
  { label: "ブログ", href: "/blog" },
  { label: "会社概要", href: "/about" },
] as const;

export const SERVICES = [
  {
    id: "glass-coating",
    title: "ガラスコーティング",
    description: "高硬度のガラス被膜で塗装面を保護。深みのある艶と長期間の耐久性を実現します。",
    price: "¥100,000〜",
    duration: "1〜2日",
    icon: "Shield",
  },
  {
    id: "ceramic-coating",
    title: "セラミックコーティング",
    description: "最高峰の防汚性・撥水性を誇るセラミック被膜。新車の輝きを長期間維持します。",
    price: "¥150,000〜",
    duration: "2〜3日",
    icon: "Gem",
  },
  {
    id: "maintenance-coating",
    title: "メンテナンスコーティング",
    description: "既存コーティングの効果を復活・維持。定期メンテナンスで最高の状態をキープします。",
    price: "¥30,000〜",
    duration: "半日〜1日",
    icon: "Sparkles",
  },
] as const;

export const WORKFLOW_STEPS = [
  { step: 1, title: "お問い合わせ", description: "お電話・フォームでお気軽にご相談ください" },
  { step: 2, title: "お見積り", description: "お車の状態を確認し、最適なプランをご提案" },
  { step: 3, title: "施工", description: "熟練の技術者が丁寧に施工いたします" },
  { step: 4, title: "お引き渡し", description: "仕上がりをご確認いただき、お引き渡し" },
] as const;

export const COMPANY_INFO = [
  { label: "商号", value: SITE_CONFIG.name },
  { label: "代表者", value: SITE_CONFIG.representative },
  { label: "所在地", value: SITE_CONFIG.address },
  { label: "設立", value: SITE_CONFIG.established },
  { label: "事業内容", value: SITE_CONFIG.business },
  { label: "営業時間", value: SITE_CONFIG.businessHours },
  { label: "電話番号", value: SITE_CONFIG.tel },
  { label: "メール", value: SITE_CONFIG.email },
] as const;
