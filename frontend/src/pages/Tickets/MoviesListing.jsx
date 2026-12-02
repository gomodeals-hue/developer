import React from 'react';
import { Link } from 'react-router-dom';
import { Clapperboard, ArrowLeft } from 'lucide-react';
import MovieBookingSections from '../../components/Tickets/MovieBookingSections';

export default function MoviesListing() {
  return (
    <div className="bg-[#fdfaf6]">
      {/* Dedicated Movies Breadcrumb Strip */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-stone-500">
            <Link to="/tickets" className="hover:text-[#f76e28] font-semibold flex items-center gap-1">
              <ArrowLeft size={13} /> All Categories
            </Link>
            <span>/</span>
            <span className="text-stone-900 font-black flex items-center gap-1">
              <Clapperboard size={13} className="text-[#f76e28]" /> Movies &amp; Cinemas
            </span>
          </div>
          <span className="text-[11px] font-bold text-[#f76e28] hidden sm:inline">
            Exclusive Cinema Ticketing • Verified IMAX &amp; 4K Dolby Atmos Shows
          </span>
        </div>
      </div>

      {/* Strictly Movies-Only Complete Experience */}
      <MovieBookingSections showCategoryHub={false} />
    </div>
  );
}
