import { InfoPageLayout } from "@/components/InfoPageLayout";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Shield01Icon,
  CompassIcon,
  PineTreeIcon,
  GlobeIcon,
  UserGroupIcon,
  BadgeCheckIcon,
  Clock01Icon
} from "@hugeicons/core-free-icons";

export const metadata = {
  title: "About Us",
  description: "Learn more about Hangover Destinations, our mission, values, and our commitment to crafting the most memorable travel experiences.",
};

const values = [
  {
    title: "Trust & Transparency",
    description: "No hidden charges. Clear itineraries, direct inclusions, and honest pricing guidelines.",
    icon: Shield01Icon,
    color: "text-blue-600 bg-blue-50 border-blue-100",
  },
  {
    title: "Handcrafted Journeys",
    description: "Every itinerary is curated by seasoned travelers to show you the best, authentic sights.",
    icon: CompassIcon,
    color: "text-amber-600 bg-amber-50 border-amber-100",
  },
  {
    title: "Safety & Coordination",
    description: "24/7 on-trip assistance, trusted vehicles, experienced guides, and pre-verified safe stays.",
    icon: GlobeIcon,
    color: "text-emerald-600 bg-emerald-50 border-emerald-100",
  },
  {
    title: "Eco-Conscious Travel",
    description: "Promoting 'Leave No Trace' camping, reducing plastic use, and supporting local communities.",
    icon: PineTreeIcon,
    color: "text-green-600 bg-green-50 border-green-100",
  },
];

const stats = [
  { value: "15,000+", label: "Happy Travelers", icon: UserGroupIcon },
  { value: "50+", label: "Exotic Destinations", icon: GlobeIcon },
  { value: "500+", label: "Custom Tours Done", icon: BadgeCheckIcon },
  { value: "24/7", label: "Active Coordination", icon: Clock01Icon },
];

export default function AboutUsPage() {
  return (
    <InfoPageLayout
      title="About Us"
      description="We craft hassle-free, handcrafted travel experiences. From booking train tickets to assigning friendly local guides, we manage the logistics so you can live the adventure."
    >
      <div className="space-y-16">
        {/* Our Story */}
        <section className="grid gap-12 lg:grid-cols-2 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-foreground tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
              The Story of Hangover Destinations
            </h2>
            <p className="text-gray-600 leading-relaxed">
              We started with a simple belief: <strong>travel should be exciting, not exhausting.</strong> Too many travelers spend their dream vacations worrying about train reservation updates, finding clean hotels, or haggling with local transport providers. 
            </p>
            <p className="text-gray-600 leading-relaxed">
              Hangover Destinations was created to solve exactly that. We design comprehensive itineraries where every single detail—train tickets, comfortable accommodation, certified local guides, custom vehicles, and dining advice—is meticulously handled by our experts.
            </p>
            <p className="text-gray-600 leading-relaxed font-medium text-accent">
              Whether you are hiking up the misty peaks of Shimla, exploring the ancient beaches of Gokarna, or seeking absolute thrills in Dandeli, we stand by you at every milestone.
            </p>
          </div>
          <div className="relative h-80 md:h-[400px] rounded-3xl overflow-hidden shadow-lg border border-white/50">
            <img
              src="/images/hero/gokarna-1.jpg"
              alt="Travel Adventure Group"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <span className="text-xs font-semibold uppercase tracking-wider bg-accent px-3 py-1.5 rounded-full">Explore Free</span>
              <p className="text-lg font-bold mt-2">Bespoke itineraries, zero stress.</p>
            </div>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="bg-white/60 backdrop-blur-md rounded-3xl p-8 border border-white/80 shadow-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <div key={i} className="flex flex-col items-center space-y-2">
                <div className="p-3 bg-accent-light rounded-2xl text-accent">
                  <HugeiconsIcon icon={stat.icon} size={24} />
                </div>
                <span className="text-3xl font-extrabold text-foreground tracking-tight" style={{ fontFamily: "var(--font-heading)" }}>
                  {stat.value}
                </span>
                <span className="text-xs font-medium text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Core Values */}
        <section className="space-y-8">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <h2 className="text-3xl font-bold text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
              Our Core Principles
            </h2>
            <p className="text-gray-500 text-sm">
              The foundational values that drive every decision, package, and coordination detail.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {values.map((v, i) => (
              <div
                key={i}
                className="flex gap-4 p-6 bg-white/40 border border-white/60 hover:bg-white/80 hover:shadow-md transition-all duration-300 rounded-3xl"
              >
                <div className={`p-4 rounded-2xl h-fit border ${v.color}`}>
                  <HugeiconsIcon icon={v.icon} size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-foreground text-lg" style={{ fontFamily: "var(--font-heading)" }}>
                    {v.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </InfoPageLayout>
  );
}
