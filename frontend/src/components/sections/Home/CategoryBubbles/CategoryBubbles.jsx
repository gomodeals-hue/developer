import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../../../../context/ShopContext';
import { ChevronRight } from 'lucide-react';

const CATEGORIES = [
  {
    id: 'women-gallery',
    label: 'Women Gallery',
    badge: 'New',
    avatar: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=360&auto=format&fit=crop&q=80',
    path: '/collection/clothing?section=women'
  },
  {
    id: 'children-fashion',
    label: 'Kids Fashion',
    badge: '120+',
    avatar: 'https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?w=360&auto=format&fit=crop&q=80',
    path: '/collection/clothing?section=kids'
  },
  {
    id: 'mens-fashion',
    label: "Men's Fashion",
    badge: 'Hot',
    avatar: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?w=360&auto=format&fit=crop&q=80',
    path: '/collection/clothing?section=men'
  },
  {
    id: 'womens-ethnic',
    label: 'Ethnic Wear',
    badge: 'Top',
    avatar: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=360&auto=format&fit=crop&q=80',
    path: '/collection/ethnic-wear?section=women'
  },
  {
    id: 'pooja-traditions',
    label: 'Pooja Essentials',
    badge: 'Pure',
    avatar: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=360&auto=format&fit=crop&q=80',
    path: '/collection/pooja-items'
  },
  {
    id: 'smart-electronics',
    label: 'Smart Tech',
    badge: '30%',
    avatar: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=360&auto=format&fit=crop&q=80',
    path: '/collection/electronics'
  },
  {
    id: 'home-living',
    label: 'Home & Living',
    badge: '90+',
    avatar: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=360&auto=format&fit=crop&q=80',
    path: '/collection/home-living'
  },
  {
    id: 'festive-gifts',
    label: 'Festive Gifts',
    badge: 'Gift',
    avatar: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=360&auto=format&fit=crop&q=80',
    path: '/collection/gifts'
  }
];

export default function CategoryBubbles() {
  const { t } = useShop();
  const navigate = useNavigate();

  return (
    <section id="featured-categories" className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-12 sm:py-16 lg:py-20">
      {/* Section Header */}
      <div className="flex items-end justify-between mb-7 sm:mb-10">
        <div>
          <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-[#f76e28] block mb-0.5">
            {t("browse_catalog", "Browse Catalog")}
          </span>
          <h2 className="text-lg sm:text-2xl md:text-3xl font-extrabold text-stone-900 tracking-tight">
            {t("categories", "Explore Popular Categories")}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => navigate('/categories')}
          className="group flex items-center gap-1 text-xs font-bold text-stone-600 hover:text-[#f76e28] transition-colors cursor-pointer shrink-0"
        >
          <span>{t("view_all", "View All")}</span>
          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

      {/* Circular Category Thumbnails: Horizontal Swipe on Mobile, Clean 8-Col Grid on Desktop */}
      <div className="flex md:grid md:grid-cols-4 lg:grid-cols-8 gap-4 sm:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar pb-2 md:pb-0 -mx-3.5 px-3.5 md:mx-0 md:px-0">
        {CATEGORIES.map((cat, idx) => (
          <motion.button
            key={cat.id}
            type="button"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: idx * 0.04 }}
            onClick={() => navigate(cat.path)}
            className="group flex flex-col items-center text-center shrink-0 w-[92px] sm:w-[116px] md:w-auto snap-start cursor-pointer focus:outline-none"
          >
            <div className="relative w-22 h-22 sm:w-28 sm:h-28 lg:w-32 lg:h-32 xl:w-36 xl:h-36 rounded-full p-1.5 bg-[#faf6f0] border border-stone-200/90 group-hover:border-[#f76e28] group-hover:shadow-md transition-all duration-200">
              <div className="w-full h-full rounded-full overflow-hidden bg-stone-100">
                <img
                  src={cat.avatar}
                  alt={cat.label}
                  className="w-full h-full object-cover object-center group-hover:scale-108 transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>
              {/* Subtle top-right count/tag pill (Reference 4 inspired) */}
              <span className="absolute -top-0.5 -right-0.5 px-1.5 py-0.5 rounded-full bg-white border border-stone-200 text-stone-800 text-[9px] font-extrabold shadow-2xs group-hover:bg-[#f76e28] group-hover:text-white group-hover:border-[#f76e28] transition-colors">
                {cat.badge}
              </span>
            </div>

            <span className="mt-2.5 text-[11px] sm:text-xs font-bold text-stone-800 group-hover:text-[#f76e28] transition-colors leading-tight line-clamp-2">
              {t(cat.label)}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
