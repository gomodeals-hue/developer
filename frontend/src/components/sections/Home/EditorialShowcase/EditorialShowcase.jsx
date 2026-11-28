import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../../../../context/ShopContext';

export default function EditorialShowcase() {
  const { t } = useShop();
  return (
    <section className="w-full max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 py-10 sm:py-16 lg:py-20">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

        {/* LEFT COLUMN: Clean Editorial Intro + Outlined Pill CTA (Reference Style) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-4 flex flex-col items-start text-left"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium text-stone-950 tracking-tight leading-[1.08]">
            <span className="block">{t("curated_line1", "Curated")}</span>
            <span className="block">{t("curated_line2", "Inspirations")}</span>
          </h2>

          <p className="mt-3 sm:mt-4 text-xs sm:text-sm text-stone-500 font-normal leading-relaxed max-w-xs">
            {t(
              "curated_desc",
              "Our favorite combinations across artisan fashion, sacred pooja essentials, and smart tech for your everyday lifestyle."
            )}
          </p>

          <Link
            to="/categories"
            className="mt-5 sm:mt-7 inline-flex items-center justify-center h-10 sm:h-11 px-6 rounded-full border border-stone-900 text-stone-900 hover:bg-[#f76e28] hover:border-[#f76e28] hover:text-white text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200"
          >
            {t("browse_inspirations", "BROWSE COLLECTIONS")}
          </Link>
        </motion.div>

        {/* RIGHT COLUMN: 2 Side-by-Side Rounded Editorial Cards */}
        <div className="lg:col-span-8 grid grid-cols-2 gap-3 sm:gap-5">
          {/* Card 1: Contemporary Urban Chic */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[195px] sm:h-[300px] lg:h-[360px] group bg-[#f5f1eb] border border-stone-200/80 shadow-xs"
          >
            <Link to="/collection/clothing?section=men" className="block w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=900&auto=format&fit=crop&q=80"
                alt="Contemporary Urban Chic"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex items-end justify-between gap-2 text-white">
                <h3 className="text-sm sm:text-xl lg:text-2xl font-medium leading-tight tracking-tight">
                  <span className="block">Say it with</span>
                  <span className="block">Urban Chic</span>
                </h3>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-white group-hover:text-[#f9975b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            </Link>
          </motion.div>

          {/* Card 2: Smart Tech & Audio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="relative rounded-2xl sm:rounded-3xl overflow-hidden h-[195px] sm:h-[300px] lg:h-[360px] group bg-stone-900 border border-stone-200/80 shadow-xs"
          >
            <Link to="/collection/electronics" className="block w-full h-full">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&auto=format&fit=crop&q=80"
                alt="Flagship Audio & Tech"
                className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/20 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 sm:bottom-6 sm:left-6 sm:right-6 z-10 flex items-end justify-between gap-2 text-white">
                <h3 className="text-sm sm:text-xl lg:text-2xl font-medium leading-tight tracking-tight">
                  <span className="block">Flagship Tech</span>
                  <span className="block">never gets old</span>
                </h3>
                <ArrowUpRight
                  size={18}
                  className="shrink-0 text-white group-hover:text-[#f9975b] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                />
              </div>
            </Link>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
