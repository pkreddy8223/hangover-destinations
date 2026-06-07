import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  PineTreeIcon,
  GlobalIcon,
  RecycleIcon,
  UserCheck01Icon
} from "@hugeicons/core-free-icons";

export const metadata = {
  title: "Environment Policy",
  description: "Learn about Hangover Destinations' environmental commitment to sustainable, plastic-free, and responsible travel.",
};

const pillars = [
  {
    title: "Leave No Trace (LNT)",
    description: "Whether camping on the Harishchandragad peak or walking the beaches of Gokarna, we enforce strict waste collection protocols. What we carry in, we carry out.",
    icon: PineTreeIcon,
  },
  {
    title: "Plastic Reduction",
    description: "We discourage single-use plastic bottles on our group trips. We advise travelers to carry reusable thermoses and provide clean, filtered bulk refill stations.",
    icon: RecycleIcon,
  },
  {
    title: "Support Local Livelihoods",
    description: "We coordinate exclusively with local homestays, village cooks, and certified local guides, ensuring that tourism directly supports the native economy.",
    icon: UserCheck01Icon,
  },
  {
    title: "Respect Wildlife & Habitats",
    description: "We maintain safe viewing distances, strictly prohibit feeding wild animals, and schedule treks along pre-established routes to minimize soil erosion.",
    icon: GlobalIcon,
  },
];

export default function EnvironmentPolicyPage() {
  return (
    <InfoPageLayout
      title="Environment Policy"
      description="We believe in protecting the beauty we explore. Discover how Hangover Destinations practices green tourism to ensure pristine peaks, clean coastlines, and thriving local cultures."
    >
      <div className="space-y-16 max-w-4xl">
        {/* Intro */}
        <section className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Our Ecological Mission
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              As travel planners, we witness first-hand the impact of human footprints on natural ecosystems. If left unchecked, littering, plastic accumulation, and soil damage can permanently alter beautiful destinations like the Western Ghats and Himalayan valleys.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed font-semibold text-accent">
              Our Environment Policy is not just a document; it's a code of conduct followed by our team, guides, drivers, and travelers on every adventure.
            </p>
          </div>
          <div className="bg-emerald-50/50 border border-emerald-100 p-8 rounded-3xl space-y-4 text-center">
            <div className="p-4 bg-emerald-100 text-emerald-600 rounded-2xl w-fit mx-auto">
              <HugeiconsIcon icon={PineTreeIcon} size={28} />
            </div>
            <h3 className="font-bold text-emerald-950" style={{ fontFamily: "var(--font-heading)" }}>
              The Green Traveler Promise
            </h3>
            <p className="text-xs text-emerald-800 leading-relaxed max-w-xs mx-auto">
              "To preserve the wild, protect the waters, respect local traditions, and leave every campsite cleaner than we found it."
            </p>
          </div>
        </section>

        {/* Pillars Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Sustainable Tourism Pillars
            </h2>
            <p className="text-gray-500 text-xs">
              How we translate green concepts into actual operations on our routes.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white/40 border border-white/60 p-6 rounded-3xl space-y-3 shadow-sm hover:shadow-md hover:bg-white/70 transition-all duration-300"
              >
                <div className="p-3 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-xl w-fit">
                  <HugeiconsIcon icon={pillar.icon} size={20} />
                </div>
                <h3 className="font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                  {pillar.title}
                </h3>
                <p className="text-xs text-gray-650 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Actionable Rules */}
        <section className="space-y-4">
          <h2 className="text-2xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
            What We Ask of Our Travelers
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            Before setting off on any of our packages (Gokarna, Dandeli, Manali, or Harishchandragad), we ask you to prepare the following:
          </p>
          <ul className="list-disc pl-5 text-sm text-gray-600 space-y-3">
            <li>
              <strong>Reusable Gear:</strong> Carry water flasks and avoid buying single-use 500ml water bottles.
            </li>
            <li>
              <strong>Zero Littering:</strong> Do not throw wrapper foils, tissue papers, or organic waste along the trails. Keep a waste pocket/pouch in your backpack.
            </li>
            <li>
              <strong>Noise Pollution:</strong> Refrain from playing loud music on portable speakers in wildlife reserves or silent forest campsites. Enjoy the natural soundscapes.
            </li>
            <li>
              <strong>Support Local:</strong> Choose handcrafts and local fruits instead of packaged multi-national snacks. This keeps the economic footprint local and green.
            </li>
          </ul>
        </section>
      </div>
    </InfoPageLayout>
  );
}
