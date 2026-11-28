import React from 'react';
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react';
import { useShop } from '../../../../context/ShopContext';

const PERKS = [
  {
    icon: Truck,
    title: 'Free Express Shipping',
    desc: 'On orders above ₹499'
  },
  {
    icon: CreditCard,
    title: '100% Secure Payment',
    desc: 'Protected UPI & cards'
  },
  {
    icon: RotateCcw,
    title: '7-Day Easy Returns',
    desc: 'Doorstep pickup & refund'
  },
  {
    icon: ShieldCheck,
    title: 'Genuine Certified',
    desc: 'Verified merchant stock'
  }
];

export default function TrustGuarantee() {
  const { t } = useShop();
  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 pt-1 pb-4 sm:pt-2 sm:pb-6">
      <div className="border-y border-stone-200/70 py-4 sm:py-5 grid grid-cols-2 lg:grid-cols-4 gap-y-4 gap-x-4 lg:gap-0 lg:divide-x lg:divide-stone-200/70">
        {PERKS.map((perk, idx) => {
          const Icon = perk.icon;
          return (
            <div
              key={idx}
              className="flex items-start sm:items-center gap-2.5 sm:gap-3.5 lg:justify-center lg:px-6 cursor-default group"
            >
              <Icon
                size={18}
                strokeWidth={1.6}
                className="text-[#f76e28] shrink-0 mt-0.5 sm:mt-0 sm:w-5 sm:h-5 transition-transform duration-200 group-hover:scale-105"
              />
              <div className="text-left min-w-0">
                <h4 className="text-[11.5px] sm:text-[13px] font-semibold text-stone-900 leading-snug">
                  {t(perk.title)}
                </h4>
                <p className="text-[10.5px] sm:text-[11px] text-stone-400 leading-snug mt-0.5 font-normal">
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
