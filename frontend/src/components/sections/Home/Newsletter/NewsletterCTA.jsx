import React, { useState } from 'react';
import { Check, ArrowRight, X } from 'lucide-react';
import { useShop } from '../../../../context/ShopContext';

export default function NewsletterCTA() {
  const { t } = useShop();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setEmail('');
      }, 3000);
    }
  };

  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-6 sm:py-8">
      <div className="relative rounded-2xl bg-[#fff8f3] border border-[#f76e28]/25 px-5 py-6 sm:px-8 sm:py-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        {/* Dismiss button */}
        <button
          type="button"
          onClick={() => setDismissed(true)}
          aria-label="Dismiss welcome offer"
          className="absolute top-3 right-3 p-1.5 rounded-full text-[#858585] hover:text-[#252525] hover:bg-white/80 transition-colors cursor-pointer"
        >
          <X size={14} />
        </button>

        <div className="max-w-xl pr-6">
          <h2 className="text-lg sm:text-2xl font-bold tracking-tight text-[#252525]">
            {t("first_order_headline", "A little something for your first order.")}
          </h2>
          <p className="text-xs sm:text-sm text-[#858585] mt-1 leading-relaxed">
            {t("first_order_desc", "Get ₹500 off your first purchase when you subscribe and apply code WELCOME500 at checkout.")}
          </p>
        </div>

        <div className="w-full lg:w-auto lg:min-w-[400px]">
          {subscribed ? (
            <div className="inline-flex items-center gap-2 bg-white border border-[#f76e28]/30 px-4 py-2.5 rounded-xl text-[#252525] text-xs sm:text-sm font-semibold">
              <Check size={16} className="text-[#f76e28] shrink-0" />
              <span>{t("newsletter_success", "Code WELCOME500 is ready to use at checkout.")}</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t("enter_email_addr", "Enter your email address")}
                className="flex-1 h-10.5 px-4 rounded-full text-[#252525] bg-white border border-[#EEEEEE] focus:border-[#f76e28] placeholder:text-[#858585] text-xs sm:text-sm focus:outline-none"
              />
              <button
                type="submit"
                className="h-10.5 px-5 rounded-full bg-[#f76e28] hover:bg-[#de5713] text-white text-xs sm:text-sm font-semibold transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
              >
                <span>{t("claim_welcome_offer", "Claim your welcome offer")}</span>
                <ArrowRight size={14} />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
