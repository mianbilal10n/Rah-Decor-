/**
 * Centralized editable business configuration for Rah Decor.
 *
 * OWNER EDIT GUIDE:
 * - Update unconfirmed details (domain, email, address, socialLinks, confirmedServiceAreas)
 *   only once officially verified.
 * - Toggle `confirmed: false` on any planning or decoration service you do not wish to display.
 * - Replace `portfolioItems` placeholder entries with genuine Rah Decor photographs and verified details.
 * - Add verified customer reviews to `testimonials`; the section remains hidden while empty.
 */

export type PortfolioCategory =
  | 'All'
  | 'Wedding Ceremonies'
  | 'Wedding Receptions'
  | 'Wedding Stages'
  | 'Floral Styling'
  | 'Tablescapes'
  | 'Wedding Entrances'
  | 'Other Wedding Events';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  confirmed: boolean;
  whatsappContext: string;
  note?: string;
}

export interface StyleInspirationItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  imageAlt: string;
  whatsappContext: string;
}

export interface PortfolioItem {
  id: string;
  category: Exclude<PortfolioCategory, 'All'>;
  title: string;
  description?: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  /** Set `src` to a genuine Rah Decor photograph path/URL when supplied by the owner. */
  src: string | null;
  alt: string;
  isPlaceholder: boolean;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  coupleName: string;
  eventLocation?: string;
  eventDate?: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  editableNote?: string;
}

export interface BrandValue {
  number: string;
  title: string;
  description: string;
}

export interface EnquiryStep {
  step: string;
  title: string;
  description: string;
}

export const INSPIRATION_MEDIA = {
  heroReception: '/src/assets/images/hero_wedding_reception_1797959937506.jpg',
  aboutAtelier: '/src/assets/images/about_wedding_atelier_1797959937736.jpg',
  ceremonyArch: '/src/assets/images/ceremony_floral_styling_1797959935879.jpg',
  receptionTablescape: '/src/assets/images/reception_tablescape_gold_1797959938027.jpg',
  stageBackdrop: '/src/assets/images/stage_backdrop_minimalist_1797959936976.jpg',
  floralAisle: '/src/assets/images/floral_aisle_dreamscape_1797959939387.jpg',
} as const;

