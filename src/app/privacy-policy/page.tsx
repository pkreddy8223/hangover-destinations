import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import { Shield01Icon, HelpCircleIcon, EyeIcon } from "@hugeicons/core-free-icons";

export const metadata = {
  title: "Privacy Policy",
  description: "Learn about how Hangover Destinations collects, handles, and protects your personal travel details.",
};

const principles = [
  {
    title: "Minimal Data",
    description: "We collect only what is necessary: name, contact number, and email. ID details are collected only when required for railway/trek permits.",
    icon: Shield01Icon,
  },
  {
    title: "Zero Selling",
    description: "We do not sell, rent, or trade your personal information to third-party ad networks or marketing aggregators.",
    icon: EyeIcon,
  },
  {
    title: "Operational Sharing",
    description: "Your details are shared only with partner hotels and transport providers directly executing your tour itinerary.",
    icon: HelpCircleIcon,
  },
];

export default function PrivacyPolicyPage() {
  return (
    <InfoPageLayout
      title="Privacy Policy"
      description="We respect your privacy. Read our policy to understand how your personal data is collected, protected, and used for booking coordination."
    >
      <div className="space-y-12 max-w-4xl">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Information Collection & Consent
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            When you inquire about a package, register for a tour, or communicate with a travel consultant via WhatsApp or our web forms, you provide us with personal information. This Privacy Policy details how we handle this data to deliver a secure, enjoyable travel experience.
          </p>
        </section>

        {/* Principles Grid */}
        <section className="grid gap-6 md:grid-cols-3">
          {principles.map((pr, idx) => (
            <div
              key={idx}
              className="bg-white/40 border border-white/60 p-6 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-xl text-accent w-fit">
                <HugeiconsIcon icon={pr.icon} size={20} />
              </div>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                {pr.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {pr.description}
              </p>
            </div>
          ))}
        </section>

        {/* Detail text */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            What Information We Collect
          </h2>
          <ul className="list-disc pl-5 text-sm text-gray-650 space-y-3">
            <li>
              <strong>Identity Details:</strong> Full name, age, and gender of all travelers, which are required by hotels and railway reservation portals.
            </li>
            <li>
              <strong>Contact Details:</strong> WhatsApp phone number and email address, used to share invoices, ticket attachments, and coordinate real-time tour assemblies.
            </li>
            <li>
              <strong>Government IDs:</strong> Aadhar cards or passports are collected exclusively when booking train tickets or obtaining restricted forestry permit clearances (e.g. for specific treks).
            </li>
          </ul>
        </section>

        {/* How we use it */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            How We Use Your Data
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Your data is used solely to:
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-650 space-y-2">
            <li>Secure your train berths and reserve resort accommodation.</li>
            <li>Coordinate transport pick-ups and guide scheduling.</li>
            <li>Send you transaction receipts and booking confirmations.</li>
            <li>Respond to support queries and active trip emergencies.</li>
          </ul>
        </section>

        {/* Data security */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Data Retention & Safety
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            We store registration lists and ID copies in password-protected, encrypted local storage directories. All ID files and sensitive travel lists are automatically archived and purged from our active coordination portals within **30 days** after the tour completes.
          </p>
        </section>

        {/* Contact details */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Requesting Data Removal
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed font-medium">
            You retain full rights to your data. If you wish to modify or request complete deletion of your records from our systems, simply contact us at **hangoverdestinations@gmail.com** and we will execute the removal immediately.
          </p>
        </section>
      </div>
    </InfoPageLayout>
  );
}
