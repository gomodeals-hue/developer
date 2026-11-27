import React, { useState, useEffect, useContext, useMemo } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight, Tag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';
import { getProductImage } from '../../../../utils/productImages';
import heroVideo from '../../../../assets/Hero_video.mp4';

const HERO_BANNERS = [
  {
    id: 'mega-deals',
    tag: 'GRAND SAVINGS',
    headline: 'Up to 60% Off on Fashion, Electronics & Home',
    subline: 'Verified sellers • Express 24h dispatch • Easy 7-day returns',
    cta: 'Shop All Deals',
    link: '/deals',
    type: 'video',
    video: heroVideo,
    bgClass: 'from-stone-950 via-stone-900 to-[#7c2d12]'
  },
  {
    id: 'fashion-fest',
    tag: 'SEASONAL COLLECTION',
    headline: 'Starting ₹499 | Ethnic Handloom & Designer Wear',
    subline: 'Curated sarees, kurtas & everyday styles from top Indian artisans',
    cta: 'Explore Fashion',
    link: '/collection/clothing?section=women',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1400&auto=format&fit=crop&q=85',
    bgClass: 'from-[#9a3412] via-[#c2410c] to-stone-900'
  },
  {
    id: 'pooja-home',
    tag: 'SACRED & LIVING',
    headline: 'Pure Brass Pooja Essentials & Festive Decor',
    subline: 'Authentic temple diyas, idols & handcrafted home accents',
    cta: 'Shop Pooja Store',
    link: '/collection/pooja-items',
    type: 'image',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=1400&auto=format&fit=crop&q=85',
    bgClass: 'from-stone-900 via-[#78350f] to-[#b45309]'
  }
];

const QUAD_CARDS = [
  {
    title: 'Revamp your wardrobe',
    footerText: 'See all fashion',
    footerLink: '/collection/clothing?section=women',
    items: [
      {
        label: "Women's Fashion",
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&auto=format&fit=crop&q=80',
        link: '/collection/clothing?section=women'
      },
      {
        label: "Men's Casuals",
        image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=400&auto=format&fit=crop&q=80',
        link: '/collection/clothing?section=men'
      },
      {
        label: 'Ethnic Sarees',
        image: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400&auto=format&fit=crop&q=80',
        link: '/collection/ethnic-wear?section=women'
      },
      {
        label: 'Kids Collection',
        image: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=400&auto=format&fit=crop&q=80',
        link: '/collection/clothing?section=kids'
      }
    ]
  },
  {
    title: 'Up to 60% off | Tech & Audio',
    footerText: 'Explore electronics',
    footerLink: '/collection/electronics',
    items: [
      {
        label: 'Wireless Headphones',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&auto=format&fit=crop&q=80',
        link: '/collection/electronics'
      },
      {
        label: 'Smart Wearables',
        image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&auto=format&fit=crop&q=80',
        link: '/collection/electronics'
      },
      {
        label: 'Audio & Speakers',
        image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&auto=format&fit=crop&q=80',
        link: '/collection/electronics'
      },
      {
        label: 'Everyday Gadgets',
        image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&auto=format&fit=crop&q=80',
        link: '/collection/electronics'
      }
    ]
  },
  {
    title: 'Pooja, Home & Festive Gifts',
    footerText: 'Shop home & sacred',
    footerLink: '/collection/pooja-items',
    items: [
      {
        label: 'Pooja Essentials',
        image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=400&auto=format&fit=crop&q=80',
        link: '/collection/pooja-items'
      },
      {
        label: 'Home & Living',
        image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop&q=80',
        link: '/collection/home-living'
      },
      {
        label: 'Festive Gift Boxes',
        image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&auto=format&fit=crop&q=80',
        link: '/collection/gifts'
      },
      {
        label: 'Beauty & Care',
        image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&auto=format&fit=crop&q=80',
        link: '/collection/beauty'
      }
    ]
  }
];

