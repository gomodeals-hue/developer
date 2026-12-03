import React, { useContext, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';
import ProductCard from '../../../common/ProductCard';

export default function PickedForYou() {
  const { products, loading } = useContext(ProductContext);
  const { wishlist = [], t } = useShop();

  // Check if returning visitor has recently viewed products in localStorage
  const recentlyViewedIds = useMemo(() => {
    try {
      const raw = localStorage.getItem('gmd_recently_viewed') || localStorage.getItem('recentlyViewed');
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map((item) => String(item?.product_id || item?.id || item)) : [];
    } catch {
      return [];
    }
  }, []);

  const hasPersonalSignals = recentlyViewedIds.length > 0 || wishlist.length > 0;

  const { continueItems, recommendedItems } = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    if (list.length === 0) return { continueItems: [], recommendedItems: [] };

    const continueList = recentlyViewedIds.length > 0
      ? list.filter((p) => recentlyViewedIds.includes(String(p.product_id || p.id))).slice(0, 4)
      : [];

    // Match categories from wishlist or recently viewed
    const preferredCategories = new Set();
    [...continueList, ...wishlist].forEach((item) => {
      const cat = (item?.category || item?.category_name || '').toString().toLowerCase();
      if (cat) preferredCategories.add(cat);
    });

    let recommended = [];
    if (preferredCategories.size > 0) {
      recommended = list.filter((p) => {
        const cat = (p.category || p.category_name || '').toString().toLowerCase();
        return preferredCategories.has(cat);
      });
    }

    if (recommended.length < 4) {
      const existingIds = new Set(recommended.map((p) => String(p.product_id || p.id)));
      const popularFallback = [...list].filter((p) => !existingIds.has(String(p.product_id || p.id)));
      recommended = [...recommended, ...popularFallback];
    }

    return {
      continueItems: continueList,
      recommendedItems: recommended.slice(0, 4)
    };
  }, [products, recentlyViewedIds, wishlist]);

  if (!loading && recommendedItems.length === 0) {
    return null;
  }

  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      {/* Returning shopper continuity row */}
      {continueItems.length > 0 && (
        <div className="mb-10">
          <div className="flex items-end justify-between gap-4 mb-4">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#252525]">
                {t("continue_where_left_off", "Continue where you left off")}
              </h2>
              <p className="text-[#858585] text-xs sm:text-sm mt-0.5">
                Products you recently viewed
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {continueItems.map((product) => (
              <ProductCard key={`recent-${product.product_id || product.id}`} product={product} />
            ))}
          </div>
        </div>
      )}

      {/* Picked for you / Popular picks for new visitors */}
      <div className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#252525]">
            {hasPersonalSignals
              ? t("picked_for_you", "Picked for you")
              : t("popular_picks", "Popular picks to explore")}
          </h2>
          <p className="text-[#858585] text-xs sm:text-sm mt-0.5">
            {hasPersonalSignals
              ? "Based on your browsing and wishlist activity."
              : "Customer favourites across GoMo Deals."}
          </p>
        </div>

        <Link
          to="/products"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors shrink-0"
        >
          <span>{t("view_all", "View all")}</span>
          <ChevronRight size={14} />
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {recommendedItems.map((product) => (
          <ProductCard key={`picked-${product.product_id || product.id}`} product={product} />
        ))}
      </div>
    </section>
  );
}
