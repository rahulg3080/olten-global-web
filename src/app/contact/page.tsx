import type { Metadata } from "next";
import { DualTrackInquiryForm } from "@/components/interactive/DualTrackInquiryForm";
import { SITE_CONFIG } from "@/data/catalog";
import type { InquiryTrack } from "@/app/actions/inquiry";

export const metadata: Metadata = {
  title: "Contact & Project Consultation",
  description:
    "Connect with Olten Global in Noida for B2B AI/cloud architecture or client product demos and support.",
};

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track } = await searchParams;
  const initialTrack: InquiryTrack = track === "B2C" ? "B2C" : "B2B";

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-700">
            Start a Conversation
          </p>
          <h1 className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
            Build With Olten Global
          </h1>
          <p className="mt-4 text-slate-700">
            Whether you are scoping an enterprise AI/cloud platform or requesting a demo of one of
            our delivered products, select the appropriate track to reach our team directly.
          </p>

          <div className="mt-8 space-y-4 border-t border-indigo-100 pt-8 text-sm text-slate-700">
            <div>
              <p className="font-semibold text-slate-900">Engineering &amp; Delivery Hub</p>
              <p className="text-slate-600">{SITE_CONFIG.location}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">Direct Email</p>
              <p className="text-slate-600">{SITE_CONFIG.email}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-900">B2B Engagements</p>
              <p className="text-slate-600">
                2-week architecture discovery, fixed-price MVP builds, and dedicated engineering
                pods.
              </p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <DualTrackInquiryForm defaultTrack={initialTrack} />
        </div>
      </div>
    </section>
  );
}
