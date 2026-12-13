import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { B2C_PRODUCTS } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Delivered FinTech, Marketplace, Telecom & D2C Client Products",
  description:
    "Explore software products and measurable outcomes delivered by Olten Global for FortRisk Consulting, YesMadam, Cube Software, and Vibesay.in.",
};

export default function ProductsHubPage() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-20">
      <div className="max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
          Developed &amp; Delivered Client Portfolio
        </p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          B2C, D2C &amp; SaaS Products Built for Leading Clients
        </h1>
        <p className="mt-5 text-lg text-slate-700">
          Explore production platforms engineered and delivered by Olten Global—spanning
          FinTech document SaaS, on-demand home-services marketplaces, enterprise contact-center
          telephony, and D2C e-commerce storefronts.
        </p>
      </div>

      <div className="mt-14 grid gap-8 md:grid-cols-2">
        {B2C_PRODUCTS.map((product) => (
          <article
            key={product.slug}
            className="flex flex-col justify-between rounded-2xl border border-white/60 bg-white/90 backdrop-blur-sm shadow-sm p-7 transition hover:border-indigo-400"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div
                  className={`flex h-14 w-36 items-center justify-center rounded-xl px-3 py-2 ${
                    product.logoBg === "slate"
                      ? "border border-indigo-200 bg-white/65"
                      : "bg-white shadow-sm"
                  }`}
                >
                  <Image
                    src={product.logo}
                    alt={product.logoAlt}
                    width={130}
                    height={48}
                    className="max-h-10 w-auto object-contain"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <span className="rounded-full bg-[#4f72e5]/10 px-3 py-1 text-xs font-semibold text-indigo-700">
                    {product.segment}
                  </span>
                  <span className="rounded-full bg-indigo-600/10 px-2.5 py-0.5 text-xs font-medium text-indigo-800">
                    {product.status}
                  </span>
                </div>
              </div>

              <h2 className="mt-6 text-2xl font-bold text-slate-900">{product.name}</h2>
              <p className="mt-1 text-xs font-medium text-slate-600">
                Client: <span className="text-slate-800">{product.client}</span>
              </p>

              <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50/90 px-3.5 py-2.5">
                <p className="text-xs font-semibold text-indigo-900">
                  Outcome: {product.outcomeMetric}
                </p>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-700">{product.summary}</p>

              <div className="mt-6 flex flex-wrap gap-2">
                {product.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md bg-white/95 shadow-sm px-2.5 py-1 text-xs text-slate-600"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center gap-3 border-t border-indigo-100 pt-5">
              <Link
                href={`/products/${product.slug}`}
                className="flex-1 rounded-lg bg-[#4f72e5] px-4 py-2.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                View Case &amp; Architecture
              </Link>
              {product.launchUrl && (
                <a
                  href={product.launchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg border border-indigo-200 px-4 py-2.5 text-sm font-semibold text-slate-900 transition hover:border-indigo-400"
                >
                  Visit Live ↗
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 rounded-2xl border border-white/60 bg-white/85 backdrop-blur-sm shadow-sm p-8 sm:flex sm:items-center sm:justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900">
            Planning a SaaS, Marketplace, or D2C platform?
          </h3>
          <p className="mt-1 text-sm text-slate-700">
            Connect with our architecture team to scope, build, and launch your product.
          </p>
        </div>
        <Link
          href="/contact?track=B2B"
          className="mt-4 inline-block rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition hover:bg-indigo-50 sm:mt-0"
        >
          Discuss Your Product
        </Link>
      </div>
    </div>
  );
}
