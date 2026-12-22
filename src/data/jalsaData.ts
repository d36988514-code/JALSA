export type PropertySize = '1 BHK' | '2 BHK' | '3 BHK';
export type PropertyType = 'Unfurnished' | 'Furnished';

export const BRAND_LOGO_URL =
  '/assets/aistudio/90648503-32AC-4187-8DE5-DBD2C92A89C4_0586be1b.png';

export const HERO_VIDEO_URL =
  '/assets/aistudio/authenticated_video_a2016c33a5800c01babf413d3162cb2c57b46dd9e26fc5184cc233a3f128cb32_c59bd027.mp4';

export const WHATSAPP_NUMBER_DISPLAY = '+91 93264 54963';
export const WHATSAPP_NUMBER_RAW = '919326454963';

export const MEDIA = {
  heroLiving: '/src/assets/images/hero_spotless_home_1797924622632.jpg',
  deepCleaning: '/src/assets/images/service_deep_cleaning_1797924624400.jpg',
  kitchenCleaning: '/src/assets/images/service_kitchen_cleaning_1797924622433.jpg',
  bathroomCleaning: '/src/assets/images/service_bathroom_cleaning_1797924621550.jpg',
  sofaCleaning: '/src/assets/images/service_sofa_cleaning_1797924623926.jpg',
  moveInCleaning: '/src/assets/images/service_movein_cleaning_1797924622922.jpg',
} as const;