export const BusinessConfig = {
  business: {
    name: 'Rah Decor',
    category: 'Wedding Planner & Wedding Decorator',
    tagline: 'Your Vision. Your Celebration. Beautifully Brought Together.',
    displayPhone: '+1 236-234-3300',
    localPhone: '236-234-3300',
    whatsappNumber: '12362343300',
    whatsappUrl: 'https://wa.me/12362343300',
    telUrl: 'tel:+12362343300',
    country: 'Canada',
    province: 'British Columbia',
    provinceCode: 'BC',
    city: 'Vancouver',
    locationDisplay: 'Vancouver, British Columbia, Canada',
    locationShort: 'Vancouver, BC',
    locale: 'en-CA',
    timezone: 'America/Vancouver',
    currency: 'CAD',

    // Unconfirmed details — intentionally left empty/null until verified by the business owner.
    websiteDomain: null as string | null,
    email: null as string | null,
    streetAddress: null as string | null,
    confirmedSurroundingAreas: [] as string[],
    socialLinks: {
      instagram: null as string | null,
      facebook: null as string | null,
      pinterest: null as string | null,
    },
  },

  seo: {
    title: 'Rah Decor | Wedding Planner & Decorator in Vancouver, BC',
    description:
      'Planning a wedding in Vancouver? Discover Rah Decor for wedding planning and elegant wedding decoration. Enquire about your celebration and discuss your vision.',
    canonicalPlaceholder: 'https://YOUR-DOMAIN.CA/',
    keywords: [
      'Wedding Planner Vancouver',
      'Wedding Planner in Vancouver',
      'Wedding Decorator Vancouver',
      'Wedding Decoration Vancouver',
      'Wedding Planning Services Vancouver',
      'Wedding Styling Vancouver',
      'Wedding Event Planner Vancouver',
      'Wedding Reception Decoration Vancouver',
      'Wedding Ceremony Decoration Vancouver',
      'Floral Wedding Decoration Vancouver',
      'Wedding Stage Decoration Vancouver',
    ],
  },

  planningServices: [
    {
      id: 'full-wedding-planning',
      number: '01',
      title: 'Full Wedding Planning',
      description:
        'Bring your wedding vision together through organised planning, thoughtful coordination and support across the important details of your celebration.',
      confirmed: true,
      whatsappContext: 'Full Wedding Planning',
    },
    {
      id: 'partial-wedding-planning',
      number: '02',
      title: 'Partial Wedding Planning',
      description:
        'Get support with selected wedding planning requirements while keeping control of the parts of your celebration you wish to organise yourself.',
      confirmed: true,
      whatsappContext: 'Partial Wedding Planning',
    },
    {
      id: 'wedding-day-coordination',
      number: '03',
      title: 'Wedding Day Coordination',
      description:
        'Enjoy a more organised wedding day with thoughtful coordination of the agreed schedule and event details.',
      confirmed: true,
      whatsappContext: 'Wedding Day Coordination',
    },
    {
      id: 'wedding-timeline-planning',
      number: '04',
      title: 'Wedding Timeline Planning',
      description:
        'Create a clear event schedule that helps organise the key moments of your wedding celebration.',
      confirmed: true,
      whatsappContext: 'Wedding Timeline Planning',
    },
    {
      id: 'venue-coordination',
      number: '05',
      title: 'Venue Coordination',
      description:
        'Coordinate venue-related arrangements and important details for your wedding celebration once confirmed directly with the studio.',
      confirmed: true,
      whatsappContext: 'Venue Coordination',
    },
    {
      id: 'vendor-coordination',
      number: '06',
      title: 'Vendor Coordination',
      description:
        'Help bring the different elements of your wedding together through communication and coordination with your selected vendors.',
      confirmed: true,
      whatsappContext: 'Vendor Coordination',
    },
    {
      id: 'wedding-ceremony-planning',
      number: '07',
      title: 'Wedding Ceremony Planning',
      description:
        'Structure the flow, layout cues and key moments of your ceremony so every transition feels composed and unhurried.',
      confirmed: true,
      whatsappContext: 'Wedding Ceremony Planning',
    },
    {
      id: 'wedding-reception-planning',
      number: '08',
      title: 'Wedding Reception Planning',
      description:
        'Plan the sequence and atmosphere of your reception celebration around your chosen venue, guest experience and schedule.',
      confirmed: true,
      whatsappContext: 'Wedding Reception Planning',
    },
    {
      id: 'wedding-design-consultation',
      number: '09',
      title: 'Wedding Design Consultation',
      description:
        'Explore colour direction, floral moods, styling concepts and decorative details tailored to your vision before moving forward.',
      confirmed: true,
      whatsappContext: 'Wedding Design Consultation',
    },
    {
      id: 'personalised-wedding-planning',
      number: '10',
      title: 'Personalised Wedding Planning',
      description:
        'Discuss a tailored combination of planning support shaped around the celebrations and priorities most meaningful to you.',
      confirmed: true,
      whatsappContext: 'Personalised Wedding Planning',
    },
  ] satisfies ServiceItem[],

  decorationServices: [
    {
      id: 'ceremony-decoration',
      number: '01',
      title: 'Wedding Ceremony Decoration',
      description:
        'Create a beautiful ceremony setting with elegant decorative details and thoughtful styling that complements your special moment.',
      image: INSPIRATION_MEDIA.ceremonyArch,
      imageAlt: 'Visual inspiration: indoor wedding ceremony arch with ivory florals and candlelight',
      featured: true,
      confirmed: true,
      whatsappContext: 'Wedding Ceremony Decoration',
    },
    {
      id: 'reception-decoration',
      number: '02',
      title: 'Wedding Reception Decoration',
      description:
        'Transform your reception space into an inviting celebration environment with carefully styled details and a cohesive visual concept.',
      image: INSPIRATION_MEDIA.heroReception,
      imageAlt: 'Visual inspiration: airy reception hall styled with sheer ivory drapery and warm candlelight',
      featured: true,
      confirmed: true,
      whatsappContext: 'Wedding Reception Decoration',
    },
    {
      id: 'stage-decoration',
      number: '03',
      title: 'Wedding Stage Decoration',
      description:
        'Design a beautiful focal point for your celebration with refined backdrops, elegant decorative elements and thoughtful styling.',
      image: INSPIRATION_MEDIA.stageBackdrop,
      imageAlt: 'Visual inspiration: layered ivory plaster sweetheart stage with asymmetrical white orchid arrangements',
      featured: true,
      confirmed: true,
      whatsappContext: 'Wedding Stage Decoration',
    },
    {
      id: 'floral-decoration',
      number: '04',
      title: 'Floral Decoration',
      description:
        'Bring softness and natural beauty to your wedding through thoughtfully styled floral arrangements and decorative accents.',
      image: INSPIRATION_MEDIA.floralAisle,
      imageAlt: 'Visual inspiration: tall white delphinium and ivory rose arrangements along a sunlit corridor',
      featured: true,
      confirmed: true,
      whatsappContext: 'Floral Decoration',
    },
    {
      id: 'table-styling',
      number: '05',
      title: 'Table Styling',
      description:
        'Create an elegant dining atmosphere with carefully considered table details, coordinated styling and beautiful presentation.',
      image: INSPIRATION_MEDIA.receptionTablescape,
      imageAlt: 'Visual inspiration: linen dining table with champagne napkins, antique gold flatware and taper candles',
      featured: true,
      confirmed: true,
      whatsappContext: 'Table Styling',
    },
    {
      id: 'entrance-decoration',
      number: '06',
      title: 'Entrance Decoration',
      description:
        'Welcome your guests with an elegant entrance that introduces the atmosphere of your celebration.',
      image: INSPIRATION_MEDIA.aboutAtelier,
      imageAlt: 'Visual inspiration: delicate styling textures, linen swatches and ivory florals arranged on stone',
      featured: true,
      confirmed: true,
      whatsappContext: 'Wedding Entrance Decoration',
    },
    {
      id: 'backdrop-styling',
      number: '07',
      title: 'Wedding Backdrop Styling',
      description:
        'Frame key ceremony, reception or portrait moments with bespoke draping, layered panels and subtle botanical accents.',
      confirmed: true,
      whatsappContext: 'Wedding Backdrop Styling',
    },
    {
      id: 'centrepiece-decoration',
      number: '08',
      title: 'Centrepiece Decoration',
      description:
        'Anchor every guest table with balanced floral vessels, tapered candlelight and curated decorative textures.',
      confirmed: true,
      whatsappContext: 'Centrepiece Decoration',
    },
    {
      id: 'aisle-decoration',
      number: '09',
      title: 'Aisle Decoration',
      description:
        'Guide the eye down the aisle with understated floral meadows, silk runners and softly glowing glass cylinders.',
      confirmed: true,
      whatsappContext: 'Aisle Decoration',
    },
    {
      id: 'welcome-sign-styling',
      number: '10',
      title: 'Welcome Sign Styling',
      description:
        'Pair your arrival signage with gentle floral touches and cohesive framing that sets the tone from the first step.',
      confirmed: true,
      whatsappContext: 'Welcome Sign Styling',
    },
    {
      id: 'sweetheart-table-styling',
      number: '11',
      title: 'Sweetheart Table Styling',
      description:
        'Create an intimate focal setting for the couple featuring layered linens, soft candlelight and delicate florals.',
      confirmed: true,
      whatsappContext: 'Sweetheart Table Styling',
    },
    {
      id: 'custom-wedding-themes',
      number: '12',
      title: 'Custom Wedding Themes',
      description:
        'Bring your personal ideas to life through a wedding styling concept developed around your preferred look and atmosphere.',
      confirmed: true,
      whatsappContext: 'Custom Wedding Themes',
    },
    {
      id: 'luxury-wedding-styling',
      number: '13',
      title: 'Luxury Wedding Styling',
      description:
        'Compose a cohesive, elevated visual experience uniting colour palette, textures, drapery, florals and candlelight.',
      confirmed: true,
      whatsappContext: 'Luxury Wedding Styling',
    },
  ] satisfies ServiceItem[],

  styleInspirations: [
    {
      id: 'timeless-romance',
      title: 'Timeless Romance',
      subtitle: 'Soft ivory & candlelight',
      description:
        'Billowing drapery, classic garden roses and warm brass taper candles creating an intimate, enduring atmosphere.',
      image: INSPIRATION_MEDIA.ceremonyArch,
      imageAlt: 'Timeless Romance aesthetic inspiration featuring white floral ceremony arch and glass pillar candles',
      whatsappContext: 'Timeless Romance wedding style inspiration',
    },
    {
      id: 'modern-minimalist',
      title: 'Modern Minimalist',
      subtitle: 'Architectural calm',
      description:
        'Clean sculptural panels, monochromatic ivory layers and restrained warm illumination for contemporary celebrations.',
      image: INSPIRATION_MEDIA.stageBackdrop,
      imageAlt: 'Modern Minimalist aesthetic inspiration with curved matte plaster panels and white orchids',
      whatsappContext: 'Modern Minimalist wedding style inspiration',
    },
    {
      id: 'classic-elegance',
      title: 'Classic Elegance',
      subtitle: 'Refined table artistry',
      description:
        'Crisp natural linens, champagne silk napkins, antique gold flatware and low sculptural floral centrepieces.',
      image: INSPIRATION_MEDIA.receptionTablescape,
      imageAlt: 'Classic Elegance aesthetic inspiration displaying refined ivory table setting with gold flatware',
      whatsappContext: 'Classic Elegance wedding style inspiration',
    },
    {
      id: 'floral-dreamscape',
      title: 'Floral Dreamscape',
      subtitle: 'Abundant botanical beauty',
      description:
        'Airy vertical florals, soft ivory delphiniums and layered meadow compositions that frame every guest arrival.',
      image: INSPIRATION_MEDIA.floralAisle,
      imageAlt: 'Floral Dreamscape aesthetic inspiration with towering ivory floral corridor arrangements',
      whatsappContext: 'Floral Dreamscape wedding style inspiration',
    },
  ] satisfies StyleInspirationItem[],

  portfolioCategories: [
    'All',
    'Wedding Ceremonies',
    'Wedding Receptions',
    'Wedding Stages',
    'Floral Styling',
    'Tablescapes',
    'Wedding Entrances',
    'Other Wedding Events',
  ] satisfies PortfolioCategory[],

  /**
   * IMPORTANT: No genuine Rah Decor photographs have been provided yet.
   * Each entry below is clearly marked as an owner replacement slot so
   * inspiration imagery is never misrepresented as completed client work.
   * To publish real work: set `src` to the verified photo path/URL and `isPlaceholder: false`.
   */
  portfolioItems: [
    {
      id: 'slot-ceremony-01',
      category: 'Wedding Ceremonies',
      title: 'Ceremony Project Slot',
      description: 'Replace with verified Rah Decor ceremony photography and confirmed venue note.',
      aspect: 'portrait',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor wedding ceremony photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-reception-01',
      category: 'Wedding Receptions',
      title: 'Reception Project Slot',
      description: 'Replace with verified Rah Decor reception styling photography.',
      aspect: 'landscape',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor wedding reception photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-stage-01',
      category: 'Wedding Stages',
      title: 'Stage & Backdrop Slot',
      description: 'Replace with verified Rah Decor wedding stage photography.',
      aspect: 'wide',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor wedding stage photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-floral-01',
      category: 'Floral Styling',
      title: 'Floral Styling Slot',
      description: 'Replace with verified Rah Decor floral arrangement photography.',
      aspect: 'portrait',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor floral styling photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-tablescape-01',
      category: 'Tablescapes',
      title: 'Tablescape Project Slot',
      description: 'Replace with verified Rah Decor dining table styling photography.',
      aspect: 'landscape',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor tablescape photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-entrance-01',
      category: 'Wedding Entrances',
      title: 'Entrance Styling Slot',
      description: 'Replace with verified Rah Decor wedding entrance and welcome signage photography.',
      aspect: 'portrait',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor wedding entrance photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-other-01',
      category: 'Other Wedding Events',
      title: 'Wedding Celebration Slot',
      description: 'Replace with verified Rah Decor photography from additional wedding celebrations.',
      aspect: 'landscape',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor celebration photography',
      isPlaceholder: true,
    },
    {
      id: 'slot-reception-02',
      category: 'Wedding Receptions',
      title: 'Candlelight Dining Slot',
      description: 'Replace with verified Rah Decor evening reception detail photography.',
      aspect: 'landscape',
      src: null,
      alt: 'Placeholder frame awaiting verified Rah Decor evening reception photography',
      isPlaceholder: true,
    },
  ] satisfies PortfolioItem[],

  brandValues: [
    {
      number: '01',
      title: 'Personalised Wedding Concepts',
      description: 'Thoughtful planning and styling ideas shaped around each couple’s preferences, palette and celebration.',
    },
    {
      number: '02',
      title: 'Planning and Decoration in One Place',
      description: 'A unified point of conversation for both wedding coordination and visual event styling.',
    },
    {
      number: '03',
      title: 'Creative Styling',
      description: 'Refined compositions combining florals, drapery, linens and decorative details with calm restraint.',
    },
    {
      number: '04',
      title: 'Attention to Detail',
      description: 'Careful consideration across every setting, from welcome signage and aisles to guest dining tables.',
    },
    {
      number: '05',
      title: 'Thoughtful Event Organisation',
      description: 'Clear discussions and structured scheduling designed to support a calm, well-paced celebration.',
    },
    {
      number: '06',
      title: 'Customer-Focused Communication',
      description: 'Direct, approachable conversations over WhatsApp or phone to discuss your wedding requirements clearly.',
    },
    {
      number: '07',
      title: 'Wedding Designs That Reflect Your Vision',
      description: 'Concepts built around the atmosphere you want to share with family and guests rather than rigid templates.',
    },
  ] satisfies BrandValue[],

  enquirySteps: [
    {
      step: 'Step 01',
      title: 'Share Your Wedding Vision',
      description: 'Tell us about your wedding, preferred style and the celebration you are planning.',
    },
    {
      step: 'Step 02',
      title: 'Discuss Your Requirements',
      description: 'Share your planning and decoration requirements with Rah Decor.',
    },
    {
      step: 'Step 03',
      title: 'Review the Details',
      description: 'Discuss the proposed arrangements, services and next steps directly with the business.',
    },
    {
      step: 'Step 04',
      title: 'Get Ready for Your Celebration',
      description: 'Prepare for your special day with your agreed wedding arrangements.',
    },
  ] satisfies EnquiryStep[],

  /**
   * Keep empty until verified customer feedback is supplied by the business owner.
   * Example entry format when ready:
   * {
   *   id: 'review-1',
   *   quote: 'Verified quote text here.',
   *   coupleName: 'First Name & First Name',
   *   eventLocation: 'Vancouver, BC',
   *   eventDate: 'September 2026',
   * }
   */
  testimonials: [] as TestimonialItem[],

  faqs: [
    {
      id: 'faq-planning-services',
      question: 'What wedding planning services does Rah Decor provide?',
      answer:
        'Rah Decor offers enquiries for full wedding planning, partial wedding planning, wedding day coordination, timeline planning, design consultations and related ceremony or reception planning support. Please contact Rah Decor directly to confirm the exact scope of services for your celebration.',
      editableNote: 'Owner review: confirm final list of active planning services.',
    },
    {
      id: 'faq-decoration-vancouver',
      question: 'Do you offer wedding decoration in Vancouver?',
      answer:
        'Yes. Rah Decor focuses on wedding planning and wedding decoration for couples in Vancouver, British Columbia, Canada. Reach out with your wedding date and venue details to discuss your requirements.',
    },
    {
      id: 'faq-both-services',
      question: 'Can I enquire about both wedding planning and decoration?',
      answer:
        'Absolutely. Rah Decor brings both wedding planning and wedding decoration together in one conversation. You can select one discipline or enquire about combining both for a cohesive celebration.',
    },
    {
      id: 'faq-personalised-theme',
      question: 'Can I request a personalised wedding theme?',
      answer:
        'Yes. Couples are warmly invited to share their preferred colour palette, aesthetic inspiration and atmosphere ideas so Rah Decor can discuss a custom styling concept suited to their celebration.',
    },
    {
      id: 'faq-inspiration-photos',
      question: 'Can I share wedding inspiration photographs?',
      answer:
        'Yes. Once you start a conversation on WhatsApp, you are welcome to share inspiration photographs, colour references and venue images to help illustrate the look you envision.',
    },
    {
      id: 'faq-day-coordination',
      question: 'Do you help with wedding day coordination?',
      answer:
        'Wedding day coordination is available to enquire about. Reach out directly with your event date and outline to confirm availability and discuss the agreed schedule details.',
      editableNote: 'Owner review: confirm exact day-of coordination inclusions.',
    },
    {
      id: 'faq-ceremony-reception',
      question: 'Can I enquire about ceremony and reception decoration?',
      answer:
        'Yes. You may enquire about ceremony decoration, reception decoration, wedding stage backdrops, floral styling, table styling, aisles and entrance setups individually or together.',
    },
    {
      id: 'faq-service-areas',
      question: 'Which areas do you serve?',
      answer:
        'Vancouver, British Columbia, Canada is Rah Decor’s primary focus. If your wedding is taking place elsewhere in British Columbia or the surrounding Lower Mainland, please contact us directly to confirm coverage for your venue location.',
      editableNote: 'Owner review: list confirmed surrounding municipalities if applicable.',
    },
    {
      id: 'faq-availability',
      question: 'How can I enquire about availability?',
      answer:
        'Please share your wedding date, venue or city and required services via our enquiry form, WhatsApp or telephone. Please note that submitting an enquiry does not automatically confirm a booking; availability and next steps are discussed directly with Rah Decor.',
    },
    {
      id: 'faq-contact',
      question: 'How can I contact Rah Decor?',
      answer:
        'You can reach Rah Decor directly by phone or WhatsApp at +1 236-234-3300. Use any WhatsApp enquiry button on this website to send a pre-filled message with your wedding details.',
    },
  ] satisfies FAQItem[],

  enquiryServiceOptions: [
    'Wedding Planning',
    'Wedding Day Coordination',
    'Wedding Decoration',
    'Wedding Ceremony Decoration',
    'Wedding Reception Decoration',
    'Floral Styling',
    'Table Styling',
    'Other',
  ],

  weddingStyleOptions: [
    'Undecided / Open to Ideas',
    'Timeless Romance',
    'Modern Minimalist',
    'Classic Elegance',
    'Floral Dreamscape',
    'Custom Concept',
  ],

  legal: {
    lastUpdated: 'Editable draft — update upon owner & legal review',
    privacySections: [
      {
        heading: '1. Overview & Owner Review Notice',
        body: 'This Privacy Policy template is prepared for Rah Decor (Vancouver, British Columbia, Canada) and should be reviewed by the business owner and qualified Canadian legal counsel prior to formal publication. It considers principles reflected in Canada’s Personal Information Protection and Electronic Documents Act (PIPEDA) and British Columbia’s Personal Information Protection Act (PIPA) without constituting legal advice or compliance certification.',
      },
      {
        heading: '2. Information You Choose to Share',
        body: 'This website does not store your enquiry form submissions on a backend server or database. When you complete the enquiry form and select "Inquire on WhatsApp", the information you enter (such as your name, email address, phone number, wedding date, venue or city, selected services and message notes) is formatted locally in your browser to pre-fill a WhatsApp message addressed to Rah Decor (+1 236-234-3300).',
      },
      {
        heading: '3. Third-Party Platform Notice',
        body: 'When you choose to continue to WhatsApp (a Meta platform), your message and metadata are subject to WhatsApp’s own privacy policy and terms of service. Rah Decor does not control third-party platforms.',
      },
      {
        heading: '4. Cookies & Tracking',
        body: 'This website does not deploy non-essential marketing trackers, advertising pixels or analytics cookies. Should Rah Decor elect to add analytics or cookie-based services in the future, appropriate disclosure and consent controls should be implemented prior to activation.',
      },
      {
        heading: '5. Optional Marketing Communications',
        body: 'Any optional marketing consent checkbox on the enquiry form is kept separate from submitting a wedding enquiry. Providing optional consent is never a condition of enquiring about services.',
      },
      {
        heading: '6. Contact for Privacy Questions',
        body: 'For privacy questions or requests regarding personal information previously shared directly with Rah Decor, please contact Rah Decor at +1 236-234-3300 (Vancouver, British Columbia, Canada). Add an official business privacy email here once confirmed.',
      },
    ],
    termsSections: [
      {
        heading: '1. Editable Draft Notice',
        body: 'These Terms and Conditions serve as an editable starter template for Rah Decor (Vancouver, British Columbia, Canada). Final terms, booking agreements, payment schedules, rescheduling policies and cancellation terms must be supplied and reviewed by the business owner and legal counsel.',
      },
      {
        heading: '2. Enquiries Do Not Confirm Bookings',
        body: 'Submitting an enquiry through this website, calling +1 236-234-3300 or messaging Rah Decor on WhatsApp expresses interest only. It does not confirm date availability, service pricing or a binding booking agreement. All bookings are confirmed solely through direct written agreement with Rah Decor.',
      },
      {
        heading: '3. Pricing & Currency',
        body: 'Where pricing is discussed directly or published in the future for Canadian clients, amounts are expressed in Canadian dollars (CAD) unless explicitly stated otherwise. No unconfirmed pricing or package guarantees appear on this website.',
      },
      {
        heading: '4. Inspiration Imagery & Portfolio Representation',
        body: 'Editorial photographs displayed in the hero, services and style aesthetic sections are provided solely as visual inspiration to convey mood and direction. Genuine completed Rah Decor project photographs will be published in the Our Work gallery as supplied and verified by the business.',
      },
      {
        heading: '5. Service Coverage',
        body: 'Rah Decor’s initial target market is Vancouver, British Columbia, Canada. Any travel or service requests for surrounding municipalities are confirmed directly with Rah Decor prior to agreement.',
      },
      {
        heading: '6. Governing Jurisdiction',
        body: 'These website terms are intended to reflect general commercial context in British Columbia, Canada. Update governing-law wording following formal legal review prior to launch.',
      },
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `${BusinessConfig.business.whatsappUrl}?text=${encoded}`;
}

export function buildServiceWhatsAppMessage(serviceName: string): string {
  return [
    'Hello Rah Decor!',
    '',
    `I am interested in enquiring about ${serviceName} for my upcoming wedding in Vancouver, BC.`,
    '',
    'Wedding Date: [To be shared]',
    'Event Location / Venue: [Venue / City]',
    'Additional Details: [Optional notes]',
    '',
    'Could you please share the next steps?',
    'Thank you.',
  ].join('\n');
}

export function buildGeneralWhatsAppMessage(): string {
  return [
    'Hello Rah Decor!',
    '',
    'I am interested in enquiring about your wedding planning and decoration services.',
    '',
    'Name: [Customer Name]',
    'Wedding Date: [Wedding Date]',
    'Event Location: [Venue / City]',
    'Services Required: [Selected Services]',
    'Wedding Style: [Preferred Style]',
    'Additional Details: [Requirements]',
    '',
    'Could you please share the next steps?',
    'Thank you.',
  ].join('\n');
}

/** Format YYYY-MM-DD date string using Canadian English & America/Vancouver timezone */
export function formatCanadianDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: BusinessConfig.business.timezone,
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(dateObj);
}
