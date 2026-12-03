import React, { useState, useEffect, useContext, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight,
  Tag, Store, Plane, Clapperboard, Train, Bus, Star
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';
import { getProductImage } from '../../../../utils/productImages';
import promoVideo from '../../../../assets/A_premium,_10-second_photorealistic_ecommerce_20260921155242.mp4';

const TICKET_SLIDES = [
  {
    id: 'flights',
    badge: 'Flight Ticket Booking',
    perk: '0% Convenience Fee',
    title: 'Domestic & Global Flights',
    subtitle: 'Compare top airlines and book instant e-tickets at transparent fares.',
    cta: 'Book Flights',
    image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=800&auto=format&fit=crop&q=80',
    link: '/tickets/flights',
    Icon: Plane
  },
  {
    id: 'movies',
    badge: 'Movie Ticket Booking',
    perk: 'IMAX & 4DX',
    title: 'Now Showing Blockbusters',
    subtitle: 'Pick your favourite seats and pre-order cinema snacks in seconds.',
    cta: 'Book Movies',
    image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&auto=format&fit=crop&q=80',
    link: '/tickets/movies',
    Icon: Clapperboard
  },
  {
    id: 'trains',
    badge: 'Train Ticket Booking',
    perk: 'IRCTC Partner',
    title: 'IRCTC Rail Reservations',
    subtitle: 'Check live seat availability, PNR status & book sleeper or AC berths.',
    cta: 'Book Trains',
    image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=800&auto=format&fit=crop&q=80',
    link: '/tickets/trains',
    Icon: Train
  },
  {
    id: 'buses',
    badge: 'Bus Ticket Booking',
    perk: 'AC Sleepers',
    title: 'Volvo & Intercity Buses',
    subtitle: 'Comfortable overnight coaches with live boarding point tracking.',
    cta: 'Book Buses',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800&auto=format&fit=crop&q=80',
    link: '/tickets/buses',
    Icon: Bus
  }
];

const getPriceInfo = (product) => {
  const price = Number(product?.price || 0);
  const original = Number(product?.original_price || product?.mrp || 0);
  const hasDiscount = original > price && price > 0;
  const discountPercent = hasDiscount
    ? Math.round(((original - price) / original) * 100)
    : Number(product?.discount_percentage || product?.discount || 0);
  const savings = hasDiscount ? original - price : 0;
  return { price, original, hasDiscount, discountPercent, savings };
};

const Hero = () => {
  const { products } = useContext(ProductContext);
  const { formatPrice, t } = useShop();
  const [productSlideIdx, setProductSlideIdx] = useState(0);
  const [ticketSlideIdx, setTicketSlideIdx] = useState(0);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Build carousel slides mixing top offers & recent products from real inventory
  const productSlides = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    if (list.length === 0) return [];

    const topOffers = [...list]
      .sort((a, b) => getPriceInfo(b).discountPercent - getPriceInfo(a).discountPercent)
      .slice(0, 2)
      .map((p) => ({ product: p, kind: 'Special Offer' }));

    const recent = [...list]
      .reverse()
      .filter((p) => !topOffers.some((o) => (o.product.product_id || o.product.id) === (p.product_id || p.id)))
      .slice(0, 2)
      .map((p) => ({ product: p, kind: 'Recent Arrival' }));

    return [...topOffers, ...recent];
  }, [products]);

  useEffect(() => {
    if (productSlides.length <= 1) return;
    const timer = setInterval(() => {
      setProductSlideIdx((prev) => (prev + 1) % productSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [productSlides.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTicketSlideIdx((prev) => (prev + 1) % TICKET_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const activeProductSlide = productSlides[productSlideIdx % Math.max(1, productSlides.length)] || null;
  const activeProduct = activeProductSlide?.product || null;
  const activeDealInfo = activeProduct ? getPriceInfo(activeProduct) : null;
  const activeProductId = activeProduct ? (activeProduct.product_id || activeProduct.id) : null;

  const activeTicket = TICKET_SLIDES[ticketSlideIdx];
  const TicketIcon = activeTicket.Icon;

  return (
    <section
      id="hero-section"
      className="relative w-full bg-white text-[#252525] pt-[186px] sm:pt-[192px] lg:pt-[150px] pb-4 sm:pb-6"
    >
      <div className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-4 lg:gap-5 items-stretch">

          {/* LEFT: FULL-BLEED VIDEO HERO CARD (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 relative overflow-hidden rounded-3xl p-6 sm:p-10 lg:p-12 h-[380px] sm:h-[440px] lg:h-[540px] flex flex-col justify-center bg-stone-950 border border-[#EEEEEE] shadow-sm"
          >
            <video
              autoPlay
              muted
              loop
              playsInline
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            >
              <source src={promoVideo} type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/25 pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 pointer-events-none" />

            <div className="relative z-10 flex flex-col items-start text-left max-w-lg">
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-orange-200 text-[11px] font-semibold mb-4">
                <Tag size={12} className="text-[#f76e28]" />
                <span>{t("hero_offer_tag", "Handpicked Everyday Deals")}</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[48px] xl:text-[54px] font-extrabold tracking-tight text-white leading-[1.06] drop-shadow-xs">
                {t("hero_headline", "Great finds. Better prices.")}
              </h1>

              <p className="mt-3.5 sm:mt-4 text-xs sm:text-sm lg:text-[15px] text-stone-200 font-normal leading-relaxed max-w-md">
                {t(
                  "hero_supporting",
                  "Discover everyday essentials, trending styles and handpicked deals at prices you'll love."
                )}
              </p>

              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollTo('deals-section')}
                  className="h-11 sm:h-12 px-6 sm:px-7 rounded-full bg-[#f76e28] hover:bg-[#de5713] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 shadow-md transition-colors cursor-pointer"
                >
                  <span>{t("explore_deals", "Explore deals")}</span>
                  <ArrowRight size={15} />
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo('featured-categories')}
                  className="h-11 sm:h-12 px-5 sm:px-6 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>{t("shop_categories", "Shop categories")}</span>
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 1. PRODUCTS CAROUSEL (TOP) + 2. BECOME A SELLER (BOTTOM-LEFT) + 3. TICKETS CAROUSEL (BOTTOM-RIGHT) */}
          <div className="lg:col-span-6 flex flex-col gap-3.5 sm:gap-4 lg:h-[540px]">

            {/* 1. TOP CONTAINER: PRODUCTS CAROUSEL (Rich Product Card + Copy + Price Anchoring) */}
            <div className="relative rounded-3xl overflow-hidden h-[240px] sm:h-[260px] lg:h-[262px] bg-stone-900 border border-[#EEEEEE] shadow-sm group">
              <Link
                to={activeProductId ? `/product/${activeProductId}` : '/deals'}
                className="block w-full h-full relative"
              >
                {/* Ambient Blurred Product Backdrop */}
                <img
                  src={
                    activeProduct
                      ? getProductImage(activeProduct)
                      : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1000&auto=format&fit=crop&q=85'
                  }
                  alt=""
                  className="w-full h-full object-cover object-center blur-md scale-110 opacity-55 pointer-events-none absolute inset-0"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-950/75 to-stone-900/60" />

                <div className="relative z-10 h-full p-5 sm:p-6 flex items-center justify-between gap-4 text-white">
                  {/* Left: Rich Product Info, Price Anchoring & CTA */}
                  <div className="flex flex-col justify-between h-full min-w-0 flex-1 py-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#f76e28] text-white text-[10px] font-bold">
                        <Tag size={10} />
                        <span>{activeProductSlide?.kind || 'Special Offer'}</span>
                      </span>
                      {activeDealInfo && activeDealInfo.discountPercent > 0 && (
                        <span className="px-2 py-0.5 rounded-full bg-white text-[#252525] text-[10px] font-extrabold">
                          {activeDealInfo.discountPercent}% OFF
                        </span>
                      )}
                      {activeProduct?.rating && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-amber-300">
                          <Star size={11} className="fill-amber-300 text-amber-300" />
                          {Number(activeProduct.rating).toFixed(1)}
                        </span>
                      )}
                    </div>

                    <div className="my-auto py-1">
                      <span className="text-[10px] uppercase tracking-wider text-orange-300 font-semibold block mb-0.5">
                        {activeProduct?.category || activeProduct?.category_name || 'GoMo Curated'}
                      </span>
                      <h2 className="text-base sm:text-xl font-bold text-white line-clamp-1">
                        {activeProduct ? (activeProduct.name || activeProduct.title) : 'Wireless Noise-Canceling Audio & Essentials'}
                      </h2>
                      <p className="text-[11px] text-stone-300 line-clamp-1 mt-0.5">
                        {activeProduct?.description || 'Verified quality with express dispatch & easy 7-day returns.'}
                      </p>
                      <div className="flex items-baseline gap-2 mt-1.5">
                        <span className="text-lg sm:text-2xl font-black text-white">
                          {activeDealInfo ? formatPrice(activeDealInfo.price) : '₹999'}
                        </span>
                        {activeDealInfo && activeDealInfo.hasDiscount && (
                          <span className="text-xs text-stone-400 line-through">
                            {formatPrice(activeDealInfo.original)}
                          </span>
                        )}
                        {activeDealInfo && activeDealInfo.savings > 0 && (
                          <span className="text-[11px] font-semibold text-orange-300">
                            Save {formatPrice(activeDealInfo.savings)}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="pb-1">
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/15 group-hover:bg-[#f76e28] border border-white/25 text-white text-[11px] font-semibold transition-colors">
                        <span>Shop Product</span>
                        <ArrowUpRight size={13} />
                      </span>
                    </div>
                  </div>

                  {/* Right: Crisp Framed Product Card Visual */}
                  <div className="w-28 h-28 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-2xl bg-white p-2 shadow-xl shrink-0 overflow-hidden border border-white/40">
                    <img
                      src={
                        activeProduct
                          ? getProductImage(activeProduct)
                          : 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80'
                      }
                      alt={activeProduct?.name || 'Product'}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                </div>
              </Link>

              {/* Carousel Controls */}
              {productSlides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setProductSlideIdx((prev) => (prev - 1 + productSlides.length) % productSlides.length)}
                    aria-label="Previous product"
                    className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/45 hover:bg-[#f76e28] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <ChevronLeft size={15} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setProductSlideIdx((prev) => (prev + 1) % productSlides.length)}
                    aria-label="Next product"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-7 h-7 rounded-full bg-black/45 hover:bg-[#f76e28] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all cursor-pointer"
                  >
                    <ChevronRight size={15} />
                  </button>
                  <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                    {productSlides.map((_, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setProductSlideIdx(idx)}
                        aria-label={`Product slide ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          productSlideIdx === idx ? 'w-4 bg-[#f76e28]' : 'w-1.5 bg-white/50'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* BOTTOM ROW: 2. BECOME A SELLER (STATIC WITH PHOTO BACKGROUND) + 3. TICKETS CAROUSEL */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 lg:flex-1">

              {/* 2. BOTTOM-LEFT CONTAINER: BECOME A SELLER (Attractive Static Card with Background Image) */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[205px] sm:h-[235px] lg:h-auto bg-stone-900 text-white border border-[#EEEEEE] shadow-sm group"
              >
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&auto=format&fit=crop&q=80"
                  alt="Become a Seller on GoMo Deals"
                  className="w-full h-full object-cover object-center absolute inset-0 group-hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/92 via-stone-950/70 to-[#7c2d12]/55" />

                <Link to="/seller" className="relative z-10 h-full p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f76e28] text-white text-[10px] font-bold">
                      <Store size={11} />
                      <span>Seller Hub</span>
                    </span>
                    <span className="text-[10px] font-semibold text-orange-200 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full">
                      0% Setup Fee
                    </span>
                  </div>

                  <div>
                    <h3 className="text-lg sm:text-xl font-extrabold text-white leading-tight">
                      Become a Seller
                    </h3>
                    <p className="text-[11px] sm:text-xs text-stone-200 mt-1 leading-snug line-clamp-2">
                      List your products, reach verified shoppers &amp; receive fast payouts.
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/20">
                    <span className="text-xs font-semibold text-orange-300 group-hover:text-white transition-colors">
                      Start selling today
                    </span>
                    <div className="w-8 h-8 rounded-full bg-[#f76e28] text-white flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </Link>
              </motion.div>

              {/* 3. BOTTOM-RIGHT CONTAINER: TICKETS BOOKING CAROUSEL (Flight, Movie, Train, Bus) */}
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[205px] sm:h-[235px] lg:h-auto bg-stone-900 border border-[#EEEEEE] shadow-sm group">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTicket.id}
                    initial={{ opacity: 0.4, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="w-full h-full relative"
                  >
                    <Link to={activeTicket.link} className="block w-full h-full relative">
                      <img
                        src={activeTicket.image}
                        alt={activeTicket.title}
                        className="w-full h-full object-cover object-center absolute inset-0 group-hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/30" />

                      <div className="relative z-10 h-full p-5 flex flex-col justify-between text-white">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f76e28] text-white text-[10px] font-bold">
                            <TicketIcon size={11} />
                            <span>{activeTicket.badge}</span>
                          </span>
                          <span className="text-[10px] font-semibold text-white/95 bg-black/45 backdrop-blur-sm px-2 py-0.5 rounded-full">
                            {activeTicket.perk}
                          </span>
                        </div>

                        <div className="pb-2">
                          <h3 className="text-base sm:text-lg font-extrabold leading-tight">
                            {activeTicket.title}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-stone-200 mt-1 leading-snug line-clamp-2">
                            {activeTicket.subtitle}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-2 border-t border-white/20 pb-1">
                          <span className="text-xs font-semibold text-orange-300 group-hover:text-white transition-colors">
                            {activeTicket.cta}
                          </span>
                          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 group-hover:bg-[#f76e28] backdrop-blur-md border border-white/30 text-white flex items-center justify-center shrink-0 transition-colors">
                            <ArrowUpRight size={14} />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                </AnimatePresence>

                {/* Tickets Carousel Dots */}
                <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5">
                  {TICKET_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setTicketSlideIdx(idx)}
                      aria-label={`Ticket slide ${s.badge}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        ticketSlideIdx === idx ? 'w-4 bg-[#f76e28]' : 'w-1.5 bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
