export const PRODUCTION_SITE_URL = "https://roomfacelift.com";

export function resolveSiteUrl(configuredUrl = process.env.NEXT_PUBLIC_SITE_URL, environment = process.env.NODE_ENV) {
  const candidate = configuredUrl?.trim().replace(/\/+$/, "");
  if (!candidate) return PRODUCTION_SITE_URL;
  try {
    const parsed = new URL(candidate);
    if (!['http:', 'https:'].includes(parsed.protocol)) return PRODUCTION_SITE_URL;
    const isLocal = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1" || parsed.hostname === "::1";
    return environment === "production" && isLocal ? PRODUCTION_SITE_URL : candidate;
  } catch {
    return PRODUCTION_SITE_URL;
  }
}

export const siteConfig = {
  name: "RoomFacelift",
  url: resolveSiteUrl(),
  supportEmail: "support@roomfacelift.com",
  socialImagePath: "/og-image.png",
  description:
    "Turn one room photo into a smooth AI before and after redesign video. Sign in and purchase credits to generate your video.",
};

export const howToSteps = [
  { key: "upload", name: "Upload a room photo", text: "Choose a clear PNG or JPG room photo under 10MB." },
  { key: "choose", name: "Choose room type and style", text: "Select the room type and one of fifteen interior styles." },
  { key: "generate", name: "Generate a before and after video", text: "RoomFacelift creates the redesign and turns both frames into a smooth transformation video." },
] as const;

export const roomTypes = [
  "Living Room",
  "Bedroom",
  "Kitchen",
  "Bathroom",
  "Dining Room",
  "Office",
  "Basement",
  "Attic",
  "Study",
] as const;

export const styles = [
  { name: "Modern", image: "/styles/modern.jpg", thumbnail: "/styles/thumbs/modern.webp", alt: "Modern open-plan living room interior style preview" },
  { name: "Scandinavian", image: "/styles/scandinavian.jpg", thumbnail: "/styles/thumbs/scandinavian.webp", alt: "Scandinavian sunlit living room interior style preview" },
  { name: "Japandi", image: "/styles/japandi.jpg", thumbnail: "/styles/thumbs/japandi.webp", alt: "Japandi living room interior style preview" },
  { name: "Mid-century Modern", image: "/styles/mid-century-modern.jpg", thumbnail: "/styles/thumbs/mid-century-modern.webp", alt: "Mid-century modern living room interior style preview" },
  { name: "Industrial", image: "/styles/industrial.jpg", thumbnail: "/styles/thumbs/industrial.webp", alt: "Industrial loft living room interior style preview" },
  { name: "Bohemian", image: "/styles/bohemian.jpg", thumbnail: "/styles/thumbs/bohemian.webp", alt: "Bohemian living room interior style preview" },
  { name: "Luxury", image: "/styles/luxury.jpg", thumbnail: "/styles/thumbs/luxury.webp", alt: "Luxury marble living room interior style preview" },
  { name: "French Country", image: "/styles/french-country.jpg", thumbnail: "/styles/thumbs/french-country.webp", alt: "French country dining room interior style preview" },
  { name: "Minimalist", image: "/styles/minimalist.jpg", thumbnail: "/styles/thumbs/minimalist.webp", alt: "Minimalist living room interior style preview" },
  { name: "Art Deco", image: "/styles/art-deco.jpg", thumbnail: "/styles/thumbs/art-deco.webp", alt: "Art Deco salon interior style preview" },
  { name: "Coastal", image: "/styles/coastal.jpg", thumbnail: "/styles/thumbs/coastal.webp", alt: "Coastal living room interior style preview" },
  { name: "Farmhouse", image: "/styles/farmhouse.jpg", thumbnail: "/styles/thumbs/farmhouse.webp", alt: "Farmhouse kitchen interior style preview" },
  { name: "Mediterranean", image: "/styles/mediterranean.jpg", thumbnail: "/styles/thumbs/mediterranean.webp", alt: "Mediterranean arched living room interior style preview" },
  { name: "Contemporary", image: "/styles/contemporary.jpg", thumbnail: "/styles/thumbs/contemporary.webp", alt: "Contemporary living room interior style preview" },
  { name: "Traditional", image: "/styles/traditional.jpg", thumbnail: "/styles/thumbs/traditional.webp", alt: "Traditional formal living room interior style preview" },
] as const;

