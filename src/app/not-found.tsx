import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found (404)",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center">
      <span className="rounded-full border border-white/60 bg-white/90 shadow-sm px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-indigo-700">
        404 • ROUTE NOT FOUND
      </span>

      <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        We couldn&apos;t find that page.
      </h1>

      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
        The link may have moved or no longer exists. Explore our enterprise B2B engineering
        solutions, review our delivered client platforms, or return to the homepage.
      </p>

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <Link
          href="/"
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-indigo-50"
        >
          Back to Home
        </Link>
        <Link
          href="/solutions"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          B2B Solutions
        </Link>
        <Link
          href="/products"
          className="rounded-lg border border-indigo-300 bg-[#4f72e5]/10 px-5 py-2.5 text-sm font-semibold text-indigo-800 transition hover:border-indigo-500"
        >
          Client Work
        </Link>
      </div>
    </section>
  );
}
