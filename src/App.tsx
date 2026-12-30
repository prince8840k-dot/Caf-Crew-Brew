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
  Send,
  Star,
  X,
} from 'lucide-react';
import {
  BasilLeafDoodle,
  CheddarSquiggleLine,
  HeatSparkDoodle,
  InkArrowDoodle,
  OvenSteamDoodle,
  PizzaSliceDoodle,
  PizzaWaveDivider,
  PizzeriaCheckerboard,
} from './components/PizzeriaDoodles';
import { SafeCafeImage } from './components/SafeCafeImage';

// ============================================================================
// EDITABLE SITE CONFIG — Update La Pizzano details, links, hours & menu here
// ============================================================================
type MenuCategory = 'Pizzas' | 'Burgers & Bites' | 'Coffee & Drinks';

interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  badge: string;
  isVegBadge?: boolean;
  isFeatured?: boolean;
  description: string;
  image: string;
  imageAlt: string;
  imageClassName: string;
}

const SITE_CONFIG = {
  cafeName: 'La Pizzano',
  address:
    '391a, Jaitpur Rd, Hari Nagar Extn, Hari Nagar, Molar Band, New Delhi, Delhi 110044',
  landmark: 'Jaitpur Road, Hari Nagar Extension, Molar Band',
  phoneDisplay: '088009 75519',
  phoneTel: '+918800975519',
  whatsappNumber: '918800975519',
  hoursLabel: 'Mon–Sun: 10:00 AM – 11:00 PM',
  openHour24: 10,
  closeHour24: 23,
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=La+Pizzano+391a+Jaitpur+Rd+Hari+Nagar+Extn+Molar+Band+New+Delhi',
  googleMapsEmbedUrl:
    'https://maps.google.com/maps?q=La%20Pizzano%20391a%20Jaitpur%20Rd%20Hari%20Nagar%20Extn%20Molar%20Band%20New%20Delhi&t=&z=16&ie=UTF8&iwloc=&output=embed',
  // Leave empty ("") to hide conditionally until live
  instagramUrl: '',
  zomatoUrl: '',
  swiggyUrl: '',
  menuNote:
    "Ask on WhatsApp or at the counter for today's full menu, pizza sizes & INR prices.",
  menuItems: [
    {
      id: 'tandoori-paneer-pizza',
      name: 'Tandoori Paneer Pizza',
      category: 'Pizzas',
      badge: 'Customer Favorite · Veg',
      isVegBadge: true,
      isFeatured: true,
      description:
        'Smoky, spiced paneer topped generously on a fresh, crispy crust—highlighted by local regulars.',
      image: '/src/assets/images/lp_tandoori_paneer_1798647213084.jpg',
      imageAlt:
        'Freshly baked Indian Tandoori Paneer Pizza with charred spiced paneer, bell peppers, onions, melted mozzarella, and basil',
      imageClassName: 'w-full h-full object-cover object-center',
    },
    {
      id: 'classic-crispy-pizzas',
      name: 'Fresh Crispy Classic Pizzas',
      category: 'Pizzas',
      badge: 'Veg & Non-Veg',
      isFeatured: true,
      description:
        'Golden-baked cheesy favorites prepared fresh to order for families and squads.',
      image: '/src/assets/images/lp_classic_pizza_1798647214425.jpg',
      imageAlt:
        'Steaming crispy classic cheese pizza topped with tomato sauce, olives, sweet corn, roasted peppers, and fresh basil',
      imageClassName: 'w-full h-full object-cover object-center',
    },
    {
      id: 'signature-burgers',
      name: 'Signature Burgers',
      category: 'Burgers & Bites',
      badge: 'Highly Rated',
      description:
        'Hearty, flavorful burgers crafted to match the cafe’s fresh pizza quality.',
      image: '/src/assets/images/lp_burgers_bites_1798647215715.jpg',
      imageAlt:
        'Juicy gourmet burger stacked with melted cheddar cheese, crisp lettuce, tomato, and red onion on a toasted brioche bun',
      imageClassName: 'w-full h-full object-cover object-[18%_52%] scale-[1.18]',
    },
    {
      id: 'quick-bites-small-plates',
      name: 'Quick Bites & Small Plates',
      category: 'Burgers & Bites',
      badge: 'Shareable',
      description:
        'Easy shareables ideal for casual catch-ups or solo evening snacks.',
      image: '/src/assets/images/lp_burgers_bites_1798647215715.jpg',
      imageAlt:
        'Bowl of crispy golden seasoned fries beside cheesy garlic bread bites and dipping sauce',
      imageClassName: 'w-full h-full object-cover object-[84%_62%] scale-[1.22]',
    },
    {
      id: 'coffee-beverages',
      name: 'Coffee & Refreshing Beverages',
      category: 'Coffee & Drinks',
      badge: 'All-Day Brews',
      description:
        'Freshly brewed coffee and cafe drinks paired for any time between 10 AM and 11 PM.',
      image: '/src/assets/images/lp_coffee_drinks_1798647215613.jpg',
      imageAlt:
        'Hot cappuccino with heart latte art beside a tall glass of chilled iced coffee',
      imageClassName: 'w-full h-full object-cover object-center',
    },
  ] as MenuItem[],
};

const WHY_US_PILLARS = [
  {
    id: 'fresh-crispy',
    title: 'FRESH, CRISPY & FLAVORFUL PIZZAS',
    body: 'From signature Tandoori Paneer Pizza to classic veg and non-veg favorites—baked fresh for a crisp crust and satisfying bite every time.',
  },
  {
    id: 'clean-family',
    title: 'CLEAN, TRENDY & FAMILY-FRIENDLY',
    body: 'Comfortable, well-kept seating designed equally for solo dining, kids, friends, and group hangouts—backed by friendly, attentive staff.',
  },
  {
    id: 'six-ways',
    title: '6 WAYS TO ORDER + EASY PAY',
    body: 'Dine in, reserve a table, grab takeout, curbside pickup, drive-through, or no-contact delivery—pay smoothly with credit cards, debit cards, or NFC tap-to-pay.',
  },
];

