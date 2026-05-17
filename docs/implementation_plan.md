# World Gifts - Trip Planner Website Plan

Building an industry-leading, inspiring travel platform for the temporary brand "World Gifts". The goal is to set a new standard in travel website design—so good that others will use it as inspiration.

## The Vision & Brand
- **Temporary Brand Name:** World Gifts *(placeholder — real brand name to be decided later; site will use a text-based wordmark until then)*
- **Vibe & Colors:** A mix of all vibes, using a "pleasant and holiday-friendly" color palette (e.g., warm sunset oranges, calming ocean teals, and soft sandy neutrals) that appeals to a broad demographic.
- **Target Audience:** Everyone from young couples and solo travelers to families and elderly enthusiasts.
- **Language:** English only.
- **The Core Package:** Our debut experimental package covers **Gokarna, Dandeli, and Murudeshwar**. It includes train tickets, hotels, local transport (tempo or cars etc, but we dont mention any details about the vechile we just say vechile), a guide, and flexible meal options.
- **Package Price:** To be decided — use a prominent placeholder (e.g., "₹ Coming Soon" or "Price TBD") until confirmed.

## Technology Stack
- **Framework:** Next.js (App Router). Provides best-in-class SEO out-of-the-box. *Familiar to anyone with React + Express experience — just adds routing and server-side rendering on top of React.*
- **Styling:** Tailwind CSS for rapid, responsive UI development.
- **Typography:** **Space Grotesk** as the primary font (for headings and brand elements), paired with a clean secondary sans-serif (e.g., **Inter** or **Outfit**) for highly readable body copy.
- **Animations:** Framer Motion for premium, smooth transitions and micro-interactions.
- **Icons & Graphics:** Lucide React and Storyset illustrations (if needed).
- **Hosting:** Cloudflare Pages (confirmed). Future: Cloudflare Workers/D1 for data storage.
- **Domain:** TBD — no domain acquired yet.
- **SEO & Responsiveness:** Built Mobile-First with Next.js Metadata API for high search engine ranking.

## Dynamic Color Theming (Package Specific)
To create an immersive experience, the color palette will dynamically adapt using **category-related gradients** when a user views a specific package. Rather than flat solid colors, we will use smooth, premium CSS gradients to give the site a modern, high-end look:
- **Global / Unknown Categories:** Generic "World Gifts" brand gradient (e.g., warm sunset orange fading into calming sandy neutral).
- **Beaches:** Ocean blue fading into a soft tropical aqua or sandy yellow.
- **Forest:** Deep lush green blending into a soft earthy brown or misty morning green.
- **Temples:** Sacred saffron/orange transitioning into a soft deep red or temple stone gray.
- **Snow Areas:** Crisp white fading into a cool icy blue or silver.
- **Cities:** Modern sleek black or slate gray fading into a vibrant neon accent (like electric blue or purple).
- **Desert Areas:** Warm terracotta blending into a golden sunset red.

**Handling Multi-Category Packages:**
For packages that encompass multiple categories (e.g., Gokarna-Dandeli-Murudeshwar which is Beach + Forest + Temple):
- **Proposed Solution 1 (Primary Dominance):** We assign a "Primary Category" to the package that dictates the main theme for the entire page. 
- **Proposed Solution 2 (Scroll-Triggered Transitions - Recommended):** As the user scrolls down the itinerary, the color palette smoothly cross-fades from one category theme to the next based on the location for that day (e.g., scrolling from the Gokarna section to the Dandeli section changes the UI colors from Beach to Forest).
- **Implementation Mechanism:** We will use Tailwind CSS paired with CSS Variables (e.g., `var(--primary-color)`). When a page or section changes, we update the variables on the container, and native CSS transitions will handle the smooth, buttery cross-fading automatically.

## Website Structure & Features

1. **Hero Section (The Hook)**
   - A captivating, holiday-friendly welcome screen with a dynamic headline.
   - A clear Call to Action (CTA) pointing to the initial package.

2. **Packages Page / Section (Multi-package ready)**
   - Architecture supports multiple packages (grid/card layout).
   - Only the debut package is active/visible; future slots shown as "Coming Soon" cards.
   - **Debut Package: The Coastal & Forest Escape (Gokarna - Dandeli - Murudeshwar)**
     - Itinerary: Meaningful dummy day-by-day breakdown (real itinerary to be provided later).
     - Inclusions display: Train, Hotel, Local Transport (Tempo), Guide, Flexible Meals.
     - Price display: Prominent placeholder until final price is set.
     - Image gallery: 7 images already available in `images/Gokarna-Dandeli-Murudeshwar/` (beach-1.jpg, gokarna-1.jpg, gokarna-2.jpg, murudeshwar-1.jpg through murudeshwar-4.jpg).

3. **Why Choose Us (The "Secret Sauce" Sandbox)**
   - Beautifully animated section with AI-drafted compelling points based on:
     - End-to-end trip management (train + hotel + transport + guide all handled)
     - Personal guide on every trip
     - Flexible meal options
     - Stress-free group & family travel
     - Transparent, all-inclusive pricing

4. **Reviews / Testimonials (Future-proofed)**
   - Placeholder testimonial cards with dummy quotes and traveler names.
   - Clearly structured so real reviews can be swapped in later.

5. **Booking & Contact (The Conversion Zone)**
   - Simple contact form: Name, Email, Message fields + Submit button.
   - **WhatsApp floating button** linking to `+91 7013134103` for instant chat.
   - No real-time availability or booking engine — inquiry-based only.

## Open Items (To Confirm Later)
- [ ] Real brand name (replacing "World Gifts")
- [ ] Final package price for Gokarna-Dandeli-Murudeshwar
- [ ] Real day-by-day itinerary
- [ ] Domain name
- [ ] Real customer testimonials (optional but nice to have)
- [ ] Additional package details (for future "Coming Soon" cards)
- [ ] Confirm how to handle Multi-Category package colors (Primary Dominance vs Scroll-Triggered).

## Build Plan

### 1. Project Initialization
- Scaffold Next.js project with App Router (`npx create-next-app@latest`).
- Configure Tailwind CSS, Framer Motion, and Lucide React.
- Set up folder structure: `app/`, `components/`, `public/images/`.
- **Set up CSS Variable theming system for Dynamic Colors.**

### 2. Core Components
- **`Navbar`** — Text wordmark (World Gifts placeholder), navigation links.
- **`HeroSection`** — Full-viewport, animated headline + CTA button.
- **`PackagesSection`** — Multi-package grid; one active card + "Coming Soon" placeholders.
- **`PackageDetail`** (within active card or separate page) — Gallery (7 existing images), itinerary, inclusions, price placeholder. **Includes dynamic theme wrapper.**
- **`WhyChooseUs`** — Animated cards with 5 drafted selling points.
- **`Testimonials`** — 3–4 placeholder review cards.
- **`ContactSection`** — Simple form (name, email, message) + WhatsApp CTA (+91 7013134103).
- **`WhatsAppFAB`** — Floating action button, always visible.
- **`Footer`** — Brand name, quick links, WhatsApp link.

### 3. Assets
- Copy images from `images/Gokarna-Dandeli-Murudeshwar/` into `public/images/`.
- Optimize with Next.js `<Image>` component.

### 4. SEO & Polish
- Add `metadata` exports to all pages (title, description, OG tags).
- Mobile-first responsive check across breakpoints.
- Framer Motion scroll-reveal on all major sections.

### 5. Deployment
- Deploy to Cloudflare Pages via Git integration.
- Configure Next.js build output for Cloudflare (`@cloudflare/next-on-pages`).
