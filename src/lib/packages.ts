import { ThemeName } from "./themes";

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  theme: ThemeName;
  description: string;
  coordinates: Coordinates;
}

export interface PackageData {
  slug: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  duration: string;
  price: string;
  heroImage: string;
  images: string[];
  categories: ThemeName[];
  inclusions: string[];
  itinerary: ItineraryDay[];
  active: boolean;
  coordinates: Coordinates;
}

export const packages: PackageData[] = [
  {
    slug: "coastal-forest-escape",
    title: "Gokarna, Dandeli & Murudeshwar",
    subtitle: "Coastal & Forest Escape",
    shortDescription:
      "Sun-kissed beaches, roaring rapids, and sacred temples — experience Karnataka's finest in one unforgettable journey.",
    duration: "4 Days / 3 Nights",
    price: "₹ Coming Soon",
    heroImage: "/images/packages/coastal-forest-escape/beach-1-v2.jpg",
    images: [
      "/images/packages/coastal-forest-escape/beach-1-v2.jpg",
      "/images/packages/coastal-forest-escape/gokarna-1-v2.jpg",
      "/images/packages/coastal-forest-escape/gokarna-2-v2.jpg",
      "/images/packages/coastal-forest-escape/honnavar-1-v2.jpg",
      "/images/packages/coastal-forest-escape/murudeshwar-1-v2.jpg",
      "/images/packages/coastal-forest-escape/murudeshwar-2-v2.jpg",
      "/images/packages/coastal-forest-escape/murudeshwar-3-v2.jpg",
      "/images/packages/coastal-forest-escape/murudeshwar-4-v2.jpg",
    ],
    categories: ["beach", "forest", "temple"],
    inclusions: [
      "Train Tickets",
      "Hotel Stay",
      "Local Vehicle",
      "Travel Guide",
      "Flexible Meals",
      "No Tolls",
      "Sightseeing",
    ],
    coordinates: { lat: 14.5479, lng: 74.3188 },
    itinerary: [
      {
        day: 1,
        title: "Arrival in Gokarna",
        location: "Gokarna",
        theme: "beach",
        description:
          "Arrive by train and check into your beachside hotel. Spend the afternoon exploring the golden sands of Om Beach. Watch the sun dip below the Arabian Sea as the sky turns shades of orange and purple.",
        coordinates: { lat: 14.5479, lng: 74.3188 },
      },
      {
        day: 2,
        title: "Gokarna to Dandeli",
        location: "Gokarna → Dandeli",
        theme: "forest",
        description:
          "Start the morning with a visit to the ancient Mahabaleshwar Temple. After breakfast, drive through the lush Western Ghats to Dandeli. Check into a riverside resort surrounded by dense forest and the sounds of nature.",
        coordinates: { lat: 15.2437, lng: 74.6174 },
      },
      {
        day: 3,
        title: "Adventure in Dandeli",
        location: "Dandeli",
        theme: "forest",
        description:
          "Kick off the day with white-water rafting on the Kali River. After lunch, take a nature walk through the Dandeli Wildlife Sanctuary — keep an eye out for hornbills and langurs. End the evening with a bonfire by the river.",
        coordinates: { lat: 15.2437, lng: 74.6174 },
      },
      {
        day: 4,
        title: "Murudeshwar & Departure",
        location: "Murudeshwar",
        theme: "temple",
        description:
          "Drive to Murudeshwar and stand in awe before the towering Shiva statue — one of the tallest in the world. Explore the intricate Murudeshwar Temple perched above the sea. Depart with memories that last a lifetime.",
        coordinates: { lat: 14.0943, lng: 74.4849 },
      },
    ],
    active: true,
  },
  {
    slug: "manali-kasol-shimla",
    title: "Manali, Kasol & Shimla",
    subtitle: "Kasol · Manali · Kullu · Shimla",
    shortDescription:
      "Embark on a scenic journey through the snow-clad peaks of the Himalayas. Explore the bohemian vibes of Kasol, visit Manikaran Gurudwara, indulge in rafting and paragliding in Kullu, experience snow points in Manali, and discover the colonial charm of Shimla.",
    duration: "6 Days / 5 Nights",
    price: "₹ 11,500 - ₹ 14,500",
    heroImage: "/images/packages/manali-kasol-shimla/manali-1.png",
    images: [
      "/images/packages/manali-kasol-shimla/manali-1.png",
      "/images/packages/manali-kasol-shimla/manali-2.png",
      "/images/packages/manali-kasol-shimla/manali-3.png",
      "/images/packages/manali-kasol-shimla/manali-4.png",
      "/images/packages/manali-kasol-shimla/manali-5.png",
    ],
    categories: ["forest", "temple"],
    inclusions: [
      "Train Tickets",
      "Hotel Stay",
      "Local Vehicle",
      "Travel Guide",
      "Flexible Meals",
      "No Tolls",
      "Sightseeing",
    ],
    coordinates: { lat: 32.2396, lng: 77.1887 },
    itinerary: [
      {
        day: 1,
        title: "Overnight Journey from Delhi to Manali",
        location: "Delhi → Manali",
        theme: "forest",
        description:
          "Board your comfortable vehicle in the evening from Delhi for an overnight drive to Manali. Watch the landscapes shift from plains to towering mountains as you travel 570 km through beautiful Himalayan routes.",
        coordinates: { lat: 28.6139, lng: 77.2090 },
      },
      {
        day: 2,
        title: "Explore Kasol, Manikaran Sahib & Manali Local",
        location: "Kasol → Manikaran Sahib → Manali",
        theme: "temple",
        description:
          "Arrive in the picturesque town of Kasol. Visit the revered Manikaran Sahib Gurudwara and relax in its natural hot springs. Drive through Parvati Valley to Manali, check in to your hotel, and explore local sights like the Tibetan Monastery, the historic Hidimba Devi Temple, and vibrant Mall Road.",
        coordinates: { lat: 32.0100, lng: 77.3150 },
      },
      {
        day: 3,
        title: "Adventure Activities in Kullu Valley",
        location: "Manali → Kullu Valley",
        theme: "forest",
        description:
          "After breakfast, head to Kullu Valley. Spend an exciting day with paragliding or white-water river rafting on the Beas River, surrounded by soaring snow-capped mountains. Return to Manali in the evening for a cozy dinner.",
        coordinates: { lat: 31.9579, lng: 77.1095 },
      },
      {
        day: 4,
        title: "Chasing Snow at Solang Valley / Snow Point",
        location: "Manali → Snow Point / Solang Valley",
        theme: "forest",
        description:
          "Enjoy breakfast with panoramic mountain views. Drive to Snow Point or Solang Valley to experience the beauty of snow-clad mountains, enjoy snow activities, and capture stunning photos of the Himalayan landscape. Return to Manali for the night.",
        coordinates: { lat: 32.3157, lng: 77.1576 },
      },
      {
        day: 5,
        title: "Scenic Drive from Manali to Shimla",
        location: "Manali → Shimla",
        theme: "forest",
        description:
          "Take a picturesque journey from Manali to Shimla after breakfast. Enjoy winding mountain roads and scenic vistas. Upon arrival in Shimla, check into your accommodation and relax for the evening.",
        coordinates: { lat: 31.1048, lng: 77.1734 },
      },
      {
        day: 6,
        title: "Shimla Sightseeing, Kufri & Departure",
        location: "Shimla → Kufri → Delhi",
        theme: "temple",
        description:
          "Explore Kufri for breathtaking views of the Shimla hills. Enjoy a horse ride and visit local apple orchards. Head back to Shimla to explore Mall Road and Ridge before starting your overnight return journey to Delhi in the evening.",
        coordinates: { lat: 31.0962, lng: 77.2621 },
      },
      {
        day: 7,
        title: "Arrival in Delhi & Final Departure",
        location: "Delhi",
        theme: "global",
        description:
          "Arrive in Delhi in the morning. Depart for your home destination with beautiful memories, new friends, and stories of your Himalayan adventure.",
        coordinates: { lat: 28.6139, lng: 77.2090 },
      },
    ],
    active: true,
  },
  {
    slug: "harishchandragad-kedareshwar",
    title: "Harishchandragad & Kedareshwar Cave Trek",
    subtitle: "Kalu Waterfalls · Harishchandragad · Adrai Jungle",
    shortDescription:
      "A thrilling 3-day monsoon trek through the lush green valleys of Sahyadri. Experience the towering Kalu waterfalls, the mystical Kedareshwar Cave, Harishchandragad Fort, and trek through the ancient Adrai jungle.",
    duration: "3 Days / 2 Nights",
    price: "₹ Coming Soon",
    heroImage: "/images/packages/harishchandragad-kedareshwar/hari-1.png",
    images: [
      "/images/packages/harishchandragad-kedareshwar/hari-1.png",
      "/images/packages/harishchandragad-kedareshwar/kedareshwar_cave.png",
      "/images/packages/harishchandragad-kedareshwar/malshej_ghat_waterfall.png",
      "/images/packages/harishchandragad-kedareshwar/adrai_jungle_trek.png",
    ],
    categories: ["forest", "temple"],
    inclusions: [
      "Private Vehicle",
      "Homestay Stay",
      "Traditional Meals",
      "Trek Guide",
      "No Tolls",
      "Sightseeing",
    ],
    coordinates: { lat: 19.3472, lng: 73.7856 },
    itinerary: [
      {
        day: 1,
        title: "Drive to Malshej & Hike to Kalu Waterfalls",
        location: "Hadapsar → Malshej Ghat → Kalu Waterfalls",
        theme: "forest",
        description:
          "Pickup from Hadapsar in a private vehicle and enjoy a scenic drive through Malshej Ghat. Start a scenic 5 km trek through lush green forest to the majestic Kalu Waterfalls. Return to the base village, check into a cozy homestay, and enjoy a traditional village-style dinner.",
        coordinates: { lat: 19.3415, lng: 73.7836 },
      },
      {
        day: 2,
        title: "Trek to Harishchandragad Fort & Kedareshwar Cave",
        location: "Harishchandragad Fort",
        theme: "temple",
        description:
          "Start an early morning trek to Harishchandragad Fort via the Kireshwar Route. Explore the highlights: the mystical Kedareshwar Cave (with its single remaining pillar holding the ceiling), Harishchandragad Fort, and Saptatirtha Pushkarni. Relish a packed lunch on the trek. Descend to the base village in the evening and unwind at the homestay.",
        coordinates: { lat: 19.3917, lng: 73.7750 },
      },
      {
        day: 3,
        title: "Adrai Jungle Trek & Return to Pune",
        location: "Adrai Jungle → Pune",
        theme: "forest",
        description:
          "Wake up to a crisp morning in the Sahyadris. Explore scenic viewpoints around Malshej Ghat or embark on the lush Adrai Jungle Trek. After the trek, start your return journey. Drop-off at Pune Railway Station with beautiful memories.",
        coordinates: { lat: 19.3500, lng: 73.7900 },
      },
    ],
    active: true,
  },
];

export function getPackageBySlug(slug: string): PackageData | undefined {
  return packages.find((p) => p.slug === slug);
}
