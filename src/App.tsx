import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  Clock,
  ExternalLink,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Star,
  X,
} from 'lucide-react';
import {
  ArtisanalTeaIllustration,
  CoffeeBeanDoodle,
  InkArrowDoodle,
  LatteSwirlDoodle,
  OrganicWave,
  SparkleDoodle,
  SteamLinesDoodle,
  YellowSquiggleConnector,
} from './components/CoffeeDoodles';
import { SafeCafeImage } from './components/SafeCafeImage';

// ============================================================================
// EDITABLE SITE CONFIG — Update cafe details, links & menu offerings here
// ============================================================================
type MenuCategory =
  | 'Coffee & Tea'
  | 'Mains & Pizza'
  | 'Sandwiches & Salads'
  | 'Desserts';

interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  highlight?: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageClassName?: string;
  useTeaIllustration?: boolean;
  whatsappLabel: string;
}

const SITE_CONFIG = {
  cafeName: 'Powered by Women Cafe Crew Brew',
  shortName: 'Cafe Crew Brew',
  branch: 'Sarita Vihar',
  address:
    'Shop No. 9&4, DDA, H-Block Market, near Punjab & Sind Bank, Pocket H, Sarita Vihar, New Delhi, Delhi 110076',
  landmark: 'Near Punjab & Sind Bank, H-Block Market, Sarita Vihar',
  phoneDisplay: '098910 45891',
  phoneTel: '+919891045891',
  whatsappNumber: '919891045891',
  hoursLabel: 'Mon–Sun: 9:00 AM – 12:00 AM',
  openHour24: 9,
  closeHour24: 24,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Powered+by+Women+Cafe+Crew+Brew+Shop+No+9%264+H-Block+Market+Sarita+Vihar+New+Delhi',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Powered%20by%20Women%20Cafe%20Crew%20Brew%20H-Block%20Market%20Sarita%20Vihar%20New%20Delhi&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Leave empty ("") to keep hidden until ready
  instagramUrl: '',
  swiggyDineoutUrl: '',
  menuNote:
    "Ask at the counter or message on WhatsApp for today's full menu & INR prices.",
  menuItems: [
    {
      id: 'hot-iced-coffee',
      name: 'Signature Hot & Iced Coffee',
      category: 'Coffee & Tea',
      highlight: 'Bestseller',
      description:
        'Rich espresso blends, cold brews, mochas, and velvety frappes crafted fresh to order.',
      image: '/src/assets/images/menu_coffee_iced_1797848633310.jpg',
      imageAlt: 'Hot cappuccino with latte art beside a tall layered iced mocha frappe',
      imageClassName: 'w-full h-full object-cover object-center',
      whatsappLabel: 'Signature Hot & Iced Coffee',
    },
    {
      id: 'artisanal-tea',
      name: 'Artisanal Tea & Coolers',
      category: 'Coffee & Tea',
      description:
        'Soothing brewed teas and refreshing house beverages for long conversations.',
      useTeaIllustration: true,
      whatsappLabel: 'Artisanal Tea & Coolers',
    },
    {
      id: 'pizzas-continental',
      name: 'Wood-Fired Style Pizzas & Continental',
      category: 'Mains & Pizza',
      highlight: 'Crowd Favorite',
      description:
        'Crowd-favorite pizzas and hearty continental comfort dishes baked fresh to order.',
      image: '/src/assets/images/menu_pizza_continental_1797848632858.jpg',
      imageAlt: 'Freshly baked wood-fired style sourdough pizza with basil and melted mozzarella',
      imageClassName: 'w-full h-full object-cover object-center',
      whatsappLabel: 'Pizzas & Continental Plates',
    },
    {
      id: 'chilli-cheese-toast',
      name: 'Chilli Cheese Toast',
      category: 'Sandwiches & Salads',
      highlight: 'Popular Pick',
      description:
        'Crispy golden toast layered with melted cheese and mild green chili kick.',
      image: '/src/assets/images/menu_chilli_sandwich_1797848633109.jpg',
      imageAlt: 'Golden melted chilli cheese toast topped with green chilies and herbs',
      imageClassName: 'w-full h-full object-cover object-[16%_62%] scale-[1.24]',
      whatsappLabel: 'Chilli Cheese Toast',
    },
    {
      id: 'gourmet-sandwiches',
      name: 'Gourmet Sandwiches',
      category: 'Sandwiches & Salads',
      description:
        'Freshly stacked, toasted and cold sandwiches ideal for lunch or laptop work.',
      image: '/src/assets/images/menu_chilli_sandwich_1797848633109.jpg',
      imageAlt: 'Stacked gourmet cafe club sandwich cut diagonally on a ceramic plate',
      imageClassName: 'w-full h-full object-cover object-[86%_46%] scale-[1.26]',
      whatsappLabel: 'Gourmet Sandwiches',
    },
    {
      id: 'fresh-salads',
      name: 'Fresh Healthy Salads',
      category: 'Sandwiches & Salads',
      description:
        'Crisp, wholesome bowls tossed with bright seasonal greens for a light, feel-good meal.',
      image: '/src/assets/images/menu_salad_dessert_1797848633451.jpg',
      imageAlt: 'Fresh healthy cafe salad bowl with leafy greens, avocado, tomatoes and toasted seeds',
      imageClassName: 'w-full h-full object-cover object-[14%_58%] scale-[1.22]',
      whatsappLabel: 'Fresh Healthy Salads',
    },
    {
      id: 'cafe-desserts',
      name: 'Cafe Desserts',
      category: 'Desserts',
      description:
        'Sweet pairings baked to go alongside your evening cappuccino or mocha.',
      image: '/src/assets/images/menu_salad_dessert_1797848633451.jpg',
      imageAlt: 'Rich cocoa-dusted chocolate cafe brownie on a warm cream plate',
      imageClassName: 'w-full h-full object-cover object-[88%_72%] scale-[1.38]',
      whatsappLabel: 'Cafe Desserts',
    },
  ] as MenuItem[],
};

