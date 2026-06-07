import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import { LockIcon, LicenseIcon, Share01Icon } from "@hugeicons/core-free-icons";

export const metadata = {
  title: "Copyright Policy",
  description: "Learn about Hangover Destinations' intellectual property protection guidelines and content usage permissions.",
};

const guidelines = [
  {
    title: "Brand Ownership",
    description: "The name 'Hangover Destinations', our logo mark, custom color schemes, brochures, and page graphics are the exclusive intellectual property of the company.",
    icon: LockIcon,
  },
  {
    title: "Itinerary Copy",
    description: "Our tour package itineraries, sightseeing structures, and coordinate details are handcrafted. Copying them verbatim for commercial purposes is strictly prohibited.",
    icon: LicenseIcon,
  },
  {
    title: "Permitted Sharing",
    description: "You are welcome to share our package links, custom maps, and public screenshots for personal planning, blogs, or reviews, provided you include a source link.",
    icon: Share01Icon,
  },
];

export default function CopyrightPolicyPage() {
  return (
    <InfoPageLayout
      title="Copyright Policy"
      description="Protecting the handcrafted creativity behind our packages. Learn about our content usage, media rights, and guidelines."
    >
      <div className="space-y-12 max-w-4xl">
        {/* Intro */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Intellectual Property Rights
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            All materials published on this website—including text copy, tour descriptions, hotel packages, photography, graphics, logos, icons, downloadable brochures, and code scripts—are protected by copyright laws in India and international treaty provisions.
          </p>
        </section>

        {/* Guidelines Grid */}
        <section className="grid gap-6 md:grid-cols-3">
          {guidelines.map((guideline, idx) => (
            <div
              key={idx}
              className="bg-white/40 border border-white/60 p-6 rounded-3xl space-y-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-3 bg-accent/10 border border-accent/20 rounded-xl text-accent w-fit">
                <HugeiconsIcon icon={guideline.icon} size={20} />
              </div>
              <h3 className="font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                {guideline.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                {guideline.description}
              </p>
            </div>
          ))}
        </section>

        {/* Media usage */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Media & Photography Use
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Most photographs used on our tour details and gallery cards are captured directly by our coordinators and travelers. 
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-650 space-y-2">
            <li><strong>Commercial Use:</strong> Under no circumstances may travel agencies, aggregators, or blog directories re-upload our photos for their own sales catalogs.</li>
            <li><strong>Personal Use:</strong> Travelers may re-post photos on personal social accounts, but tagging or crediting **@hangoverdestinations** is appreciated!</li>
          </ul>
        </section>

        {/* Infringement contact */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            Reporting Infringements
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed font-medium">
            If you believe any content on our website violates your copyright, please notify us immediately at **hangoverdestinations@gmail.com** with details of the protected work and the link of the alleged infringement. We resolve verified reports within 48 hours.
          </p>
        </section>
      </div>
    </InfoPageLayout>
  );
}
