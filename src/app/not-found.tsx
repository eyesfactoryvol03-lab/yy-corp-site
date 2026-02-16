import Link from "next/link";

export default function NotFound() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-primary">
      <div className="text-center px-4">
        <span className="text-accent text-sm tracking-[0.3em] font-[family-name:var(--font-heading-en)] block mb-4">
          404 NOT FOUND
        </span>
        <h1 className="text-6xl sm:text-8xl font-bold mb-6 gold-gradient-text font-[family-name:var(--font-heading-en)]">
          404
        </h1>
        <p className="text-text-sub text-lg mb-8">
          お探しのページが見つかりませんでした。
        </p>
        <Link
          href="/"
          className="inline-block gold-gradient text-primary px-8 py-3 font-bold tracking-wide rounded hover:opacity-90 transition-opacity"
        >
          トップページへ戻る
        </Link>
      </div>
    </section>
  );
}
