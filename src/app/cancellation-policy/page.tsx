import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import { AlertCircleIcon, ArrowRight01Icon } from "@hugeicons/core-free-icons";

export const metadata = {
  title: "Cancellation Policy",
  description: "Learn about Hangover Destinations' cancellation slabs, refund processing timelines, and peak season terms.",
};

const slabs = [
  { timeframe: "30 days or more prior to departure", refund: "90% Refund", note: "10% processing fee retained" },
  { timeframe: "15 to 29 days prior to departure", refund: "50% Refund", note: "Resort holding fee deducted" },
  { timeframe: "7 to 14 days prior to departure", refund: "25% Refund", note: "Transport commitment fee deducted" },
  { timeframe: "Less than 7 days prior to departure", refund: "No Refund", note: "All bookings finalized" },
];

export default function CancellationPolicyPage() {
  return (
    <InfoPageLayout
      title="Cancellation & Refund Policy"
      description="We believe in transparent terms. Please read below to understand the cancellation slabs, booking modification guidelines, and refund timelines."
    >
      <div className="space-y-12 max-w-4xl">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Standard Refund Slabs
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Cancellation requests must be submitted in writing via email to <strong className="text-foreground">hangoverdestinations@gmail.com</strong> or submitted through your assigned tour coordinator. The date of receipt of the email/text determines the applicable refund slab:
          </p>
        </section>

        {/* Slabs Table */}
        <section className="overflow-x-auto rounded-3xl border border-white/60 shadow-sm bg-white/40 backdrop-blur-md">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-[#0A3D62] text-white">
                <th className="p-5 font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Cancellation Timeframe</th>
                <th className="p-5 font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Refund Percentage</th>
                <th className="p-5 font-semibold" style={{ fontFamily: "var(--font-heading)" }}>Notes / Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-150 text-gray-750">
              {slabs.map((slab, i) => (
                <tr key={i} className="hover:bg-white/50 transition-colors">
                  <td className="p-5 font-semibold text-foreground flex items-center gap-2">
                    <HugeiconsIcon icon={ArrowRight01Icon} size={14} className="text-accent" />
                    {slab.timeframe}
                  </td>
                  <td className="p-5 font-bold text-accent">{slab.refund}</td>
                  <td className="p-5 text-gray-500 text-xs">{slab.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* Warning Alert */}
        <section className="bg-amber-50 border border-amber-200 rounded-3xl p-6 flex gap-4 items-start">
          <div className="p-2 bg-amber-100 text-amber-600 rounded-xl">
            <HugeiconsIcon icon={AlertCircleIcon} size={20} />
          </div>
          <div className="space-y-2">
            <h3 className="font-bold text-amber-900 text-sm md:text-base" style={{ fontFamily: "var(--font-heading)" }}>
              Peak Season & Special Bookings Exception
            </h3>
            <p className="text-xs md:text-sm text-amber-700 leading-relaxed">
              Bookings made for peak travel dates (e.g., Diwali, Christmas, New Year, long national weekends) or specific regional festivals are **100% non-refundable** once confirmed. Our hotel and transport partners require advance non-refundable tokens to hold seats during these peak durations.
            </p>
          </div>
        </section>

        {/* Transport rules */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Train & Flight Ticket Bookings
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Please note that **train reservations (IRCTC)** and **flight bookings** managed as part of your tour are subject to the direct cancellation policy of the respective carrier (IRCTC / airlines). 
          </p>
          <p className="text-sm text-gray-600 leading-relaxed">
            When you request cancellation, we process the train/flight cancellation immediately. Any refund returned by the carrier (minus standard convenience taxes and IRCTC cancellation penalties) will be added to your tour refund package.
          </p>
        </section>

        {/* Modifications */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Tour Modifications & Postponements
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            If you wish to postpone your tour or transfer it to another participant:
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-600 space-y-2">
            <li>Requests must be placed at least **14 days** prior to departure.</li>
            <li>Postponement charges apply based on hotel re-booking availability and rate changes.</li>
            <li>Train reservations cannot be transferred to another individual per Indian Railways policy; tickets must be canceled and rebooked.</li>
          </ul>
        </section>

        {/* Processing timeline */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Refund Processing Timeline
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed font-medium">
            Once approved, all refunds are initiated directly to the bank account or UPI handle used during booking. The refund will reflect in your account within **5 to 7 working days** (excluding weekends and banking holidays).
          </p>
        </section>
      </div>
    </InfoPageLayout>
  );
}
