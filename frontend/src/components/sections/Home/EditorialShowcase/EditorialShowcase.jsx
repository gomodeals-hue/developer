import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../../../../context/ShopContext';

const INSPIRATIONS = [
  {
    title: 'Everyday Style',
    subtitle: 'Effortless daily wear and seasonal layers',
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=900&auto=format&fit=crop&q=80',
    link: '/collection/clothing?section=women'
  },
  {
    title: 'Upgrade Your Workspace',
    subtitle: 'Audio gear, wearables and smart desk setups',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80',
    link: '/collection/electronics'
  },
  {
    title: 'Make Your Home Better',
    subtitle: 'Clean organisers and warm living accents',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&auto=format&fit=crop&q=80',
    link: '/collection/home-living'
  },
  {
    title: 'Thoughtful Gifts',
    subtitle: 'Curated gift boxes for every occasion',
    image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=800&auto=format&fit=crop&q=80',
    link: '/collection/gifts'
  },
  {
    title: 'Festive Essentials',
    subtitle: 'Pure brassware and traditional pooja sets',
    image: 'https://images.unsplash.com/photo-1606293926075-69a00dbfde81?w=800&auto=format&fit=crop&q=80',
    link: '/collection/pooja-items'
  }
];

export default function EditorialShowcase() {
  const { t } = useShop();

  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-12">
      <div className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
            {t("curated_shopping_inspiration", "Curated shopping inspiration")}
          </h2>
          <p className="text-xs sm:text-sm text-[#858585] mt-0.5">
            {t("curated_desc", "Lifestyle-led collections and gift ideas to explore.")}
          </p>
        </div>
        <Link
          to="/categories"
          className="text-xs font-semibold text-[#f76e28] hover:text-[#de5713] shrink-0"
        >
          {t("explore_all", "Explore all →")}
        </Link>
      </div>

      {/* Top 2 Wide Editorial Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 sm:gap-4 mb-3.5 sm:mb-4">
        {INSPIRATIONS.slice(0, 2).map((item) => (
          <Link
            key={item.title}
            to={item.link}
            className="group relative rounded-2xl overflow-hidden h-[200px] sm:h-[260px] bg-stone-900 border border-[#EEEEEE]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex items-end justify-between gap-3 text-white">
              <div>
                <h3 className="text-base sm:text-xl font-bold tracking-tight">
                  {t(item.title)}
                </h3>
                <p className="text-xs text-stone-200 mt-0.5 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
              <div className="w-9 h-9 rounded-full bg-white/20 group-hover:bg-[#f76e28] backdrop-blur-sm flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight size={16} />
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Bottom 3 Collection Cards (Horizontal Scroll on Mobile, 3-Col Grid on Desktop) */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-3.5 px-3.5 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-4 no-scrollbar">
        {INSPIRATIONS.slice(2).map((item) => (
          <Link
            key={item.title}
            to={item.link}
            className="w-[240px] sm:w-[280px] md:w-auto shrink-0 snap-start group relative rounded-2xl overflow-hidden h-[170px] sm:h-[200px] bg-stone-900 border border-[#EEEEEE]"
          >
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between gap-2 text-white">
              <div>
                <h3 className="text-sm sm:text-base font-bold tracking-tight">
                  {t(item.title)}
                </h3>
                <p className="text-[11px] text-stone-200 mt-0.5 line-clamp-1">
                  {item.subtitle}
                </p>
              </div>
              <div className="w-8 h-8 rounded-full bg-white/20 group-hover:bg-[#f76e28] backdrop-blur-sm flex items-center justify-center shrink-0 transition-colors">
                <ArrowUpRight size={14} />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