const STORY_PILLARS = [
  {
    id: 'women-crew',
    title: 'POWERED BY AN ALL-WOMEN CREW',
    body: 'Led and served by an inspiring women team praised by name—including Nagma, Sarita, and Radhika—for attentive, genuine hospitality.',
  },
  {
    id: 'work-unwind',
    title: 'WORK, CATCH UP OR UNWIND',
    body: 'AC seating, free Wi-Fi for laptop sessions, live sports screenings, LGBTQ+ friendly warmth, and pet-friendly outdoor seating.',
  },
  {
    id: 'morning-midnight',
    title: 'MORNING TO MIDNIGHT (9 AM – 12 AM)',
    body: 'From 9 AM breakfast coffee to late-evening pizzas, continental plates, and desserts—open 15 hours every single day.',
  },
];

const FILTER_TABS: Array<'All' | MenuCategory> = [
  'All',
  'Coffee & Tea',
  'Mains & Pizza',
  'Sandwiches & Salads',
  'Desserts',
];

const TICKER_ITEMS = [
  'POWERED BY WOMEN',
  'OPEN DAILY 9:00 AM – 12:00 AM',
  'SPECIALTY COFFEE',
  'PIZZAS & CONTINENTAL',
  'FREE WI-FI',
  'OUTDOOR PET-FRIENDLY',
  'H-BLOCK MARKET SARITA VIHAR',
];

const REVIEWS = [
  {
    id: 'rev-1',
    quote:
      'Amazing coffee, warm atmosphere, and genuinely attentive service from Nagma, Sarita, and Radhika—it feels like the welcoming neighborhood spot Sarita Vihar needed.',
    label: 'Regular Coffee Guest',
    source: 'Google Review Summary',
  },
  {
    id: 'rev-2',
    quote:
      'Love the women-powered energy here. The food is consistently fresh and comforting, the Wi-Fi works smoothly for laptop afternoons, and the seating stays cozy.',
    label: 'Work-From-Cafe Visitor',
    source: 'Community Feedback',
  },
  {
    id: 'rev-3',
    quote:
      'From morning breakfast pours to late-evening pizzas and chilli cheese toast, the 4.8-star quality holds up every single visit right inside H-Block Market.',
    label: 'Evening Hangout Group',
    source: 'Google · Swiggy · Justdial',
  },
];

const AMENITIES = [
  'AC',
  'Free Wi-Fi',
  'Dine-In & Takeaway',
  'Wheelchair Accessible',
  'Pet-Friendly Outdoor',
  'Live Sports',
  'LGBTQ+ Friendly',
];

