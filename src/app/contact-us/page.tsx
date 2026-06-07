"use client";

import React, { useState } from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  Location01Icon,
  CheckmarkCircle02Icon,
  SentIcon
} from "@hugeicons/core-free-icons";

const contactDetails = [
  {
    title: "Chat on WhatsApp",
    value: "+91 9490672887",
    sub: "Instant tour customization & replies",
    icon: "/images/whatsapp-icon.png",
    href: "https://wa.me/919490672887?text=Hi%20Hangover%20Destinations%2C%20I'd%20like%20to%20inquire%20about%20a%20trip!",
    isImage: true,
  },
  {
    title: "Email Support",
    value: "hangoverdestinations@gmail.com",
    sub: "B2B and package cooperation enquiries",
    icon: Mail01Icon,
    href: "mailto:hangoverdestinations@gmail.com",
    isImage: false,
  },
  {
    title: "Our Location",
    value: "Hyderabad, India",
    sub: "Serving travelers nationwide",
    icon: Location01Icon,
    href: "https://maps.google.com",
    isImage: false,
  },
];

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    destination: "gokarna",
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
        email: "",
        phone: "",
        destination: "gokarna",
        message: "",
      });
    }, 1200);
  };

  return (
    <InfoPageLayout
      title="Contact Us"
      description="Planning a trip or need active coordination help? Reach out to our travel desks using the forms or direct links below."
    >
      <div className="space-y-16">
        {/* Contact Info Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {contactDetails.map((detail, idx) => (
            <a
              key={idx}
              href={detail.href}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/40 border border-white/60 p-6 rounded-3xl flex flex-col items-center text-center shadow-sm hover:shadow-md hover:bg-white/75 transition-all duration-300 group"
            >
              <div className="p-4 bg-accent/10 border border-accent/20 rounded-2xl text-accent mb-4 group-hover:scale-110 transition-transform">
                {detail.isImage ? (
                  <img
                    src={detail.icon as string}
                    alt={detail.title}
                    className="h-6 w-6 object-contain"
                  />
                ) : (
                  <HugeiconsIcon icon={detail.icon as any} size={24} />
                )}
              </div>
              <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "var(--font-heading)" }}>
                {detail.title}
              </h3>
              <p className="text-sm font-semibold text-accent mt-1 break-all">{detail.value}</p>
              <p className="text-xs text-gray-500 mt-2">{detail.sub}</p>
            </a>
          ))}
        </div>

        {/* Form & Map section */}
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white/80 border border-white/95 rounded-3xl p-8 shadow-md relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-accent" />
            <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
              Send Us a Message
            </h2>
            <p className="text-xs text-gray-500 mb-6">
              Fill in your travel preferences and we will prepare a customized quote for you.
            </p>

            {status === "success" ? (
              <div className="py-12 text-center space-y-4">
                <div className="inline-flex p-4 bg-emerald-50 text-emerald-500 rounded-full border border-emerald-100">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={36} />
                </div>
                <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  Message Sent Successfully!
                </h3>
                <p className="text-sm text-gray-600 max-w-xs mx-auto">
                  Thank you for reaching out. A travel consultant will contact you via WhatsApp/Email shortly.
                </p>
                <button
                  onClick={() => setStatus("idle")}
                  className="text-xs font-bold text-accent hover:underline mt-4"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Jane Doe"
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
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="jane@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Preferred Destination</label>
                    <select
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    >
                      <option value="gokarna">Gokarna & Murudeshwar Escape</option>
                      <option value="dandeli">Dandeli Adventure Package</option>
                      <option value="manali">Manali-Kasol-Shimla Retreat</option>
                      <option value="trek">Harishchandragad-Kedareshwar Trek</option>
                      <option value="other">Other Customizable Tour</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Tell us about your requirements</label>
                  <textarea
                    rows={4}
                    required
                    placeholder="E.g., Number of travelers, travel dates, train preferences, and budget limits..."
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
                  {status === "submitting" ? "Sending inquiry..." : "Send Travel Inquiry"}
                </button>
              </form>
            )}
          </div>

          {/* Useful Tips Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white/40 border border-white/60 rounded-3xl p-8 space-y-6 shadow-sm">
              <h3 className="font-bold text-foreground text-xl" style={{ fontFamily: "var(--font-heading)" }}>
                Booking Information
              </h3>
              <ul className="space-y-4 text-sm text-gray-600 leading-relaxed">
                <li className="flex gap-2.5 items-start">
                  <span className="text-accent mt-1">✔</span>
                  <span><strong>Instant Confirmation:</strong> Reach out on WhatsApp for immediate custom pricing and booking links.</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-accent mt-1">✔</span>
                  <span><strong>Flexible Inclusions:</strong> Train reservations can be customized (Sleeper class, 3AC, 2AC).</span>
                </li>
                <li className="flex gap-2.5 items-start">
                  <span className="text-accent mt-1">✔</span>
                  <span><strong>On-Trip Support:</strong> A dedicated tour coordinator is assigned to every traveler group.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-3xl overflow-hidden shadow-md border border-gray-200 h-64 relative bg-[#0A3D62] text-white flex flex-col justify-end p-6">
              <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: `url('/images/footer-bg.png')` }} />
              <div className="relative z-10 space-y-2">
                <h4 className="text-lg font-bold" style={{ fontFamily: "var(--font-heading)" }}>Need Emergency Support?</h4>
                <p className="text-xs text-gray-300">If you are currently on an active tour and require help, click the button below to reach our Support Desk immediately.</p>
                <a
                  href="tel:+919490672887"
                  className="inline-block text-xs font-semibold uppercase tracking-wider text-accent bg-white rounded-full px-4 py-2 mt-2 hover:scale-105 transition-transform"
                >
                  Call +91 9490672887
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </InfoPageLayout>
  );
}
