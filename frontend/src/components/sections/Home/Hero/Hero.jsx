import React, { useContext, useMemo } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';
import { getProductImage } from '../../../../utils/productImages';
import heroVideo from '../../../../assets/Hero_video.mp4';

const Hero = () => {
  const { products } = useContext(ProductContext);
  const { formatPrice, t } = useShop();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const topDealProduct = useMemo(() => {
    if (!Array.isArray(products) || products.length === 0) return null;
    const sorted = [...products].sort((a, b) => {
      const discA = Number(a.discount_percentage || a.discount || 0);
      const discB = Number(b.discount_percentage || b.discount || 0);
      return discB - discA;
    });
    return sorted[0];
  }, [products]);

  const dealId = topDealProduct ? (topDealProduct.product_id || topDealProduct.id) : null;
  const dealOriginal = topDealProduct
    ? (topDealProduct.mrp || topDealProduct.original_price || Math.round(Number(topDealProduct.price) * 1.35))
    : 0;
  const dealDiscount = topDealProduct && dealOriginal > topDealProduct.price
    ? Math.round(((dealOriginal - topDealProduct.price) / dealOriginal) * 100)
    : 35;

  return (
    <section
      id="hero-section"
      className="relative w-full bg-white text-stone-900 pt-[160px] sm:pt-[166px] lg:pt-[138px] pb-3 sm:pb-5"
    >
      <div className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10">
        {/* ============================================================ */}
        {/* ASYMMETRIC BENTO HERO (Desktop 9+3 | Mobile 1 + 2-Col Row)   */}
        {/* ============================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 sm:gap-4 lg:gap-5">

          {/* LEFT: LARGE ROUNDED HERO BANNER (9 cols on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-9 relative rounded-2xl sm:rounded-3xl overflow-hidden h-[360px] sm:h-[460px] lg:h-[560px] xl:h-[610px] bg-stone-900 border border-stone-200/70 shadow-xs"
          >
            {/* Background Hero Video */}
            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover absolute inset-0 pointer-events-none"
            >
              <source src={heroVideo} type="video/mp4" />
            </video>

            {/* Warm Brand Gradient Scrim for Crisp Text Contrast */}
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/85 via-stone-950/50 to-transparent pointer-events-none" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/30 pointer-events-none" />

            {/* Editorial Copy Overlay */}
            <div className="relative z-10 h-full flex flex-col justify-center items-start p-5 sm:p-10 lg:p-14 xl:p-16 max-w-2xl">
              <h1 className="text-[30px] sm:text-5xl lg:text-6xl xl:text-[66px] font-medium tracking-tight text-white leading-[1.06]">
                <span className="block">{t("hero_line1", "Verified Deals")}</span>
                <span className="block">{t("hero_line2", "Handpicked")}</span>
                <span className="block text-[#f9975b]">{t("hero_line3", "Elegance")}</span>
              </h1>

              <p className="mt-3 sm:mt-5 text-xs sm:text-sm lg:text-[15px] text-stone-200 font-normal leading-relaxed max-w-xs sm:max-w-sm">
                {t(
                  "hero_subtitle",
                  "1000+ verified artisan creations, designer fashion, sacred pooja essentials & smart tech."
                )}
              </p>

              <div className="mt-5 sm:mt-8">
                <button
                  type="button"
                  onClick={() => scrollTo('deals-section')}
                  className="h-10 sm:h-12 px-6 sm:px-8 rounded-full bg-stone-950 hover:bg-[#f76e28] text-white text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] transition-all duration-200 shadow-md cursor-pointer active:scale-95"
                >
                  {t("hero_view_collections", "VIEW COLLECTIONS")}
                </button>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: 2 DISTINCT MARKETPLACE CARDS (Live Deal + Brand Promo) */}
          <div className="lg:col-span-3 grid grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-5 h-auto lg:h-[560px] xl:h-[610px]">

            {/* Top Card: Live Deal of the Day Spotlight (Full-Bleed Image) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[175px] sm:min-h-[240px] lg:min-h-0 bg-stone-900 border border-stone-200/80 shadow-xs group"
            >
              <Link
                to={dealId ? `/product/${dealId}` : '/deals'}
                className="block w-full h-full relative"
              >
                <img
                  src={
                    topDealProduct
                      ? getProductImage(topDealProduct)
                      : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80'
                  }
                  alt={topDealProduct?.name || 'Featured Deal'}
                  className="w-full h-full object-cover object-center absolute inset-0 transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/35 pointer-events-none" />

                <div className="relative z-10 h-full p-4 sm:p-5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider text-white/90">
                      Deal of the Day
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#f76e28] text-white text-[9.5px] font-extrabold uppercase tracking-wider shrink-0 shadow-xs">
                      {dealDiscount}% OFF
                    </span>
                  </div>

                  <div className="flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-sm font-bold text-white truncate drop-shadow-xs">
                        {topDealProduct ? topDealProduct.name : 'Smart Tech & Audio'}
                      </p>
                      <div className="flex items-baseline gap-1.5 mt-0.5">
                        <span className="text-sm sm:text-base font-black text-white">
                          {topDealProduct ? formatPrice(topDealProduct.price) : '₹999'}
                        </span>
                        {topDealProduct && dealOriginal > topDealProduct.price && (
                          <span className="text-[10.5px] text-stone-300 line-through">
                            {formatPrice(dealOriginal)}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 group-hover:bg-[#f76e28] backdrop-blur-md border border-white/30 text-white flex items-center justify-center shrink-0 transition-colors">
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>

            {/* Bottom Card: Brand-Orange Flash Drop / VIP Promo */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              className="relative rounded-2xl sm:rounded-3xl overflow-hidden min-h-[175px] sm:min-h-[225px] lg:min-h-0 bg-gradient-to-br from-[#f76e28] via-[#ea580c] to-[#c2410c] text-white shadow-xs group p-3.5 sm:p-6 flex flex-col justify-between"
            >
              <div className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-white/10 pointer-events-none" />
              <div className="absolute -left-6 -bottom-6 w-28 h-28 rounded-full bg-black/10 pointer-events-none" />

              <Link to="/deals" className="relative z-10 flex flex-col justify-between h-full">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-[9.5px] sm:text-[11px] font-bold uppercase tracking-wider text-orange-100">
                    <Sparkles size={11} />
                    <span>Limited Drop</span>
                  </span>
                </div>

                <div className="my-auto py-1.5 sm:py-2">
                  <h2 className="text-lg sm:text-2xl xl:text-[28px] font-extrabold leading-tight tracking-tight text-white">
                    Up to 60% Off
                  </h2>
                  <p className="text-[10.5px] sm:text-xs text-orange-100/95 mt-1 leading-snug line-clamp-2">
                    Verified daily deals across fashion, electronics &amp; home.
                  </p>
                </div>

                <div className="flex items-center justify-between gap-1.5 pt-2 border-t border-white/20">
                  <span className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-white truncate">
                    Explore Deals
                  </span>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#f76e28] text-white flex items-center justify-center shrink-0 transition-colors">
                    <ArrowUpRight size={13} />
                  </div>
                </div>
              </Link>
            </motion.div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