const FILTER_TABS: Array<'All' | MenuCategory> = [
  'All',
  'Pizzas',
  'Burgers & Bites',
  'Coffee & Drinks',
];

const TICKER_ITEMS = [
  'OPEN DAILY 10:00 AM – 11:00 PM',
  'TANDOORI PANEER PIZZA',
  'BURGERS & COFFEE',
  'DINE-IN',
  'TAKEOUT',
  'CURBSIDE PICKUP',
  'DRIVE-THROUGH',
  'NO-CONTACT DELIVERY',
  'CARDS & NFC',
];

const REVIEWS = [
  {
    id: 'rev-1',
    quote:
      'Loved the smoky Tandoori Paneer Pizza, refreshing beverages, and polite, attentive service throughout our entire cafe visit.',
    label: 'Regular Diner',
    source: 'Google Maps Review Summary',
  },
  {
    id: 'rev-2',
    quote:
      'A standout pizza cafe in Jaitpur—fresh, crispy, flavorful pizzas paired with a clean, comfortable ambience and genuinely friendly staff.',
    label: 'Neighborhood Local',
    source: 'Google Maps Review Summary',
  },
  {
    id: 'rev-3',
    quote:
      'Excellent burger and pizza quality with reasonable, value-for-money pricing that keeps us coming back for family dinners and casual bites.',
    label: 'Repeat Guest',
    source: 'Google Maps Review Summary',
  },
];

