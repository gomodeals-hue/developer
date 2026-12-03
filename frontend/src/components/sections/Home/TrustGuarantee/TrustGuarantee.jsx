import React from 'react';
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react';
import { useShop } from '../../../../context/ShopContext';

const PERKS = [
  {
    icon: Truck,
    title: 'Free Express Shipping',
    desc: 'On eligible orders above ₹499'
  },
  {
    icon: CreditCard,
    title: 'Secure Payments',
    desc: 'Protected payment options'
  },
  {
    icon: RotateCcw,
    title: 'Easy Returns',
    desc: 'Clear return and refund policies'
  },
  {
    icon: ShieldCheck,
    title: 'Verified Sellers',
    desc: 'Seller verification and product info'
  }
];

export default function TrustGuarantee({ showHeading = false }) {
  const { t } = useShop();
  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-4 sm:py-6">
      {showHeading && (
        <div className="mb-4">
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
            {t("shopping_with_confidence", "Shopping with confidence")}
          </h2>
        </div>
      )}
      <div className="border-y border-[#EEEEEE] py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 lg:gap-0 lg:divide-x lg:divide-[#EEEEEE]">
        {PERKS.map((perk, idx) => {
          const Icon = perk.icon;
          return (
            <div
              key={idx}
              className="flex items-start sm:items-center gap-2.5 sm:gap-3.5 lg:justify-center lg:px-6 cursor-default group"
            >
              <Icon
                size={18}
                strokeWidth={1.75}
                className="text-[#f76e28] shrink-0 mt-0.5 sm:mt-0 sm:w-5 sm:h-5"
              />
              <div className="text-left min-w-0">
                <h4 className="text-xs sm:text-[13px] font-semibold text-[#252525] leading-snug">
                  {t(perk.title)}
                </h4>
                <p className="text-[10.5px] sm:text-[11px] text-[#858585] leading-snug mt-0.5 font-normal">
                  {t(perk.desc)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
