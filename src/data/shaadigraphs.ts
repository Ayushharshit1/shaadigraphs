export interface FilmItem {
  slug: string;
  youtubeId: string;
  title: string;
  couple: string;
  location: string;
  dateLabel?: string;
  duration?: string;
  category:
    | "Featured"
    | "Wedding Highlights"
    | "Pre-Wedding Films"
    | "Traditional Weddings"
    | "Bridal & Rituals";
  tags: string[];
  thumbnail: string;
  storySlug?: string;
  isShort?: boolean;
  synopsis: string;
}

export type PhotoCategory =
  | "Weddings"
  | "Bridal Portraits"
  | "Pre-Weddings"
  | "Engagements"
  | "Haldi"
  | "Candid Photography"
  | "Destination Weddings";

export interface PhotoItem {
  id: string;
  src: string;
  alt: string;
  title: string;
  category: PhotoCategory;
  couple?: string;
  location: string;
  orientation: "portrait" | "landscape";
  objectPosition?: string;
  featured?: boolean;
}

export interface WeddingStory {
  slug: string;
  couple: string;
  headline: string;
  location: string;
  region: string;
  dateLabel?: string;
  category: string;
  heroImage: string;
  heroObjectPosition?: string;
  excerpt: string;
  narrative: string[];
  filmSlug?: string;
  galleryPhotoIds: string[];
}

export interface WeddingDestination {
  id: string;
  city: string;
  region: string;
  coordinates: [number, number]; // [lng, lat]
  couple: string;
  title: string;
  thumbnail: string;
  storySlug: string;
  note: string;
}

export interface TestimonialItem {
  id: string;
  couple: string;
  initials: string;
  location: string;
  ceremonyType: string;
  quote: string;
  portrait?: string;
  portraitPosition?: string;
}

export interface ServiceOffering {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  description: string;
  highlights: string[];
  image: string;
  imagePosition?: string;
}

export interface WeddingCollection {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  featured?: boolean;
  features: string[];
  whatsappMessage: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "SHAADIGRAPHS",
  tagline: "Your Love. Our Lens. Forever.",
  subTagline:
    "Wedding photography and films that bring you back to the way it felt.",
  foundedYear: 2018,
  annualWeddingLimit: 25,
  bookingTokenPercent: 20,
  creativeDirector: "Anand",
  primaryRegion: "Darbhanga • Patna • Pan-India",
  hindiPhilosophy:
    "“विवाह केवल दो लोगों का मिलन नहीं, एक परिवार का सबसे पवित्र और भावुक उत्सव है। लोग यहाँ किसी 'एजेंसी' को नहीं, बल्कि एक ऐसे 'कलाकार' को चुनना चाहते हैं, जिसके हाथों में वे अपने परिवार की जीवन भर की यादें सुरक्षित सौंप सकें।”",
  bookingPromise:
    "No pressure, no hard sales. Share your wedding dates and we will respond promptly with date availability and a tailored collection estimate.",
  contact: {
    phoneDisplay: "+91 85400 87250",
    phoneHref: "tel:+918540087250",
    whatsappNumber: "919123192566",
    whatsappSecondary: "918540087250",
    email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
    instagramHandle: "@shaadigraphs",
    instagramUrl: "https://instagram.com/shaadigraphs",
    youtubeHandle: "@Shaadigraphs",
    youtubeUrl: "https://www.youtube.com/@Shaadigraphs",
    googleReviewUrl: "https://g.page/r/CUMu_LL1QUqcEBM/review",
  },
  appsScriptApiUrl:
    "https://script.google.com/macros/s/AKfycbxiicife5FUbMsQZqzio27S5_FOxf-b7D5dXFNLWs5g9ehpVcDs4Hif5X98pG9KDdFW/exec",
  driveFolders: {
    wedding: {
      folderId: "1ITKzHODJieK37FRsgVBLO6Un5A_7t3JV",
      label: "The Royal Wedding",
    },
    bridal: {
      folderId: "1uY36vQmn-k_qcOe9dF5o-0VYso85ORnu",
      label: "Bridal Elegance",
    },
    engagement: {
      folderId: "1SfvFRv26ZC5unLiNpYcwjG0zU_ZqzGrL",
      label: "Engagement Tales",
    },
    birthday: {
      folderId: "1R0PILhZA2KG3C5cVW1hGeG4Am_52ahj9",
      label: "Family Feasts & Milestones",
    },
    prewedding: {
      folderId: "1NqrzpNRDteGrwmf2KvQaCcxossWOImzd",
      label: "Pre-Wedding Chronicles",
    },
    special: {
      folderId: "1mUDf8jEjFeD1Fe2MvjLkGf0-oDRjokiz",
      label: "Bihar Rituals & Emotions",
    },
  },
} as const;