const Hero = () => {
  const navigate = useNavigate();
  const { products } = useContext(ProductContext);
  const { formatPrice, t } = useShop();
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_BANNERS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  // Pick a real live top-discounted product for the 4th Amazon/Flipkart Deal Card
  const topDealProduct = useMemo(() => {
    if (!Array.isArray(products) || products.length === 0) return null;
    const sorted = [...products].sort((a, b) => {
      const discA = Number(a.discount_percentage || a.discount || 0);
      const discB = Number(b.discount_percentage || b.discount || 0);
      return discB - discA;
    });
    return sorted[0];
  }, [products]);

  const currentBanner = HERO_BANNERS[activeSlide];

  return (
    <section
      id="hero-section"
      className="relative w-full bg-[#faf6f0] text-stone-900 pt-28 sm:pt-30 lg:pt-28 pb-8 sm:pb-10"
    >
      {/* ============================================================ */}
      {/* 1. FULL-BLEED MARKETPLACE BANNER CAROUSEL (Amazon/Flipkart)  */}
      {/* ============================================================ */}
      <div className="relative w-full h-[260px] sm:h-[360px] md:h-[420px] lg:h-[500px] xl:h-[540px] overflow-hidden bg-stone-900">
        {/* Background Media */}
        {currentBanner.type === 'video' ? (
          <video
            key={currentBanner.id}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover absolute inset-0 pointer-events-none"
          >
            <source src={currentBanner.video} type="video/mp4" />
          </video>
        ) : (
          <img
            key={currentBanner.id}
            src={currentBanner.image}
            alt={currentBanner.headline}
            className="w-full h-full object-cover object-center absolute inset-0"
          />
        )}

        {/* Left Dark Readability Scrim + Bottom Amazon-style Fade to Page BG */}
        <div className={`absolute inset-0 bg-gradient-to-r ${currentBanner.bgClass} opacity-75 pointer-events-none`} />
        <div className="absolute inset-x-0 bottom-0 h-28 sm:h-44 lg:h-56 bg-gradient-to-t from-[#faf6f0] via-[#faf6f0]/75 to-transparent pointer-events-none" />

        {/* Banner Content */}
        <div className="relative z-10 w-full max-w-[1920px] mx-auto h-full px-4 sm:px-8 lg:px-14 flex flex-col justify-center pb-10 sm:pb-20 lg:pb-28">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#f76e28] text-white text-[10px] sm:text-xs font-extrabold uppercase tracking-wider mb-2.5 sm:mb-3 shadow-xs">
              <Tag size={11} />
              <span>{currentBanner.tag}</span>
            </span>

            <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-[44px] font-extrabold text-white tracking-tight leading-[1.12] drop-shadow-sm">
              {currentBanner.headline}
            </h1>

            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-stone-200 font-medium max-w-xl line-clamp-2">
              {currentBanner.subline}
            </p>

            <div className="mt-4 sm:mt-5 flex items-center gap-3">
              <Link
                to={currentBanner.link}
                className="h-9 sm:h-11 px-5 sm:px-7 rounded-lg bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs sm:text-sm inline-flex items-center gap-2 shadow-md transition-colors"
              >
                <span>{currentBanner.cta}</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Left / Right Edge Carousel Arrows */}
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev - 1 + HERO_BANNERS.length) % HERO_BANNERS.length)}
          aria-label="Previous banner"
          className="hidden sm:flex absolute left-2 lg:left-4 top-[36%] -translate-y-1/2 z-20 w-10 h-16 rounded-lg bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          type="button"
          onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_BANNERS.length)}
          aria-label="Next banner"
          className="hidden sm:flex absolute right-2 lg:right-4 top-[36%] -translate-y-1/2 z-20 w-10 h-16 rounded-lg bg-black/25 hover:bg-black/45 text-white items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight size={24} />
        </button>

        {/* Slide Indicators (Top-Right on Mobile, Above Cards on Desktop) */}
        <div className="absolute top-3 right-3 sm:top-auto sm:bottom-36 lg:bottom-44 sm:right-10 z-20 flex items-center gap-1.5">
          {HERO_BANNERS.map((b, idx) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                activeSlide === idx ? 'w-6 bg-[#f76e28]' : 'w-2 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>

      {/* ============================================================ */}
      {/* 2. OVERLAPPING 4-COLUMN MARKETPLACE QUAD CARDS (Amazon Style)*/}
      {/* ============================================================ */}
      <div className="relative z-20 w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 -mt-10 sm:-mt-24 lg:-mt-32">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">

          {/* 3 Category Quad Cards */}
          {QUAD_CARDS.map((card, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl sm:rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow p-3.5 sm:p-5 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-sm sm:text-lg font-extrabold text-stone-900 tracking-tight mb-3 sm:mb-4 line-clamp-1">
                  {t(card.title)}
                </h2>

                <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                  {card.items.map((item, iIdx) => (
                    <Link
                      key={iIdx}
                      to={item.link}
                      className="group flex flex-col"
                    >
                      <div className="aspect-[4/3] w-full rounded-lg overflow-hidden bg-stone-100">
                        <img
                          src={item.image}
                          alt={item.label}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                      <span className="mt-1.5 text-[11px] sm:text-xs font-semibold text-stone-700 group-hover:text-[#f76e28] truncate transition-colors">
                        {t(item.label)}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>

              <Link
                to={card.footerLink}
                className="mt-3 sm:mt-4 pt-2.5 border-t border-stone-100 text-[11px] sm:text-xs font-bold text-[#0077c8] hover:text-[#f76e28] inline-flex items-center gap-1 transition-colors"
              >
                <span>{t(card.footerText)}</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          ))}

          {/* 4th Card: Live Deal of the Day (Real Product from Catalog) */}
          <div className="bg-white rounded-xl sm:rounded-2xl border border-stone-200/90 shadow-sm hover:shadow-md transition-shadow p-3.5 sm:p-5 flex flex-col justify-between">
            {topDealProduct ? (
              <>
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3 sm:mb-4">
                    <h2 className="text-sm sm:text-lg font-extrabold text-stone-900 tracking-tight line-clamp-1">
                      Deal of the Day
                    </h2>
                    <span className="px-2 py-0.5 rounded bg-rose-600 text-white text-[10px] font-bold uppercase shrink-0">
                      Live
                    </span>
                  </div>

                  <div
                    onClick={() => navigate(`/product/${topDealProduct.product_id || topDealProduct.id}`)}
                    className="cursor-pointer group"
                  >
                    <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-[#faf6f0] mb-3 flex items-center justify-center">
                      <img
                        src={getProductImage(topDealProduct)}
                        alt={topDealProduct.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-stone-900 line-clamp-2 group-hover:text-[#f76e28] transition-colors">
                      {topDealProduct.name}
                    </p>
                    <div className="mt-1.5 flex items-baseline gap-2">
                      <span className="text-base sm:text-xl font-black text-stone-950">
                        {formatPrice(topDealProduct.price)}
                      </span>
                      {(topDealProduct.mrp || topDealProduct.original_price) && (
                        <span className="text-xs text-stone-400 line-through">
                          {formatPrice(topDealProduct.mrp || topDealProduct.original_price)}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <Link
                  to="/deals"
                  className="mt-3 sm:mt-4 pt-2.5 border-t border-stone-100 text-[11px] sm:text-xs font-bold text-[#0077c8] hover:text-[#f76e28] inline-flex items-center gap-1 transition-colors"
                >
                  <span>See all flash deals</span>
                  <ArrowRight size={12} />
                </Link>
              </>
            ) : (
              <div className="flex flex-col justify-between h-full">
                <div>
                  <h2 className="text-sm sm:text-lg font-extrabold text-stone-900 tracking-tight mb-2">
                    Today&apos;s Best Offers
                  </h2>
                  <p className="text-xs sm:text-sm text-stone-600 mb-4">
                    Discover verified discounts across fashion, pooja essentials, and smart electronics.
                  </p>
                  <div className="aspect-[4/3] w-full rounded-xl overflow-hidden bg-orange-50 flex items-center justify-center">
                    <img
                      src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&auto=format&fit=crop&q=80"
                      alt="Best Offers"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <Link
                  to="/deals"
                  className="mt-3 sm:mt-4 pt-2.5 border-t border-stone-100 text-[11px] sm:text-xs font-bold text-[#0077c8] hover:text-[#f76e28] inline-flex items-center gap-1 transition-colors"
                >
                  <span>Explore all deals</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
