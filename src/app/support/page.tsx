"use client";

import React, { useState } from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CheckmarkCircle02Icon,
  HelpCircleIcon,
  SentIcon,
  ChevronDownIcon
} from "@hugeicons/core-free-icons";

const faqs = [
  {
    question: "How do I book a trip package?",
    answer: "Browse our active packages on the home screen. Once you find a package that interests you, click 'Inquire on WhatsApp' or fill out the contact form. A booking coordinator will double-check train seat availability, confirm local resort bookings, and send you the custom registration details.",
  },
  {
    question: "Is transport/train booking included in the packages?",
    answer: "Yes! All package prices include general accommodations, local guide fees, internal sightseeing vehicles, and standard train bookings. If you require AC class upgrades (3AC/2AC) or direct flights, we will adjust the package pricing and secure the tickets on your behalf.",
  },
  {
    question: "What is your refund processing timeline?",
    answer: "If you cancel a trip, the refund amount is calculated based on our cancellation policy slabs. Once approved, the refund will be credited to your original payment method (Bank account/UPI) within 5 to 7 working days.",
  },
  {
    question: "Can we modify a tour after booking it?",
    answer: "Yes, you can request modifications to hotel categories, pick-up points, or add extra itinerary days. Please inform your assigned travel consultant at least 7 days before the departure date so we can confirm vehicle and hotel availability.",
  },
];

export default function SupportPage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    category: "booking",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setTimeout(() => {
      setStatus("success");
      setFormData({
        name: "",
        phone: "",
        category: "booking",
        message: "",
      });
    }, 1200);
  };

  return (
    <InfoPageLayout
      title="Support Center"
      description="Have questions about booking procedures, guidelines, or active trips? Browse our FAQs or raise a quick support ticket."
    >
      <div className="space-y-16">
        {/* Help Grid */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* FAQs Accordion */}
          <section className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="bg-white/60 border border-white/80 rounded-3xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-white/45"
                  >
                    <span className="font-bold text-foreground text-sm md:text-base" style={{ fontFamily: "var(--font-heading)" }}>
                      {faq.question}
                    </span>
                    <div
                      className={`p-2 bg-gray-100 rounded-full transition-transform ${
                        activeFaq === idx ? "rotate-180 text-accent" : "text-gray-400"
                      }`}
                    >
                      <HugeiconsIcon icon={ChevronDownIcon} size={16} />
                    </div>
                  </button>
                  {activeFaq === idx && (
                    <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-white/20">
                      <p className="text-sm text-gray-600 leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Ticket Form */}
          <section className="lg:col-span-5">
            <div className="bg-white/80 border border-white/95 rounded-3xl p-8 shadow-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-accent" />
              <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                Submit a Support Ticket
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Fill this form and our support desk will respond in 2-4 hours.
              </p>

              {status === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="inline-flex p-4 bg-emerald-50 text-emerald-500 rounded-full border border-emerald-100">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={36} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                    Ticket Opened Successfully!
                  </h3>
                  <p className="text-sm text-gray-600 max-w-xs mx-auto">
                    We have logged your query. A support executive will contact you shortly on your phone/WhatsApp.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-xs font-bold text-accent hover:underline mt-4"
                  >
                    Open another ticket
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jack Carter"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">WhatsApp Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91..."
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Query Category</label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    >
                      <option value="booking">Booking & Seats Inquiry</option>
                      <option value="payment">Payment & Invoice Confirmation</option>
                      <option value="refund">Cancellation & Refund Status</option>
                      <option value="emergency">On-Tour Active Support</option>
                      <option value="other">General / Business Partnership</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Description of your issue</label>
                    <textarea
                      rows={4}
                      required
                      placeholder="Please add as many details as possible, including itinerary name and departure date if booked..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white transition-all hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-2"
                  >
                    <HugeiconsIcon icon={SentIcon} size={16} />
                    {status === "submitting" ? "Opening ticket..." : "Open Support Ticket"}
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </InfoPageLayout>
  );
}
