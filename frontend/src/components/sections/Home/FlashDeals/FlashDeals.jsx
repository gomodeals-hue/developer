import React, { useContext, useMemo } from 'react';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';
import ProductCard from '../../../common/ProductCard';

export default function FlashDeals() {
  const { products, loading } = useContext(ProductContext);
  const { t } = useShop();

  // Pick top 5 genuinely discounted products
  const dealProducts = useMemo(() => {
    if (!products || products.length === 0) return [];
    const sorted = [...products].sort((a, b) => {
      const origA = Number(a.original_price || a.mrp || 0);
      const origB = Number(b.original_price || b.mrp || 0);
      const discA = origA > Number(a.price)
        ? ((origA - Number(a.price)) / origA) * 100
        : Number(a.discount_percentage || a.discount || 0);
      const discB = origB > Number(b.price)
        ? ((origB - Number(b.price)) / origB) * 100
        : Number(b.discount_percentage || b.discount || 0);
      return discB - discA;
    });

    return sorted.slice(0, 5);
  }, [products]);

  if (!loading && dealProducts.length === 0) {
    return null;
  }

  return (
    <section id="deals-section" className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      {/* Header */}
      <div className="flex items-end justify-between gap-4 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#252525]">
            {t("todays_best_deals", "Today's best deals")}
          </h2>
          <p className="text-[#858585] text-xs sm:text-sm mt-0.5">
            {t("handpicked_offers_desc", "Handpicked offers worth exploring.")}
          </p>
        </div>

        <Link
          to="/deals"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#f76e28] hover:text-[#de5713] transition-colors shrink-0"
        >
          <span>{t("view_all_deals", "View all deals")}</span>
          <ChevronRight size={14} />
        </Link>
      </div>

      {/* 5-Column Product Grid on Desktop, 2-Column on Mobile */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
        {dealProducts.map((product, idx) => (
          <ProductCard key={`${product.product_id || product.id}-${idx}`} product={product} />
        ))}
      </div>
    </section>
  );
}
