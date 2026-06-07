import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon, Location01Icon } from "@hugeicons/core-free-icons";

const exploreLinks = [
  { label: "Packages", href: "/#packages" },
  { label: "Why Us", href: "/#why-us" },
  { label: "Reviews", href: "/#reviews" },
  { label: "Contact", href: "/#contact" },
];

const companyLinks = [
  { label: "About Us", href: "/about-us" },
  { label: "Join Our Team", href: "/join-our-team" },
  { label: "Contact Us", href: "/contact-us" },
  { label: "Support", href: "/support" },
];

const policyLinks = [
  { label: "Cancellation Policy", href: "/cancellation-policy" },
  { label: "Environment Policy", href: "/environment-policy" },
  { label: "Copyright Policy", href: "/copyright-policy" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

export function Footer() {
  return (
    <footer className="relative bg-gray-950 text-gray-300 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: `url('/images/footer-bg.png')` }}
      />
      {/* Dark overlay for contrast and text legibility */}
      <div className="absolute inset-0 z-0 bg-gray-950/70" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-10 grid-cols-2 sm:grid-cols-2 md:grid-cols-4">
          {/* Brand & Get In Touch */}
          <div className="space-y-6 col-span-2 sm:col-span-1 md:col-span-1">
            <div>
              <Link href="/" className="inline-block mb-4">
                <img
                  src="/logo.png"
                  alt="Hangover Destinations Logo"
                  className="h-12 w-auto object-contain"
                />
              </Link>
              <p className="text-xs leading-relaxed text-gray-400">
                Handcrafted travel experiences — from train tickets to tour
                guides, we handle everything so you can focus on making memories.
              </p>
            </div>

            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="flex items-center gap-2">
                <img
                  src="/images/whatsapp-icon.png"
                  alt="WhatsApp"
                  className="h-3.5 w-3.5 object-contain opacity-80"
                />
                <a
                  href="https://wa.me/919490672887"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  +91 9490672887
                </a>
              </li>
              <li className="flex items-center gap-2">
                <HugeiconsIcon icon={Mail01Icon} size={14} className="text-gray-500" />
                <a href="mailto:hangoverdestinations@gmail.com" className="hover:text-white transition-colors">
                  hangoverdestinations@gmail.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <HugeiconsIcon icon={Location01Icon} size={14} className="text-gray-500" />
                <span>India</span>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Explore
            </h4>
            <ul className="space-y-2">
              {exploreLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs hover:text-white transition-colors text-gray-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Company
            </h4>
            <ul className="space-y-2">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs hover:text-white transition-colors text-gray-400"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Policies */}
          <div className="col-span-2 sm:col-span-1 md:col-span-1">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white mb-4" style={{ fontFamily: "var(--font-heading)" }}>
              Policies
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 sm:flex sm:flex-col sm:space-y-2 sm:gap-0">
              {policyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-xs hover:text-white transition-colors text-gray-400 block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-gray-900 pt-8 text-center text-xs text-gray-650">
          © {new Date().getFullYear()} Hangover Destinations. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
