import React from 'react';
import { motion } from 'framer-motion';
import { useLocation } from 'react-router-dom';
import Hero from '../../components/sections/Home/Hero/Hero';
import CategoryBubbles from '../../components/sections/Home/CategoryBubbles/CategoryBubbles';
import FlashDeals from '../../components/sections/Home/FlashDeals/FlashDeals';
import PopularRightNow from '../../components/sections/Home/PopularRightNow/PopularRightNow';
import ShopByBudget from '../../components/sections/Home/ShopByBudget/ShopByBudget';
import PickedForYou from '../../components/sections/Home/PickedForYou/PickedForYou';
import HomeCategorySections from '../../components/sections/Home/HomeCategorySections/HomeCategorySections';
import EditorialShowcase from '../../components/sections/Home/EditorialShowcase/EditorialShowcase';
import AdBannerCarousel from '../../components/sections/Home/AdBannerCarousel/AdBannerCarousel';
import TrustGuarantee from '../../components/sections/Home/TrustGuarantee/TrustGuarantee';
import CustomerReviews from '../../components/sections/Home/Reviews/CustomerReviews';
import NewsletterCTA from '../../components/sections/Home/Newsletter/NewsletterCTA';
import ProductGrid from '../../components/sections/Home/ProductGrid/ProductGrid';

const Home = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const searchQuery = searchParams.get('search') || '';
  const isSearching = searchQuery.trim() !== '';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="overflow-x-hidden bg-white relative"
    >
      {/* 02. Shopping Discovery Hero */}
      {!isSearching && <Hero />}

      {/* 03. Shop by Category */}
      {!isSearching && <CategoryBubbles />}

      {/* 04. Today's Best Deals */}
      {!isSearching && <FlashDeals />}

      {/* 05. Popular Right Now */}
      {!isSearching && <PopularRightNow />}

      {/* 06. Shop by Budget */}
      {!isSearching && <ShopByBudget />}

      {/* 07. Personalised Recommendations */}
      {!isSearching && <PickedForYou />}

      {/* 08 & 09. Five Category Collections + New Arrivals */}
      {!isSearching && <HomeCategorySections />}

      {/* 10. Curated Shopping Inspiration & Active Partner Highlights */}
      {!isSearching && <EditorialShowcase />}
      {!isSearching && <AdBannerCarousel />}

      {/* Search Results Grid (only shown when actively searching) */}
      {isSearching && (
        <div id="catalog-section" className="w-full">
          <ProductGrid />
        </div>
      )}

      {/* 11. Customer Trust & Reviews */}
      {!isSearching && <TrustGuarantee showHeading={true} />}
      {!isSearching && <CustomerReviews />}

      {/* 12. First-Order Welcome Offer (Footer follows in CustomerLayout) */}
      {!isSearching && <NewsletterCTA />}
    </motion.div>
  );
};

export default Home;
