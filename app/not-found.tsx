import Image from "next/image";
import Link from "next/link";

export default function RootNotFound() {
  return (
    <div className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center px-4 text-center">
      <Image src="/logo-icon.svg" alt="" width={56} height={56} className="rounded-xl" />
      <p className="mt-4 text-sm font-semibold text-primary">404</p>
      <h1 className="mt-2 text-2xl font-bold text-ink">Page not found</h1>
      <p className="mt-2 text-sm text-ink-muted">The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.</p>
      <Link
        href="/"
        className="mt-6 inline-block rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-dark"
      >
        Home
      </Link>
    </div>
  );
}
