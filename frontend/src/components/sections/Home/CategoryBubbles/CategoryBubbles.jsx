import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../../../context/ShopContext';
import { ChevronRight } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'mens-fashion',
    label: "Men's Fashion",
    avatar: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=360&auto=format&fit=crop&q=80',
    path: '/collection/clothing?section=men'
  },
  {
    id: 'womens-fashion',
    label: "Women's Fashion",
    avatar: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=360&auto=format&fit=crop&q=80',
    path: '/collection/clothing?section=women'
  },
  {
    id: 'kids',
    label: 'Kids',
    avatar: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=360&auto=format&fit=crop&q=80',
    path: '/collection/clothing?section=kids'
  },
  {
    id: 'electronics',
    label: 'Electronics',
    avatar: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=360&auto=format&fit=crop&q=80',
    path: '/collection/electronics'
  },
  {
    id: 'home-kitchen',
    label: 'Home & Kitchen',
    avatar: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=360&auto=format&fit=crop&q=80',
    path: '/collection/home-living'
  },
  {
    id: 'beauty',
    label: 'Beauty',
    avatar: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=360&auto=format&fit=crop&q=80',
    path: '/collection/beauty'
  },
  {
    id: 'pooja-essentials',
    label: 'Pooja Essentials',
    avatar: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=360&auto=format&fit=crop&q=80',
    path: '/collection/pooja-items'
  },
  {
    id: 'grocery',
    label: 'Grocery',
    avatar: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=360&auto=format&fit=crop&q=80',
    path: '/collection/healthy-foods'
  },
  {
    id: 'pet-accessories',
    label: 'Pet Accessories',
    avatar: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=360&auto=format&fit=crop&q=80',
    path: '/products?category=pet-accessories'
  },
  {
    id: 'flea-market',
    label: 'Flea Market',
    avatar: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=360&auto=format&fit=crop&q=80',
    path: '/flea-market'
  }
];

export default function CategoryBubbles() {
  const { t } = useShop();
  const navigate = useNavigate();

  return (
    <section id="featured-categories" className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
            {t("shop_by_category", "Shop by category")}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigate('/categories')}
          className="group flex items-center gap-1 text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors cursor-pointer shrink-0"
        >
          <span>{t("view_all", "View all")}</span>
          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Image-Based Category Shortcuts: Horizontal Scroll on Mobile, 5/10-Col Grid on Desktop */}
      <div className="flex md:grid md:grid-cols-5 lg:grid-cols-10 gap-3.5 sm:gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0 -mx-3.5 px-3.5 md:mx-0 md:px-0">
        {CATEGORIES.map((cat, idx) => (
          <motion.button
            key={cat.id}
            type="button"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: idx * 0.03 }}
            onClick={() => navigate(cat.path)}
            className="group flex flex-col items-center text-center shrink-0 w-[84px] sm:w-[96px] md:w-auto snap-start cursor-pointer focus:outline-none"
          >
            <div className="w-20 h-20 sm:w-22 sm:h-22 lg:w-full lg:aspect-square rounded-2xl overflow-hidden bg-[#FAFAFA] border border-[#EEEEEE] group-hover:border-[#f76e28]/60 transition-all duration-200">
              <img
                src={cat.avatar}
                alt={cat.label}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </div>

            <span className="mt-2 text-[11px] sm:text-xs font-semibold text-[#252525] group-hover:text-[#f76e28] transition-colors leading-tight line-clamp-2">
              {t(cat.label)}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
