import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Clock,
  Instagram,
  MapPin,
  Menu,
  MessageCircle,
  Navigation,
  Phone,
  Star,
  Users,
  X,
} from 'lucide-react';
import {
  BistroCheckerboard,
  LegatoEmblemBadge,
  ShojiGridDivider,
} from './components/LegatoAccents';
import { SafeCafeImage } from './components/SafeCafeImage';

// ============================================================================
// EDITABLE SITE CONFIG — Update Cafe Legato details, hours, links & menu here
// ============================================================================
type MenuCategory =
  | 'Pizza & Pasta'
  | 'Coffee & Frappes'
  | 'Shakes & Mojitos'
  | 'Small Plates & Healthy';

interface MenuItem {
  id: string;
  name: string;
  priceLabel: string;
  category: MenuCategory;
  tag: string;
  description: string;
  image: string;
  imageAlt: string;
  cropSide?: 'left' | 'right';
  innerTransform?: string;
  isFeatured?: boolean;
}

const SITE_CONFIG = {
  cafeName: 'Cafe Legato',
  hashtag: '#TasteTheLegato',
  address:
    'Unit 108, First Floor, Living Style Mall, Pocket 6, Jasola Vihar, New Delhi, Delhi 110025',
  landmark: 'First Floor, Living Style Mall (near Jasola Vihar Metro Station)',
  phoneDisplay: '096670 08108',
  phoneTel: '+919667008108',
  whatsappNumber: '919667008108',
  hoursLabel: 'Mon–Sun: 10:00 AM – 11:00 PM',
  openHour24: 10,
  closeHour24: 23,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Cafe+Legato+Unit+108+First+Floor+Living+Style+Mall+Pocket+6+Jasola+Vihar+New+Delhi',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=Cafe%20Legato%20Living%20Style%20Mall%20Jasola%20Vihar%20New%20Delhi&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Leave empty ("") to keep hidden until ready
  instagramUrl: '',
  menuItems: [
    {
      id: 'artisanal-pizzas',
      name: 'Artisanal Wood-Fired Style Pizzas',
      priceLabel: 'Newly on the Menu',
      category: 'Pizza & Pasta',
      tag: 'New Launch',
      description:
        'Blistered sourdough-style crust layered with bright tomato sauce, bubbling mozzarella, and fresh sweet basil.',
      image: '/src/assets/images/legato_pizza_pasta_1797851057985.jpg',
      imageAlt: 'Artisanal wood-fired style sourdough pizza with bubbling mozzarella and basil',
      cropSide: 'left',
      isFeatured: true,
    },
    {
      id: 'creamy-pastas',
      name: 'Creamy & Classic Pastas',
      priceLabel: 'Newly on the Menu',
      category: 'Pizza & Pasta',
      tag: 'New Launch',
      description:
        'Silky, slow-simmered bistro sauces folded with al dente pasta, cracked pepper, fresh herbs, and shaved parmesan.',
      image: '/src/assets/images/legato_pizza_pasta_1797851057985.jpg',
      imageAlt: 'Creamy classic white-sauce pasta bowl with herbs and shaved parmesan',
      cropSide: 'right',
      isFeatured: true,
    },
    {
      id: 'caramel-latte',
      name: 'Signature Caramel Latte',
      priceLabel: 'Guest Favorite',
      category: 'Coffee & Frappes',
      tag: 'Bestseller',
      description:
        'Velvety micro-foamed espresso swirled with house caramel for a smooth, balanced cup.',
      image: '/src/assets/images/legato_coffee_frappe_1797851058957.jpg',
      imageAlt: 'Hot Signature Caramel Latte with velvety rosetta art and caramel drizzle',
      cropSide: 'left',
    },
    {
      id: 'berrylicious-frappe',
      name: 'Berrylicious Frappe',
      priceLabel: 'House Signature',
      category: 'Coffee & Frappes',
      tag: 'Chilled Blend',
      description:
        'Rich berry cream frappe topped with whipped cream and fresh forest berries.',
      image: '/src/assets/images/legato_coffee_frappe_1797851058957.jpg',
      imageAlt: 'Tall ribbed glass of Berrylicious Frappe topped with whipped cream and berries',
      cropSide: 'right',
    },
    {
      id: 'fresh-strawberry-shake',
      name: 'Fresh Strawberry Shake',
      priceLabel: '₹265',
      category: 'Shakes & Mojitos',
      tag: 'Fresh Fruit',
      description:
        'Chilled thick shake blended with ripe strawberries and finished with a light cream crown.',
      image: '/src/assets/images/legato_shakes_mojitos_1797851059501.jpg',
      imageAlt: 'Tall chilled Fresh Strawberry Shake garnished with a fresh ripe strawberry',
      cropSide: 'left',
    },
    {
      id: 'kala-khatta-mojito',
      name: 'Virgin Kala Khatta Mojito',
      priceLabel: '₹235',
      category: 'Shakes & Mojitos',
      tag: 'Refreshing',
      description:
        'Tangy plum Kala Khatta muddled with crushed ice, zesty lime, and garden mint.',
      image: '/src/assets/images/legato_shakes_mojitos_1797851059501.jpg',
      imageAlt: 'Deep purple Virgin Kala Khatta Mojito with mint leaves and lime slice',
      cropSide: 'right',
      innerTransform: 'scale-[1.32] translate-x-[10%]',
    },
    {
      id: 'peach-mojito',
      name: 'Virgin Peach Mojito',
      priceLabel: '₹265',
      category: 'Shakes & Mojitos',
      tag: 'Summer Classic',
      description:
        'Sun-sweet peach sparkling over crisp mint, fresh lime, and chilled soda.',
      image: '/src/assets/images/legato_shakes_mojitos_1797851059501.jpg',
      imageAlt: 'Golden amber Virgin Peach Mojito garnished with fresh mint and lime',
      cropSide: 'right',
      innerTransform: 'scale-[1.32] -translate-x-[11%]',
    },
    {
      id: 'pizza-fries-burgers',
      name: 'Loaded Pizza Fries & Burgers',
      priceLabel: 'Cafe Classic',
      category: 'Small Plates & Healthy',
      tag: 'Shareable',
      description:
        'Oven-melted pizza fries paired with toasted brioche burgers built for sharing.',
      image: '/src/assets/images/legato_plates_bakery_1797851059302.jpg',
      imageAlt: 'Crispy loaded cheese pizza fries beside a gourmet cafe burger',
      cropSide: 'left',
    },
    {
      id: 'healthy-meals-salads',
      name: 'Wholesome Healthy Meals & Salads',
      priceLabel: 'Nutritious Pick',
      category: 'Small Plates & Healthy',
      tag: 'Light & Fresh',
      description:
        'Balanced grain bowls and crisp market greens crafted for everyday nourishment.',
      image: '/src/assets/images/legato_plates_bakery_1797851059302.jpg',
      imageAlt: 'Wholesome healthy grain and avocado salad bowl with greens and seeds',
      cropSide: 'right',
      innerTransform: 'scale-[1.22] translate-x-[7%] -translate-y-[4%]',
    },
    {
      id: 'teas-pastries',
      name: 'Premium Teas & Bakery Pastries',
      priceLabel: 'All-Day Pairings',
      category: 'Coffee & Frappes',
      tag: 'Freshly Baked',
      description:
        'Loose-leaf specialty teas paired with flaky warm butter croissants and pastries.',
      image: '/src/assets/images/legato_plates_bakery_1797851059302.jpg',
      imageAlt: 'Warm porcelain teacups beside a flaky golden bakery croissant',
      cropSide: 'right',
      innerTransform: 'scale-[1.2] -translate-x-[6%] translate-y-[4%]',
    },
  ] as MenuItem[],
};