export const EXACT_PRICING: Record<PropertySize, Record<PropertyType, number>> = {
  '1 BHK': {
    Unfurnished: 3500,
    Furnished: 4200,
  },
  '2 BHK': {
    Unfurnished: 5500,
    Furnished: 6499,
  },
  '3 BHK': {
    Unfurnished: 6999,
    Furnished: 7999,
  },
};

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function buildBookingMessage(params: {
  property: PropertySize;
  propertyType: PropertyType;
  location?: string;
  preferredDate?: string;
}): string {
  const price = formatINR(EXACT_PRICING[params.property][params.propertyType]);
  const loc = params.location?.trim() ? params.location.trim() : '';
  const date = params.preferredDate?.trim() ? params.preferredDate.trim() : '';

  return [
    'Hello Jalsa Home Cleaning, I would like to book a cleaning service.',
    '',
    `Property: ${params.property}`,
    `Property Type: ${params.propertyType}`,
    `Estimated Price: ${price}`,
    `Location:${loc ? ` ${loc}` : ''}`,
    `Preferred Date:${date ? ` ${date}` : ''}`,
  ].join('\n');
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER_RAW}?text=${encodeURIComponent(message)}`;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortDesc: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  enquiryMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'home-cleaning',
    index: '01',
    title: 'Home Cleaning',
    shortDesc:
      'Complete room-by-room sweeping, mopping, dusting, and surface care tailored for crisp everyday freshness.',
    highlights: ['Floor scrubbing & polishing', 'Furniture & shelf dusting', 'Door, switchboard & fan wiping'],
    image: MEDIA.heroLiving,
    imageAlt: 'Spotless sunlit modern living room with polished marble floor',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Home Cleaning services. Please share availability.',
  },
  {
    id: 'deep-cleaning',
    index: '02',
    title: 'Deep Cleaning',
    shortDesc:
      'Intensive top-to-bottom sanitization targeting hidden dust, corners, window tracks, fixtures, and stubborn buildup.',
    highlights: ['Window tracks & glass detailing', 'High-reach ceiling & vent cleaning', 'Thorough baseboard scrubbing'],
    image: MEDIA.deepCleaning,
    imageAlt: 'Professional cleaner wiping a sunlit marble table with a blue microfiber cloth',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Deep Cleaning services. Please share availability.',
  },
  {
    id: 'kitchen-cleaning',
    index: '03',
    title: 'Kitchen Cleaning',
    shortDesc:
      'Focused degreasing and sanitization for countertops, sinks, backsplashes, cabinets, and stainless steel surfaces.',
    highlights: ['Oil & grease removal on tiles', 'Countertop & sink sanitization', 'Exterior chimney & cabinet wipe'],
    image: MEDIA.kitchenCleaning,
    imageAlt: 'Sparkling modern kitchen with polished quartz counters and stainless steel hood',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Kitchen Cleaning services. Please share availability.',
  },
  {
    id: 'bathroom-cleaning',
    index: '04',
    title: 'Bathroom Cleaning',
    shortDesc:
      'Restorative descaling and disinfection for glass shower partitions, chrome taps, tiles, grout lines, and vanities.',
    highlights: ['Hard-water stain descaling', 'Tile & grout scrubbing', 'Mirror, sink & glass polishing'],
    image: MEDIA.bathroomCleaning,
    imageAlt: 'Spotless luxury bathroom with clear glass shower enclosure and folded navy towels',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Bathroom Cleaning services. Please share availability.',
  },
  {
    id: 'sofa-cleaning',
    index: '05',
    title: 'Sofa Cleaning',
    shortDesc:
      'Fabric-safe upholstery refresh to lift settled dust, light stains, and odors so seating feels renewed and soft.',
    highlights: ['Gentle deep vacuuming', 'Fabric-friendly spot care', 'Cushion & seam detailing'],
    image: MEDIA.sofaCleaning,
    imageAlt: 'Freshly cleaned modern grey fabric sofa with navy and ice-blue cushions',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Sofa Cleaning services. Please share availability.',
  },
  {
    id: 'move-in-out',
    index: '06',
    title: 'Move-in & Move-out Cleaning',
    shortDesc:
      'Spotless turnover cleaning for empty apartments before handover or welcoming you into a fresh new home.',
    highlights: ['Empty wardrobe & cabinet wipe', 'Full tile & balcony washing', 'Glass sliding doors & sills'],
    image: MEDIA.moveInCleaning,
    imageAlt: 'Gleaming empty modern unfurnished apartment with mirror-polished floors',
    enquiryMessage:
      'Hello Jalsa Home Cleaning, I would like to enquire about Move-in & Move-out Cleaning services. Please share availability.',
  },
];

export interface ComparisonScene {
  id: 'kitchen' | 'bathroom' | 'sofa';
  label: string;
  title: string;
  description: string;
  image: string;
  filterClass: string;
  overlayStyle: 'kitchen' | 'bathroom' | 'sofa';
  alt: string;
}

export const COMPARISON_SCENES: ComparisonScene[] = [
  {
    id: 'kitchen',
    label: 'Kitchen',
    title: 'Kitchen Surface & Degreasing Transformation',
    description: 'From dull grease haze and smudged tiles to crisp quartz shine and spotless stainless steel.',
    image: MEDIA.kitchenCleaning,
    filterClass: 'before-filter-kitchen',
    overlayStyle: 'kitchen',
    alt: 'Before and after kitchen cleaning comparison',
  },
  {
    id: 'bathroom',
    label: 'Bathroom',
    title: 'Glass Partition & Marble Descaling',
    description: 'Removing cloudy hard-water spots and dull soap film to restore crystal-clear spa brilliance.',
    image: MEDIA.bathroomCleaning,
    filterClass: 'before-filter-bathroom',
    overlayStyle: 'bathroom',
    alt: 'Before and after bathroom cleaning comparison',
  },
  {
    id: 'sofa',
    label: 'Living & Sofa',
    title: 'Upholstery & Floor Brightness Renewal',
    description: 'Lifting settled dust and dull surface film so cushions, rugs, and wooden floors feel fresh again.',
    image: MEDIA.sofaCleaning,
    filterClass: 'before-filter-sofa',
    overlayStyle: 'sofa',
    alt: 'Before and after living room sofa cleaning comparison',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  alt: string;
  spanClass?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-living',
    title: 'Sunlit Living Room Polish',
    category: 'Home Cleaning',
    image: MEDIA.heroLiving,
    alt: 'Spotless sunlit living room with mirror-polished marble floor',
    spanClass: 'md:col-span-2',
  },
  {
    id: 'g-kitchen',
    title: 'Modern Quartz Kitchen Care',
    category: 'Kitchen Cleaning',
    image: MEDIA.kitchenCleaning,
    alt: 'Freshly cleaned modern kitchen island and stainless hood',
  },
  {
    id: 'g-bathroom',
    title: 'Crystal Glass Shower Finish',
    category: 'Bathroom Cleaning',
    image: MEDIA.bathroomCleaning,
    alt: 'Sparkling marble bathroom with clear glass enclosure',
  },
  {
    id: 'g-deep',
    title: 'Detail-Focused Surface Care',
    category: 'Deep Cleaning',
    image: MEDIA.deepCleaning,
    alt: 'Uniformed cleaner wiping marble dining surface with cyan microfiber cloth',
  },
  {
    id: 'g-sofa',
    title: 'Refreshed Fabric Seating',
    category: 'Sofa Cleaning',
    image: MEDIA.sofaCleaning,
    alt: 'Spotless light grey fabric sofa with deep navy pillows',
  },
  {
    id: 'g-movein',
    title: 'Ready-to-Move Vacant Suite',
    category: 'Move-in & Move-out',
    image: MEDIA.moveInCleaning,
    alt: 'Empty modern apartment with gleaming porcelain floors and large balcony windows',
    spanClass: 'md:col-span-2',
  },
];

export interface WhyItem {
  id: string;
  title: string;
  description: string;
}

export const WHY_CHOOSE_ITEMS: WhyItem[] = [
  {
    id: 'professional',
    title: 'Professional Cleaning',
    description: 'Trained, courteous crew following a thorough room-by-room checklist with proper tools and supplies.',
  },
  {
    id: 'affordable',
    title: 'Affordable Pricing',
    description: 'Straightforward flat rates for 1 BHK, 2 BHK, and 3 BHK homes with zero hidden charges or surprises.',
  },
  {
    id: 'reliable',
    title: 'Reliable Service',
    description: 'Punctual arrivals, careful handling of home interiors, and consistent quality you can count on every visit.',
  },
  {
    id: 'easy-booking',
    title: 'Easy Booking',
    description: 'Estimate your price in seconds and send your booking directly on WhatsApp without lengthy forms.',
  },
  {
    id: 'attention',
    title: 'Attention to Detail',
    description: 'From switchboards and window tracks to taps and glass partitions, every small corner gets proper care.',
  },
];

export interface ReviewItem {
  id: string;
  name: string;
  property: string;
  rating: number;
  comment: string;
  isPlaceholder: boolean;
}

export const PLACEHOLDER_REVIEWS: ReviewItem[] = [
  {
    id: 'rev-1',
    name: 'Placeholder Customer 1',
    property: '2 BHK · Furnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with a real client review highlighting kitchen degreasing, punctual arrival, and spotless living room floors.',
    isPlaceholder: true,
  },
  {
    id: 'rev-2',
    name: 'Placeholder Customer 2',
    property: '3 BHK · Unfurnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with a real move-in cleaning review sharing how fresh the empty apartment looked before moving furniture in.',
    isPlaceholder: true,
  },
  {
    id: 'rev-3',
    name: 'Placeholder Customer 3',
    property: '1 BHK · Furnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with a real client quote about bathroom descaling, transparent pricing, and quick WhatsApp booking.',
    isPlaceholder: true,
  },
  {
    id: 'rev-4',
    name: 'Placeholder Customer 4',
    property: '2 BHK · Unfurnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with verified homeowner feedback describing the team’s attention to window tracks, fans, and corners.',
    isPlaceholder: true,
  },
  {
    id: 'rev-5',
    name: 'Placeholder Customer 5',
    property: '3 BHK · Furnished',
    rating: 5,
    comment:
      'Sample testimonial: Replace with actual customer experience mentioning sofa refresh results and courteous staff.',
    isPlaceholder: true,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  showPriceTable?: boolean;
  showContact?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-book',
    question: 'How can I book a cleaning?',
    answer:
      'Select your home size (1 BHK, 2 BHK, or 3 BHK) and property type (Furnished or Unfurnished) in the Price Calculator above. Click "Book via WhatsApp" to send your prefilled request directly to our team, and we will confirm your slot promptly.',
  },
  {
    id: 'faq-price',
    question: 'What is the cleaning price?',
    answer:
      'Our cleaning packages use transparent flat pricing based on property size and furnishing status, with no hidden charges:',
    showPriceTable: true,
  },
  {
    id: 'faq-furnished',
    question: 'Do you provide furnished home cleaning?',
    answer:
      'Yes. We provide complete furnished home cleaning for 1 BHK (₹4,200), 2 BHK (₹6,499), and 3 BHK (₹7,999) homes, taking careful attention around furniture, shelves, sofas, wardrobes, and household fixtures.',
  },
  {
    id: 'faq-unfurnished',
    question: 'Do you provide unfurnished home cleaning?',
    answer:
      'Yes. We provide unfurnished home cleaning ideal for move-in, move-out, or newly handed-over apartments: 1 BHK (₹3,500), 2 BHK (₹5,500), and 3 BHK (₹6,999).',
  },
  {
    id: 'faq-contact',
    question: 'How can I contact Jalsa Cleaning?',
    answer:
      'You can reach Jalsa Home Cleaning directly via WhatsApp or phone at +91 93264 54963 for bookings, service enquiries, and scheduling assistance.',
    showContact: true,
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
] as const;
