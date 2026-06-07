import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPackageBySlug, packages } from "@/lib/packages";
import { PackageDetailClient } from "@/components/PackageDetailClient";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) return {};

  return {
    title: `${pkg.title} — ${pkg.subtitle}`,
    description: pkg.shortDescription,
    openGraph: {
      title: `${pkg.title} | Hangover Destinations`,
      description: pkg.shortDescription,
      images: [pkg.heroImage],
    },
  };
}

export default async function PackageDetailPage({ params }: Props) {
  const { slug } = await params;
  const pkg = getPackageBySlug(slug);
  if (!pkg) notFound();

  return <PackageDetailClient pkg={pkg} />;
}
