"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function GlobalSegmentError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[Olten Global Runtime Error]", error);
  }, [error]);

  return (
    <section
      role="alert"
      className="mx-auto flex min-h-[70vh] max-w-4xl flex-col items-center justify-center px-6 py-24 text-center"
    >
      <span className="rounded-full border border-rose-300 bg-rose-50 px-4 py-1.5 font-mono text-xs font-semibold tracking-wider text-rose-800">
        TEMPORARY SERVICE INTERRUPTION
      </span>

      <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl">
        Something went wrong loading this view.
      </h1>

      <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-700">
        An unexpected error occurred while processing your request. You can retry loading the
        page or jump directly to our B2B solutions, client work, or contact team.
      </p>

      {error.digest && (
        <p className="mt-3 font-mono text-xs text-slate-500">
          Reference ID: {error.digest}
        </p>
      )}

      <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => reset()}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="rounded-lg border border-indigo-200 px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-indigo-400"
        >
          Return Home
        </Link>
        <Link
          href="/contact"
          className="rounded-lg border border-white/60 bg-white/85 shadow-sm px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:text-indigo-700"
        >
          Contact Support
        </Link>
      </div>
    </section>
  );
}
