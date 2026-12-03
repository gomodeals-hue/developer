import React from 'react';
import { Star, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../../../context/ShopContext';
import {
  Avatar,
  AvatarFallback,
  AvatarImage
} from '@/components/tailgrids/core/avatar';
import { customerReviewsData } from './data';

export default function CustomerReviews() {
  const { t } = useShop();

  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-8 sm:py-10">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-6">
        <div>
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
            {t("what_customers_say", "What customers say")}
          </h2>
          <p className="text-xs sm:text-sm text-[#858585] mt-0.5">
            Feedback from verified GoMo Deals shoppers.
          </p>
        </div>
      </div>

      {/* Mobile: Swipeable Carousel | Desktop: 3-Column Grid */}
      <div className="flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 -mx-3.5 px-3.5 md:mx-0 md:px-0 md:pb-0 md:grid md:grid-cols-3 md:gap-4 no-scrollbar">
        {customerReviewsData.map((rev) => (
          <div
            key={rev.id}
            className="w-[290px] sm:w-[330px] md:w-auto shrink-0 snap-start bg-white p-5 rounded-2xl border border-[#EEEEEE] flex flex-col justify-between"
          >
            <div>
              {/* Reviewer Header */}
              <div className="flex items-center justify-between gap-3 mb-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Avatar size="md" className="border border-[#EEEEEE] shrink-0">
                    <AvatarImage src={rev.avatar} alt={rev.name} />
                    <AvatarFallback>
                      {rev.name.split(' ').map(n => n[0]).join('')}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h4 className="text-xs sm:text-sm font-semibold text-[#252525] truncate">
                      {rev.name}
                    </h4>
                    <p className="text-[11px] text-[#858585] truncate">
                      {rev.location} • {rev.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-[10px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/60 px-2 py-0.5 rounded-full shrink-0">
                  <CheckCircle2 size={10} className="text-emerald-600" />
                  <span>Verified</span>
                </div>
              </div>

              {/* Star Rating */}
              <div className="flex items-center gap-0.5 mb-2">
                {[...Array(rev.rating)].map((_, i) => (
                  <Star key={i} size={13} className="fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Headline & Body */}
              <h3 className="text-xs sm:text-sm font-semibold text-[#252525] mb-1.5 leading-snug">
                &ldquo;{t(rev.title)}&rdquo;
              </h3>
              <p className="text-xs text-[#858585] leading-relaxed mb-3">
                {rev.review}
              </p>
            </div>

            {/* Purchase Footer */}
            <div className="pt-2.5 border-t border-[#EEEEEE] flex items-center justify-between text-[11px]">
              <span className="text-[#858585]">Purchased:</span>
              <span className="font-semibold text-[#252525] truncate max-w-[170px]">
                {rev.purchase}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
