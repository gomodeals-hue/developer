import React from 'react';
import { ShieldCheck, Truck, RotateCcw, CreditCard } from 'lucide-react';
import { useShop } from '../../../../context/ShopContext';

const PERKS = [
  {
    icon: <Truck className="w-4 h-4 sm:w-5 sm:h-5 text-[#f76e28]" />,
    title: 'Free Express Shipping',
    desc: 'On orders above ₹499'
  },
  {
    icon: <CreditCard className="w-4 h-4 sm:w-5 sm:h-5 text-[#f76e28]" />,
    title: '100% Secure Payment',
    desc: 'Protected UPI & cards'
  },
  {
    icon: <RotateCcw className="w-4 h-4 sm:w-5 sm:h-5 text-[#f76e28]" />,
    title: '7-Day Easy Returns',
    desc: 'Doorstep pickup & refund'
  },
  {
    icon: <ShieldCheck className="w-4 h-4 sm:w-5 sm:h-5 text-[#f76e28]" />,
    title: 'Genuine Certified',
    desc: 'Verified merchant stock'
  }
];

export default function TrustGuarantee() {
  const { t } = useShop();
  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-8 lg:py-10">
      <div className="bg-white rounded-2xl border border-stone-200/90 shadow-sm p-4 sm:p-5 lg:p-6 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-0 lg:divide-x lg:divide-stone-100">
        {PERKS.map((perk, idx) => (
          <div
            key={idx}
            className="flex items-center gap-2.5 sm:gap-3.5 lg:px-5 first:lg:pl-2 last:lg:pr-2 cursor-default"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-50/90 border border-orange-100 flex items-center justify-center shrink-0">
              {perk.icon}
            </div>
            <div className="text-left min-w-0">
              <h4 className="text-[11px] sm:text-[13px] font-bold text-stone-900 leading-tight truncate">
                {t(perk.title)}
              </h4>
              <p className="text-[10px] sm:text-[11px] text-stone-500 truncate mt-0.5 font-medium">
                {t(perk.desc)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
