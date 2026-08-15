import Link from "next/link";

// Deliberately locale-agnostic: Next.js does not pass dynamic route params
// (params.locale) to not-found.tsx, and this renders inside the existing
// html/body from app/[locale]/layout.tsx — it must not render its own.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-sm font-semibold text-brand-600">404</p>
      <h1 className="mt-2 text-2xl font-bold text-slate-900">Page not found / पृष्ठ नहीं मिला</h1>
      <p className="mt-2 text-sm text-slate-500">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
        <br />
        आप जिस पृष्ठ की तलाश कर रहे हैं वह मौजूद नहीं है या स्थानांतरित हो गया है।
      </p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
      >
        Home / होम
      </Link>
    </div>
  );
}
