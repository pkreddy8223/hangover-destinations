"use client";

import React, { useState } from "react";
import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Briefcase01Icon,
  Airplane01Icon,
  CheckmarkCircle02Icon,
  Navigation03Icon,
  ArrowRight01Icon
} from "@hugeicons/core-free-icons";

const perks = [
  {
    title: "Travel Incentives",
    description: "Paid workations and the opportunity to review new resort stays and destinations first-hand.",
    icon: Airplane01Icon,
  },
  {
    title: "Growth & Autonomy",
    description: "Own your projects and itineraries. We value builder mindsets and prompt execution.",
    icon: Navigation03Icon,
  },
  {
    title: "Flexible Environment",
    description: "Hybrid and remote-friendly operations. We evaluate by results, not clock-in hours.",
    icon: Briefcase01Icon,
  },
];

const jobs = [
  {
    title: "Travel Consultant & Planner",
    type: "Full-Time / Hybrid",
    location: "India (Remote/Office)",
    description: "Engage with travel clients, understand their interests, customize itinerary configurations, and recommend the best train/hotel options.",
    requirements: ["1+ years in travel sales or coordination", "Strong communication and planning skills", "Passionate about travel trends in India"],
  },
  {
    title: "Tour Operations Coordinator",
    type: "Full-Time / Hybrid",
    location: "India (Office)",
    description: "Manage relationships with partner hotels, coordinate local vehicle operators, book train tickets, and ensure real-time coordination on tour execution.",
    requirements: ["Excellent organization and scheduling habits", "Quick conflict resolution", "Comfortable with high-pressure operations"],
  },
  {
    title: "Social Media & Content Specialist",
    type: "Part-Time / Contract",
    location: "India (Remote + On-Trip)",
    description: "Travel to destination tours, record high-quality reels, edit video content, manage Instagram/WhatsApp updates, and write compelling trip descriptions.",
    requirements: ["Expert video-editing (CapCut/Premiere)", "High design aesthetic sense", "Willingness to travel on short notice"],
  },
];

export default function JoinOurTeamPage() {
  const [activeJob, setActiveJob] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "planning",
    portfolio: "",
    note: "",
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
        department: "planning",
        portfolio: "",
        note: "",
      });
    }, 1200);
  };

  return (
    <InfoPageLayout
      title="Join Our Team"
      description="Help us redefine how people travel. Work alongside travel enthusiasts to craft incredible, stress-free travel stories."
    >
      <div className="space-y-16">
        {/* Perks Section */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Why Work at Hangover Destinations?
            </h2>
            <p className="text-gray-500 text-sm">
              We empower team members to explore, build, and deliver quality travel services.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {perks.map((perk, i) => (
              <div
                key={i}
                className="bg-white/40 border border-white/60 p-6 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="p-3 bg-accent/10 border border-accent/20 rounded-2xl w-fit text-accent">
                  <HugeiconsIcon icon={perk.icon} size={24} />
                </div>
                <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "var(--font-heading)" }}>
                  {perk.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Jobs Grid & Form */}
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Job Openings */}
          <section className="lg:col-span-7 space-y-6">
            <h2 className="text-2xl font-bold text-foreground mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Open Positions
            </h2>
            <div className="space-y-4">
              {jobs.map((job, idx) => (
                <div
                  key={idx}
                  className="bg-white/60 border border-white/80 rounded-3xl overflow-hidden transition-all duration-300 shadow-sm"
                >
                  <button
                    onClick={() => setActiveJob(activeJob === idx ? null : idx)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4 hover:bg-white/45"
                  >
                    <div>
                      <h3 className="font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                        {job.title}
                      </h3>
                      <div className="flex gap-3 text-xs text-gray-500 mt-1 font-medium">
                        <span>{job.type}</span>
                        <span>•</span>
                        <span>{job.location}</span>
                      </div>
                    </div>
                    <div
                      className={`p-2 bg-gray-100 rounded-full transition-transform ${
                        activeJob === idx ? "rotate-90 text-accent" : "text-gray-400"
                      }`}
                    >
                      <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                    </div>
                  </button>
                  {activeJob === idx && (
                    <div className="px-6 pb-6 pt-2 border-t border-gray-100 bg-white/20 space-y-4">
                      <p className="text-sm text-gray-600 leading-relaxed">{job.description}</p>
                      <div className="space-y-2">
                        <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-500">Requirements:</h4>
                        <ul className="space-y-1">
                          {job.requirements.map((req, rIdx) => (
                            <li key={rIdx} className="text-sm text-gray-600 flex items-start gap-2">
                              <span className="text-accent mt-1">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Application Form */}
          <section className="lg:col-span-5">
            <div className="bg-white/80 border border-white/90 rounded-3xl p-8 shadow-md relative overflow-hidden">
              <div className="absolute top-0 left-0 w-2 h-full bg-accent" />
              <h2 className="text-2xl font-bold text-foreground mb-2" style={{ fontFamily: "var(--font-heading)" }}>
                Quick Apply
              </h2>
              <p className="text-xs text-gray-500 mb-6">
                Tell us about yourself and we will contact you within 48 hours.
              </p>

              {status === "success" ? (
                <div className="py-12 text-center space-y-4">
                  <div className="inline-flex p-4 bg-emerald-50 text-emerald-500 rounded-full border border-emerald-100">
                    <HugeiconsIcon icon={CheckmarkCircle02Icon} size={36} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                    Application Submitted!
                  </h3>
                  <p className="text-sm text-gray-600 max-w-xs mx-auto">
                    Thanks for applying. Our recruiting team will review your profile and reach out shortly.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="text-xs font-bold text-accent hover:underline mt-4"
                  >
                    Apply for another role
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div className="grid gap-4 grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Email</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Phone</label>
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
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Department</label>
                    <select
                      value={formData.department}
                      onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    >
                      <option value="planning">Travel Planning</option>
                      <option value="operations">Tour Operations</option>
                      <option value="marketing">Marketing & Design</option>
                      <option value="support">Customer Support</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Resume / Portfolio URL</label>
                    <input
                      type="url"
                      required
                      placeholder="https://drive.google.com/..."
                      value={formData.portfolio}
                      onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 uppercase mb-1">Why do you want to join?</label>
                    <textarea
                      rows={3}
                      placeholder="Brief note about your passion for travel..."
                      value={formData.note}
                      onChange={(e) => setFormData({ ...formData, note: e.target.value })}
                      className="w-full bg-white/50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-accent resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full rounded-xl bg-accent py-3 text-sm font-semibold text-white transition-all hover:opacity-95 disabled:opacity-50"
                  >
                    {status === "submitting" ? "Sending..." : "Submit Application"}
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