const buildWhatsAppUrl = (message: string) =>
  `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

function getISTOpenStatus(): { isOpen: boolean; label: string; shortLabel: string } {
  try {
    const hourStr = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: 'numeric',
      hour12: false,
    }).format(new Date());
    const hour24 = Number.parseInt(hourStr, 10) % 24;
    const isOpen =
      hour24 >= SITE_CONFIG.openHour24 && hour24 < SITE_CONFIG.closeHour24;
    return isOpen
      ? { isOpen: true, label: 'Open Now · Till 12 AM', shortLabel: 'Open Now' }
      : { isOpen: false, label: 'Closed · Opens 9 AM', shortLabel: 'Opens 9 AM' };
  } catch {
    return { isOpen: true, label: 'Open Daily 9 AM – 12 AM', shortLabel: '9 AM – 12 AM' };
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string>('women-crew');
  const [activeFilter, setActiveFilter] = useState<'All' | MenuCategory>('All');
  const [istStatus, setIstStatus] = useState(() => getISTOpenStatus());

  useEffect(() => {
    const interval = window.setInterval(() => {
      setIstStatus(getISTOpenStatus());
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const filteredMenu = useMemo(() => {
    if (activeFilter === 'All') return SITE_CONFIG.menuItems;
    return SITE_CONFIG.menuItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  const navLinks = [
    { href: '#crew', label: 'Our Crew' },
    { href: '#menu', label: 'Menu' },
    { href: '#vibe', label: 'Vibe' },
    { href: '#visit', label: 'Visit' },
  ];

  const defaultWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.shortName}! I'd like to ask about a table or today's menu at Sarita Vihar.`
  );
  const menuWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.shortName}, can you share your full menu and prices?`
  );

  return (
    <div className="min-h-screen bg-[#FFF9EF] text-[#1C1512] flex flex-col">
      {/* ================================================================
          1. STICKY FLOATING PILL NAVBAR
      ================================================================ */}
      <header className="fixed top-3 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-3 sm:gap-5 px-4 sm:px-5 py-2.5 rounded-full bg-[#FFF9EF]/95 backdrop-blur-sm border-[1.5px] border-[#1C1512] shadow-ink-sm">
            {/* Left: Wordmark + micro terracotta tag */}
            <a
              href="#top"
              className="flex items-center gap-2 whitespace-nowrap shrink-0 group"
              aria-label={`${SITE_CONFIG.cafeName} home`}
            >
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-[#1C1512]">
                {SITE_CONFIG.shortName}
              </span>
              <span className="hidden xl:inline-flex items-center px-2 py-0.5 rounded-full bg-[#C44A14] text-[#FFF9EF] text-[10px] font-semibold tracking-wide whitespace-nowrap">
                Powered by Women
              </span>
            </a>

            {/* Center: Single-line nav links */}
            <nav
              className="hidden md:flex items-center gap-5 lg:gap-7"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-[#1C1512] hover:text-[#C44A14] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: IST status pill + WhatsApp + Call */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border-[1.5px] border-[#1C1512] whitespace-nowrap shrink-0 ${
                  istStatus.isOpen
                    ? 'bg-[#FDE7A3] text-[#1C1512]'
                    : 'bg-[#FFF9EF] text-[#1C1512]'
                }`}
                title="Live status calculated in Indian Standard Time (IST)"
              >
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{istStatus.shortLabel}</span>
              </span>

              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-[1.5px] border-[#1C1512] bg-[#FFF9EF] text-[#1C1512] text-xs font-bold hover:bg-[#FDE7A3] tactile-btn whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.5px] border-[#1C1512] bg-[#1C1512] text-[#FFF9EF] text-xs font-bold hover:bg-[#C44A14] tactile-btn whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile right cluster: compact IST status + hamburger */}
            <div className="flex md:hidden items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border-[1.5px] border-[#1C1512] bg-[#FDE7A3] text-[#1C1512] whitespace-nowrap">
                <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                {istStatus.shortLabel}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="w-10 h-10 rounded-full border-[1.5px] border-[#1C1512] bg-[#F7C12B] text-[#1C1512] flex items-center justify-center shrink-0"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Sunshine Yellow Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[60] md:hidden bg-[#F7C12B] text-[#1C1512] flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display font-extrabold text-xl text-[#1C1512]">
                {SITE_CONFIG.shortName}
              </p>
              <p className="text-xs font-bold text-[#1C1512]">
                Powered by Women · {SITE_CONFIG.branch}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 rounded-full border-2 border-[#1C1512] bg-[#FFF9EF] text-[#1C1512] flex items-center justify-center"
              aria-label="Close navigation menu"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-display font-extrabold text-3xl text-[#1C1512] py-2 border-b-2 border-[#1C1512]/20 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-6 h-6" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-[#1C1512]">
              <p>{istStatus.label}</p>
              <p className="text-xs mt-0.5">{SITE_CONFIG.landmark}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1C1512] bg-[#FFF9EF] text-[#1C1512] font-bold text-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1C1512] bg-[#1C1512] text-[#FFF9EF] font-bold text-sm"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <main id="top" className="flex-1">
        {/* ================================================================
            2. HERO SECTION (50/50 EDITORIAL SPLIT + STRADDLING DISH)
        ================================================================ */}
        <section className="relative w-full overflow-hidden bg-[#FFF9EF]">
          <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[auto] lg:min-h-[720px] items-stretch">
            {/* LEFT HALF: Warm Oat Cream */}
            <div className="relative bg-[#FFF9EF] pt-28 sm:pt-32 lg:pt-36 pb-12 lg:pb-20 px-5 sm:px-8 lg:pl-[max(2.5rem,calc((100vw-1240px)/2+1.5rem))] lg:pr-20 flex flex-col justify-center">
              <div className="max-w-xl">
                {/* Terracotta Pill Badge (deepened #C44A14 for WCAG AA 4.65:1 with cream text) */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#C44A14] text-[#FFF9EF] border-[1.5px] border-[#1C1512] shadow-ink-sm text-xs font-bold mb-6">
                  <Star className="w-3.5 h-3.5 fill-[#F7C12B] text-[#F7C12B] shrink-0" aria-hidden="true" />
                  <span>4.8 / 5 on Google (120 Reviews) · Women-Led</span>
                </div>

                {/* Oversized Editorial Headline */}
                <h1 className="font-display font-extrabold text-[clamp(2.45rem,4.6vw,4.15rem)] leading-[1.03] tracking-tight text-[#1C1512] [text-wrap:balance]">
                  CRAFT COFFEE.
                  <br />
                  POWERED BY{' '}
                  <span className="relative inline-block whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-2 bottom-1 h-[42%] bg-[#F7C12B] -rotate-1 rounded-md -z-0"
                    />
                    <span className="relative z-10 font-editorial font-bold italic text-[1.08em] text-[#1C1512] pr-1">
                      Women.
                    </span>
                  </span>
                </h1>

                <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#1C1512]/90 max-w-lg font-medium">
                  Sarita Vihar&apos;s favorite neighborhood coffeehouse—specialty brews, pizzas,
                  continental plates, fresh salads &amp; sandwiches served daily from 9 AM till
                  midnight.
                </p>

                {/* Primary CTA row */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#menu"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#1C1512] text-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-sm font-bold text-sm hover:bg-[#C44A14] tactile-btn whitespace-nowrap"
                  >
                    Explore Menu
                  </a>
                  <a
                    href={defaultWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFF9EF] text-[#1C1512] border-2 border-[#1C1512] shadow-ink-sm font-bold text-sm hover:bg-[#F7C12B] tactile-btn whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>WhatsApp Us</span>
                  </a>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-2 py-2 text-sm font-bold text-[#1C1512] underline decoration-2 underline-offset-4 hover:text-[#C44A14] whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Unboxed Quick-Fact Strip */}
                <div className="mt-9 pt-6 border-t-[1.5px] border-[#1C1512]/20 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs sm:text-sm font-semibold text-[#1C1512]">
                  <span>Open Daily 9:00 AM – 12:00 AM</span>
                  <span aria-hidden="true" className="text-[#C44A14]">·</span>
                  <span>H-Block Market, Sarita Vihar</span>
                  <span aria-hidden="true" className="text-[#C44A14]">·</span>
                  <span>Free Wi-Fi &amp; AC</span>
                </div>
              </div>
            </div>

            {/* RIGHT HALF: Sunshine Brew Yellow with Straddling Overhead Plate */}
            <div className="relative bg-[#F7C12B] border-t-2 lg:border-t-0 lg:border-l-2 border-[#1C1512] pt-14 pb-20 lg:py-28 px-6 sm:px-10 flex items-center justify-center">
              {/* Hand-drawn espresso ink doodles */}
              <SteamLinesDoodle className="absolute top-8 right-8 sm:top-16 sm:right-14 w-12 h-14 opacity-90 pointer-events-none" />
              <CoffeeBeanDoodle className="absolute bottom-24 left-6 sm:bottom-28 sm:left-12 w-12 h-12 -rotate-12 pointer-events-none" />
              <CoffeeBeanDoodle className="hidden sm:block absolute top-24 left-10 w-9 h-9 rotate-45 pointer-events-none" />
              <SparkleDoodle className="absolute top-12 left-1/3 w-7 h-7 pointer-events-none" fill="#1C1512" />
              <SparkleDoodle className="absolute bottom-20 right-10 w-9 h-9 pointer-events-none" fill="#FFF9EF" />

              {/* Straddling Circular Specialty Coffee + Food Cutout */}
              <div className="relative w-full max-w-[380px] sm:max-w-[440px] lg:max-w-[490px] aspect-square lg:-ml-28 xl:-ml-36 z-10">
                <div className="w-full h-full rounded-full overflow-hidden border-[3.5px] border-[#1C1512] shadow-ink-lg bg-[#FFF9EF]">
                  <SafeCafeImage
                    src="/src/assets/images/hero_coffee_plate_1797848628726.jpg"
                    alt="Overhead flat-lay of sunshine yellow latte cup, artisan toasted sandwich, and wood-fired basil pizza slice"
                    className="w-full h-full object-cover object-center scale-[1.03]"
                    loading="eager"
                    fallbackTitle="Craft Coffee & Fresh Cafe Bites"
                  />
                </div>

                {/* Floating Stat Pill in Corner */}
                <div className="absolute -bottom-4 right-0 sm:bottom-4 sm:-right-6 px-4 py-2.5 rounded-2xl bg-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-sm flex items-center gap-2 max-w-[230px]">
                  <span className="font-display font-extrabold text-lg text-[#1C1512] tabular-nums shrink-0">
                    4.8★
                  </span>
                  <span className="text-[11px] font-bold leading-tight text-[#1C1512]">
                    Rated Across Google, Swiggy &amp; Justdial
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Organic Coffee-Pour Wave into Dark Espresso Ticker */}
          <OrganicWave
            fill="#1C1512"
            bg="transparent"
            variant="pour"
            className="absolute bottom-0 inset-x-0 z-20 pointer-events-none"
          />
        </section>

        {/* ================================================================
            3. HIGH-CONTRAST TICKER STRIP
        ================================================================ */}
        <section
          aria-label="Cafe Crew Brew highlights"
          className="bg-[#1C1512] text-[#F7C12B] py-4 overflow-hidden border-b-2 border-[#1C1512]"
        >
          <div className="animate-crew-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-6 px-6 font-display font-extrabold text-sm sm:text-base tracking-wider whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#D95D24]">
                    ✦
                  </span>
                </span>
              )
            )}
          </div>
        </section>

        {/* ================================================================
            4. THE WOMEN-LED STORY & INTERACTIVE PILLARS (#FFF9EF Cream)
        ================================================================ */}
        <section id="crew" className="bg-[#FFF9EF] py-20 sm:py-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Headline + Hand-drawn arrow + 3 Interactive Accordions */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#C44A14] mb-3">
                Why Sarita Vihar Loves Us
              </p>

              <div className="relative flex flex-wrap items-end gap-4 mb-8">
                <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] tracking-tight text-[#1C1512] max-w-lg [text-wrap:balance]">
                  Warm hospitality,{' '}
                  <span className="font-editorial italic font-bold text-[#C44A14]">
                    brewed
                  </span>{' '}
                  with heart.
                </h2>
                <InkArrowDoodle className="hidden sm:block w-20 h-14 -mb-2 shrink-0" />
              </div>

              <div className="space-y-4">
                {STORY_PILLARS.map((pillar) => {
                  const isOpen = activeAccordion === pillar.id;
                  return (
                    <div
                      key={pillar.id}
                      className={`rounded-3xl border-2 border-[#1C1512] overflow-hidden transition-colors duration-200 ${
                        isOpen ? 'bg-[#F7C12B] shadow-ink-md' : 'bg-[#FFF9EF] hover:bg-[#FDE7A3]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveAccordion(isOpen ? '' : pillar.id)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[60px] px-6 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-display font-extrabold text-sm sm:text-base tracking-wide text-[#1C1512]">
                          {pillar.title}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-full border-[1.5px] border-[#1C1512] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                            isOpen ? 'bg-[#1C1512] text-[#FFF9EF] rotate-180' : 'bg-[#FFF9EF] text-[#1C1512]'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="px-6 pb-5 text-sm sm:text-base leading-relaxed font-medium text-[#1C1512]">
                            {pillar.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Tilted Visual Story Card */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[390px] sm:max-w-[420px]">
                <LatteSwirlDoodle className="absolute -top-8 -left-6 w-14 h-14 -rotate-12 z-20 pointer-events-none" />
                <div className="rounded-[2rem] border-[3px] border-[#1C1512] bg-[#FDE7A3] overflow-hidden shadow-ink-lg -rotate-1 hover:rotate-0 transition-transform duration-300">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <SafeCafeImage
                      src="/src/assets/images/story_women_baristas_1797848632052.jpg"
                      alt="Two smiling women baristas pouring latte art at the wooden espresso bar inside Cafe Crew Brew"
                      className="w-full h-full object-cover object-top"
                      fallbackTitle="Women-Led Crew at Sarita Vihar"
                    />
                  </div>
                </div>

                {/* Bold Terracotta Stamp Badge */}
                <div className="absolute -bottom-5 -right-2 sm:-right-6 px-5 py-3 rounded-full bg-[#C44A14] text-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-sm rotate-3 font-display font-extrabold text-xs sm:text-sm whitespace-nowrap">
                  4.8★ · 120+ Happy Locals
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. ARCHED MENU SHOWCASE (#F7C12B Sunshine Brew Yellow)
        ================================================================ */}
        <OrganicWave fill="#F7C12B" bg="#FFF9EF" variant="scallop" />
        <section id="menu" className="bg-[#F7C12B] pt-12 pb-20 sm:pb-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#1C1512] mb-2">
                The Crew Brew Menu
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] tracking-tight text-[#1C1512] [text-wrap:balance]">
                BREWS. BITES. SALADS. DESSERTS.
              </h2>
              <p className="mt-4 text-sm sm:text-base font-medium text-[#1C1512]">
                {SITE_CONFIG.menuNote}
              </p>
            </div>

            {/* Interactive Rounded Filter Pill Tabs */}
            <div
              className="mt-9 flex flex-wrap items-center justify-center gap-2.5"
              role="tablist"
              aria-label="Filter menu categories"
            >
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(tab)}
                    className={`min-h-[42px] px-5 py-2 rounded-full border-2 border-[#1C1512] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap tactile-btn ${
                      isActive
                        ? 'bg-[#1C1512] text-[#FFF9EF] shadow-ink-sm'
                        : 'bg-[#FFF9EF] text-[#1C1512] hover:bg-[#FDE7A3]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>

            {/* Arched-Top Menu Cards */}
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
              {filteredMenu.map((item) => {
                const itemInquiryUrl = buildWhatsAppUrl(
                  `Hi ${SITE_CONFIG.shortName}, I'd love to know today's price and options for ${item.whatsappLabel}!`
                );
                return (
                  <article
                    key={item.id}
                    className="arched-card flex flex-col bg-[#FFF9EF] border-2 border-[#1C1512] rounded-t-[999px] rounded-b-3xl overflow-hidden shadow-ink-md p-3.5"
                  >
                    {/* Arched Visual Frame */}
                    <div className="aspect-[4/3] w-full rounded-t-[999px] rounded-b-xl overflow-hidden border-[1.5px] border-[#1C1512] bg-[#FDE7A3]">
                      {item.useTeaIllustration ? (
                        <ArtisanalTeaIllustration />
                      ) : (
                        <SafeCafeImage
                          src={item.image ?? ''}
                          alt={item.imageAlt ?? item.name}
                          className={item.imageClassName}
                          fallbackTitle={item.name}
                        />
                      )}
                    </div>

                    {/* Text Body */}
                    <div className="flex flex-col flex-1 px-2.5 pt-5 pb-2.5">
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#C44A14] mb-1.5">
                        <span>{item.category}</span>
                        {item.highlight && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#1C1512]">{item.highlight}</span>
                          </>
                        )}
                      </div>

                      <h3 className="font-editorial italic font-bold text-xl sm:text-[1.35rem] leading-snug text-[#1C1512]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed font-medium text-[#1C1512]/90 flex-1">
                        {item.description}
                      </p>

                      <a
                        href={itemInquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 pt-3 border-t border-[#1C1512]/15 inline-flex items-center gap-1.5 text-xs font-bold text-[#1C1512] hover:text-[#C44A14] transition-colors w-fit"
                      >
                        <span>Ask price on WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom WhatsApp Full Menu CTA */}
            <div className="mt-14 text-center">
              <a
                href={menuWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1C1512] text-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-md font-bold text-sm sm:text-base hover:bg-[#C44A14] tactile-btn"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Request Full Menu &amp; Prices on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. 3-STEP EXPERIENCE STRIP (#D95D24 Terracotta Crema Band)
        ================================================================ */}
        <OrganicWave fill="#D95D24" bg="#F7C12B" variant="pour" />
        <section id="vibe" className="bg-[#D95D24] py-16 sm:py-24 px-5 sm:px-8 scroll-mt-24 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-14">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#F7C12B] text-[#1C1512] border-2 border-[#1C1512] text-xs font-extrabold tracking-wider uppercase mb-4">
                Your Table Is Waiting
              </span>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.8vw,3.25rem)] leading-[1.06] text-[#FFF9EF] [text-wrap:balance]">
                Three easy reasons to drop by today.
              </h2>
            </div>

            <div className="relative">
              {/* Hand-drawn yellow squiggle connecting line (desktop) */}
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 inset-x-0 z-0 pointer-events-none">
                <YellowSquiggleConnector className="w-full h-24" />
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-8">
                {/* Step 1 */}
                <div className="rounded-3xl bg-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-lg p-7 -rotate-1 hover:rotate-0 transition-transform duration-200">
                  <div className="w-12 h-12 rounded-full bg-[#F7C12B] border-2 border-[#1C1512] flex items-center justify-center font-display font-extrabold text-xl text-[#1C1512] mb-5 tabular-nums">
                    1
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1C1512] leading-snug">
                    Drop In Anytime (9 AM – 12 AM)
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1C1512]">
                    Right in H-Block Market near Punjab &amp; Sind Bank—wheelchair-accessible
                    entrance, seating, parking, and restroom.
                  </p>
                </div>

                {/* Step 2 */}
                <div className="rounded-3xl bg-[#F7C12B] border-2 border-[#1C1512] shadow-ink-lg p-7 rotate-1 hover:rotate-0 transition-transform duration-200 md:translate-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#1C1512] border-2 border-[#1C1512] flex items-center justify-center font-display font-extrabold text-xl text-[#FFF9EF] mb-5 tabular-nums">
                    2
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1C1512] leading-snug">
                    Sip &amp; Snack Your Way
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1C1512]">
                    Grab a specialty coffee with Chilli Cheese Toast, a fresh salad, or a pizza
                    with friends.
                  </p>
                </div>

                {/* Step 3 */}
                <div className="rounded-3xl bg-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-lg p-7 -rotate-1 hover:rotate-0 transition-transform duration-200">
                  <div className="w-12 h-12 rounded-full bg-[#C44A14] border-2 border-[#1C1512] flex items-center justify-center font-display font-extrabold text-xl text-[#FFF9EF] mb-5 tabular-nums">
                    3
                  </div>
                  <h3 className="font-display font-extrabold text-lg sm:text-xl text-[#1C1512] leading-snug">
                    Stay Awhile
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1C1512]">
                    Plug in with free Wi-Fi, catch a live match screening, or bring your pet along
                    for outdoor seating.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            7. COMMUNITY LOVE & REVIEWS (#FFF9EF Cream)
        ================================================================ */}
        <OrganicWave fill="#FFF9EF" bg="#D95D24" variant="gentle" />
        <section className="bg-[#FFF9EF] py-20 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#C44A14] mb-2">
                120+ Five-Star Vibes
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.06] text-[#1C1512] [text-wrap:balance]">
                Loved by the neighborhood, cup after cup.
              </h2>
            </div>

            {/* Bold Oversized Stat Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 py-8 border-y-2 border-[#1C1512] mb-14 text-center">
              <div>
                <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#1C1512] tabular-nums">
                  4.8★
                </p>
                <p className="mt-2 text-sm font-bold text-[#C44A14]">
                  Google Maps (120 Reviews)
                </p>
              </div>
              <div className="sm:border-x-2 sm:border-[#1C1512]/20">
                <p className="font-display font-extrabold text-4xl sm:text-5xl text-[#1C1512] tabular-nums">
                  4.8★
                </p>
                <p className="mt-2 text-sm font-bold text-[#C44A14]">
                  Swiggy Dineout &amp; Justdial
                </p>
              </div>
              <div>
                <p className="font-display font-extrabold text-3xl sm:text-5xl text-[#1C1512] tabular-nums">
                  9 AM–12 AM
                </p>
                <p className="mt-2 text-sm font-bold text-[#C44A14]">Open Every Day</p>
              </div>
            </div>

            {/* 3 Rounded Speech-Bubble Review Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((review, index) => (
                <figure
                  key={review.id}
                  className={`relative rounded-[2rem] border-2 border-[#1C1512] p-7 shadow-ink-md flex flex-col justify-between ${
                    index === 1 ? 'bg-[#FDE7A3]' : 'bg-[#FFF9EF]'
                  }`}
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 text-[#C44A14] mb-4"
                      aria-label="Rated 5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 fill-[#F7C12B] text-[#1C1512]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[15px] leading-relaxed font-medium text-[#1C1512]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 pt-4 border-t border-[#1C1512]/15">
                    <p className="font-display font-bold text-sm text-[#1C1512]">
                      {review.label}
                    </p>
                    <p className="text-xs font-semibold text-[#C44A14] mt-0.5">
                      {review.source}
                    </p>
                  </figcaption>

                  {/* Speech bubble tail */}
                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute -bottom-3 left-10 w-6 h-6 rotate-45 border-r-2 border-b-2 border-[#1C1512] ${
                      index === 1 ? 'bg-[#FDE7A3]' : 'bg-[#FFF9EF]'
                    }`}
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          8. VISIT, RESERVE & ORDER FOOTER (#F7C12B Sunshine Yellow)
      ================================================================ */}
      <OrganicWave fill="#F7C12B" bg="#FFF9EF" variant="pour" />
      <footer id="visit" className="bg-[#F7C12B] text-[#1C1512] scroll-mt-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-12 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left Column: Address, Hours, Amenities & CTAs */}
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#1C1512] mb-2">
                Come Say Hi
              </p>
              <h2 className="font-display font-extrabold text-[clamp(2.2rem,4vw,3.6rem)] leading-[1.02] tracking-tight text-[#1C1512]">
                FIND US AT
                <br />
                <span className="font-editorial italic font-bold">H-Block.</span>
              </h2>

              <div className="mt-7 space-y-4 text-sm sm:text-base font-medium text-[#1C1512]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{SITE_CONFIG.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p>
                    <span className="font-bold">{SITE_CONFIG.hoursLabel}</span> ·{' '}
                    <span>{istStatus.label}</span>
                  </p>
                </div>
              </div>

              {/* Clean unboxed amenity strip separated by middots */}
              <div className="mt-6 pt-5 border-t-2 border-[#1C1512]/20 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-bold text-[#1C1512]">
                {AMENITIES.map((amenity, idx) => (
                  <React.Fragment key={amenity}>
                    <span>{amenity}</span>
                    {idx < AMENITIES.length - 1 && (
                      <span aria-hidden="true" className="text-[#C44A14]">
                        •
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={defaultWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#1C1512] text-[#FFF9EF] border-2 border-[#1C1512] shadow-ink-sm font-bold text-sm hover:bg-[#C44A14] tactile-btn whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneTel}`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#FFF9EF] text-[#1C1512] border-2 border-[#1C1512] shadow-ink-sm font-bold text-sm hover:bg-[#FDE7A3] tactile-btn whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call {SITE_CONFIG.phoneDisplay}</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-5">
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C1512] underline decoration-2 underline-offset-4 hover:text-[#C44A14]"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>

                {SITE_CONFIG.instagramUrl && (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C1512] underline decoration-2 underline-offset-4 hover:text-[#C44A14]"
                  >
                    <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}

                {SITE_CONFIG.swiggyDineoutUrl && (
                  <a
                    href={SITE_CONFIG.swiggyDineoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1C1512] underline decoration-2 underline-offset-4 hover:text-[#C44A14]"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Swiggy Dineout</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Embedded Google Maps iframe with offset ink shadow */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border-[3px] border-[#1C1512] shadow-ink-lg overflow-hidden bg-[#FFF9EF] aspect-[4/3] sm:aspect-[16/11] w-full">
                <iframe
                  title="Map showing Powered by Women Cafe Crew Brew in H-Block Market, Sarita Vihar, New Delhi"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-xs font-bold text-[#1C1512]">
                {SITE_CONFIG.landmark} · Delhi 110076
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Dark Espresso Copyright Bar */}
        <div className="bg-[#1C1512] text-[#FFF9EF] px-5 sm:px-8 py-5 pb-24 md:pb-5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm font-medium">
            <p>© 2026 Powered by Women Cafe Crew Brew · Sarita Vihar, New Delhi</p>
            <p className="text-[#F7C12B] font-semibold">Open Daily · 9:00 AM – 12:00 AM</p>
          </div>
        </div>
      </footer>

      {/* ================================================================
          STICKY COMPACT MOBILE BOTTOM BAR (>=44px tap targets)
      ================================================================ */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFF9EF] border-t-2 border-[#1C1512] px-2.5 py-2"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${SITE_CONFIG.phoneTel}`}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1C1512] bg-[#FFF9EF] text-[#1C1512] text-xs font-bold"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={defaultWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1C1512] bg-[#1C1512] text-[#FFF9EF] text-xs font-bold"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1C1512] bg-[#F7C12B] text-[#1C1512] text-xs font-bold"
          >
            <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
}
