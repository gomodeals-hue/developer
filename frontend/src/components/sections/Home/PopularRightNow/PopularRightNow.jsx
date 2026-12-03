import React, { useContext, useMemo } from 'react';
import { ChevronRight, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';
import ProductCard from '../../../common/ProductCard';

const POPULAR_LABELS = ['Trending', 'Bestselling', 'Most viewed', 'Popular', 'Trending'];

export default function PopularRightNow() {
  const { products, loading } = useContext(ProductContext);
  const { t } = useShop();

  // Order by genuine engagement/order/review volume rather than rating
  const popularProducts = useMemo(() => {
    if (!Array.isArray(products) || products.length === 0) return [];
    const sorted = [...products].sort((a, b) => {
      const popA = Number(a.sales_count || a.orders_count || a.views_count || a.reviews_count || 0);
      const popB = Number(b.sales_count || b.orders_count || b.views_count || b.reviews_count || 0);
      return popB - popA;
    });
    return sorted.slice(0, 5);
  }, [products]);

  if (!loading && popularProducts.length === 0) {
    return null;
  }

  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      <div className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#252525]">
            {t("popular_right_now", "Popular right now")}
          </h2>
          <p className="text-[#858585] text-xs sm:text-sm mt-0.5">
            {t("popular_desc", "Products customers are exploring and buying.")}
          </p>
        </div>

        <Link
          to="/collection/all?deal=best-sellers"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors shrink-0"
        >
          <span>{t("explore_popular", "View all")}</span>
          <ChevronRight size={14} />
        </Link>
      </div>

      {/* Horizontal Carousel on Mobile, 5-Column Grid on Desktop */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-3.5 px-3.5 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 lg:grid-cols-5 md:gap-4 no-scrollbar">
        {popularProducts.map((product, idx) => (
          <div
            key={`${product.product_id || product.id}-pop-${idx}`}
            className="w-[185px] sm:w-[210px] md:w-auto shrink-0 snap-start flex flex-col"
          >
            <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#f76e28] mb-1.5 px-1">
              <TrendingUp size={11} />
              <span>{POPULAR_LABELS[idx % POPULAR_LABELS.length]}</span>
            </div>
            <div className="flex-1">
              <ProductCard product={product} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