const AMBIENCE_PILLARS = [
  {
    id: 'interiors',
    title: 'AESTHETIC SHOJI & EMERALD INTERIORS',
    body: 'Inspired by classic European bistros—tufted green velvet seating, checkered floors, warm backlit panels, indoor plants, and curated music.',
  },
  {
    id: 'dates-work',
    title: 'DATES, BUSINESS MEETINGS & LAPTOP WORK',
    body: 'Comfortable seating with free Wi-Fi and power-friendly tables—equally welcoming for solo work sessions, couples, families, and group catch-ups.',
  },
  {
    id: 'accessible-events',
    title: 'ACCESSIBLE & SPECIAL-OCCASION READY',
    body: 'Women-owned hospitality with wheelchair-accessible entrance, seating, washroom, mall parking, and custom catering for celebrations.',
  },
];

const FILTER_TABS: Array<'All' | MenuCategory> = [
  'All',
  'Pizza & Pasta',
  'Coffee & Frappes',
  'Shakes & Mojitos',
  'Small Plates & Healthy',
];

const TICKER_ITEMS = [
  '#TASTETHELEGATO',
  'NEWLY ON THE MENU: PIZZA & PASTA',
  'CARAMEL LATTE & BERRYLICIOUS FRAPPE',
  'FREE WI-FI',
  'DATES, MEETUPS & WORK',
  'LIVING STYLE MALL JASOLA',
];

const REVIEWS = [
  {
    id: 'rev-1',
    quote:
      'Beautiful interiors, great music, and genuinely warm staff—easily the best spot in the Jasola Vihar metro complex for dates, business meetings, and family catch-ups.',
    label: 'Regular Bistro Guest',
    source: 'Google Review Summary',
  },
  {
    id: 'rev-2',
    quote:
      'The Caramel Latte is divine and creamy, and the wholesome healthy meal options are surprisingly delicious with well-balanced portions.',
    label: 'Coffee & Lunch Visitor',
    source: 'Diner Feedback',
  },
  {
    id: 'rev-3',
    quote:
      'Spotless cozy atmosphere with a standout Berrylicious Frappe and freshly baked pizzas that make every evening at Living Style Mall feel special.',
    label: 'Weekend Guest',
    source: 'Google · Swiggy · EazyDiner',
  },
];

