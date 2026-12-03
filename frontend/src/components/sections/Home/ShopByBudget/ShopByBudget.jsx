import React, { useContext, useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProductContext } from '../../../../context/ProductContext/ProductContext';
import { useShop } from '../../../../context/ShopContext';

const BUDGET_TIERS = [
  {
    maxPrice: 199,
    title: 'Under ₹199',
    desc: 'Small finds, everyday essentials',
    path: '/products?maxPrice=199',
    accent: 'bg-[#fff8f3] border-[#f76e28]/25'
  },
  {
    maxPrice: 499,
    title: 'Under ₹499',
    desc: 'Everyday favourites',
    path: '/products?maxPrice=499',
    accent: 'bg-[#FAFAFA] border-[#EEEEEE]'
  },
  {
    maxPrice: 999,
    title: 'Under ₹999',
    desc: 'Style and useful upgrades',
    path: '/products?maxPrice=999',
    accent: 'bg-[#FAFAFA] border-[#EEEEEE]'
  },
  {
    maxPrice: 1999,
    title: 'Under ₹1,999',
    desc: 'Bigger finds, better choices',
    path: '/products?maxPrice=1999',
    accent: 'bg-[#fff8f3] border-[#f76e28]/25'
  }
];

export default function ShopByBudget() {
  const { products } = useContext(ProductContext);
  const { t } = useShop();

  const tierCounts = useMemo(() => {
    const list = Array.isArray(products) ? products : [];
    const counts = {};
    for (const tier of BUDGET_TIERS) {
      counts[tier.maxPrice] = list.filter((p) => Number(p.price) > 0 && Number(p.price) <= tier.maxPrice).length;
    }
    return counts;
  }, [products]);

  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      <div className="mb-5 sm:mb-6">
        <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#252525]">
          {t("shop_by_budget", "Find something within your budget")}
        </h2>
      </div>

      {/* 2x2 Grid on Mobile, 4 Tiles on Desktop */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {BUDGET_TIERS.map((tier) => {
          const count = tierCounts[tier.maxPrice] || 0;
          return (
            <Link
              key={tier.maxPrice}
              to={tier.path}
              className={`group rounded-2xl border ${tier.accent} hover:border-[#f76e28] p-4 sm:p-6 flex flex-col justify-between transition-all duration-200 min-h-[120px] sm:min-h-[140px]`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base sm:text-xl font-extrabold text-[#252525] group-hover:text-[#f76e28] transition-colors">
                    {tier.title}
                  </h3>
                  {count > 0 && (
                    <span className="text-[10px] font-semibold text-[#858585] bg-white px-2 py-0.5 rounded-full border border-[#EEEEEE]">
                      {count} items
                    </span>
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#858585] mt-1 leading-snug">
                  {tier.desc}
                </p>
              </div>

              <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#f76e28]">
                <span>Explore</span>
                <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