export const samples = [
  { name: "Living room", src: "/samples/living-before.jpg" },
  { name: "Bedroom", src: "/samples/bedroom-before.jpg" },
  { name: "Kitchen", src: "/samples/kitchen-before.jpg" },
  { name: "Home office", src: "/samples/office-before.jpg" },
] as const;

export const faqs = [
  {
    question: "Is RoomFacelift AI room design free?",
    answer:
      "No. Generation requires a signed-in account and purchased credits. Free previews and signup credits are no longer offered.",
  },
  {
    question: "Can I use AI room design without login?",
    answer:
      "Browse examples without login. Sign in and purchase credits to generate.",
  },
  {
    question: "Can I redesign a room from a photo?",
    answer:
      "Upload a clear photo, choose the room type and style, and RoomFacelift creates a redesigned final frame before turning both frames into a smooth transformation video.",
  },
  {
    question: "How does AI room design work?",
    answer:
      "AI reads the visible room layout, lighting, surfaces, and furniture in your photo. RoomFacelift applies your selected style while aiming to preserve the camera view and recognizable structure.",
  },
  {
    question: "Does RoomFacelift make a video or only a static image?",
    answer:
      "RoomFacelift makes a short before and after video. The original photo smoothly transforms into the redesigned room, making the idea easier to understand and share.",
  },
  {
    question: "Can interior designers use RoomFacelift?",
    answer:
      "Yes. Interior designers can use transformation videos to compare directions and explain concepts. Pro includes commercial use for client projects. Starter and Credit Pack are for personal use.",
  },
  {
    question: "What room types are supported?",
    answer:
      "RoomFacelift supports living rooms, bedrooms, kitchens, bathrooms, dining rooms, offices, basements, attics, and studies.",
  },
  {
    question: "What interior styles are supported?",
    answer:
      "Choose from fifteen styles including Modern, Scandinavian, Japandi, Mid-century Modern, Industrial, Bohemian, Luxury, French Country, Minimalist, Art Deco, Coastal, Farmhouse, Mediterranean, Contemporary, and Traditional.",
  },
  {
    question: "Can I download my room transformation?",
    answer:
      "Yes. Completed transformations can be downloaded from the private result page. Paid generations are delivered in HD without a watermark.",
  },
  {
    question: "Can I use generated videos commercially?",
    answer:
      "Pro includes commercial use. Starter and Credit Pack are for personal use unless a separate agreement says otherwise.",
  },
  {
    question: "What photos create the best results?",
    answer:
      "Use a well-lit JPG or PNG under 10MB. Show most of the room, keep the camera level, and avoid people or large objects blocking the space.",
  },
] as const;

export function buildStructuredData() {
  const organizationId = `${siteConfig.url}/#organization`;
  const applicationId = `${siteConfig.url}/#web-application`;
  const imageUrl = new URL(siteConfig.socialImagePath, `${siteConfig.url}/`).toString();
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": applicationId,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      image: imageUrl,
      provider: { "@id": organizationId },
      applicationCategory: "DesignApplication",
      operatingSystem: "Web",
      description: siteConfig.description,
      offers: { "@type": "Offer", price: "9.99", priceCurrency: "USD", description: "Starter subscription", url: `${siteConfig.url}/#pricing` },
      featureList: ["AI room design from a photo", "Before and after transformation video", "Account-based paid generation"],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": `${siteConfig.url}/#faq`,
      url: `${siteConfig.url}/`,
      mainEntity: faqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
    },
    {
      "@context": "https://schema.org",
      "@type": "HowTo",
      "@id": `${siteConfig.url}/#how-to`,
      url: `${siteConfig.url}/#how-it-works`,
      name: "How to create an AI room design video",
      step: howToSteps.map((step, index) => ({ "@type": "HowToStep", position: index + 1, name: step.name, text: step.text })),
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": organizationId,
      name: siteConfig.name,
      url: `${siteConfig.url}/`,
      logo: imageUrl,
      image: imageUrl,
      email: siteConfig.supportEmail,
    },
  ];
}
