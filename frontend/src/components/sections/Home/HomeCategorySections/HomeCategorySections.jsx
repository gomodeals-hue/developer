import React, { useContext, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Sparkles } from 'lucide-react';
import ProductCard from '../../../common/ProductCard';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';

const DESTINATION_CONFIG = [
  {
    id: 'fashion',
    title: 'Fashion & Style',
    subtitle: 'Seasonal apparel, ethnic wear and everyday styles.',
    link: '/collection/clothing',
    keywords: ['cloth', 'fashion', 'winter', 'wear', 'jacket', 'shirt', 'saree', 'hoodie', 'kurta', 'shoe', 'sneaker']
  },
  {
    id: 'electronics',
    title: 'Electronics & Gadgets',
    subtitle: 'Audio gear, smart wearables and everyday tech.',
    link: '/collection/electronics',
    keywords: ['elect', 'gadget', 'tech', 'watch', 'headphone', 'speaker', 'phone', 'earbud', 'audio']
  },
  {
    id: 'home',
    title: 'Home & Kitchen',
    subtitle: 'Functional organisers, decor and living essentials.',
    link: '/collection/home-living',
    keywords: ['home', 'living', 'kitchen', 'organis', 'organiz', 'decor', 'lamp', 'bed', 'bath']
  },
  {
    id: 'beauty',
    title: 'Beauty & Personal Care',
    subtitle: 'Skincare essentials, grooming and daily rituals.',
    link: '/collection/beauty',
    keywords: ['beauty', 'care', 'health', 'skincare', 'mask', 'serum', 'oil', 'cleanser', 'cream']
  },
  {
    id: 'pooja',
    title: 'Pooja Essentials',
    subtitle: 'Brassware, temple diyas and traditional ceremonial items.',
    link: '/collection/pooja-items',
    keywords: ['pooja', 'sacred', 'diya', 'dhoop', 'agarbatti', 'camphor', 'idol', 'brass']
  }
];

export default function HomeCategorySections() {
  const { products } = useContext(ProductContext);
  const { t } = useShop();
  const [activeTab, setActiveTab] = useState('all');

  const allProducts = useMemo(() => {
    return Array.isArray(products) ? products : [];
  }, [products]);

  // Build 5 distinct category collections avoiding duplicate products where inventory allows
  const { collections, newArrivals } = useMemo(() => {
    const usedIds = new Set();

    const built = DESTINATION_CONFIG.map((dest) => {
      const matched = allProducts.filter((p) => {
        const pid = String(p.product_id || p.id);
        if (usedIds.has(pid)) return false;
        const haystack = `${p.category || ''} ${p.category_name || ''} ${Array.isArray(p.tags) ? p.tags.join(' ') : (p.tags || '')} ${p.name || p.title || ''}`.toLowerCase();
        return dest.keywords.some((kw) => haystack.includes(kw));
      });

      let picked = matched.slice(0, 4);
      if (picked.length < 4) {
        const remaining = allProducts.filter((p) => {
          const pid = String(p.product_id || p.id);
          return !usedIds.has(pid) && !picked.some((x) => String(x.product_id || x.id) === pid);
        });
        picked = [...picked, ...remaining.slice(0, 4 - picked.length)];
      }

      picked.forEach((p) => usedIds.add(String(p.product_id || p.id)));
      return { ...dest, items: picked };
    });

    // Section 09: Just Arrived (newest items chronologically)
    const sortedNewest = [...allProducts].sort((a, b) => {
      const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
      const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
      if (dateA && dateB && dateA !== dateB) return dateB - dateA;
      return 0;
    });
    const newestPool = sortedNewest[0]?.created_at ? sortedNewest : [...allProducts].reverse();
    const freshUnused = newestPool.filter((p) => !usedIds.has(String(p.product_id || p.id)));
    const arrivals = (freshUnused.length >= 4 ? freshUnused : newestPool).slice(0, 4);

    return { collections: built, newArrivals: arrivals };
  }, [allProducts]);

  const filterTabs = [
    { id: 'all', label: t('All Categories') },
    ...DESTINATION_CONFIG.map((d) => ({ id: d.id, label: t(d.title) }))
  ];

  const visibleCollections = activeTab === 'all'
    ? collections
    : collections.filter((c) => c.id === activeTab);

  return (
    <section id="product-collections" className="w-full bg-white py-8 sm:py-12">
      <div className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 space-y-10 sm:space-y-12">

        {/* Filter Pills Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#EEEEEE]">
          <div>
            <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
              {t("category_collections", "Explore by department")}
            </h2>
            <p className="text-xs sm:text-sm text-[#858585] mt-0.5">
              {t("category_collections_desc", "Five curated shopping destinations across GoMo Deals.")}
            </p>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
            {filterTabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? 'bg-[#252525] text-white border-[#252525]'
                      : 'bg-white text-[#858585] border-[#EEEEEE] hover:border-[#f76e28]/50 hover:text-[#f76e28]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section 08: 5 Category Collections (4 products per row desktop, 2 per row mobile) */}
        <div className="space-y-10 sm:space-y-12">
          {visibleCollections.map((col) => (
            <div key={col.id} id={`section-${col.id}`} className="space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="text-base sm:text-xl font-bold text-[#252525] tracking-tight">
                    {t(col.title)}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#858585] mt-0.5">
                    {t(col.subtitle)}
                  </p>
                </div>
                <Link
                  to={col.link}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors shrink-0"
                >
                  <span>{t("view_all", "View all")}</span>
                  <ChevronRight size={14} />
                </Link>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                {col.items.map((p) => (
                  <ProductCard key={`${col.id}-${p.product_id || p.id}`} product={p} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Section 09: New Arrivals ("Just arrived") */}
        {activeTab === 'all' && newArrivals.length > 0 && (
          <div id="section-new-arrivals" className="pt-4 border-t border-[#EEEEEE] space-y-4">
            <div className="flex items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#f76e28] mb-0.5">
                  <Sparkles size={12} />
                  <span>New Arrivals</span>
                </div>
                <h3 className="text-base sm:text-xl font-bold text-[#252525] tracking-tight">
                  {t("just_arrived", "Just arrived")}
                </h3>
                <p className="text-xs sm:text-sm text-[#858585] mt-0.5">
                  {t("fresh_additions_desc", "Fresh additions to explore.")}
                </p>
              </div>
              <Link
                to="/collection/all?deal=new-arrivals"
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors shrink-0"
              >
                <span>{t("view_all", "View all")}</span>
                <ChevronRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {newArrivals.map((p) => (
                <ProductCard key={`new-${p.product_id || p.id}`} product={p} />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