const SERVICES_AND_PAYMENTS = [
  'Dine-In',
  'Takeout',
  'Drive-Through',
  'Curbside',
  'Delivery',
  'Credit/Debit Cards',
  'NFC Tap-to-Pay',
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
  const [activeAccordion, setActiveAccordion] = useState<string>('fresh-crispy');
  const [activeFilter, setActiveFilter] = useState<'All' | MenuCategory>('All');
  const [istStatus, setIstStatus] = useState(() => getISTOpenStatus());

  // Quick WhatsApp Order / Table Booking state
  const [customerName, setCustomerName] = useState('');
  const [requestType, setRequestType] = useState('Table Reservation');
  const [requestNote, setRequestNote] = useState('');
  const [formError, setFormError] = useState('');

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

  const featuredPizzas = useMemo(
    () => SITE_CONFIG.menuItems.filter((item) => item.isFeatured),
    []
  );
  const otherItems = useMemo(
    () => SITE_CONFIG.menuItems.filter((item) => !item.isFeatured),
    []
  );
  const filteredItems = useMemo(() => {
    if (activeFilter === 'All') return otherItems;
    return SITE_CONFIG.menuItems.filter((item) => item.category === activeFilter);
  }, [activeFilter, otherItems]);

  const navLinks = [
    { href: '#menu', label: 'Menu' },
    { href: '#why-us', label: 'Why Us' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#visit', label: 'Visit' },
  ];

  const defaultWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.cafeName}! I'd like to place an order or reserve a table on Jaitpur Road.`
  );
  const fullMenuWhatsAppHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.cafeName}, please share your full menu and current prices!`
  );

  const quickRequestHref = buildWhatsAppUrl(
    `Hi ${SITE_CONFIG.cafeName}!\nName: ${customerName.trim() || 'Guest'}\nRequest: ${requestType}\nDetails: ${
      requestNote.trim() || 'Please confirm availability and current prices.'
    }`
  );

  const handleQuickRequestClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!customerName.trim()) {
      e.preventDefault();
      setFormError('Please enter your name so our counter team can respond quickly.');
      return;
    }
    setFormError('');
  };

  return (
    <div className="min-h-screen bg-[#FFF8EE] text-[#1A1512] flex flex-col">
      {/* ================================================================
          1. STICKY FLOATING PILL NAVBAR
      ================================================================ */}
      <header className="fixed top-2 sm:top-3 inset-x-0 z-50 px-3 sm:px-5 pointer-events-none">
        <div className="max-w-6xl mx-auto pointer-events-auto">
          <div className="flex items-center justify-between gap-3 px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full bg-[#FFF8EE]/95 backdrop-blur-sm border-[1.5px] border-[#1A1512] shadow-oven-sm">
            {/* Left: Wordmark + mini tomato-red pizza-slice dot */}
            <a
              href="#top"
              className="flex items-center gap-2 whitespace-nowrap shrink-0"
              aria-label={`${SITE_CONFIG.cafeName} home`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full bg-[#C83226] border-[1.5px] border-[#1A1512] inline-flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <span className="w-1 h-1 rounded-full bg-[#F2B134]" />
              </span>
              <span className="font-display font-normal text-[17px] sm:text-xl tracking-normal text-[#1A1512]">
                {SITE_CONFIG.cafeName}
              </span>
            </a>

            {/* Center: Single-line nav links (desktop lg+) */}
            <nav
              className="hidden lg:flex items-center gap-6 xl:gap-7"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm font-semibold text-[#1A1512] hover:text-[#C83226] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Right: Live IST Status Pill + Call + Charcoal WhatsApp CTA */}
            <div className="hidden lg:flex items-center gap-2 shrink-0">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold border-[1.5px] border-[#1A1512] bg-[#F2B134] text-[#1A1512] whitespace-nowrap shrink-0"
                title="Live status calculated in Indian Standard Time (IST)"
              >
                <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{istStatus.shortLabel}</span>
              </span>

              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-[1.5px] border-[#1A1512] bg-[#FFF8EE] text-[#1A1512] text-xs font-bold hover:bg-[#F2B134] tactile-btn whitespace-nowrap shrink-0"
              >
                <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Call</span>
              </a>

              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border-[1.5px] border-[#1A1512] bg-[#1A1512] text-[#FFF8EE] text-xs font-bold hover:bg-[#C83226] tactile-btn whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Mobile / Tablet right cluster */}
            <div className="flex lg:hidden items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border-[1.5px] border-[#1A1512] bg-[#F2B134] text-[#1A1512] whitespace-nowrap">
                <Clock className="w-3 h-3 shrink-0" aria-hidden="true" />
                {istStatus.shortLabel}
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[1.5px] border-[#1A1512] bg-[#C83226] text-[#FFF8EE] flex items-center justify-center shrink-0"
                aria-label="Open navigation menu"
                aria-expanded={mobileMenuOpen}
              >
                <Menu className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile / Tablet Full-Height Tomato-Red Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[60] lg:hidden bg-[#C83226] text-[#FFF8EE] flex flex-col justify-between p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile menu"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="font-display font-normal text-2xl tracking-normal text-[#FFF8EE]">
                {SITE_CONFIG.cafeName}
              </p>
              <p className="text-xs font-semibold text-[#F2B134]">
                Jaitpur Rd · Molar Band, New Delhi
              </p>
            </div>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="w-11 h-11 rounded-full border-2 border-[#1A1512] bg-[#F2B134] text-[#1A1512] flex items-center justify-center"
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
                className="font-display font-normal text-3xl leading-[1.2] tracking-normal text-[#FFF8EE] py-2.5 border-b-2 border-[#FFF8EE]/25 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <ArrowUpRight className="w-6 h-6 text-[#F2B134]" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-[#FFF8EE]">
              <p>{istStatus.label}</p>
              <p className="text-xs mt-0.5 text-[#FFF8EE]/85">{SITE_CONFIG.landmark}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <a
                href={`tel:${SITE_CONFIG.phoneTel}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1A1512] bg-[#FFF8EE] text-[#1A1512] font-bold text-sm"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>Call</span>
              </a>
              <a
                href={defaultWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#1A1512] bg-[#F2B134] text-[#1A1512] font-bold text-sm"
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
            2. HERO SECTION (50/50 SPLIT + MELTED-CHEESE DRIP BOTTOM)
        ================================================================ */}
        <section className="relative w-full overflow-hidden bg-[#FFF8EE]">
          {/* Full-bleed desktop split halves */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-[#FFF8EE]"
          />
          <div
            aria-hidden="true"
            className="hidden lg:block absolute inset-y-0 right-0 w-1/2 bg-[#C83226] border-l-2 border-[#1A1512]"
          />

          <div className="relative z-10 max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* LEFT HALF: Mozzarella Cream */}
            <div className="lg:col-span-6 bg-[#FFF8EE] lg:bg-transparent pt-24 sm:pt-28 lg:pt-32 pb-10 sm:pb-12 lg:pb-24 px-5 sm:px-8 lg:pl-10 lg:pr-14 xl:pr-20">
              <div className="max-w-xl mx-auto lg:mx-0">
                {/* Basil-green micro pill */}
                <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#2B5B3B] text-[#FFF8EE] border-[1.5px] border-[#1A1512] shadow-oven-sm text-[11px] sm:text-xs font-bold mb-5 sm:mb-6">
                  <Star className="w-3.5 h-3.5 fill-[#F2B134] text-[#F2B134] shrink-0" aria-hidden="true" />
                  <span>90+ Google Reviews · Jaitpur Rd, Molar Band</span>
                </div>

                {/* Massive Headline */}
                <h1 className="font-display font-normal text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.12] tracking-[0.005em] text-[#1A1512] [text-wrap:balance]">
                  FRESH.{' '}
                  <span className="relative inline-block whitespace-nowrap">
                    <span
                      aria-hidden="true"
                      className="absolute -inset-x-1.5 bottom-0.5 h-[38%] bg-[#F2B134] -rotate-1 rounded-md -z-0"
                    />
                    <span className="relative z-10 font-editorial italic font-bold text-[1.08em] leading-none text-[#1A1512] pr-1">
                      Crispy.
                    </span>
                  </span>
                  <br />
                  TANDOORI
                  <br />
                  PIZZA.
                </h1>

                <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg leading-relaxed text-[#1A1512]/90 max-w-lg font-medium">
                  Hari Nagar Extension&apos;s go-to pizza cafe—freshly baked crispy pizzas,
                  Tandoori Paneer specials, hearty burgers, coffee, and polite hospitality at
                  pocket-friendly prices.
                </p>

                {/* Primary CTA Row */}
                <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3">
                  <a
                    href="#menu"
                    className="min-h-[46px] inline-flex items-center justify-center px-6 sm:px-7 py-2.5 rounded-full bg-[#C83226] text-[#FFF8EE] border-2 border-[#1A1512] shadow-oven-sm font-bold text-sm hover:bg-[#1A1512] tactile-btn whitespace-nowrap"
                  >
                    Explore Menu
                  </a>
                  <a
                    href={defaultWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-2.5 rounded-full bg-[#FFF8EE] text-[#1A1512] border-2 border-[#1A1512] shadow-oven-sm font-bold text-sm hover:bg-[#F2B134] tactile-btn whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Order on WhatsApp</span>
                  </a>
                  <a
                    href={SITE_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-1.5 py-2 text-sm font-bold text-[#1A1512] underline decoration-2 underline-offset-4 hover:text-[#C83226] whitespace-nowrap"
                  >
                    <span>Get Directions</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>

                {/* Unboxed Quick-Fact Strip */}
                <div className="mt-8 pt-5 border-t-[1.5px] border-[#1A1512]/20 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#1A1512]">
                  <span>Open Daily 10 AM – 11 PM</span>
                  <span aria-hidden="true" className="text-[#C83226]">·</span>
                  <span>Veg &amp; Non-Veg</span>
                  <span aria-hidden="true" className="text-[#C83226]">·</span>
                  <span>Dine-In, Drive-Through &amp; Delivery</span>
                </div>
              </div>
            </div>

            {/* RIGHT HALF: Tomato Sauce Red with Straddling Angled Hero Feast */}
            <div className="relative lg:col-span-6 bg-[#C83226] lg:bg-transparent border-t-2 lg:border-t-0 border-[#1A1512] pt-12 sm:pt-14 lg:pt-28 pb-12 sm:pb-16 lg:pb-24 px-5 sm:px-8 lg:pl-0 lg:pr-10 flex flex-col items-center justify-center">
              {/* Hand-drawn doodles in Cream & Cheddar Gold */}
              <OvenSteamDoodle className="absolute top-6 right-5 sm:top-10 sm:right-12 lg:top-16 lg:right-10 w-10 h-12 pointer-events-none" stroke="#FFF8EE" />
              <BasilLeafDoodle className="absolute bottom-8 left-4 sm:bottom-14 sm:left-10 lg:bottom-20 lg:left-6 w-11 h-11 -rotate-12 pointer-events-none" stroke="#1A1512" />
              <PizzaSliceDoodle className="hidden sm:block absolute top-16 left-8 lg:top-24 lg:left-10 w-11 h-11 rotate-12 pointer-events-none" stroke="#1A1512" fill="#FFF8EE" />
              <HeatSparkDoodle className="absolute top-8 left-1/4 w-7 h-7 pointer-events-none" fill="#F2B134" />
              <HeatSparkDoodle className="hidden sm:block absolute bottom-12 right-8 w-8 h-8 pointer-events-none" fill="#FFF8EE" />

              {/* Straddling Angled Pizza/Burger/Coffee Cutout */}
              <div className="relative w-full max-w-[300px] sm:max-w-[380px] lg:max-w-[420px] xl:max-w-[460px] lg:-ml-8 xl:-ml-14 z-10 flex flex-col items-center">
                <div className="w-full aspect-square rounded-[2.25rem] sm:rounded-full overflow-hidden border-[3.5px] border-[#1A1512] shadow-oven-lg bg-[#FFF8EE] -rotate-2 lg:-rotate-3 hover:rotate-0 transition-transform duration-300">
                  <SafeCafeImage
                    src="/src/assets/images/lp_hero_feast_1798647213959.jpg"
                    alt="Overhead spread of smoky Tandoori Paneer Pizza, juicy gourmet burger, iced coffee, and warm cappuccino"
                    className="w-full h-full object-cover object-center scale-[1.03]"
                    loading="eager"
                    fallbackTitle="Tandoori Paneer Pizza, Burgers & Coffee"
                  />
                </div>

                {/* Floating Cheddar Pill Badge */}
                <div className="mt-5 sm:mt-0 sm:absolute sm:-bottom-3 sm:-right-3 px-4 py-2.5 rounded-full bg-[#F2B134] text-[#1A1512] border-2 border-[#1A1512] shadow-oven-sm rotate-1 text-[11px] sm:text-xs font-extrabold whitespace-nowrap">
                  Accepts Reservations &amp; Drive-Through
                </div>
              </div>
            </div>
          </div>

          {/* Seamless Melted-Cheese Drip Divider in #F2B134 transitioning into dark ticker */}
          <div className="relative z-20 -mt-1 bg-[#C83226] lg:bg-transparent">
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 left-0 w-1/2 bg-[#FFF8EE]"
            />
            <div
              aria-hidden="true"
              className="hidden lg:block absolute inset-y-0 right-0 w-1/2 bg-[#C83226] border-l-2 border-[#1A1512]"
            />
            <PizzaWaveDivider
              fill="#F2B134"
              bg="transparent"
              variant="drip"
              className="relative z-10 pointer-events-none"
            />
          </div>
        </section>

        {/* ================================================================
            3. HIGH-CONTRAST TICKER STRIP (#1A1512 Charcoal + #F2B134 Gold)
        ================================================================ */}
        <section
          aria-label="La Pizzano highlights"
          className="bg-[#1A1512] text-[#F2B134] py-4 overflow-hidden border-t-2 border-b-2 border-[#1A1512]"
        >
          <div className="animate-lp-marquee">
            {[...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="inline-flex items-center gap-6 px-6 font-sans font-extrabold text-xs sm:text-sm tracking-[0.08em] whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span aria-hidden="true" className="text-[#C83226]">
                    ✦
                  </span>
                </span>
              )
            )}
          </div>
        </section>

        {/* ================================================================
            4. INTERACTIVE BRAND PILLARS ("WHY JAITPUR LOVES LA PIZZANO")
        ================================================================ */}
        <section id="why-us" className="bg-[#FFF8EE] py-20 sm:py-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column: Heading + Curved Ink Arrow + 3 Accordions */}
            <div className="lg:col-span-7">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#C83226] mb-3">
                Why Jaitpur Loves La Pizzano
              </p>

              <div className="relative flex flex-wrap items-end gap-4 mb-8">
                <h2 className="font-display font-normal text-[clamp(1.85rem,3.6vw,3.05rem)] leading-[1.15] tracking-normal text-[#1A1512] max-w-lg [text-wrap:balance]">
                  Fresh dough,{' '}
                  <span className="font-editorial italic font-bold text-[#C83226]">
                    honest prices
                  </span>{' '}
                  &amp; warm hospitality.
                </h2>
                <InkArrowDoodle className="hidden sm:block w-20 h-14 -mb-2 shrink-0" />
              </div>

              <div className="space-y-4">
                {WHY_US_PILLARS.map((pillar) => {
                  const isOpen = activeAccordion === pillar.id;
                  return (
                    <div
                      key={pillar.id}
                      className={`rounded-3xl border-2 border-[#1A1512] overflow-hidden transition-colors duration-200 ${
                        isOpen ? 'bg-[#F2B134] shadow-oven-md' : 'bg-[#FFF8EE] hover:bg-[#F2B134]/35'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveAccordion(isOpen ? '' : pillar.id)}
                        aria-expanded={isOpen}
                        className="w-full min-h-[60px] px-6 py-4 flex items-center justify-between gap-4 text-left"
                      >
                        <span className="font-sans font-extrabold text-sm sm:text-[15px] tracking-[0.02em] leading-snug text-[#1A1512]">
                          {pillar.title}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-full border-[1.5px] border-[#1A1512] flex items-center justify-center shrink-0 transition-transform duration-200 ${
                            isOpen
                              ? 'bg-[#1A1512] text-[#FFF8EE] rotate-180'
                              : 'bg-[#FFF8EE] text-[#1A1512]'
                          }`}
                        >
                          <ChevronDown className="w-4 h-4" aria-hidden="true" />
                        </span>
                      </button>

                      <div className="accordion-content" data-open={isOpen}>
                        <div className="accordion-inner">
                          <p className="px-6 pb-5 text-sm sm:text-base leading-relaxed font-medium text-[#1A1512]">
                            {pillar.body}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Tilted Pizzeria Collage Card + Basil Stamp */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[340px] sm:max-w-[380px] lg:max-w-[400px]">
                <BasilLeafDoodle className="absolute -top-6 -left-3 sm:-top-8 sm:-left-6 w-12 h-12 sm:w-14 sm:h-14 -rotate-12 z-20 pointer-events-none" />
                <div className="rounded-[2rem] border-[3px] border-[#1A1512] bg-[#F2B134] overflow-hidden shadow-oven-lg rotate-0 lg:-rotate-1 lg:hover:rotate-0 transition-transform duration-300">
                  <div className="aspect-[3/4] w-full overflow-hidden">
                    <SafeCafeImage
                      src="/src/assets/images/lp_story_pizzeria_1798647213808.jpg"
                      alt="Warm sunlit interior of La Pizzano showing a brick pizza oven, happy family enjoying fresh pizza, wood tables, and red chairs"
                      className="w-full h-full object-cover object-center"
                      fallbackTitle="Family-Friendly Pizza Cafe"
                    />
                  </div>
                </div>

                {/* Basil-Green Stamp Badge */}
                <div className="absolute -bottom-4 right-2 sm:-right-4 px-4 sm:px-5 py-2.5 sm:py-3 rounded-full bg-[#2B5B3B] text-[#FFF8EE] border-2 border-[#1A1512] shadow-oven-sm rotate-2 font-sans font-extrabold text-xs sm:text-sm tracking-[0.01em] whitespace-nowrap">
                  Daily 10 AM – 11 PM · Molar Band
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
            5. ARCHED MENU SHOWCASE (#F2B134 Cheddar Gold Band)
        ================================================================ */}
        <PizzaWaveDivider fill="#F2B134" bg="#FFF8EE" variant="scallop" />
        <section id="menu" className="bg-[#F2B134] pt-12 pb-20 sm:pb-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#1A1512] mb-2">
                Hot From The Oven
              </p>
              <h2 className="font-display font-normal text-[clamp(1.85rem,3.8vw,3.2rem)] leading-[1.14] tracking-normal text-[#1A1512] [text-wrap:balance]">
                PIZZA. BURGERS. SMALL PLATES. COFFEE.
              </h2>
            </div>

            {/* Interactive Rounded Filter Pill Tabs (single scrollable row on mobile) */}
            <div
              className="mt-8 sm:mt-9 -mx-5 px-5 sm:mx-0 sm:px-0 overflow-x-auto no-scrollbar"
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
                      className={`min-h-[42px] px-4 sm:px-5 py-2 rounded-full border-2 border-[#1A1512] text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 tactile-btn ${
                        isActive
                          ? 'bg-[#1A1512] text-[#FFF8EE] shadow-oven-sm'
                          : 'bg-[#FFF8EE] text-[#1A1512] hover:bg-[#C83226] hover:text-[#FFF8EE]'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Pizza Duo (shown on "All") */}
            {activeFilter === 'All' && (
              <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-7">
                {featuredPizzas.map((item) => {
                  const inquiryUrl = buildWhatsAppUrl(
                    `Hi ${SITE_CONFIG.cafeName}, please share available sizes and prices for ${item.name}!`
                  );
                  return (
                    <article
                      key={item.id}
                      className="arched-pizza-card flex flex-col bg-[#FFF8EE] border-2 border-[#1A1512] rounded-t-[150px] rounded-b-[28px] overflow-hidden shadow-oven-md p-3.5"
                    >
                      <div className="aspect-[16/11] w-full rounded-t-[136px] rounded-b-[16px] overflow-hidden border-[1.5px] border-[#1A1512] bg-[#F2B134]/30">
                        <SafeCafeImage
                          src={item.image}
                          alt={item.imageAlt}
                          className={item.imageClassName}
                          fallbackTitle={item.name}
                        />
                      </div>
                      <div className="flex flex-col flex-1 px-2.5 pt-5 pb-2">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold border-[1.5px] border-[#1A1512] w-fit mb-2.5 ${
                            item.isVegBadge
                              ? 'bg-[#2B5B3B] text-[#FFF8EE]'
                              : 'bg-[#C83226] text-[#FFF8EE]'
                          }`}
                        >
                          {item.badge}
                        </span>
                        <h3 className="font-editorial italic font-bold text-2xl sm:text-[1.7rem] leading-snug text-[#1A1512]">
                          {item.name}
                        </h3>
                        <p className="mt-2 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1A1512]/90 flex-1">
                          {item.description}
                        </p>
                        <a
                          href={inquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 pt-3 border-t border-[#1A1512]/15 inline-flex items-center gap-1 text-xs font-bold text-[#1A1512] hover:text-[#C83226] w-fit"
                        >
                          <span>Ask sizes &amp; price on WhatsApp</span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}

            {/* Balanced Remaining / Filtered Arched Menu Cards */}
            <div
              className={`mt-8 grid gap-7 ${
                filteredItems.length === 1
                  ? 'grid-cols-1 max-w-md mx-auto'
                  : filteredItems.length === 2
                    ? 'grid-cols-1 sm:grid-cols-2 max-w-4xl mx-auto'
                    : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredItems.map((item, idx) => {
                const isTabletSpanLast =
                  activeFilter === 'All' && idx === filteredItems.length - 1;
                const inquiryUrl = buildWhatsAppUrl(
                  `Hi ${SITE_CONFIG.cafeName}, please share available options and prices for ${item.name}!`
                );

                return (
                  <article
                    key={item.id}
                    className={`arched-pizza-card flex flex-col bg-[#FFF8EE] border-2 border-[#1A1512] rounded-t-[135px] rounded-b-[26px] overflow-hidden shadow-oven-md p-3 ${
                      isTabletSpanLast
                        ? 'sm:col-span-2 sm:flex-row sm:rounded-[30px] sm:gap-6 sm:items-center lg:col-span-1 lg:flex-col lg:rounded-t-[135px] lg:rounded-b-[26px] lg:gap-0 lg:items-stretch'
                        : ''
                    }`}
                  >
                    <div
                      className={`aspect-[5/4] w-full rounded-t-[122px] rounded-b-[14px] overflow-hidden border-[1.5px] border-[#1A1512] bg-[#F2B134]/30 ${
                        isTabletSpanLast
                          ? 'sm:w-[270px] sm:shrink-0 sm:rounded-[18px] lg:w-full lg:rounded-t-[122px] lg:rounded-b-[14px]'
                          : ''
                      }`}
                    >
                      <SafeCafeImage
                        src={item.image}
                        alt={item.imageAlt}
                        className={item.imageClassName}
                        fallbackTitle={item.name}
                      />
                    </div>

                    <div className="flex flex-col flex-1 px-2 pt-4 pb-2 sm:py-2 lg:pt-4 lg:pb-2">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-bold border-[1.5px] border-[#1A1512] w-fit mb-2 ${
                          item.isVegBadge
                            ? 'bg-[#2B5B3B] text-[#FFF8EE]'
                            : 'bg-[#C83226] text-[#FFF8EE]'
                        }`}
                      >
                        {item.badge}
                      </span>

                      <h3 className="font-editorial italic font-bold text-xl sm:text-[1.35rem] leading-snug text-[#1A1512]">
                        {item.name}
                      </h3>

                      <p className="mt-2 text-sm leading-relaxed font-medium text-[#1A1512]/90 flex-1">
                        {item.description}
                      </p>

                      <a
                        href={inquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 pt-3 border-t border-[#1A1512]/15 inline-flex items-center gap-1 text-xs font-bold text-[#1A1512] hover:text-[#C83226] w-fit"
                      >
                        <span>Ask on WhatsApp</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Inline note + Full Menu WhatsApp CTA */}
            <div className="mt-12 text-center space-y-5">
              <p className="text-sm font-semibold text-[#1A1512] max-w-xl mx-auto">
                {SITE_CONFIG.menuNote}
              </p>
              <a
                href={fullMenuWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-[#1A1512] text-[#FFF8EE] border-2 border-[#1A1512] shadow-oven-md font-bold text-sm sm:text-base hover:bg-[#C83226] tactile-btn"
              >
                <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <span>Ask for Full Menu &amp; Prices on WhatsApp</span>
              </a>
            </div>
          </div>
        </section>

        {/* ================================================================
            6. ORDER OR BOOK A TABLE (#C83226 Tomato Red Band)
        ================================================================ */}
        <PizzaWaveDivider fill="#C83226" bg="#F2B134" variant="drip" />
        <section className="bg-[#C83226] py-16 sm:py-24 px-5 sm:px-8 overflow-hidden">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14">
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#F2B134] text-[#1A1512] border-2 border-[#1A1512] text-xs font-extrabold tracking-wider uppercase mb-4">
                Order Or Book A Table
              </span>
              <h2 className="font-display font-normal text-[clamp(1.9rem,3.8vw,3.15rem)] leading-[1.14] tracking-normal text-[#FFF8EE] [text-wrap:balance]">
                Zero app markups. Straight to our counter.
              </h2>
            </div>

            {/* 3 Sticky-Note Numbered Cards connected by #F2B134 Squiggle */}
            <div className="relative">
              <div className="hidden md:block absolute top-1/2 -translate-y-1/2 inset-x-0 z-0 pointer-events-none">
                <CheddarSquiggleLine className="w-full h-24" />
              </div>

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-7 lg:gap-8">
                <div className="rounded-3xl bg-[#FFF8EE] border-2 border-[#1A1512] shadow-oven-lg p-6 sm:p-7 rotate-0 md:-rotate-1 md:hover:rotate-0 transition-transform duration-200">
                  <div className="w-12 h-12 rounded-full bg-[#F2B134] border-2 border-[#1A1512] flex items-center justify-center font-display font-normal text-xl text-[#1A1512] mb-5 tabular-nums">
                    1
                  </div>
                  <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#1A1512] leading-snug">
                    Pick Your Craving
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1A1512]">
                    Tandoori Paneer Pizza, crispy pies, burgers, or a hot coffee break.
                  </p>
                </div>

                <div className="rounded-3xl bg-[#F2B134] border-2 border-[#1A1512] shadow-oven-lg p-6 sm:p-7 rotate-0 md:rotate-1 md:hover:rotate-0 transition-transform duration-200 md:translate-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#1A1512] border-2 border-[#1A1512] flex items-center justify-center font-display font-normal text-xl text-[#FFF8EE] mb-5 tabular-nums">
                    2
                  </div>
                  <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#1A1512] leading-snug">
                    Choose How You Want It
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1A1512]">
                    Dine-in reservation, quick drive-through, curbside pickup, takeout, or
                    no-contact delivery.
                  </p>
                </div>

                <div className="rounded-3xl bg-[#FFF8EE] border-2 border-[#1A1512] shadow-oven-lg p-6 sm:p-7 rotate-0 md:-rotate-1 md:hover:rotate-0 transition-transform duration-200">
                  <div className="w-12 h-12 rounded-full bg-[#2B5B3B] border-2 border-[#1A1512] flex items-center justify-center font-display font-normal text-xl text-[#FFF8EE] mb-5 tabular-nums">
                    3
                  </div>
                  <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#1A1512] leading-snug">
                    Send Directly on WhatsApp
                  </h3>
                  <p className="mt-3 text-sm sm:text-[15px] leading-relaxed font-medium text-[#1A1512]">
                    Zero app markups—confirm orders and tables in seconds with our counter team.
                  </p>
                </div>
              </div>
            </div>

            {/* Compact Working Quick WhatsApp Order / Table Booking Mini-Form */}
            <form
              onSubmit={(e) => e.preventDefault()}
              noValidate
              className="mt-14 max-w-4xl mx-auto rounded-[2rem] bg-[#FFF8EE] border-[2.5px] border-[#1A1512] shadow-oven-lg p-5 sm:p-7"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
                <h3 className="font-sans font-extrabold text-lg sm:text-xl text-[#1A1512] flex items-center gap-2">
                  <Send className="w-5 h-5 text-[#2B5B3B] shrink-0" aria-hidden="true" />
                  <span>Quick WhatsApp Order / Table Booking</span>
                </h3>
                <p className="text-xs font-semibold text-[#1A1512]/80">
                  Opens WhatsApp with your pre-filled request
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3.5 items-end">
                <div className="sm:col-span-3">
                  <label
                    htmlFor="lp-name"
                    className="block text-xs font-bold text-[#1A1512] mb-1.5"
                  >
                    Name
                  </label>
                  <input
                    id="lp-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      if (formError) setFormError('');
                    }}
                    placeholder="e.g. Neha"
                    className="w-full min-h-[46px] px-3.5 rounded-2xl bg-[#F2B134]/25 border-2 border-[#1A1512] text-sm font-semibold text-[#1A1512] placeholder:text-[#1A1512]/50"
                    required
                  />
                </div>

                <div className="sm:col-span-3">
                  <label
                    htmlFor="lp-type"
                    className="block text-xs font-bold text-[#1A1512] mb-1.5"
                  >
                    Request Type
                  </label>
                  <select
                    id="lp-type"
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value)}
                    className="w-full min-h-[46px] px-3 rounded-2xl bg-[#F2B134]/25 border-2 border-[#1A1512] text-sm font-semibold text-[#1A1512] cursor-pointer"
                  >
                    <option value="Table Reservation">Table Reservation</option>
                    <option value="Takeout">Takeout</option>
                    <option value="Delivery Inquiry">Delivery Inquiry</option>
                  </select>
                </div>

                <div className="sm:col-span-4">
                  <label
                    htmlFor="lp-note"
                    className="block text-xs font-bold text-[#1A1512] mb-1.5"
                  >
                    Group Size or Order Note
                  </label>
                  <input
                    id="lp-note"
                    type="text"
                    value={requestNote}
                    onChange={(e) => setRequestNote(e.target.value)}
                    placeholder="e.g. 4 guests at 7 PM or Tandoori Paneer"
                    className="w-full min-h-[46px] px-3.5 rounded-2xl bg-[#F2B134]/25 border-2 border-[#1A1512] text-sm font-semibold text-[#1A1512] placeholder:text-[#1A1512]/50"
                  />
                </div>

                <div className="sm:col-span-2">
                  <a
                    href={quickRequestHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleQuickRequestClick}
                    className="w-full min-h-[46px] inline-flex items-center justify-center px-4 rounded-2xl bg-[#2B5B3B] text-[#FFF8EE] border-2 border-[#1A1512] font-bold text-sm hover:bg-[#1A1512] tactile-btn whitespace-nowrap"
                  >
                    Send Now
                  </a>
                </div>
              </div>

              {formError && (
                <p role="alert" className="mt-3 text-xs font-bold text-[#C83226]">
                  {formError}
                </p>
              )}
            </form>
          </div>
        </section>

        {/* ================================================================
            7. GUEST IMPRESSIONS & TRUST HIGHLIGHTS (Cream #FFF8EE)
        ================================================================ */}
        <PizzaWaveDivider fill="#FFF8EE" bg="#C83226" variant="gentle" />
        <section id="reviews" className="bg-[#FFF8EE] py-20 sm:py-24 px-5 sm:px-8 scroll-mt-24">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#C83226] mb-2">
                What Locals Are Saying
              </p>
              <h2 className="font-display font-normal text-[clamp(1.85rem,3.6vw,3.05rem)] leading-[1.15] tracking-normal text-[#1A1512] [text-wrap:balance]">
                Fresh bakes &amp; loyal regulars across Molar Band.
              </h2>
            </div>

            {/* Bold Oversized Stat Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y-2 sm:divide-y-0 sm:divide-x-2 divide-[#1A1512]/20 border-y-2 border-[#1A1512] mb-12 sm:mb-14 text-center">
              <div className="py-5 sm:py-7 px-3">
                <p className="font-display font-normal text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] text-[#1A1512] tabular-nums whitespace-nowrap">
                  90+
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-bold text-[#C83226]">
                  Google Maps Reviews
                </p>
              </div>
              <div className="py-5 sm:py-7 px-3">
                <p className="font-display font-normal text-[clamp(1.7rem,3vw,2.65rem)] leading-[1.08] text-[#1A1512] tabular-nums whitespace-nowrap">
                  10 AM–11 PM
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-bold text-[#C83226]">
                  Open All 7 Days
                </p>
              </div>
              <div className="py-5 sm:py-7 px-3">
                <p className="font-display font-normal text-[clamp(2rem,3.8vw,3.1rem)] leading-[1.08] text-[#1A1512] tabular-nums whitespace-nowrap">
                  6 Modes
                </p>
                <p className="mt-2.5 text-xs sm:text-sm font-bold text-[#C83226]">
                  Dine-In to No-Contact Delivery
                </p>
              </div>
            </div>

            {/* 3 Rounded Speech-Bubble Review Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {REVIEWS.map((review, index) => (
                <figure
                  key={review.id}
                  className={`relative rounded-[2rem] border-2 border-[#1A1512] p-7 shadow-oven-md flex flex-col justify-between ${
                    index === 1 ? 'bg-[#F2B134]/45' : 'bg-[#FFF8EE]'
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
                          className="w-4 h-4 fill-[#F2B134] text-[#1A1512]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="text-[15px] leading-relaxed font-medium text-[#1A1512]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                  </div>

                  <figcaption className="mt-6 pt-4 border-t border-[#1A1512]/15">
                    <p className="font-sans font-extrabold text-sm text-[#1A1512]">
                      {review.label}
                    </p>
                    <p className="text-xs font-semibold text-[#C83226] mt-0.5">
                      {review.source}
                    </p>
                  </figcaption>

                  <span
                    aria-hidden="true"
                    className={`hidden md:block absolute -bottom-3 left-10 w-6 h-6 rotate-45 border-r-2 border-b-2 border-[#1A1512] ${
                      index === 1 ? 'bg-[#F8DA94]' : 'bg-[#FFF8EE]'
                    }`}
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ================================================================
          8. VISIT & DIRECTIONS FOOTER (#1A1512 Charcoal + Checkered Trim)
      ================================================================ */}
      <PizzeriaCheckerboard />
      <footer id="visit" className="bg-[#1A1512] text-[#FFF8EE] scroll-mt-24">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 pb-16 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Column: Address, Hours, Services & Action Pills */}
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-bold tracking-wider uppercase text-[#F2B134] mb-2">
                Grab A Slice Today
              </p>
              <h2 className="font-display font-normal text-[clamp(2.05rem,4vw,3.35rem)] leading-[1.12] tracking-normal text-[#FFF8EE]">
                SEE YOU ON
                <br />
                <span className="font-editorial italic font-bold text-[#F2B134]">
                  Jaitpur Road.
                </span>
              </h2>

              <div className="mt-7 space-y-4 text-sm sm:text-base text-[#FFF8EE]/95">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F2B134] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{SITE_CONFIG.address}</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-[#F2B134] shrink-0" aria-hidden="true" />
                  <p>
                    <span className="font-bold text-[#FFF8EE]">{SITE_CONFIG.hoursLabel}</span> ·{' '}
                    <span className="text-[#F2B134] font-semibold">{istStatus.label}</span>
                  </p>
                </div>
              </div>

              {/* Service & Payment Badges */}
              <div className="mt-6 pt-5 border-t border-[#FFF8EE]/20 flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs sm:text-sm font-semibold text-[#FFF8EE]">
                {SERVICES_AND_PAYMENTS.map((item, idx) => (
                  <React.Fragment key={item}>
                    <span>{item}</span>
                    {idx < SERVICES_AND_PAYMENTS.length - 1 && (
                      <span aria-hidden="true" className="text-[#F2B134]">
                        •
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Prominent Pill Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href={defaultWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#F2B134] text-[#1A1512] border-2 border-[#F2B134] font-bold text-sm hover:bg-[#FFF8EE] hover:border-[#FFF8EE] tactile-btn whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
                </a>
                <a
                  href={`tel:${SITE_CONFIG.phoneTel}`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#C83226] text-[#FFF8EE] border-2 border-[#C83226] font-bold text-sm hover:bg-[#FFF8EE] hover:text-[#1A1512] hover:border-[#FFF8EE] tactile-btn whitespace-nowrap"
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
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFF8EE] underline decoration-[#F2B134] decoration-2 underline-offset-4 hover:text-[#F2B134]"
                >
                  <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Open in Google Maps</span>
                </a>

                {SITE_CONFIG.instagramUrl && (
                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFF8EE] underline decoration-[#F2B134] decoration-2 underline-offset-4 hover:text-[#F2B134]"
                  >
                    <Instagram className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Instagram</span>
                  </a>
                )}

                {SITE_CONFIG.zomatoUrl && (
                  <a
                    href={SITE_CONFIG.zomatoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFF8EE] underline decoration-[#F2B134] decoration-2 underline-offset-4 hover:text-[#F2B134]"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Zomato</span>
                  </a>
                )}

                {SITE_CONFIG.swiggyUrl && (
                  <a
                    href={SITE_CONFIG.swiggyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FFF8EE] underline decoration-[#F2B134] decoration-2 underline-offset-4 hover:text-[#F2B134]"
                  >
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Swiggy</span>
                  </a>
                )}
              </div>
            </div>

            {/* Right Column: Embedded Google Maps iframe with cheddar neo-brutalist offset shadow */}
            <div className="lg:col-span-6">
              <div className="rounded-3xl border-[3px] border-[#FFF8EE] shadow-cheddar-lg overflow-hidden bg-[#FFF8EE] aspect-[4/3] sm:aspect-[16/11] w-full">
                <iframe
                  title="Map showing La Pizzano at 391a Jaitpur Rd, Hari Nagar Extn, Molar Band, New Delhi"
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  className="w-full h-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <p className="mt-3 text-xs font-semibold text-[#F2B134]">
                {SITE_CONFIG.landmark} · Delhi 110044
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="border-t border-[#FFF8EE]/15 px-5 sm:px-8 py-5 pb-24 md:pb-5">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm text-[#FFF8EE]/85">
            <p>© 2026 La Pizzano • 391a, Jaitpur Rd, Hari Nagar Extn, Molar Band, New Delhi</p>
            <p className="text-[#F2B134] font-semibold">Open Daily · 10:00 AM – 11:00 PM</p>
          </div>
        </div>
      </footer>

      {/* ================================================================
          STICKY COMPACT MOBILE BOTTOM BAR (>=44px tap targets + safe area)
      ================================================================ */}
      <div
        className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#FFF8EE]/95 backdrop-blur-sm border-t-2 border-[#1A1512] px-2.5 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]"
        aria-label="Quick contact actions"
      >
        <div className="grid grid-cols-3 gap-2">
          <a
            href={`tel:${SITE_CONFIG.phoneTel}`}
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1A1512] bg-[#C83226] text-[#FFF8EE] text-xs font-bold"
          >
            <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Call</span>
          </a>
          <a
            href={defaultWhatsAppHref}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1A1512] bg-[#1A1512] text-[#FFF8EE] text-xs font-bold"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
          <a
            href={SITE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1A1512] bg-[#F2B134] text-[#1A1512] text-xs font-bold"
          >
            <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Directions</span>
          </a>
        </div>
      </div>
    </div>
  );
}
