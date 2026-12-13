import Image from "next/image";
import Link from "next/link";
import {
  B2B_SOLUTIONS,
  B2C_PRODUCTS,
  ENGAGEMENT_MODELS,
  HOMEPAGE_FAQS,
  PROOF_METRICS,
  SITE_CONFIG,
  TESTIMONIALS,
} from "@/data/catalog";
import { DualTrackInquiryForm } from "@/components/interactive/DualTrackInquiryForm";

const homeStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "FAQPage",
      mainEntity: HOMEPAGE_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    ...B2B_SOLUTIONS.map((sol) => ({
      "@type": "Service",
      name: sol.title,
      serviceType: sol.tagline,
      description: sol.overview,
      url: `${SITE_CONFIG.primaryDomain}/solutions/${sol.slug}`,
      provider: {
        "@type": "Organization",
        name: SITE_CONFIG.name,
        url: SITE_CONFIG.primaryDomain,
      },
      areaServed: "Worldwide",
    })),
  ],
};

export default function HomePage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      {/* 1. Above-the-Fold Value Proposition Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-600/10 px-3.5 py-1 text-xs font-semibold text-indigo-800">
          <span>Noida, India • Global Enterprise &amp; Product Delivery</span>
        </div>

        <h1 className="mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white drop-shadow-xs sm:text-6xl sm:leading-[1.08]">
          Engineering AI, cloud and commerce platforms that scale
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/95">
          Olten Global is a Noida-based software team building production RAG systems, cloud-native
          platforms and high-conversion digital products for enterprises and fast-growing brands.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Link
            href="/contact"
            className="rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
          >
            Start a Project
          </Link>
          <Link
            href="#client-work"
            className="rounded-lg border border-white/70 bg-white/20 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/30"
          >
            See Our Work
          </Link>
        </div>

        {/* Proof Strip */}
        <div className="mt-16 grid gap-4 rounded-2xl border border-white/60 bg-white/90 backdrop-blur-sm shadow-sm p-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="border-white/60 lg:border-r lg:pr-4 last:border-r-0">
              <p className="text-3xl font-bold tracking-tight text-slate-900">{metric.value}</p>
              <p className="mt-1 text-sm font-semibold text-indigo-700">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">{metric.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Client Products & Measurable Outcomes */}
      <section id="client-work" className="border-t border-white/35 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-950">
                Proven Client Outcomes
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                Delivered FinTech, Marketplace, Telecom &amp; D2C Platforms
              </h2>
            </div>
            <Link href="/products" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              Explore all case studies →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {B2C_PRODUCTS.map((product) => (
              <Link
                key={product.slug}
                href={`/products/${product.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/60 bg-white/90 backdrop-blur-sm shadow-sm p-6 transition hover:border-indigo-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#4f72e5]/10 px-3 py-1 text-xs font-medium text-indigo-700">
                      {product.segment}
                    </span>
                    <span className="text-xs text-slate-600">{product.status}</span>
                  </div>

                  <div
                    className={`mt-4 flex h-12 w-32 items-center justify-center rounded-lg px-2.5 py-1.5 ${
                      product.logoBg === "slate"
                        ? "border border-indigo-200 bg-white/65"
                        : "bg-white"
                    }`}
                  >
                    <Image
                      src={product.logo}
                      alt={product.logoAlt}
                      width={116}
                      height={40}
                      className="max-h-9 w-auto object-contain"
                    />
                  </div>

                  <h3 className="mt-4 text-xl font-semibold text-slate-900 group-hover:text-indigo-700">
                    {product.name}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-slate-600">
                    Client: {product.client}
                  </p>

                  {/* Measurable Outcome Highlight */}
                  <div className="mt-3 rounded-lg border border-indigo-200 bg-indigo-50/90 p-2.5">
                    <p className="text-xs font-medium leading-relaxed text-indigo-900">
                      {product.outcomeMetric}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{product.summary}</p>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-white/35 pt-4">
                  {product.stack.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-white/95 shadow-sm px-2 py-0.5 text-xs text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Richer B2B Engineering Solutions */}
      <section className="border-t border-white/35 bg-[#82a5f5] py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-950">
                Enterprise Software Engineering
              </span>
              <h2 className="mt-2 text-3xl font-bold text-white">
                B2B Practice Areas &amp; Core Capabilities
              </h2>
              <p className="mt-2 text-sm text-white/95">
                Full-lifecycle architecture, AI workflow integration, and cloud modernization built
                for regulated and high-growth businesses.
              </p>
            </div>
            <Link href="/solutions" className="text-sm font-semibold text-white underline-offset-4 hover:underline">
              Compare all solutions →
            </Link>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {B2B_SOLUTIONS.map((solution) => (
              <Link
                key={solution.slug}
                href={`/solutions/${solution.slug}`}
                className="group flex flex-col justify-between rounded-2xl border border-white/60 bg-white/95 shadow-sm p-7 transition hover:border-indigo-400"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-indigo-700">
                    {solution.title}
                  </h3>
                  <p className="mt-2 text-sm font-medium text-indigo-700">{solution.tagline}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">{solution.overview}</p>

                  <ul className="mt-5 space-y-2 border-t border-white/35 pt-4 text-xs text-slate-700">
                    {solution.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-600" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 pt-4">
                  {solution.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Trust Signals: Leadership, Certifications & Engagement Models */}
      <section className="border-t border-white/35 py-20">
        <div className="mx-auto max-w-7xl px-6">
          {/* Leadership & Certifications Banner */}
          <div className="grid gap-8 rounded-2xl border border-white/60 bg-white/90 backdrop-blur-sm shadow-sm p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-950">
                Why Enterprise Buyers Choose Olten Global
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                Architect-Led Delivery Backed by Cloud &amp; Project Governance
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Founded and led by <strong className="text-slate-900">Rahul Gupta</strong> (18+ years
                in enterprise solution architecture, cloud platforms, and high-volume transactional
                systems), Olten Global pairs senior architectural oversight with agile product pods in
                Noida.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {[
                  "PMP® Certified Delivery",
                  "AWS Certified Cloud Architecture",
                  "GCP Professional Cloud Architect",
                  "OWASP & SBOM Security Standards",
                ].map((badge) => (
                  <span
                    key={badge}
                    className="rounded-full border border-indigo-200 bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-800"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-between border-t border-indigo-100 pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
                  Client Testimonials
                </h3>
                <blockquote className="mt-3 text-sm italic leading-relaxed text-slate-800">
                  &ldquo;{TESTIMONIALS[0].quote}&rdquo;
                </blockquote>
                <p className="mt-2 text-xs font-semibold text-indigo-700">
                  — {TESTIMONIALS[0].role}, {TESTIMONIALS[0].company}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="text-sm font-semibold text-indigo-700 hover:underline"
                >
                  Meet Leadership &amp; Standards →
                </Link>
              </div>
            </div>
          </div>

          {/* Testimonials Row */}
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item) => (
              <figure
                key={item.company}
                className="flex flex-col justify-between rounded-2xl border border-white/60 bg-white/95 shadow-sm p-6"
              >
                <div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
                    {item.track}
                  </span>
                  <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>
                <figcaption className="mt-5 border-t border-white/30 pt-4 text-xs">
                  <p className="font-semibold text-slate-900">{item.author}</p>
                  <p className="text-slate-600">
                    {item.role} • {item.company}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Engagement Models */}
          <div className="mt-16">
            <h3 className="text-2xl font-bold text-white">Flexible Engagement Models</h3>
            <p className="mt-1 text-sm text-white/95">
              Start with a focused 2-week architecture sprint, a fixed-price build, or an embedded
              engineering team.
            </p>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {ENGAGEMENT_MODELS.map((model) => (
                <div
                  key={model.title}
                  className="rounded-2xl border border-white/60 bg-white/85 backdrop-blur-sm shadow-sm p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-indigo-600/10 px-3 py-1 text-xs font-semibold text-indigo-700">
                      {model.duration}
                    </span>
                    <span className="text-xs font-medium text-slate-600">{model.badge}</span>
                  </div>
                  <h4 className="mt-4 text-lg font-bold text-slate-900">{model.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{model.description}</p>
                  <ul className="mt-4 space-y-1.5 border-t border-white/35 pt-3 text-xs text-slate-600">
                    {model.highlights.map((item) => (
                      <li key={item}>✓ {item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ + Direct Homepage Lead Form */}
      <section id="faq" className="border-t border-white/35 bg-[#99b8f9]/65 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-12">
          {/* FAQ Column */}
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-indigo-950">
              Frequently Asked Questions
            </span>
            <h2 className="mt-2 text-3xl font-bold text-white">
              Working With Olten Global
            </h2>
            <p className="mt-3 text-sm text-white/95">
              Answers to common questions from CTOs, founders, and product leaders scoping AI,
              cloud, or digital product initiatives.
            </p>

            <div className="mt-8 space-y-4">
              {HOMEPAGE_FAQS.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-white/60 bg-white/95 shadow-sm p-5"
                  open
                >
                  <summary className="cursor-pointer list-none text-sm font-semibold text-slate-900">
                    {faq.question}
                  </summary>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>

          {/* Direct Inquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="mb-4">
              <span className="text-xs font-semibold uppercase tracking-wider text-indigo-950">
                Start Your Project
              </span>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
                Tell Us About Your Architecture or Product Goals
              </h2>
            </div>
            <DualTrackInquiryForm defaultTrack="B2B" />
          </div>
        </div>
      </section>
    </div>
  );
}