const AMENITIES = [
  'Dine-In',
  'Takeaway',
  'Delivery',
  'Free Wi-Fi',
  'Mall Car Parking',
  'Wheelchair Accessible',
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
      ? { isOpen: true, label: 'Open Now · Till 11 PM', shortLabel: 'Open Now' }
      : { isOpen: false, label: 'Closed · Opens 10 AM', shortLabel: 'Opens 10 AM' };
  } catch {
    return { isOpen: true, label: 'Open Daily 10 AM – 11 PM', shortLabel: '10–11 PM' };
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState<string>('interiors');
  const [activeFilter, setActiveFilter] = useState<'All' | MenuCategory>('All');
  const [istStatus, setIstStatus] = useState(() => getISTOpenStatus());

  // Instant WhatsApp Table Booking state
  const [guestName, setGuestName] = useState('');
  const [partySize, setPartySize] = useState('2');
  const [occasion, setOccasion] = useState('Coffee & Work');
  const [bookingError, setBookingError] = useState('');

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

  const featuredMenu = useMemo(
    () => SITE_CONFIG.menuItems.filter((item) => item.isFeatured),
    []
  );
  const regularAllMenu = useMemo(
    () => SITE_CONFIG.menuItems.filter((item) => !item.isFeatured),
    []
  );
  const filteredMenu = useMemo(() => {
    if (activeFilter === 'All') return regularAllMenu;
    return SITE_CONFIG.menuItems.filter((item) => item.category === activeFilter);
  }, [activeFilter, regularAllMenu]);

  const navLinks = [
    { href: '#menu', label: 'New Menu' },
    { href: '#signatures', label: 'Signatures' },
    { href: '#ambience', label: 'Ambience' },
    { href: '#visit', label: 'Visit' },
  ];

  const defaultWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.cafeName}! I'd like to reserve a table or ask about today's menu at Living Style Mall.`
  );
  const fullMenuWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.cafeName}, please share your full menu and prices!`
  );

  const bookingWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.cafeName}! I'd like to book a table.\nGuest Name: ${
      guestName.trim() || 'Guest'
    }\nParty Size: ${partySize}\nOccasion: ${occasion}\nCould you confirm availability at Unit 108?`
  );

  const handleBookingClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!guestName.trim()) {
      e.preventDefault();
      setBookingError('Please enter your name to prepare your WhatsApp table request.');
      return;
    }
    setBookingError('');
  };

  return (
    <div className="min-h-screen bg-[#F7F1E5] text-[#141414] flex flex-col">
      {/* ================================================================
          1. STICKY FLOATING BISTRO NAVBAR
      ================================================================ */}
      <header className="fixed top-2 sm:top-3 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-[#FFFDF9]/95 backdrop-blur-sm border border-[#141414] shadow-bistro-sm">
            {/* Left: Circular Black Emblem + Wordmark */}
            <a
              href="#top"
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0"
              aria-label={`${SITE_CONFIG.cafeName} home`}
            >
              <LegatoEmblemBadge size="sm" />
              <span className="font-editorial font-bold text-lg sm:text-xl tracking-tight text-[#141414]">
                {SITE_CONFIG.cafeName}
              </span>
            </a>

            {/* Center: Single-line nav links (lg+) */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-7"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-medium text-[#141414] hover:text-[#163226] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: IST Status Pill + Call + Emerald Reserve CTA (lg+) */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[#A8642A]/50 bg-[#F7F1E5] text-[#163226] whitespace-nowrap shrink-0"
                title="Live status calculated in Indian Standard Time (IST)"
              >
                <Clock className="w-3.5 h-3.5 text-[#8B4F1C] shrink-0" aria-hidden="true" />
                <span>{istStatus.shortLabel}</span>
              </span>

              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#141414] bg-[#FFFDF9] text-[#141414] text-xs font-semibold hover:bg-[#F7F1E5] bistro-btn whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#163226] bg-[#163226] text-[#FFFDF9] text-xs font-semibold hover:bg-[#141414] bistro-btn whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Reserve / WhatsApp</span>
              </a>
            </div>

            {/* Mobile / Tablet Right Cluster */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border border-[#A8642A]/50 bg-[#F7F1E5] text-[#163226] whitespace-nowrap">
                <Clock className="w-3 h-3 text-[#8B4F1C] shrink-0" aria-hidden="true" />
                {istStatus.shortLabel}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#141414] bg-[#163226] text-[#F7F1E5] flex items-center justify-center shrink-0"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Deep Emerald Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden bg-[#163226] text-[#F7F1E5] flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LegatoEmblemBadge size="sm" />
              <div>
                <p className="font-editorial font-bold text-xl text-[#FFFDF9]">
                  {SITE_CONFIG.cafeName}
                </p>
                <p className="text-xs font-medium text-[#C89648]">
                  {SITE_CONFIG.hashtag} · Jasola Vihar
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 rounded-full border border-[#C89648] bg-[#141414] text-[#F7F1E5] flex items-center justify-center"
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
                className="font-editorial font-bold text-3xl text-[#FFFDF9] py-2.5 border-b border-[#C89648]/30 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-6 h-6 text-[#C89648]" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <div className="text-sm text-[#F7F1E5]/90">
              <p className="font-semibold">{istStatus.label}</p>
              <p className="text-xs mt-0.5 text-[#F7F1E5]/75">{SITE_CONFIG.landmark}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-[#F7F1E5] bg-[#163226] text-[#FFFDF9] font-semibold text-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-[#C89648] bg-[#C89648] text-[#141414] font-bold text-sm"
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
            2. HERO SECTION (50/50 EDITORIAL SPLIT + CHECKERBOARD TRIM)
        ================================================================ */}
        <section className="relative w-full overflow-hidden bg-[#F7F1E5]">
          {/* Full-bleed desktop split halves */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-[#F7F1E5]"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-1/2 bg-[#163226] shoji-grid-bg"
          />

          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* LEFT HALF: Backlit Ivory Cream */}
            <div className="lg:col-span-6 bg-[#F7F1E5] lg:bg-transparent pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-14 lg:pb-24 px-5 sm:px-8 lg:pl-10 lg:pr-14 xl:pr-18">
              <div className="max-w-xl mx-auto lg:mx-0">
                {/* Teak-gold rating pill */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#163226] text-[#F7F1E5] border border-[#C89648] text-[11px] sm:text-xs font-semibold mb-6">
                  <Star className="w-3.5 h-3.5 fill-[#C89648] text-[#C89648] shrink-0" aria-hidden="true" />
                  <span>4.5 / 5 on Google (366 Reviews) · Living Style Mall, Jasola</span>
                </div>

                {/* Editorial Serif Headline */}
                <h1 className="font-editorial font-bold text-[clamp(2.5rem,4.9vw,4.35rem)] leading-[1.03] tracking-tight text-[#141414] [text-wrap:balance]">
                  Where Coffee Flows in{' '}
                  <span className="italic font-bold text-[#163226] underline decoration-[#C89648] decoration-[3px] underline-offset-[6px]">
                    Smooth Harmony.
                  </span>
                </h1>

                <p className="mt-6 text-[15px] sm:text-lg leading-relaxed text-[#141414]/85 max-w-lg">
                  Velvet green seating, warm shoji-lit interiors, signature Caramel Lattes,
                  frappes, and newly launched Pizza &amp; Pasta at Living Style Mall.
                </p>

                {/* Primary CTA Row */}
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#menu"
                    className="min-h-[46px] inline-flex items-center justify-center px-6 sm:px-7 py-2.5 rounded-full bg-[#163226] text-[#FFFDF9] border border-[#163226] font-semibold text-sm hover:bg-[#141414] bistro-btn whitespace-nowrap"
                  >
                    Explore Menu
                  </a>
                  <a
                    href={defaultWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#FFFDF9] text-[#141414] border-[1.5px] border-[#141414] font-semibold text-sm hover:bg-[#163226] hover:text-[#FFFDF9] hover:border-[#163226] bistro-btn whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Book a Table on WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-1.5 py-2 text-sm font-semibold text-[#163226] underline decoration-[#A8642A] decoration-2 underline-offset-4 hover:text-[#141414] whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Unboxed Quick-Fact Strip */}
                <div className="mt-8 pt-5 border-t border-[#A8642A]/30 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs sm:text-sm font-medium text-[#141414]">
                  <span>Open Daily 10:00 AM – 11:00 PM</span>
                  <span aria-hidden="true" className="text-[#8B4F1C]">·</span>
                  <span>Free Wi-Fi &amp; Mall Parking</span>
                  <span aria-hidden="true" className="text-[#8B4F1C]">·</span>
                  <span>Women-Owned</span>
                </div>
              </div>
            </div>

            {/* RIGHT HALF: Deep Emerald Velvet + Framed Shoji Showcase */}
            <div className="relative lg:col-span-6 bg-[#163226] lg:bg-transparent shoji-grid-bg pt-12 sm:pt-14 lg:pt-28 pb-14 sm:pb-16 lg:pb-24 px-5 sm:px-8 lg:pl-12 lg:pr-10 flex flex-col items-center justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[420px] lg:max-w-[450px]">
                {/* Warm teak wood frame echoing Cafe Legato interior */}
                <div className="rounded-[2rem] border-[3px] border-[#A8642A] bg-[#141414] p-2.5 sm:p-3 shadow-bistro-offset">
                  <div className="aspect-square w-full rounded-[1.4rem] overflow-hidden border border-[#C89648]/45 bg-[#F7F1E5]">
                    <SafeCafeImage
                      src="/src/assets/images/legato_hero_spread_1797851055189.jpg"
                      alt="Overhead spread of Signature Caramel Latte, wood-fired style margherita pizza, and creamy pasta on warm stone with emerald velvet"
                      className="w-full h-full object-cover object-center"
                      loading="eager"
                      fallbackTitle="Signature Coffee, Pizza & Pasta"
                    />
                  </div>
                </div>

                {/* Circular CAFE Legato emblem overlapping top-left corner */}
                <div className="hidden sm:block absolute -top-9 -left-9 drop-shadow-[0_10px_20px_rgba(0,0,0,0.45)]">
                  <LegatoEmblemBadge size="lg" />
                </div>

                {/* Floating Gold-Accent Tag */}
                <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-4 px-4 py-2.5 rounded-full bg-[#C89648] text-[#141414] border border-[#141414] shadow-bistro-sm text-[11px] font-bold tracking-wide uppercase text-center">
                  Newly on the Menu: Pizza · Pasta ({SITE_CONFIG.hashtag})
                </div>
              </div>
            </div>
          </div>

          {/* Sleek Classic Bistro Checkerboard Border Strip */}
          <BistroCheckerboard className="relative z-20" />
        </section>

        {/* ================================================================
            3. BISTRO TICKER STRIP (#141414 Jet Black, #F7F1E5 Ivory, #C89648 Gold)
        ================================================================ */}
        <section
          aria-label="Cafe Legato highlights"
          className="bg-[#141414] text-[#F7F1E5] py-3.5 overflow-hidden border-b border-[#C89648]/35"
        >
          <div className="animate-legato-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-6 px-6 text-xs sm:text-sm font-semibold tracking-[0.14em] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#C89648]">
                    •
                  </span>
                </span>
              )
            )}
          </div>
        </section>

        {/* ================================================================
            4. AMBIENCE & INTERACTIVE PILLARS (Ivory #F7F1E5)
        ================================================================ */}
        <section id="ambience" className="bg-[#F7F1E5] py-20 sm:py-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Heading + 3 Outline Pill Accordions */}
            <div className="lg:col-span-7">
              <p className="text-xs font-bold tracking-[0.16em] uppercase text-[#8B4F1C] mb-3">
                Crafted for Dates, Work &amp; Catch-Ups
              </p>

              <h2 className="font-editorial font-bold text-[clamp(2.15rem,4vw,3.35rem)] leading-[1.06] tracking-tight text-[#141414] max-w-xl mb-8 [text-wrap:balance]">
                Emerald velvet, warm wood &amp;{' '}
                <span className="italic text-[#163226]">unhurried</span> conversations.
              </h2>

              <div className="space-y-4">
                {AMBIENCE_PILLARS.map((pillar) => {
                  const isOpen = activeAccordion === pillar.id;
                  return (
                    <div
                      key={pillar.id}
                      className={`rounded-3xl border-[1.5px] border-[#141414] overflow-hidden transition-colors duration-200 ${
                        isOpen
                          ? 'bg-[#163226] text-[#F7F1E5] shadow-bistro-sm'
                          : 'bg-[#FFFDF9] text-[#141414] hover:border-[#A8642A]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveAccordion(isOpen ? '' : pillar.id)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[60px] px-6 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="text-xs sm:text-sm font-bold tracking-[0.06em]">
                          {pillar.title}
                        </span>
                        <span
                          className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? 'border-[#C89648] bg-[#C89648] text-[#141414] rotate-180'
                              : 'border-[#141414] bg-[#F7F1E5] text-[#141414]'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="px-6 pb-5 text-sm sm:text-[15px] leading-relaxed text-[#F7F1E5]/90">
                            {pillar.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Dual-Frame Interior Collage */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[350px] sm:max-w-[390px]">
                {/* Secondary offset accent frame */}
                <div
                  aria-hidden="true"
                  className="hidden sm:block absolute -inset-3 rounded-[2rem] border-2 border-[#A8642A] rotate-2 bg-[#163226]/10"
                />
                <div className="relative rounded-[1.85rem] border-2 border-[#141414] bg-[#FFFDF9] p-2.5 shadow-bistro-offset rotate-0 lg:-rotate-1 lg:hover:rotate-0 transition-transform duration-300">
                  <div className="aspect-[3/4] w-full rounded-[1.25rem] overflow-hidden">
                    <SafeCafeImage
                      src="/src/assets/images/legato_interior_emerald_1797851057055.jpg"
                      alt="Cafe Legato interior featuring emerald velvet booth seating, warm honey-teak tables, backlit shoji panels, and checkered tile floor"
                      className="w-full h-full object-cover object-center"
                      fallbackTitle="Emerald Velvet Bistro Interior"
                    />
                  </div>
                </div>

                {/* Emerald & Gold Stamp Card */}
                <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-5 sm:-right-5 px-5 py-3 rounded-2xl bg-[#163226] text-[#FFFDF9] border border-[#C89648] shadow-bistro-sm text-xs sm:text-sm font-semibold text-center">
                  <span className="text-[#C89648] font-bold">4.5★</span> Rated by 365+ Diners · Jasola Vihar
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. ARCHED MENU SHOWCASE (#163226 Deep Emerald Band)
        ================================================================ */}
        <ShojiGridDivider />
        <section id="menu" className="bg-[#163226] text-[#FFFDF9] pt-16 pb-20 sm:pb-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#C89648] mb-2">
                {SITE_CONFIG.hashtag} Menu
              </p>
              <h2 className="font-editorial font-bold text-[clamp(2.2rem,4.4vw,3.65rem)] leading-[1.04] tracking-tight text-[#FFFDF9] [text-wrap:balance]">
                New Pizza &amp; Pasta.{' '}
                <span className="italic text-[#F7F1E5]">Signature Brews.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#F7F1E5]/85">
                Handcrafted drinks, comforting Italian additions, and fresh bistro plates served
                daily at Unit 108, Living Style Mall.
              </p>
            </div>

            {/* Interactive Rounded Filter Pill Tabs */}
            <div
              className="mt-9 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar"
              role="tablist"
              aria-label="Filter menu categories"
            >
              <div className="flex flex-nowrap sm:flex-wrap items-center justify-start sm:justify-center gap-2.5 w-max sm:w-full pb-1">
                {FILTER_TABS.map((tab) => {
                  const isActive = activeFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveFilter(tab)}
                      className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full border text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 bistro-btn ${
                        isActive
                          ? 'bg-[#C89648] text-[#141414] border-[#C89648] font-bold'
                          : 'bg-[#163226] text-[#F7F1E5] border-[#F7F1E5]/35 hover:border-[#C89648]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Newly on the Menu Spotlight Row (shown on "All") */}
            {activeFilter === 'All' && (
              <div className="mt-11 grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl mx-auto">
                {featuredMenu.map((item) => {
                  const inquiryUrl = buildWhatsAppUrl(
                    `Hi ${SITE_CONFIG.cafeName}! I'd like to know varieties and prices for ${item.name}.`
                  );
                  return (
                    <article
                      key={item.id}
                      className="arched-bistro-card flex flex-col sm:flex-row items-stretch bg-[#F7F1E5] text-[#141414] border-2 border-[#A8642A] rounded-[28px] overflow-hidden p-3 gap-5"
                    >
                      <div className="aspect-[5/4] sm:aspect-square sm:w-48 lg:w-56 shrink-0 rounded-[20px] overflow-hidden border border-[#A8642A]/40 bg-[#FFFDF9]">
                        <SafeCafeImage
                          src={item.image}
                          alt={item.imageAlt}
                          cropSide={item.cropSide}
                          fallbackTitle={item.name}
                        />
                      </div>
                      <div className="flex flex-col justify-center flex-1 px-1.5 pb-1.5 sm:py-2 sm:pr-3">
                        <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-[#163226] text-[#FFFDF9] text-[10px] font-bold tracking-wider uppercase w-fit mb-2.5">
                          {item.tag} · {item.priceLabel}
                        </span>
                        <h3 className="font-editorial font-bold text-2xl leading-tight text-[#141414]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#141414]/85">
                          {item.description}
                        </p>
                        <a
                          href={inquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#163226] hover:text-[#8B4F1C] w-fit underline underline-offset-4"
                        >
                          <span>Ask price on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Symmetrical Arched Bistro Cards (4x2 on desktop for All, balanced per category!) */}
            <div
              id="signatures"
              className={`mt-10 scroll-mt-28 grid gap-6 ${
                filteredMenu.length === 2
                  ? 'grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto'
                  : filteredMenu.length === 3
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              }`}
            >
              {filteredMenu.map((item) => {
                const inquiryUrl = buildWhatsAppUrl(
                  `Hi ${SITE_CONFIG.cafeName}! I'd like to ask about ${item.name} (${item.priceLabel}).`
                );
                return (
                  <article
                    key={item.id}
                    className="arched-bistro-card flex flex-col bg-[#F7F1E5] text-[#141414] border-[1.5px] border-[#A8642A] rounded-t-[130px] rounded-b-[24px] overflow-hidden p-3"
                  >
                    {/* Proportional Arched Image Frame */}
                    <div className="aspect-[5/4] w-full rounded-t-[118px] rounded-b-[14px] overflow-hidden border border-[#A8642A]/35 bg-[#FFFDF9]">
                      <SafeCafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        cropSide={item.cropSide}
                        innerTransform={item.innerTransform}
                        fallbackTitle={item.name}
                      />
                    </div>

                    {/* Card Details */}
                    <div className="flex flex-col flex-1 px-2 pt-4 pb-2">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] font-semibold text-[#8B4F1C] truncate">
                          {item.tag}
                        </span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-[#163226] text-[#FFFDF9] text-[11px] font-semibold whitespace-nowrap shrink-0 tabular-nums">
                          {item.priceLabel}
                        </span>
                      </div>

                      <h3 className="font-editorial italic font-bold text-xl leading-snug text-[#141414]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-[13px] leading-relaxed text-[#141414]/85 flex-1">
                        {item.description}
                      </p>

                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 pt-3 border-t border-[#A8642A]/25 inline-flex items-center gap-1 text-xs font-semibold text-[#163226] hover:text-[#8B4F1C] transition-colors w-fit"
                      >
                        <span>Order or inquire</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Bottom Gold-Bordered WhatsApp CTA */}
            <div className="mt-14 text-center">
              <a
                href={fullMenuWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[50px] inline-flex items-center justify-center gap-2.5 px-8 py-3 rounded-full bg-[#141414] text-[#FFFDF9] border-[1.5px] border-[#C89648] font-semibold text-sm sm:text-base hover:bg-[#C89648] hover:text-[#141414] bistro-btn"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Request Full Menu &amp; Prices on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. RESERVE A TABLE OR EVENT (#A8642A Warm Teak Band)
        ================================================================ */}
        <BistroCheckerboard />
        <section className="bg-[#A8642A] text-[#FFFDF9] py-16 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#FFFDF9] mb-2">
                Reserve a Table or Event
              </p>
              <h2 className="font-editorial font-bold text-[clamp(2.15rem,4vw,3.3rem)] leading-[1.06] text-[#FFFDF9] [text-wrap:balance]">
                Three refined steps to your velvet booth.
              </h2>
            </div>

            {/* 3 Numbered Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 mb-12">
              {[
                {
                  num: '1',
                  title: 'Choose Your Mood',
                  text: 'Unwind over a quiet coffee & laptop session, plan a romantic date night, or gather for a celebration.',
                },
                {
                  num: '2',
                  title: 'Pick Your Time',
                  text: 'Open every day from 10:00 AM to 11:00 PM—message your preferred slot and party size directly below.',
                },
                {
                  num: '3',
                  title: 'Walk Right In at Unit 108',
                  text: 'First Floor, Living Style Mall near Jasola Vihar Metro Station, with mall parking and wheelchair access.',
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-3xl bg-[#F7F1E5] text-[#141414] border border-[#141414] p-6 sm:p-7 shadow-bistro-sm"
                >
                  <div className="w-10 h-10 rounded-full bg-[#163226] text-[#C89648] border border-[#C89648] flex items-center justify-center font-editorial font-bold text-xl mb-4 tabular-nums">
                    {step.num}
                  </div>
                  <h3 className="font-editorial font-bold text-2xl text-[#141414] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#141414]/85">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Instant WhatsApp Table Booking Card */}
            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="max-w-4xl mx-auto rounded-[2rem] bg-[#FFFDF9] text-[#141414] border-2 border-[#141414] shadow-bistro-offset p-5 sm:p-8"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <h3 className="font-editorial font-bold text-2xl text-[#141414] flex items-center gap-2.5">
                  <Calendar className="w-5 h-5 text-[#163226] shrink-0" aria-hidden="true" />
                  <span>Instant WhatsApp Table Booking</span>
                </h3>
                <p className="text-xs font-medium text-[#8B4F1C]">
                  Opens WhatsApp with a pre-filled reservation message
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
                <div className="sm:col-span-4">
                  <label
                    htmlFor="legato-guest-name"
                    className="block text-xs font-semibold text-[#141414] mb-1.5"
                  >
                    Guest Name
                  </label>
                  <input
                    id="legato-guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => {
                      setGuestName(e.target.value);
                      if (bookingError) setBookingError('');
                    }}
                    placeholder="e.g. Aisha"
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#F7F1E5] border border-[#141414]/50 text-sm font-medium text-[#141414] placeholder:text-[#141414]/45"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="legato-party-size"
                    className="block text-xs font-semibold text-[#141414] mb-1.5"
                  >
                    Party Size
                  </label>
                  <div className="relative">
                    <select
                      id="legato-party-size"
                      value={partySize}
                      onChange={(e) => setPartySize(e.target.value)}
                      className="w-full min-h-[46px] pl-8 pr-3 rounded-xl bg-[#F7F1E5] border border-[#141414]/50 text-sm font-medium text-[#141414] appearance-none cursor-pointer"
                    >
                      <option value="2">2</option>
                      <option value="4">4</option>
                      <option value="6">6</option>
                      <option value="8+">8+</option>
                    </select>
                    <Users
                      className="w-4 h-4 text-[#163226] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="legato-occasion"
                    className="block text-xs font-semibold text-[#141414] mb-1.5"
                  >
                    Occasion
                  </label>
                  <select
                    id="legato-occasion"
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full min-h-[46px] px-3.5 rounded-xl bg-[#F7F1E5] border border-[#141414]/50 text-sm font-medium text-[#141414] cursor-pointer"
                  >
                    <option value="Coffee & Work">Coffee &amp; Work</option>
                    <option value="Date Night">Date Night</option>
                    <option value="Friends Catch-Up">Friends Catch-Up</option>
                    <option value="Special Occasion Catering">Special Occasion Catering</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <a
                    href={bookingWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleBookingClick}
                    className="w-full min-h-[46px] inline-flex items-center justify-center px-4 rounded-xl bg-[#163226] text-[#FFFDF9] border border-[#163226] font-semibold text-sm hover:bg-[#141414] bistro-btn whitespace-nowrap"
                  >
                    Reserve
                  </a>
                </div>
              </div>

              {bookingError && (
                <p role="alert" className="mt-3 text-xs font-semibold text-[#8B4F1C]">
                  {bookingError}
                </p>
              )}
            </form>
          </div>
        </section>

        {/* ================================================================
            7. GUEST IMPRESSIONS & RATINGS (Ivory #F7F1E5)
        ================================================================ */}
        <section className="bg-[#F7F1E5] py-20 sm:py-24 px-5 sm:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="text-xs font-bold tracking-[0.18em] uppercase text-[#8B4F1C] mb-2">
                Loved in Jasola Vihar
              </p>
              <h2 className="font-editorial font-bold text-[clamp(2.15rem,3.8vw,3.3rem)] leading-[1.06] text-[#141414] [text-wrap:balance]">
                Voices from our emerald booths.
              </h2>
            </div>

            {/* Oversized Serif Stats Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#A8642A]/35 border-y border-[#A8642A]/45 mb-12 sm:mb-14 text-center">
              <div className="py-5 sm:py-7 px-3">
                <p className="font-editorial font-bold text-[clamp(2.4rem,4vw,3.5rem)] leading-none text-[#163226] tabular-nums whitespace-nowrap">
                  4.5★
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#8B4F1C]">
                  Google Maps (366 Reviews)
                </p>
              </div>
              <div className="py-5 sm:py-7 px-3">
                <p className="font-editorial font-bold text-[clamp(2.4rem,4vw,3.5rem)] leading-none text-[#163226] tabular-nums whitespace-nowrap">
                  4.5★
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#8B4F1C]">
                  Swiggy Dineout &amp; EazyDiner
                </p>
              </div>
              <div className="py-5 sm:py-7 px-3">
                <p className="font-editorial font-bold text-[clamp(2rem,3.4vw,3rem)] leading-none text-[#163226] tabular-nums whitespace-nowrap">
                  10 AM–11 PM
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-semibold text-[#8B4F1C]">
                  Open All 7 Days
                </p>
              </div>
            </div>

            {/* 3 Refined Speech-Bubble Review Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((review, index) => (
                <figure
                  key={review.id}
                  className={`relative rounded-[1.75rem] border p-7 shadow-bistro-sm flex flex-col justify-between ${
                    index === 1
                      ? 'bg-[#163226] text-[#F7F1E5] border-[#C89648]'
                      : 'bg-[#FFFDF9] text-[#141414] border-[#141414]/20'
                  }`}
                >
                  <div>
                    <div
                      className="flex items-center gap-0.5 mb-4"
                      aria-label="Rated 5 out of 5 stars"
                    >
                      {[0, 1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="w-4 h-4 fill-[#C89648] text-[#C89648]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="font-editorial italic text-lg sm:text-[19px] leading-relaxed">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption
                    className={`mt-6 pt-4 border-t ${
                      index === 1 ? 'border-[#C89648]/30' : 'border-[#A8642A]/25'
                    }`}
                  >
                    <p
                      className={`text-sm font-bold ${
                        index === 1 ? 'text-[#FFFDF9]' : 'text-[#141414]'
                      }`}
                    >
                      {review.label}
                    </p>
                    <p
                      className={`text-xs font-medium mt-0.5 ${
                        index === 1 ? 'text-[#C89648]' : 'text-[#8B4F1C]'
                      }`}
                    >
                      {review.source}
                    </p>
                  </figcaption>

                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute -bottom-2.5 left-10 w-5 h-5 rotate-45 border-r border-b ${
                      index === 1
                        ? 'bg-[#163226] border-[#C89648]'
                        : 'bg-[#FFFDF9] border-[#141414]/20'
                    }`}
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          8. VISIT & DIRECTIONS FOOTER (#163226 Emerald + Checkerboard Trim)
      ================================================================ */}
      <BistroCheckerboard />
      <footer id="visit" className="bg-[#163226] text-[#F7F1E5] scroll-mt-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Address, Hours, Amenities & CTAs */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-3 mb-4">
                <LegatoEmblemBadge size="sm" />
                <span className="text-xs font-bold tracking-[0.18em] uppercase text-[#C89648]">
                  Visit Cafe Legato
                </span>
              </div>

              <h2 className="font-editorial font-bold text-[clamp(2.25rem,4.2vw,3.6rem)] leading-[1.04] tracking-tight text-[#FFFDF9]">
                First Floor,{' '}
                <span className="italic text-[#C89648]">Living Style Mall.</span>
              </h2>

              <div className="mt-7 space-y-4 text-sm sm:text-base text-[#F7F1E5]/95">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#C89648] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{SITE_CONFIG.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#C89648] shrink-0" aria-hidden="true" />
                  <p>
                    <span className="font-semibold text-[#FFFDF9]">
                      {SITE_CONFIG.hoursLabel}
                    </span>{' '}
                    · <span className="text-[#C89648]">{istStatus.label}</span>
                  </p>
                </div>
              </div>

              {/* Clean unboxed amenities separated by brass middots */}
              <div className="mt-6 pt-5 border-t border-[#C89648]/30 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-medium text-[#F7F1E5]">
                {AMENITIES.map((amenity, idx) => (
                  <React.Fragment key={amenity}>
                    <span>{amenity}</span>
                    {idx < AMENITIES.length - 1 && (
                      <span aria-hidden="true" className="text-[#C89648]">
                        •
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Bold Gold & Ivory Action Pills */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={defaultWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C89648] text-[#141414] border border-[#C89648] font-bold text-sm hover:bg-[#FFFDF9] bistro-btn whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneTel}`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F7F1E5] text-[#141414] border border-[#F7F1E5] font-bold text-sm hover:bg-[#C89648] hover:border-[#C89648] bistro-btn whitespace-nowrap"
                >
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-5">
                <a
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F1E5] underline decoration-[#C89648] decoration-2 underline-offset-4 hover:text-[#C89648]"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>

                {SITE_CONFIG.instagramUrl && (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F7F1E5] underline decoration-[#C89648] decoration-2 underline-offset-4 hover:text-[#C89648]"
                  >
                    <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Embedded Google Maps iframe with teak & black border */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border-[3px] border-[#A8642A] shadow-bistro-offset overflow-hidden bg-[#F7F1E5] aspect-[4/3] sm:aspect-[16/11] w-full">
                <iframe
                  title="Map showing Cafe Legato at Living Style Mall, Jasola Vihar, New Delhi"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-xs font-medium text-[#F7F1E5]/85">
                {SITE_CONFIG.landmark} · Delhi 110025
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Jet-Black Copyright Bar */}
        <div className="bg-[#141414] text-[#F7F1E5] px-5 sm:px-8 py-5 pb-24 md:pb-5 border-t border-[#C89648]/30">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
            <p>© 2026 Cafe Legato ({SITE_CONFIG.hashtag}) • Unit 108, Living Style Mall, Jasola Vihar, New Delhi</p>
            <p className="text-[#C89648] font-medium">Open Daily · 10:00 AM – 11:00 PM</p>
          </div>
        </div>
      </footer>

      {/* ================================================================
          STICKY COMPACT MOBILE BOTTOM BAR (>=44px tap targets + safe area)
      ================================================================ */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFFDF9]/95 backdrop-blur-sm border-t border-[#141414] px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${SITE_CONFIG.phoneTel}`}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#141414] bg-[#F7F1E5] text-[#141414] text-xs font-semibold"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={defaultWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#163226] bg-[#163226] text-[#FFFDF9] text-xs font-semibold"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border border-[#141414] bg-[#C89648] text-[#141414] text-xs font-bold"
          >
            <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
}
