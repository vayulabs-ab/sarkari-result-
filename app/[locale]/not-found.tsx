import Image from "next/image";
import Link from "next/link";

// Deliberately locale-agnostic: Next.js does not pass dynamic route params
// (params.locale) to not-found.tsx, and this renders inside the existing
// html/body from app/[locale]/layout.tsx — it must not render its own.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <Image src="/logo-icon.svg" alt="" width={56} height={56} className="mx-auto rounded-xl" />
      <p className="mt-4 text-sm font-semibold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold text-ink">Page not found / पृष्ठ नहीं मिला</h1>
      <p className="mt-2 text-sm text-ink-muted">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
        <br />
        आप जिस पृष्ठ की तलाश कर रहे हैं वह मौजूद नहीं है या स्थानांतरित हो गया है।
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
      >
        Home / होम
      </Link>
    </div>
  );
}
