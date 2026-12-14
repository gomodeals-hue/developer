import React, { useState, useEffect } from 'react';
import { Link, useSearchParams, useOutletContext } from 'react-router-dom';
import {
  Calendar, MapPin, Filter, Search, RotateCcw,
  Heart, Star, Ticket, Music, Mic, ArrowLeft, ShieldCheck, Users
} from 'lucide-react';
import { MOCK_EVENTS, toggleTicketWishlist, isTicketWishlisted } from '../../data/mockTicketData';
import { useCurrency } from '../../context/CurrencyContext';
import { useToast } from '../../context/ToastContext';

export default function EventsListing({ defaultCategory = '' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const context = useOutletContext() || {};
  const selectedCity = context.selectedCity || 'Coimbatore';
  const { formatLocalPrice } = useCurrency();
  const { showToast } = useToast();

  const initialCat = defaultCategory || searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [activePriceRange, setActivePriceRange] = useState('all');
  const [activeLanguage, setActiveLanguage] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [wishlistRefresh, setWishlistRefresh] = useState(0);

  useEffect(() => {
    const paramCat = defaultCategory || searchParams.get('category') || 'all';
    setActiveCategory(paramCat);
  }, [defaultCategory, searchParams]);

  const handleWishlist = (e, evt) => {
    e.preventDefault();
    e.stopPropagation();
    const isAdded = toggleTicketWishlist(evt);
    setWishlistRefresh(prev => prev + 1);
    showToast(isAdded ? `Added "${evt.title}" to Wishlist` : `Removed from Wishlist`, 'info');
  };

  const resetFilters = () => {
    setActiveCategory('all');
    setActivePriceRange('all');
    setActiveLanguage('all');
    setSearchTerm('');
    setSortBy('popular');
    setSearchParams({});
  };

  const isConcertsMode = activeCategory.toLowerCase().includes('concert');
  const isComedyMode = activeCategory.toLowerCase().includes('comedy');

  let filtered = MOCK_EVENTS.filter(evt => {
    if (activeCategory !== 'all' && evt.category.toLowerCase() !== activeCategory.toLowerCase()) {
      return false;
    }
    if (activePriceRange === 'under_1000' && evt.price >= 1000) return false;
    if (activePriceRange === '1000_3000' && (evt.price < 1000 || evt.price > 3000)) return false;
    if (activePriceRange === 'above_3000' && evt.price <= 3000) return false;
    if (activeLanguage !== 'all' && (!evt.languages || !evt.languages.some(l => l.toLowerCase().includes(activeLanguage.toLowerCase())))) {
      return false;
    }

    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase().trim();
      const matchTitle = evt.title.toLowerCase().includes(q);
      const matchArtist = evt.artist.toLowerCase().includes(q);
      const matchVenue = evt.venue.toLowerCase().includes(q);
      const matchCity = evt.city?.toLowerCase().includes(q);
      const matchCategory = evt.category.toLowerCase().includes(q);
      if (!matchTitle && !matchArtist && !matchVenue && !matchCity && !matchCategory) return false;
    }
    return true;
  });

  if (sortBy === 'price_asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    filtered.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  }

  return (
    <div className="bg-[#fdfaf6] min-h-screen text-stone-900 font-sans pb-24">
      {/* Dedicated Breadcrumb */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-stone-500">
            <Link to="/tickets" className="hover:text-[#f76e28] font-semibold flex items-center gap-1">
              <ArrowLeft size={13} /> All Categories
            </Link>
            <span>/</span>
            <span className="text-stone-900 font-black">
              {isConcertsMode ? 'Live Concerts & Festivals' : isComedyMode ? 'Stand-up Comedy Shows' : 'Live Experiences'}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Link
              to="/tickets/concerts"
              className={`px-3 py-1 rounded-full font-bold transition-all ${isConcertsMode ? 'bg-[#f76e28] text-white' : 'bg-orange-50 text-stone-900'}`}
            >
              Concerts
            </Link>
            <Link
              to="/tickets/comedy"
              className={`px-3 py-1 rounded-full font-bold transition-all ${isComedyMode ? 'bg-[#f76e28] text-white' : 'bg-orange-50 text-[#f76e28]'}`}
            >
              Stand-up Comedy
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section — Concert Stage & Golden Sunset Theme Blend */}
      <section className="relative overflow-hidden bg-[#f76e28] text-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/tickets/events-hero-bg.jpg"
            alt="Open-air live music concert amphitheatre glowing with warm amber stage lights"
            className="w-full h-full object-cover object-[center_58%] saturate-[1.12]"
          />
          {/* Balanced warm theme blend: preserves glowing stage spotlights on right while keeping left headline crisp */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#2c1507]/72 via-[#7a2f0c]/45 to-[#f76e28]/20" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#2e1508]/50 via-transparent to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#fdfaf6] via-[#fdfaf6]/65 to-transparent" />
        </div>

        <div className="max-w-[1440px] mx-auto relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-stone-950/35 backdrop-blur-md border border-white/30 text-xs font-black uppercase tracking-wider text-orange-200 mb-3 shadow-xs">
              {isComedyMode ? <Mic size={13} /> : <Music size={13} />}
              {isComedyMode
                ? 'Intimate Comedy Clubs & Auditorium Tours'
                : isConcertsMode
                ? 'Arena Headliners, Music Festivals & Symphonies'
                : 'Verified GoMo Live Passes'}
            </span>
            <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight drop-shadow-[0_2px_12px_rgba(24,10,2,0.55)]">
              {isComedyMode
                ? `Stand-Up Comedy Specials & Open Mics`
                : isConcertsMode
                ? `Live Music Concerts & Festival Passes`
                : `Concerts, Stand-Up Comedy & Live Shows`}
            </h1>
            <p className="text-xs sm:text-sm text-orange-50 mt-2 leading-relaxed font-medium drop-shadow-[0_1px_6px_rgba(24,10,2,0.55)]">
              {isComedyMode
                ? 'Reserve Front-Row Cabaret tables, Club Seating, or Auditorium Stalls at top venues including The Comedy Theatre, The Music Academy, Medai & CODISSIA.'
                : 'Book official Phase-1 & Phase-2 General Admission (GA), Super Fan Pit barricades, and VIP Elevated Deck passes with guaranteed QR entry.'}
            </p>
          </div>

          {/* Quick Search Input */}
          <div className="w-full md:w-80 bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-[0_20px_50px_-15px_rgba(120,45,10,0.3)] border border-orange-100 text-stone-900">
            <div className="relative flex items-center">
              <Search size={16} className="absolute left-3 text-[#f76e28]" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search artist, venue, or city..."
                className="w-full pl-9 pr-4 py-2.5 bg-[#fdfaf6] rounded-xl text-xs font-semibold outline-none focus:bg-white"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

          {/* Left Column: Filters */}
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-xs border border-stone-200 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                <div className="flex items-center gap-2">
                  <Filter size={16} className="text-[#f76e28]" />
                  <span className="text-xs font-black uppercase tracking-wider text-stone-900">Refine Shows</span>
                </div>
                <button
                  onClick={resetFilters}
                  className="text-[11px] font-bold text-[#f76e28] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={11} /> Reset
                </button>
              </div>

              {/* Category Filter */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-stone-900 mb-2.5">Category</h4>
                <div className="space-y-1.5">
                  {[
                    { id: 'all', label: 'All Live Experiences' },
                    { id: 'concerts', label: 'Concerts & Music Festivals' },
                    { id: 'stand-up comedy', label: 'Stand-up Comedy' },
                    { id: 'sports', label: 'Sports & Matches' },
                    { id: 'theatre', label: 'Theatre & Stage Plays' }
                  ].map((c) => (
                    <button
                      key={c.id}
                      onClick={() => setActiveCategory(c.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeCategory.toLowerCase() === c.id
                          ? 'bg-[#f76e28] text-white shadow-xs'
                          : 'bg-[#fdfaf6] hover:bg-orange-100/70/70 text-stone-700'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Language */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-stone-900 mb-2.5">Show Language</h4>
                <div className="flex flex-wrap gap-1.5">
                  {['all', 'English', 'Hindi', 'Tamil'].map(l => (
                    <button
                      key={l}
                      onClick={() => setActiveLanguage(l)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                        activeLanguage === l
                          ? 'bg-[#f76e28] text-white'
                          : 'bg-orange-50 text-stone-700 hover:bg-orange-100/70'
                      }`}
                    >
                      {l === 'all' ? 'All' : l}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-stone-900 mb-2.5">Pass Budget</h4>
                <div className="space-y-1.5">
                  {[
                    { id: 'all', label: 'Any Price' },
                    { id: 'under_1000', label: 'Under ₹1,000' },
                    { id: '1000_3000', label: '₹1,000 to ₹3,000' },
                    { id: 'above_3000', label: 'VIP & Fan Pit (₹3,000+)' }
                  ].map((p) => (
                    <button
                      key={p.id}
                      onClick={() => setActivePriceRange(p.id)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activePriceRange === p.id
                          ? 'bg-[#f76e28] text-white shadow-xs'
                          : 'bg-[#fdfaf6] hover:bg-orange-100/70/70 text-stone-700'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Authentic Booking Tip Box */}
              <div className="p-3.5 rounded-2xl bg-orange-50 border border-orange-200 text-[11px] text-stone-700 space-y-1">
                <span className="font-black text-stone-900 flex items-center gap-1">
                  <ShieldCheck size={14} className="text-emerald-600" /> Official Primary Tickets
                </span>
                <p className="leading-relaxed">
                  Verified RFID wristbands &amp; dynamic QR M-Tickets directly from official festival &amp; comedy club organizers.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Events Grid */}
          <div className="lg:col-span-9 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-3.5 rounded-2xl border border-stone-200">
              <span className="text-xs font-bold text-stone-700">
                Showing <strong className="text-stone-900">{filtered.length}</strong> Verified Live Shows
              </span>

              <div className="flex items-center gap-2 text-xs">
                <span className="text-stone-400 font-medium">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-orange-50 border border-orange-200 text-stone-900 font-bold py-1.5 px-3 rounded-xl focus:outline-none cursor-pointer text-xs"
                >
                  <option value="popular">Trending</option>
                  <option value="rating">Top Rated</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <div className="bg-white rounded-2xl p-12 text-center border border-orange-200 space-y-4">
                <Ticket size={36} className="text-[#f76e28] mx-auto" />
                <h3 className="text-lg font-black text-stone-900">No Shows Match Your Filters</h3>
                <button
                  onClick={resetFilters}
                  className="px-5 py-2 rounded-xl bg-[#f76e28] text-white font-bold text-xs uppercase tracking-wider cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filtered.map((evt) => {
                  const isWishlisted = isTicketWishlisted(evt.id);

                  return (
                    <Link
                      key={evt.id}
                      to={`/tickets/event/${evt.id}`}
                      className="group cursor-pointer bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#f76e28] hover:shadow-xl transition-all duration-300 flex flex-col"
                    >
                      <div className="relative aspect-[16/10] w-full bg-orange-100/70 overflow-hidden">
                        <img
                          src={evt.cover_image}
                          alt={evt.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = '/images/cinematic_backdrop_1_1780401309164.png';
                          }}
                        />

                        <div className="absolute top-3 left-3 bg-[#f76e28]/95 text-white text-[9px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-xs">
                          {evt.category}
                        </div>

                        {evt.phaseStatus && (
                          <div className="absolute top-3 right-12 bg-[#f76e28] text-white text-[9px] font-black uppercase px-2 py-1 rounded-full shadow-xs">
                            {evt.phaseStatus}
                          </div>
                        )}

                        <button
                          onClick={(e) => handleWishlist(e, evt)}
                          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-900 flex items-center justify-center shadow-md transition-transform hover:scale-110 z-10 cursor-pointer"
                          title="Wishlist"
                        >
                          <Heart size={14} className={isWishlisted ? 'fill-rose-500 text-rose-500' : ''} />
                        </button>

                        <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-900/90 via-stone-900/60 to-transparent p-3 pt-6 flex items-center justify-between text-white text-xs font-bold">
                          <span className="flex items-center gap-1.5 text-amber-300">
                            <Calendar size={13} /> {evt.date}
                          </span>
                          <span className="text-[11px] text-orange-100">{evt.time}</span>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-[10px] font-black uppercase tracking-wider text-[#f76e28]">{evt.genre}</span>
                            <span className="text-[10px] font-bold text-amber-600 flex items-center gap-0.5">
                              <Star size={11} className="fill-amber-400 text-amber-400" /> {evt.rating}
                            </span>
                          </div>
                          <h3 className="font-black text-stone-900 text-base leading-snug group-hover:text-[#f76e28] transition-colors line-clamp-1">
                            {evt.title}
                          </h3>
                          <p className="text-xs text-stone-600 font-medium line-clamp-1 mt-0.5">{evt.artist}</p>
                          <p className="text-xs text-stone-500 flex items-center gap-1 mt-2 truncate">
                            <MapPin size={12} className="text-[#f76e28] shrink-0" />
                            <span className="truncate">{evt.venue}, {evt.city}</span>
                          </p>
                          {evt.entryFormat && (
                            <p className="text-[10px] text-[#f76e28] font-semibold mt-1.5 line-clamp-1">
                              {evt.entryFormat}
                            </p>
                          )}
                        </div>

                        <div className="pt-4 mt-4 border-t border-sky-50 flex items-center justify-between">
                          <div>
                            <span className="block text-[10px] text-stone-400 uppercase font-bold">Tickets from</span>
                            <span className="text-base font-black text-stone-900">{formatLocalPrice(evt.price)}</span>
                          </div>
                          <span className="px-3.5 py-2 rounded-xl bg-[#f76e28] text-white font-bold text-xs uppercase tracking-wider shadow-xs">
                            Book Passes
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}

          </div>

        </div>
      </div>
    </div>
  );
}
