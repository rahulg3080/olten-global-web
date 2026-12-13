import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import { SITE_CONFIG, isStagingEnvironment } from "@/data/catalog";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.siteUrl),
  title: {
    default: "Olten Global | AI, Cloud & Software Engineering, Noida",
    template: "%s | Olten Global",
  },
  description:
    "Noida-based team building AI/ML systems, cloud-native platforms and SaaS products for enterprises and D2C brands. Start your project today.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_CONFIG.siteUrl,
    siteName: SITE_CONFIG.name,
    title: "Olten Global | AI, Cloud & Software Engineering, Noida",
    description:
      "Noida-based team building AI/ML systems, cloud-native platforms and SaaS products for enterprises and D2C brands.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Olten Global | AI, Cloud & Software Engineering, Noida",
    description:
      "Noida-based team building AI/ML systems, cloud-native platforms and SaaS products for enterprises and D2C brands.",
  },
  robots: isStagingEnvironment
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: SITE_CONFIG.name,
  slogan: SITE_CONFIG.tagline,
  url: SITE_CONFIG.primaryDomain,
  logo: `${SITE_CONFIG.primaryDomain}/images/olten-global-logo.png`,
  email: SITE_CONFIG.email,
  sameAs: [SITE_CONFIG.linkedinUrl, SITE_CONFIG.githubUrl],
  description:
    "Noida-based software engineering team building production RAG systems, cloud-native platforms, and high-conversion digital products for enterprises and fast-growing brands.",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Sector 62",
    addressLocality: "Noida",
    addressRegion: "Uttar Pradesh",
    postalCode: "201309",
    addressCountry: "IN",
  },
  areaServed: "Worldwide",
  knowsAbout: [
    "Enterprise Software Architecture",
    "Retrieval-Augmented Generation (RAG) & AI Systems",
    "Cloud-Native Modernization (AWS & Azure)",
    "Next.js & Full-Stack Web Engineering",
    "FinTech SaaS & D2C E-Commerce Platforms",
    "Contact Center & Telephony Solutions",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#8fb0f7] text-slate-900 antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd).replace(/</g, "\\u003c"),
          }}
        />

        {isStagingEnvironment && (
          <div className="border-b border-white/40 bg-indigo-700/85 px-4 py-1.5 text-center text-xs font-medium text-slate-900">
            Preview Environment ({SITE_CONFIG.siteUrl}) — Search engine indexing is disabled (`noindex`) until custom domain cutover.
          </div>
        )}

        <header className="sticky top-0 z-50 border-b border-white/35 bg-[#7a9ff2]/90 backdrop-blur">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="Olten Global — Intelligent global solutions Home"
            >
              <div className="rounded-lg bg-white px-2.5 py-1 shadow-sm">
                <Image
                  src="/images/olten-global-logo.png"
                  alt="Olten Global — Intelligent global solutions logo"
                  width={126}
                  height={44}
                  priority
                  className="h-10 w-auto object-contain"
                />
              </div>
            </Link>

            <nav className="hidden gap-8 text-sm font-medium text-white md:flex">
              <Link href="/solutions" className="transition hover:text-indigo-950">
                B2B Solutions
              </Link>
              <Link href="/products" className="transition hover:text-indigo-950">
                Client Work
              </Link>
              <Link href="/about" className="transition hover:text-indigo-950">
                Leadership &amp; About
              </Link>
              <Link href="/#faq" className="transition hover:text-indigo-950">
                FAQ
              </Link>
            </nav>

            <Link
              href="/contact"
              className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              Start a Project
            </Link>
          </div>
        </header>

        <main>{children}</main>

        <footer className="border-t border-white/40 bg-[#7a9ff2] py-14 text-sm text-slate-900">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-12">
            {/* Brand & Noida Address */}
            <div className="md:col-span-5">
              <div className="inline-block rounded-lg bg-white px-2.5 py-1">
                <Image
                  src="/images/olten-global-logo.png"
                  alt="Olten Global — Intelligent global solutions logo"
                  width={114}
                  height={40}
                  className="h-9 w-auto object-contain"
                />
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white">
                Engineering production AI/RAG systems, cloud-native enterprise platforms, and
                high-conversion digital products for global teams.
              </p>
              <p className="mt-3 text-xs text-indigo-950 font-medium">
                {SITE_CONFIG.location}
              </p>
            </div>

            {/* Direct Contact */}
            <div className="md:col-span-4">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
                Contact &amp; Inquiries
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <span className="text-indigo-950 font-medium">Enterprise &amp; B2B: </span>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-white transition hover:text-indigo-950 underline-offset-2 hover:underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </li>
                <li>
                  <span className="text-indigo-950 font-medium">Product Support: </span>
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}`}
                    className="text-white transition hover:text-indigo-950 underline-offset-2 hover:underline"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                </li>
                <li>
                  <Link href="/contact" className="font-semibold text-white underline hover:text-indigo-950">
                    Schedule an Architecture Call →
                  </Link>
                </li>
              </ul>
            </div>

            {/* Social & Legal */}
            <div className="md:col-span-3">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-white">
                Connect &amp; Legal
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                <li>
                  <a
                    href={SITE_CONFIG.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white transition hover:text-indigo-950 underline-offset-2 hover:underline"
                  >
                    LinkedIn Company Page ↗
                  </a>
                </li>
                <li>
                  <Link href="/privacy-policy" className="text-white transition hover:text-indigo-950">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-white transition hover:text-indigo-950">
                    Certifications &amp; Governance
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mx-auto mt-10 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/30 px-6 pt-6 text-xs text-white/90 sm:flex-row">
            <p>© {new Date().getFullYear()} {SITE_CONFIG.name}. All rights reserved.</p>
            <p>AI • Cloud Architecture • FinTech SaaS • D2C Commerce</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
