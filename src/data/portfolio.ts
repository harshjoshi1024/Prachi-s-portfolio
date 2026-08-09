export interface PortfolioWork {
  id: string;
  name: string;
  company: string;
  image?: string;
  description?: string;
  year?: string;
  rawElements?: string[];
  processNote?: string;
}

export interface PortfolioDomain {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  accent: string;
  items: PortfolioWork[];
}

export const portfolioDomains: PortfolioDomain[] = [
  {
    id: "reel-covers",
    title: "Reels & Social Media",
    subtitle: "Reel Covers, Posts & Stories",
    description:
      "Reel covers, social media posts, story templates, and promotional creatives — bold visuals that stop the scroll and drive engagement.",
    accent: "#F472B6",
    items: [
      {
        id: "rc-1",
        name: "The Power of Gratitude",
        company: "PCS Media",
        image: "/portfolio/reel-covers/power-of-gratitude.png",
        description: "Motivational reel cover — bold typography with warm gradient backdrop.",
        year: "2025",
      },
      {
        id: "rc-2",
        name: "Turn Pressure Into Power",
        company: "PCS Media",
        image: "/portfolio/reel-covers/turn-pressure-into-power.png",
        description: "High-impact reel thumbnail with dynamic text layout and symbolic icons.",
        year: "2025",
      },
      {
        id: "rc-3",
        name: "Why Were So Many Babies Born HIV Positive?",
        company: "PCS Media",
        image: "/portfolio/reel-covers/hiv-positive-babies.png",
        description: "Informative podcast reel cover with thematic icons and strong contrast.",
        year: "2025",
      },
      {
        id: "rc-4",
        name: "Why Visibility Is Destroying Real Success?",
        company: "PCS Media",
        image: "/portfolio/reel-covers/visibility-destroying-success.png",
        description: "Social media themed reel cover with engagement icons and bold headline.",
        year: "2025",
      },
      {
        id: "rc-5",
        name: "Bharat Ka Data Kaise Rahata Hai Surakshit?",
        company: "PCS Media",
        image: "/portfolio/reel-covers/bharat-data-security.png",
        description: "Hindi-language tech reel cover with cybersecurity visuals and India map motif.",
        year: "2025",
      },
      {
        id: "rc-6",
        name: "Can AI Replace Human Touch?",
        company: "PCS Media",
        image: "/portfolio/reel-covers/can-ai-replace-human-touch.png",
        description: "AI-themed reel cover with bold typography and futuristic visual elements.",
        year: "2025",
      },
    ],
  },
  {
    id: "book-covers",
    title: "Book Covers & Publication",
    subtitle: "Publishing, Literature & Layout",
    description:
      "Book cover designs, publication visuals, layout, typography, and print-ready materials for fiction, non-fiction, and educational publishing.",
    accent: "#C9A96E",
    items: [
      {
        id: "bc-1",
        name: "Becoming Happy Warrior",
        company: "TS Publication",
        image: "/portfolio/book-covers/becoming-happy-warrior.png",
        description: "Elegant transformational book cover with deep blue and gold visual style.",
        year: "2025",
      },
      {
        id: "bc-2",
        name: "Bright Minds Enrichment Series",
        company: "TS Publication",
        image: "/portfolio/book-covers/bright-minds-enrichment-series.png",
        description: "Kids-focused colorful educational cover designed for ages 5-8.",
        year: "2025",
      },
      {
        id: "bc-3",
        name: "The Work Multiverse",
        company: "TS Publication",
        image: "/portfolio/book-covers/the-work-multiverse.png",
        description: "Futuristic AI-themed business book cover with cinematic sci-fi composition.",
        year: "2025",
      },
      {
        id: "bc-4",
        name: "The Psychology of Indian Real Estate Investment",
        company: "TS Publication",
        image: "/portfolio/book-covers/psychology-of-indian-real-estate-investment.png",
        description: "Professional real-estate investment cover with premium editorial layout.",
        year: "2025",
      },
    ],
  },
  {
    id: "banners",
    title: "Ads, Banners & Branding",
    subtitle: "Marketing & Visual Identity",
    description:
      "Promotional banners, advertisements, branding materials, and marketing collaterals for digital and print campaigns.",
    accent: "#FB7185",
    items: [
      {
        id: "ad-1",
        name: "One Book, Endless Clients",
        company: "PCS Media",
        image: "/portfolio/banners/one-book-endless-clients.png",
        description: "Lead-generation ad promoting book as a tool to attract premium clients.",
        year: "2025",
      },
      {
        id: "ad-2",
        name: "We're Sorry — Bestseller Promise",
        company: "PCS Media",
        image: "/portfolio/banners/were-sorry-bestseller.png",
        description: "Bold announcement-style creative highlighting bestseller positioning.",
        year: "2025",
      },
      {
        id: "ad-3",
        name: "Leaders Influence by Books",
        company: "PCS Media",
        image: "/portfolio/banners/leaders-influence-by-books.png",
        description: "Professional ad showing book-led authority building for leaders.",
        year: "2025",
      },
      {
        id: "ad-4",
        name: "Freedom from Anxiety Framework",
        company: "PCS Media",
        image: "/portfolio/banners/freedom-from-anxiety-framework.png",
        description: "Health niche creative combining 3D heart visual with educational copy.",
        year: "2025",
      },
      {
        id: "ad-5",
        name: "The Self Love Journey Journal",
        company: "PCS Media",
        image: "/portfolio/banners/self-love-journey-journal.png",
        description: "Product promo for healing journal with soft, pastel art direction.",
        year: "2025",
      },
      {
        id: "ad-6",
        name: "What Will Investors Find?",
        company: "PCS Media",
        image: "/portfolio/banners/what-will-they-find-ipo.png",
        description: "Podcast invitation ad targeting founders before IPO.",
        year: "2025",
      },
    ],
  },
  {
    id: "movie-posters",
    title: "Movie Posters",
    subtitle: "Concept Development",
    description:
      "Movie poster concepts showing the full creative process from raw assets to final cinematic artwork.",
    accent: "#F97316",
    items: [
      {
        id: "mp-1",
        name: "Two Men (Final Movie Poster)",
        company: "Personal Project",
        image: "/portfolio/movie-posters/two-men-final-poster.png",
        description:
          "Final poster created by compositing multiple raw elements including portraits, industrial background, textures, smoke, and vehicle layers.",
        year: "2025",
        processNote:
          "Final poster developed by combining the raw elements below into one cinematic composition.",
        rawElements: [
          "/portfolio/movie-posters/raw-elements/raw-portrait-main.png",
          "/portfolio/movie-posters/raw-elements/raw-factory-bg.png",
          "/portfolio/movie-posters/raw-elements/raw-volcano-smoke.png",
          "/portfolio/movie-posters/raw-elements/raw-gunman.png",
          "/portfolio/movie-posters/raw-elements/raw-car.png",
          "/portfolio/movie-posters/raw-elements/raw-rust-texture-1.png",
          "/portfolio/movie-posters/raw-elements/raw-rust-texture-2.png",
          "/portfolio/movie-posters/raw-elements/raw-rust-texture-3.png",
        ],
      },
    ],
  },
  {
    id: "transport-design",
    title: "Transport Design",
    subtitle: "Logistics & Shipping",
    description:
      "Transport and logistics creatives for shipping routes, freight services, and door-to-door import campaigns.",
    accent: "#0EA5E9",
    items: [
      {
        id: "td-1",
        name: "Haiphong to Tuticorin",
        company: "OrangeStar Logistics",
        image: "/portfolio/transport-design/haiphong-to-tuticorin.png",
        description: "Maritime shipping rate creative for Vietnam to India container route.",
        year: "2025",
      },
      {
        id: "td-2",
        name: "Goods Ready in China?",
        company: "OrangeStar Logistics",
        image: "/portfolio/transport-design/goods-ready-in-china.png",
        description: "Air freight promotional ad for priority China–India door-to-door service.",
        year: "2025",
      },
      {
        id: "td-3",
        name: "Haiphong to Chennai",
        company: "OrangeStar Logistics",
        image: "/portfolio/transport-design/haiphong-to-chennai.png",
        description: "Sea freight route graphic with container pricing and validity details.",
        year: "2025",
      },
      {
        id: "td-4",
        name: "Door to Door Service",
        company: "OrangeStar Logistics",
        image: "/portfolio/transport-design/door-to-door-service.png",
        description: "Import from China service breakdown — seaway and airway options.",
        year: "2025",
      },
    ],
  },
  {
    id: "freelancing-work",
    title: "Freelancing Work",
    subtitle: "Independent Client Projects",
    description:
      "Freelance design projects including book cover mockups, promotional graphics, and publishing creatives for independent clients.",
    accent: "#10B981",
    items: [
      {
        id: "fw-1",
        name: "Strategic Edge — Book Cover",
        company: "TS Publication",
        image: "/portfolio/freelancing-work/strategic-edge-book-cover.png",
        description: "Full book cover showcase with front, back, and spine for Mayank N Gupta's business strategy title.",
        year: "2025",
      },
      {
        id: "fw-2",
        name: "Extraordinary Memory — Book Mockup",
        company: "Freelance Client",
        image: "/portfolio/freelancing-work/extraordinary-memory-mockup.png",
        description: "3D book mockup presentation for Dr. Himmat Bhardwaj's memory mastery title.",
        year: "2025",
      },
      {
        id: "fw-3",
        name: "Strategic Edge — Audiobook Promo",
        company: "TS Publication",
        image: "/portfolio/freelancing-work/strategic-edge-audiobook-promo.png",
        description: "Audiobook promotional graphic with headphones and soundwave elements.",
        year: "2025",
      },
      {
        id: "fw-4",
        name: "Strategic Edge — 3D Mockup",
        company: "TS Publication",
        image: "/portfolio/freelancing-work/strategic-edge-3d-mockup.png",
        description: "Professional 3D book presentation with angled front and back cover views.",
        year: "2025",
      },
      {
        id: "fw-5",
        name: "You've Written the Book",
        company: "TS Publication",
        image: "/portfolio/freelancing-work/youve-written-the-book-promo.png",
        description: "Publishing call-to-action creative featuring multiple book covers and strategy call CTA.",
        year: "2025",
      },
      {
        id: "fw-6",
        name: "Extraordinary Memory — 3D Presentation",
        company: "Freelance Client",
        image: "/portfolio/freelancing-work/extraordinary-memory-3d-mockup.png",
        description: "Clean white-background 3D mockup for author portfolio and marketing use.",
        year: "2025",
      },
      {
        id: "fw-7",
        name: "Sell Your Audiobook on Major Platforms",
        company: "TS Publication",
        image: "/portfolio/freelancing-work/sell-your-audiobook-promo.png",
        description: "Audiobook distribution promo with platform logos — Spotify, Audible, Amazon, and iTunes.",
        year: "2025",
      },
    ],
  },
];

/** Helper — add work to a domain by id */
export function getDomainById(id: string) {
  return portfolioDomains.find((d) => d.id === id);
}

export function getTotalWorkCount() {
  return portfolioDomains.reduce((sum, d) => sum + d.items.length, 0);
}