export function buildWhatsAppUrl(message: string, useSecondary = false): string {
  const num = useSecondary
    ? SITE_CONFIG.contact.whatsappSecondary
    : SITE_CONFIG.contact.whatsappNumber;
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export const HERO_SLIDES = [
  {
    id: "hero-bridal-veil",
    src: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    mobileSrc: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    alt: "Indian bride framed beneath crimson embroidered veil by Shaadigraphs",
    couple: "Bridal Grace",
    location: "Darbhanga • Bihar",
    objectPosition: "50% 28%",
  },
  {
    id: "hero-mithila-kohbar",
    src: "/images/mithilathumb.jpg",
    mobileSrc: "/images/mithilathumb.jpg",
    alt: "Vikas Weds Archana traditional Mithila Kohbar wedding art captured by Shaadigraphs",
    couple: "Vikas & Archana",
    location: "Darbhanga • Mithila Wedding",
    objectPosition: "50% 45%",
  },
  {
    id: "hero-oxblood-arch",
    src: "/images/drive/12d9Pp2pFzhvX691O5CxsuBm1O1HKHIrA.jpg",
    mobileSrc: "/images/drive/1KbM1pc0urXT74CCfoGf0AaVVOvmxjlv1.jpg",
    alt: "Editorial bridal portrait in gold lehenga by Shaadigraphs",
    couple: "Editorial Bridal Study",
    location: "Patna • Pan-India",
    objectPosition: "50% 42%",
  },
  {
    id: "hero-glow-grace",
    src: "/images/films/s5zvVWHGAr8.jpg",
    mobileSrc: "/images/drive/1xbH48PtpRoO226KlaEqHT4_-bmrQmgVa.jpg",
    alt: "Glow and Grace cinematic bridal portrait film still by Shaadigraphs",
    couple: "Glow & Grace",
    location: "Bihar • Cinematic Film",
    objectPosition: "50% 30%",
  },
];

export const FILMS: FilmItem[] = [
  {
    slug: "vikas-weds-archana-mithila-teaser",
    youtubeId: "utNb2q79z_4",
    title: "Vikas Weds Archana — Mithila Wedding Teaser",
    couple: "Vikas & Archana",
    location: "Darbhanga, Bihar",
    category: "Featured",
    tags: ["Featured", "Traditional Weddings", "Wedding Highlights"],
    thumbnail: "/images/mithilathumb.jpg",
    storySlug: "vikas-archana-darbhanga",
    synopsis:
      "Hand-painted Mithila Kohbar motifs, sacred rituals, and unscripted family emotion woven into a 4K cinematic wedding teaser from Darbhanga.",
  },
  {
    slug: "arun-megha-darbhanga-raj-rajnagar-palace",
    youtubeId: "L_UkeBXrKoU",
    title: "Arun & Megha — Darbhanga Raj & Rajnagar Palace",
    couple: "Arun & Megha",
    location: "Darbhanga Raj & Rajnagar Palace, Bihar",
    category: "Pre-Wedding Films",
    tags: ["Featured", "Pre-Wedding Films"],
    thumbnail: "/images/films/L_UkeBXrKoU.jpg",
    storySlug: "arun-megha-rajnagar-palace",
    synopsis:
      "Set against the timeless architecture of Darbhanga Raj and Rajnagar Palace, capturing effortless chemistry and quiet golden-hour intimacy.",
  },
  {
    slug: "rishu-ruhi-mithila-haat",
    youtubeId: "JQ5-98EUW4s",
    title: "Rishu & Ruhi — Pre-Wedding at Mithila Haat",
    couple: "Rishu & Ruhi",
    location: "Mithila Haat, Madhubani, Bihar",
    category: "Pre-Wedding Films",
    tags: ["Featured", "Pre-Wedding Films"],
    thumbnail: "/images/films/JQ5-98EUW4s.jpg",
    storySlug: "rishu-ruhi-mithila-haat",
    synopsis:
      "A sunlit pre-wedding chronicle celebrating heritage textures, warmth, and playful companionship across Mithila Haat.",
  },
  {
    slug: "sanjay-priyanka-engagement-2026",
    youtubeId: "Fd1e6xo63M8",
    title: "Sanjay Weds Priyanka — Engagement Highlights",
    couple: "Sanjay & Priyanka",
    location: "Bihar, India",
    dateLabel: "2026",
    category: "Wedding Highlights",
    tags: ["Featured", "Wedding Highlights"],
    thumbnail: "/images/films/Fd1e6xo63M8.jpg",
    storySlug: "sanjay-priyanka-engagement",
    synopsis:
      "Heartfelt ring-exchange vows, family blessings, and vibrant evening celebrations preserved with true-to-life cinematic color science.",
  },
  {
    slug: "bride-neha-cinematic-highlights",
    youtubeId: "gKE0yQxlPl4",
    title: "Bride Neha — Cinematic Wedding Highlights",
    couple: "Neha",
    location: "Darbhanga, Bihar",
    category: "Bridal & Rituals",
    tags: ["Wedding Highlights", "Traditional Weddings", "Bridal & Rituals"],
    thumbnail: "/images/films/gKE0yQxlPl4.jpg",
    storySlug: "neha-bridal-darbhanga",
    synopsis:
      "Monochrome quietude meets regal bridal radiance in an intimate portrait of a Mithila bride stepping toward her new chapter.",
  },
  {
    slug: "glow-and-grace-bridal-cinema",
    youtubeId: "s5zvVWHGAr8",
    title: "Glow & Grace — Cinematic Bridal Beauty Film",
    couple: "Bridal Feature",
    location: "Bihar, India",
    category: "Bridal & Rituals",
    tags: ["Wedding Highlights", "Bridal & Rituals"],
    thumbnail: "/images/films/s5zvVWHGAr8.jpg",
    synopsis:
      "Delicate nath detailing, soft candlelight, and serene bridal poise captured at shallow depth of field.",
  },
  {
    slug: "badi-didi-aur-bestie-sister-moment",
    youtubeId: "BgErKhYyME8",
    title: "Badi Didi Aur Bestie — Sisterhood Moments",
    couple: "Family & Sisterhood",
    location: "Bihar, India",
    category: "Traditional Weddings",
    tags: ["Traditional Weddings", "Bridal & Rituals"],
    thumbnail: "/images/films/BgErKhYyME8.jpg",
    synopsis:
      "An unscripted celebration of sisterly laughter and heartfelt affection amidst wedding preparations.",
  },
  {
    slug: "archana-haldi-vibe-shorts",
    youtubeId: "0aowA5TosF4",
    title: "Archana's Haldi Ceremony",
    couple: "Archana",
    location: "Darbhanga, Bihar",
    category: "Bridal & Rituals",
    tags: ["Bridal & Rituals", "Traditional Weddings"],
    thumbnail: "/images/films/0aowA5TosF4.jpg",
    storySlug: "vikas-archana-darbhanga",
    isShort: true,
    synopsis:
      "Sunlit turmeric rituals, joyful splashes of marigold, and infectious family energy from Archana's Haldi.",
  },
  {
    slug: "bride-sonam-wedding-day-emotions",
    youtubeId: "S-cJDlUptfU",
    title: "Bride Sonam — Wedding Day Excitement & Emotions",
    couple: "Sonam",
    location: "Bihar, India",
    category: "Bridal & Rituals",
    tags: ["Bridal & Rituals", "Wedding Highlights"],
    thumbnail: "/images/films/S-cJDlUptfU.jpg",
    isShort: true,
    synopsis:
      "A vertical 9:16 social preview capturing the anticipation, smiles, and tender emotions of wedding morning.",
  },
  {
    slug: "bride-archana-bridal-moments",
    youtubeId: "ay_CgJWqkcw",
    title: "Bride Archana — Beautiful Bridal Moments",
    couple: "Archana",
    location: "Darbhanga, Bihar",
    category: "Bridal & Rituals",
    tags: ["Bridal & Rituals", "Traditional Weddings"],
    thumbnail: "/images/films/ay_CgJWqkcw.jpg",
    storySlug: "vikas-archana-darbhanga",
    isShort: true,
    synopsis:
      "Intimate getting-ready frames and quiet reflections before the sacred Mithila pheras.",
  },
];

export const PHOTOS: PhotoItem[] = [
  {
    id: "ph-crimson-veil",
    src: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    alt: "Indian bride veiled in crimson embroidered dupatta against deep black backdrop",
    title: "Beneath the Crimson Veil",
    category: "Bridal Portraits",
    location: "Darbhanga, Bihar",
    orientation: "portrait",
    objectPosition: "50% 25%",
    featured: true,
  },
  {
    id: "ph-kohbar-mithila",
    src: "/images/mithilathumb.jpg",
    alt: "Traditional Mithila Kohbar painting reading Vikas Weds Archana",
    title: "Kohbar: Vikas Weds Archana",
    category: "Weddings",
    couple: "Vikas & Archana",
    location: "Darbhanga, Bihar",
    orientation: "landscape",
    objectPosition: "50% 50%",
    featured: true,
  },
  {
    id: "ph-golden-bokeh-bride",
    src: "/images/drive/1xbH48PtpRoO226KlaEqHT4_-bmrQmgVa.jpg",
    alt: "Side profile of Indian bride wearing gold nath and temple jhumkas amidst warm bokeh",
    title: "Golden Hour Adornment",
    category: "Bridal Portraits",
    location: "Bihar, India",
    orientation: "portrait",
    objectPosition: "50% 25%",
    featured: true,
  },
  {
    id: "ph-raw-emotion-bw",
    src: "/images/dsc-1100-raw-emotion.jpg",
    alt: "Black and white candid close-up of emotional Indian bride during ceremony",
    title: "Unspoken Devotion",
    category: "Candid Photography",
    location: "Mithila, Bihar",
    orientation: "portrait",
    objectPosition: "50% 25%",
    featured: true,
  },
  {
    id: "ph-oxblood-arch-bride",
    src: "/images/drive/12d9Pp2pFzhvX691O5CxsuBm1O1HKHIrA.jpg",
    alt: "Bride seated in ornate champagne-gold lehenga beneath oxblood architectural arch",
    title: "Champagne & Oxblood",
    category: "Engagements",
    location: "Patna, Bihar",
    orientation: "portrait",
    objectPosition: "50% 45%",
    featured: true,
  },
  {
    id: "ph-baraat-groom",
    src: "/images/drive/1r2a7jV5bv2jd-pDcwaqNPEUwV9wBkAo2.jpg",
    alt: "Smiling groom in embroidered sherwani and crimson safa on illuminated baraat chariot",
    title: "The Groom's Baraat",
    category: "Weddings",
    location: "Darbhanga, Bihar",
    orientation: "portrait",
    objectPosition: "50% 35%",
    featured: true,
  },
  {
    id: "ph-full-lehenga-mirror",
    src: "/images/drive/1KbM1pc0urXT74CCfoGf0AaVVOvmxjlv1.jpg",
    alt: "Full-length bridal portrait in champagne embroidered lehenga surrounded by arched mirrors",
    title: "The Bridal Entrance",
    category: "Engagements",
    location: "Patna, Bihar",
    orientation: "portrait",
    objectPosition: "50% 22%",
  },
  {
    id: "ph-scarlet-portrait",
    src: "/images/drive/1LaBM_DoeHLZw_0y7ViGa-MPXI9Z09V7z.jpg",
    alt: "Editorial bridal portrait in magenta silk against rich vermilion backdrop",
    title: "Vermilion Poise",
    category: "Bridal Portraits",
    location: "Bihar, India",
    orientation: "portrait",
    objectPosition: "50% 25%",
  },
  {
    id: "ph-rajnagar-prewed",
    src: "/images/films/L_UkeBXrKoU.jpg",
    alt: "Arun and Megha laughing together during pre-wedding session at Darbhanga Raj",
    title: "Laughter at Darbhanga Raj",
    category: "Pre-Weddings",
    couple: "Arun & Megha",
    location: "Darbhanga Raj & Rajnagar Palace",
    orientation: "landscape",
    objectPosition: "50% 35%",
  },
  {
    id: "ph-mithila-haat-walk",
    src: "/images/films/JQ5-98EUW4s.jpg",
    alt: "Rishu and Ruhi walking hand in hand at Mithila Haat",
    title: "Hand in Hand at Mithila Haat",
    category: "Pre-Weddings",
    couple: "Rishu & Ruhi",
    location: "Mithila Haat, Madhubani",
    orientation: "landscape",
    objectPosition: "50% 25%",
  },
  {
    id: "ph-sanjay-priyanka",
    src: "/images/films/Fd1e6xo63M8.jpg",
    alt: "Bride Priyanka looking softly toward family during engagement ceremony",
    title: "Engagement Anticipation",
    category: "Engagements",
    couple: "Sanjay & Priyanka",
    location: "Bihar, India",
    orientation: "landscape",
    objectPosition: "62% 28%",
  },
  {
    id: "ph-haldi-archana",
    src: "/images/films/0aowA5TosF4.jpg",
    alt: "Bride Archana smiling during her sunlit Haldi ceremony",
    title: "Sunlit Haldi Blessings",
    category: "Haldi",
    couple: "Vikas & Archana",
    location: "Darbhanga, Bihar",
    orientation: "landscape",
    objectPosition: "50% 30%",
  },
  {
    id: "ph-neha-monochrome",
    src: "/images/films/gKE0yQxlPl4.jpg",
    alt: "Chiaroscuro monochrome portrait of Bride Neha smiling softly",
    title: "Chiaroscuro Grace",
    category: "Destination Weddings",
    couple: "Neha",
    location: "Darbhanga, Bihar",
    orientation: "landscape",
    objectPosition: "50% 25%",
  },
  {
    id: "ph-sisterhood",
    src: "/images/films/BgErKhYyME8.jpg",
    alt: "Candid laughter between bride and sister during wedding preparations",
    title: "Sisterhood & Blessings",
    category: "Candid Photography",
    location: "Bihar, India",
    orientation: "landscape",
    objectPosition: "50% 25%",
  },
];

export const STORIES: WeddingStory[] = [
  {
    slug: "vikas-archana-darbhanga",
    couple: "Vikas & Archana",
    headline: "Sacred Kohbar Lines & Mithila Vows",
    location: "Darbhanga, Bihar",
    region: "Mithila Heritage",
    category: "Traditional Mithila Wedding",
    heroImage: "/images/mithilathumb.jpg",
    heroObjectPosition: "50% 50%",
    excerpt:
      "From hand-painted Kohbar walls to joyful Haldi blessings and quiet bridal reflections, Vikas & Archana's celebration honored generations of Mithila tradition.",
    narrative: [
      "In the heart of Darbhanga, Vikas and Archana's wedding unfolded not as a rehearsed spectacle, but as a deeply rooted family gathering where every Mithila custom carried memory.",
      "Our cameras stayed unobtrusive—capturing the delicate strokes of natural pigment on the Kohbar wall, Archana's sunlit Haldi laughter, and the hushed stillness right before the varmala.",
      "Graded with true-to-life warmth calibrated for Indian skin tones and vibrant ceremonial hues, their teaser and bridal reels preserve the exact cadence of how those days felt.",
    ],
    filmSlug: "vikas-weds-archana-mithila-teaser",
    galleryPhotoIds: [
      "ph-kohbar-mithila",
      "ph-haldi-archana",
      "ph-crimson-veil",
      "ph-raw-emotion-bw",
    ],
  },
  {
    slug: "arun-megha-rajnagar-palace",
    couple: "Arun & Megha",
    headline: "Echoes of Darbhanga Raj & Rajnagar Palace",
    location: "Darbhanga Raj & Rajnagar Palace, Bihar",
    region: "Heritage Architecture",
    category: "Pre-Wedding Film & Portraits",
    heroImage: "/images/films/L_UkeBXrKoU.jpg",
    heroObjectPosition: "50% 35%",
    excerpt:
      "Unscripted laughter and timeless companionship framed across the historic courtyards of Darbhanga Raj and Rajnagar Palace.",
    narrative: [
      "Pre-wedding films work best when couples forget there is a lens nearby. With Arun and Megha, our direction focused purely on movement, conversation, and natural light.",
      "Moving from heritage colonnades to open golden-hour greenery around Darbhanga Raj and Rajnagar Palace, every frame celebrates effortless comfort.",
    ],
    filmSlug: "arun-megha-darbhanga-raj-rajnagar-palace",
    galleryPhotoIds: ["ph-rajnagar-prewed", "ph-golden-bokeh-bride"],
  },
  {
    slug: "rishu-ruhi-mithila-haat",
    couple: "Rishu & Ruhi",
    headline: "Warmth & Heritage at Mithila Haat",
    location: "Mithila Haat, Madhubani, Bihar",
    region: "Mithila",
    category: "Pre-Wedding Chronicle",
    heroImage: "/images/films/JQ5-98EUW4s.jpg",
    heroObjectPosition: "50% 25%",
    excerpt:
      "Crisp brick courtyards, crimson silk, and unhurried walks come together in Rishu & Ruhi's pre-wedding story at Mithila Haat.",
    narrative: [
      "Rooted in the cultural landscape of Madhubani's Mithila Haat, Rishu and Ruhi's session blended classic poise with candid spontaneity.",
      "Alongside their 4K cinema piece, we curated an instant live guest gallery workflow so family members could relive and request favorite frames seamlessly.",
    ],
    filmSlug: "rishu-ruhi-mithila-haat",
    galleryPhotoIds: ["ph-mithila-haat-walk", "ph-scarlet-portrait"],
  },
  {
    slug: "sanjay-priyanka-engagement",
    couple: "Sanjay & Priyanka",
    headline: "Promises Exchanged Under Evening Lights",
    location: "Bihar, India",
    region: "Bihar",
    dateLabel: "2026",
    category: "Engagement Highlights",
    heroImage: "/images/films/Fd1e6xo63M8.jpg",
    heroObjectPosition: "62% 28%",
    excerpt:
      "Two families coming together with quiet anticipation, heartfelt smiles, and refined ceremonial elegance.",
    narrative: [
      "An engagement is the first official chapter of a wedding saga—a moment filled with shy glances, proud parents, and unspoken promises.",
      "For Sanjay and Priyanka, our candid duo focused on fleeting reactions across both families, pairing crisp portraits with a musical highlight film.",
    ],
    filmSlug: "sanjay-priyanka-engagement-2026",
    galleryPhotoIds: [
      "ph-sanjay-priyanka",
      "ph-oxblood-arch-bride",
      "ph-full-lehenga-mirror",
    ],
  },
  {
    slug: "neha-bridal-darbhanga",
    couple: "Bride Neha",
    headline: "Light, Shadow & Bridal Stillness",
    location: "Darbhanga, Bihar",
    region: "Darbhanga",
    category: "Bridal Cinema & Portraits",
    heroImage: "/images/films/gKE0yQxlPl4.jpg",
    heroObjectPosition: "50% 25%",
    excerpt:
      "An intimate study in natural chiaroscuro—celebrating a bride's quiet composure amidst the whirlwind of wedding rituals.",
    narrative: [
      "Amidst the joyous noise of dholak songs and busy relatives, there is always a five-minute window where everything slows down for the bride.",
      "Captured in Darbhanga, Neha's bridal highlight film leans into natural shadow and delicate gold detail to honor that stillness.",
    ],
    filmSlug: "bride-neha-cinematic-highlights",
    galleryPhotoIds: [
      "ph-neha-monochrome",
      "ph-crimson-veil",
      "ph-sisterhood",
    ],
  },
];

export const DESTINATIONS: WeddingDestination[] = [
  {
    id: "dest-darbhanga",
    city: "Darbhanga",
    region: "Mithila, Bihar",
    coordinates: [85.8918, 26.1542],
    couple: "Vikas & Archana",
    title: "Sacred Mithila Wedding & Bridal Stories",
    thumbnail: "/images/mithilathumb.jpg",
    storySlug: "vikas-archana-darbhanga",
    note: "Home studio & heart of traditional Mithila Kohbar ceremonies, Haldi mornings, and multi-day heritage weddings.",
  },
  {
    id: "dest-rajnagar",
    city: "Rajnagar Palace",
    region: "Madhubani, Bihar",
    coordinates: [86.161, 26.3958],
    couple: "Arun & Megha",
    title: "Darbhanga Raj & Palace Pre-Wedding",
    thumbnail: "/images/films/L_UkeBXrKoU.jpg",
    storySlug: "arun-megha-rajnagar-palace",
    note: "Historic palace architecture and sweeping courtyards crafted for timeless pre-wedding cinema.",
  },
  {
    id: "dest-mithila-haat",
    city: "Mithila Haat",
    region: "Madhubani, Bihar",
    coordinates: [86.269, 26.256],
    couple: "Rishu & Ruhi",
    title: "Mithila Haat Cultural Chronicle",
    thumbnail: "/images/films/JQ5-98EUW4s.jpg",
    storySlug: "rishu-ruhi-mithila-haat",
    note: "Authentic Mithila craft backdrops and sunlit couple portraits.",
  },
  {
    id: "dest-patna",
    city: "Patna",
    region: "Bihar",
    coordinates: [85.1376, 25.5941],
    couple: "Sneha & Vikram",
    title: "Royal Vows & Grand Receptions",
    thumbnail: "/images/drive/12d9Pp2pFzhvX691O5CxsuBm1O1HKHIrA.jpg",
    storySlug: "sanjay-priyanka-engagement",
    note: "Grand multi-day receptions, editorial bridal portraits, and candid cinema across Patna.",
  },
  {
    id: "dest-pan-india",
    city: "Pan-India Destinations",
    region: "Travelling Across India",
    coordinates: [77.209, 28.6139],
    couple: "2026–2027 Season",
    title: "Destination Wedding Commissions",
    thumbnail: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    storySlug: "vikas-archana-darbhanga",
    note: "Taking just 25 weddings a year across Bihar and Pan-India destinations so every film receives director-level finishing.",
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "test-priya-rohan",
    couple: "Priya & Rohan",
    initials: "P&R",
    location: "Darbhanga • Mithila Rituals",
    ceremonyType: "Wedding Film & Candid Photography",
    quote:
      "Shaadigraphs didn't just film our wedding; they captured the exact soul and feeling of those days. Every time we watch our film, we relive every single raw emotion.",
    portrait: "/images/dsc-1100-raw-emotion.jpg",
    portraitPosition: "50% 25%",
  },
  {
    id: "test-sneha-vikram",
    couple: "Sneha & Vikram",
    initials: "S&V",
    location: "Patna • Royal Vows",
    ceremonyType: "Multi-Day Heritage Saga",
    quote:
      "Anand and his team have an incredible cinematic eye. They were so professional and discreet, yet caught every intimate glance and tear of joy. Absolute masters.",
    portrait: "/images/drive/1xbH48PtpRoO226KlaEqHT4_-bmrQmgVa.jpg",
    portraitPosition: "50% 25%",
  },
];

export const SERVICES: ServiceOffering[] = [
  {
    slug: "cinematic-wedding-films",
    number: "01",
    title: "Cinematic Wedding Films",
    tagline: "Director's Cut Teasers & Full Feature Films",
    description:
      "4K documentary-style wedding storytelling scored with emotional rhythm and true-to-life color science calibrated for Indian skin tones and vibrant rituals.",
    highlights: [
      "4K cinematic cameras & stabilized gimbals",
      "Director's Cut teaser + 45-minute feature film",
      "Live ceremonial audio & heartfelt family bytes",
    ],
    image: "/images/films/s5zvVWHGAr8.jpg",
    imagePosition: "50% 30%",
  },
  {
    slug: "candid-wedding-photography",
    number: "02",
    title: "Candid & Editorial Photography",
    tagline: "Unscripted Emotions, Zero Awkward Posing",
    description:
      "Unobtrusive visual storytellers who blend into your celebrations—preserving quiet bridal reflections, family tears, and untamed baraat joy.",
    highlights: [
      "Senior candid photographers focused on bride & groom",
      "72-hour social preview & first-look portraits",
      "VIP Client Portal for effortless album selection",
    ],
    image: "/images/drive/1qbC3fhoMglpd7q533wFurkITThm28hSP.jpg",
    imagePosition: "50% 25%",
  },
  {
    slug: "pre-wedding-chronicles",
    number: "03",
    title: "Pre-Wedding & Engagement Sessions",
    tagline: "Heritage Palaces & Natural Chemistry",
    description:
      "Creative art-directed couple sessions across iconic heritage landmarks like Darbhanga Raj, Rajnagar Palace, Mithila Haat, and destination venues.",
    highlights: [
      "Candid photo & cinema duo",
      "30 retouched high-resolution editorial portraits",
      "4K love story film + 9:16 Instagram reel",
    ],
    image: "/images/films/L_UkeBXrKoU.jpg",
    imagePosition: "50% 35%",
  },
  {
    slug: "traditional-mithila-rituals",
    number: "04",
    title: "Traditional Rituals & Multi-Day Coverage",
    tagline: "Mithila Heritage, Haldi, Mehendi & Sangeet",
    description:
      "Complete ceremonial preservation respecting sacred customs—from Kohbar rituals and Haldi to Sangeet performances and emotional Vidaai.",
    highlights: [
      "Complete timeline ceremonial documentation",
      "Traditional + candid crew coordination",
      "Live guest gallery access for family sharing",
    ],
    image: "/images/mithilathumb.jpg",
    imagePosition: "50% 50%",
  },
  {
    slug: "aerial-drone-cinematography",
    number: "05",
    title: "Aerial Drone Cinematography",
    tagline: "Grand Venues & Baraat Scale",
    description:
      "Sweeping aerial perspectives capturing heritage palaces, illuminated baraat processions, and open-air mandap architecture.",
    highlights: [
      "Licensed aerial drone operator",
      "Smooth cinema-grade establishing sequences",
      "Integrated into teasers & full wedding features",
    ],
    image: "/images/drive/1r2a7jV5bv2jd-pDcwaqNPEUwV9wBkAo2.jpg",
    imagePosition: "50% 35%",
  },
  {
    slug: "heirloom-albums-vault",
    number: "06",
    title: "Heirloom Albums & Private Cloud Vault",
    tagline: "Crafted to Outlast Generations",
    description:
      "Handcrafted leather flush-mount photobooks and parent copies paired with lifetime Google Drive cloud vault access and private couple selection portal.",
    highlights: [
      "Handcrafted leather flush-mount photobooks",
      "Private lifetime Google Drive archival vault",
      "Interactive couple & guest digital portal",
    ],
    image: "/images/drive/12d9Pp2pFzhvX691O5CxsuBm1O1HKHIrA.jpg",
    imagePosition: "50% 45%",
  },
];

export const COLLECTIONS: WeddingCollection[] = [
  {
    id: "intimate-saga",
    badge: "In-Demand Essential",
    title: "The Intimate Saga",
    subtitle: "Tailored for 1–2 Day Celebrations, Haldi & Family Rituals",
    features: [
      "1 Senior Candid Photographer (Raw expressions)",
      "1 Traditional Cinematographer (Complete ritual coverage)",
      "Cinematic Highlight Reel (3–5 min musical cut)",
      "Full HD Ceremony Video (Complete timeline edit)",
      "1 Handcrafted Hardcover Photobook (100+ select images)",
      "Direct Google Drive Private Vault Delivery",
    ],
    whatsappMessage:
      "Hi Shaadigraphs, we are planning an intimate wedding and interested in The Intimate Saga collection. Please share availability.",
  },
  {
    id: "royal-heritage",
    badge: "Signature Cinema & Heritage",
    title: "The Royal Heritage",
    subtitle: "Multi-Day Grand Wedding Saga (Darbhanga • Patna • Pan-India)",
    featured: true,
    features: [
      "2 Senior Candid Photographers (Bride & groom focus)",
      "2 4K Cinematic Filmmakers + Aerial Drone Pilot",
      "Complimentary 60-Sec Reel delivered within 72 hours",
      "Director's Cut Teaser + Full 45-Min Wedding Feature Film",
      "Pre-Wedding Sunset Session included",
      "2 Heirloom Leather Flush-Mount Albums (Parent copies)",
    ],
    whatsappMessage:
      "Hi Shaadigraphs, we want to reserve The Royal Heritage collection for our wedding. Are your dates available?",
  },
  {
    id: "prewedding-roka",
    badge: "Exclusive Sessions",
    title: "Pre-Wedding & Roka",
    subtitle: "Stylized Couple Chemistry, Engagement Vows & Milestones",
    features: [
      "Candid Photo & Cinema Duo (Unstaged chemistry)",
      "Scenic Outdoor Location Shoot with creative art direction",
      "4K Cinematic Love Story Video with music track",
      "30 Retouched High-Res Editorial Portraits",
      "9:16 Social Media Reel optimized for Instagram",
      "High-Speed Google Drive Archival Access",
    ],
    whatsappMessage:
      "Hi Shaadigraphs, we are interested in a Pre-Wedding / Engagement shoot. Please share details.",
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: "anand-founder",
    name: "Anand",
    role: "Founder & Creative Director",
    specialty: "4K Documentary Direction & Color Science",
    bio: "Leading Shaadigraphs since 2018 with a quiet, empathetic lens—directing weddings across Darbhanga, Patna, and Pan-India with an artist-first approach.",
  },
  {
    id: "candid-unit",
    name: "Senior Candid Collective",
    role: "Bride & Groom Lead Photographers",
    specialty: "Unscripted Emotion & Editorial Portraiture",
    bio: "Dedicated visual storytellers focused on preserving genuine glances, parental blessings, and authentic ritual textures without staged disruption.",
  },
  {
    id: "cinema-unit",
    name: "4K Cinema & Aerial Unit",
    role: "Cinematographers & Drone Pilot",
    specialty: "Multi-Cam Ceremonial Film & Aerial Perspectives",
    bio: "Capturing grand venue architecture, vibrant baraat movement, and intimate vows with synchronized gimbal motion and crisp audio capture.",
  },
  {
    id: "post-house",
    name: "Editorial Post-Production Studio",
    role: "Film Editors, Colorists & Album Crafters",
    specialty: "72-Hour Reels, Feature Cuts & Flush-Mount Prints",
    bio: "Because we limit commissions to 25 weddings a year, every single film and heirloom photobook receives unhurried post-production craftsmanship.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "How many weddings does Shaadigraphs take in a year?",
    answer:
      "We accept only 25 weddings per year. Limiting our seasonal calendar ensures Anand and our senior creative crew personally oversee every shoot and deliver unhurried, cinema-grade post-production.",
  },
  {
    question: "Where is Shaadigraphs based, and do you travel for weddings?",
    answer:
      "We are rooted in Darbhanga and Patna (Mithila, Bihar) and travel extensively across India for destination weddings, engagements, and pre-wedding shoots.",
  },
  {
    question: "How do we lock our wedding dates and what is the booking process?",
    answer:
      "Once we confirm availability for your dates, you can lock your wedding calendar with a 20% booking token. The remaining balance is split across your deliverables.",
  },
  {
    question: "When do we receive our first wedding preview?",
    answer:
      "With our 72-Hour Social Preview standard (included in signature coverage), you receive first-look editorial portraits and a 60-second vertical 9:16 reel within 72 hours while celebrations are still fresh.",
  },
  {
    question: "How do couples and family guests access and select photographs?",
    answer:
      "Every couple receives access to our private VIP Client & Guest Portal (/portal), where you can browse event-wise galleries, heart your favorite frames for heirloom album printing, add album notes, and share a verified Guest Gallery with family.",
  },
  {
    question: "Do you specialize in traditional Bihar & Mithila wedding rituals?",
    answer:
      "Yes. Since 2018, documenting sacred Mithila customs—from Kohbar art and Matkor to Haldi, Varmala, and Vidaai—with dignified artistry and calibrated Indian skin tones has been at the heart of Shaadigraphs.",
  },
];

export const CRAFT_PILLARS = [
  {
    number: "01",
    title: "Cinematic Color Science",
    description:
      "Bespoke rich color grading calibrated for Indian skin tones, authentic Mithila rituals, and vibrant ceremonies.",
  },
  {
    number: "02",
    title: "Unscripted Candid Vision",
    description:
      "Zero awkward staging. Our crew stays unobtrusive, capturing genuine family tears, quiet glances, and untamed laughter.",
  },
  {
    number: "03",
    title: "72-Hour Social Preview",
    description:
      "First-look portraits and a 60-second 9:16 high-impact reel delivered while celebration excitement is at its peak.",
  },
  {
    number: "04",
    title: "Heirloom Archival Prints",
    description:
      "Handcrafted flush-mount leather photo books alongside private lifetime Google Drive cloud vault access.",
  },
];
