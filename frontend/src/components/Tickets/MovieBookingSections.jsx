import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useOutletContext, useSearchParams } from 'react-router-dom';
import {
  Ticket as TicketIcon, Star, ChevronRight, ChevronLeft, Calendar, ThumbsUp,
  Heart, MapPin, Film, Clapperboard, Search, Bell, Check, Flame,
  Building2, Clock, Percent, ShieldCheck, Smartphone,
  QrCode, RotateCcw, Copy, CheckCircle2, Train, Plane, Bus, Music, Mic
} from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import { useToast } from '../../context/ToastContext';
import { API } from '../../config/ticketApi';
import DistrictStyleMovieHero from './DistrictStyleMovieHero';
import {
  MOCK_MOVIES,
  MOCK_COMING_SOON_MOVIES,
  MOCK_CINEMAS,
  MOCK_TODAYS_SHOWS,
  MOCK_CONCESSIONS,
  MOCK_COUPONS,
  MOCK_CITIES,
  getSavedBookings,
  toggleTicketWishlist,
  isTicketWishlisted,
  fetchMoviesWithTrailers,
  fetchUpcomingMovies,
  searchTmdbMovies,
  fetchImdbPopularMovies
} from '../../data/mockTicketData';

const CATEGORIES_NAV = [
  { id: 'movies', label: 'Movies', icon: Clapperboard, path: '/tickets/movies', color: 'text-[#f76e28]', badgeBg: 'bg-orange-50' },
  { id: 'trains', label: 'Train Tickets', icon: Train, path: '/tickets/trains', color: 'text-amber-600', badgeBg: 'bg-amber-50' },
  { id: 'flights', label: 'Flight Tickets', icon: Plane, path: '/tickets/flights', color: 'text-orange-600', badgeBg: 'bg-orange-50' },
  { id: 'buses', label: 'Bus Tickets', icon: Bus, path: '/tickets/buses', color: 'text-emerald-600', badgeBg: 'bg-emerald-50' },
  { id: 'concerts', label: 'Concerts', icon: Music, path: '/tickets/concerts', color: 'text-rose-600', badgeBg: 'bg-rose-50' },
  { id: 'comedy', label: 'Stand-up Comedy', icon: Mic, path: '/tickets/comedy', color: 'text-[#f76e28]', badgeBg: 'bg-orange-50' }
];

const GENRES_LIST = [
  { name: 'Action', tint: 'from-orange-50 to-amber-50 border-orange-200 text-stone-900' },
  { name: 'Comedy', tint: 'from-amber-50 to-yellow-50 border-amber-200 text-stone-900' },
  { name: 'Drama', tint: 'from-stone-50 to-orange-50/70 border-stone-200 text-stone-900' },
  { name: 'Thriller', tint: 'from-orange-50/80 to-stone-50 border-orange-200 text-stone-900' },
  { name: 'Horror', tint: 'from-stone-100 to-stone-50 border-stone-200 text-stone-900' },
  { name: 'Romance', tint: 'from-rose-50 to-orange-50 border-rose-200 text-rose-900' },
  { name: 'Sci-Fi', tint: 'from-amber-50 to-orange-50 border-amber-200 text-stone-900' },
  { name: 'Animation', tint: 'from-orange-50 to-rose-50 border-orange-200 text-stone-900' },
  { name: 'Family', tint: 'from-emerald-50 to-amber-50 border-emerald-200 text-stone-900' }
];

const LANGUAGES_LIST = ['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada', 'Other Languages'];

export default function MovieBookingSections({ showCategoryHub = true }) {
  const [movies, setMovies] = useState(MOCK_MOVIES);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const context = useOutletContext() || {};
  const selectedCity = context.selectedCity || 'Coimbatore';
  const setSelectedCity = context.setSelectedCity;
  const { formatLocalPrice } = useCurrency();
  const { showToast } = useToast();
  const [wishlistTick, setWishlistTick] = useState(0);

  const [quickCity, setQuickCity] = useState(selectedCity);
  const [quickMovie, setQuickMovie] = useState('all');
  const [quickCinema, setQuickCinema] = useState('all');
  const [quickDate, setQuickDate] = useState(() => new Date().toISOString().split('T')[0]);

  const [activeGenre, setActiveGenre] = useState(searchParams.get('genre') || 'all');
  const [activeLang, setActiveLang] = useState(searchParams.get('lang') || 'all');
  const [activeFormat, setActiveFormat] = useState('all');
  const searchQuery = searchParams.get('search') || '';
  const [notifiedMovies, setNotifiedMovies] = useState([]);
  const [selectedCinemaFilter, setSelectedCinemaFilter] = useState('all');
  const [preOrderSnacks, setPreOrderSnacks] = useState({});
  const [copiedCode, setCopiedCode] = useState(null);

  const nowShowingRef = useRef(null);
  const nowShowingCarouselRef = useRef(null);
  const comingSoonCarouselRef = useRef(null);
  const popularCarouselRef = useRef(null);
  const showsSectionRef = useRef(null);

  const scrollCarousel = (ref, direction) => {
    if (!ref?.current) return;
    ref.current.scrollBy({
      left: direction * 540,
      behavior: 'smooth'
    });
  };

  const [comingSoonMovies, setComingSoonMovies] = useState(MOCK_COMING_SOON_MOVIES);

  useEffect(() => {
    setQuickCity(selectedCity);
  }, [selectedCity]);

  useEffect(() => {
    let active = true;
    const loader = searchQuery.trim()
      ? searchTmdbMovies(searchQuery)
      : Promise.all([fetchMoviesWithTrailers(5), fetchImdbPopularMovies()]).then(
          ([tmdbList, imdbList]) => {
            const seen = new Set(tmdbList.map((m) => m.title.toLowerCase().trim()));
            const extra = imdbList.filter((m) => !seen.has(m.title.toLowerCase().trim()));
            return [...tmdbList, ...extra];
          }
        );

    loader.then((liveMovies) => {
      if (!active) return;
      if (liveMovies.length > 0) {
        setMovies(liveMovies);
      } else {
        setMovies(MOCK_MOVIES);
      }
    });

    fetchUpcomingMovies().then((upcoming) => {
      if (active && upcoming.length > 0) {
        setComingSoonMovies(upcoming.slice(0, 8));
      }
    });

    return () => { active = false; };
  }, [searchQuery]);

  const handleWishlistToggle = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const isAdded = toggleTicketWishlist(item);
    setWishlistTick(prev => prev + 1);
    showToast(isAdded ? `Added "${item.title}" to Wishlist` : `Removed from Wishlist`, 'info');
  };

  const handleNotifyToggle = (movieId, title) => {
    setNotifiedMovies(prev => {
      const exists = prev.includes(movieId);
      showToast(
        exists ? `Notifications turned off for ${title}` : `We'll notify you as soon as ${title} tickets open!`,
        exists ? 'info' : 'success'
      );
      return exists ? prev.filter(id => id !== movieId) : [...prev, movieId];
    });
  };

  const handleQuickSearch = (e) => {
    e.preventDefault();
    if (setSelectedCity && quickCity !== selectedCity) {
      setSelectedCity(quickCity);
    }
    if (quickCinema !== 'all') {
      setSelectedCinemaFilter(quickCinema);
    } else {
      setSelectedCinemaFilter('all');
    }
    if (quickMovie !== 'all') {
      navigate(`/tickets/movie/${quickMovie}`);
      return;
    }
    showsSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Showing live movie showtimes in ${quickCity} for ${quickDate}`, 'info');
  };

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Promo code ${code} copied! Apply at seat checkout.`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const handleSnackOrder = (snack) => {
    setPreOrderSnacks(prev => ({ ...prev, [snack.id]: (prev[snack.id] || 0) + 1 }));
    showToast(`${snack.name} added to your seat pre-order basket`, 'success');
  };

  const filteredMovies = movies.filter(m => {
    if (activeLang !== 'all') {
      if (activeLang === 'Other Languages') {
        const mainLangs = ['Tamil', 'English', 'Hindi', 'Telugu', 'Malayalam', 'Kannada'];
        if (m.languages?.some(l => mainLangs.includes(l))) return false;
      } else if (!m.languages?.includes(activeLang) && m.language !== activeLang) {
        return false;
      }
    }
    if (activeGenre !== 'all' && (!m.genre || !m.genre.some(g => g.toLowerCase() === activeGenre.toLowerCase()))) {
      return false;
    }
    if (activeFormat !== 'all' && (!m.formats || !m.formats.some(f => f.toUpperCase().includes(activeFormat.toUpperCase())))) {
      return false;
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchTitle = m.title?.toLowerCase().includes(q);
      const matchGenre = Array.isArray(m.genre) && m.genre.some(g => g.toLowerCase().includes(q));
      const matchLang = m.language?.toLowerCase().includes(q);
      if (!matchTitle && !matchGenre && !matchLang) return false;
    }
    return true;
  });

  const popularMovies = movies.filter(m => m.is_popular || m.rating >= 8.6);
  const filteredShows = MOCK_TODAYS_SHOWS.filter(s => {
    if (selectedCinemaFilter !== 'all' && !s.cinema.toLowerCase().includes(selectedCinemaFilter.toLowerCase())) {
      return false;
    }
    return true;
  });

  const savedBookings = getSavedBookings().filter(b => !b.type || b.type === 'movie');

  return (
    <div className="bg-[#fdfaf6] min-h-screen text-stone-900 font-sans pb-20">
      
      {/* ===================================================================== */}
      {/* SECTION 2: DISTRICT-STYLE SPOTLIGHT MOVIE HERO CAROUSEL               */}
      {/* ===================================================================== */}
      <DistrictStyleMovieHero selectedCity={selectedCity} movies={movies} />

      {/* ===================================================================== */}
      {/* CATEGORY QUICK DISCOVERY TILES (Native GoMo Orange Active Card)       */}
      {/* ===================================================================== */}
      {showCategoryHub && (
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-7">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
            {CATEGORIES_NAV.map((cat) => {
              const Icon = cat.icon;
              const isActive = cat.id === 'movies';
              return (
                <Link
                  key={cat.id}
                  to={cat.path}
                  className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all group cursor-pointer text-center ${
                    isActive
                      ? 'bg-gradient-to-br from-[#f76e28] to-[#de5713] text-white border-[#f76e28] shadow-md shadow-orange-500/20'
                      : 'bg-white border-stone-200 hover:border-[#f76e28] hover:shadow-md text-stone-800'
                  }`}
                >
                  <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110 ${
                    isActive ? 'bg-white/20 text-white' : `${cat.badgeBg} ${cat.color}`
                  }`}>
                    <Icon size={22} />
                  </div>
                  <span className={`text-xs sm:text-sm font-black leading-tight ${isActive ? 'text-white' : 'text-stone-800 group-hover:text-[#f76e28]'}`}>
                    {cat.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      )}

      {/* ===================================================================== */}
      {/* SECTION 3: NOW SHOWING (Single-Row Horizontal Carousel Below Categories) */}
      {/* ===================================================================== */}
      <section ref={nowShowingRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-9">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">In Theatres Now</span>
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Now Showing in {selectedCity}
              </h2>
              <span className="text-xs font-semibold text-stone-500">
                ({filteredMovies.length} {filteredMovies.length === 1 ? 'movie' : 'movies'})
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              {['all', '2D', 'IMAX', 'DOLBY ATMOS', '4DX'].map(fmt => (
                <button
                  key={fmt}
                  type="button"
                  onClick={() => setActiveFormat(fmt)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    activeFormat === fmt
                      ? 'bg-[#f76e28] text-white shadow-xs'
                      : 'bg-white border border-stone-200 text-stone-700 hover:border-[#f76e28]'
                  }`}
                >
                  {fmt === 'all' ? 'All Formats' : fmt}
                </button>
              ))}
              {(activeGenre !== 'all' || activeLang !== 'all' || activeFormat !== 'all') && (
                <button
                  type="button"
                  onClick={() => { setActiveGenre('all'); setActiveLang('all'); setActiveFormat('all'); setSearchParams({}); }}
                  className="px-3 py-1.5 rounded-full bg-orange-50 text-[#f76e28] border border-orange-200 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={12} /> Reset
                </button>
              )}
            </div>

            {filteredMovies.length > 0 && (
              <div className="hidden sm:flex items-center gap-1.5 pl-2 border-l border-stone-200">
                <button
                  type="button"
                  onClick={() => scrollCarousel(nowShowingCarouselRef, -1)}
                  className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                  aria-label="Scroll Now Showing Left"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(nowShowingCarouselRef, 1)}
                  className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                  aria-label="Scroll Now Showing Right"
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>

        {filteredMovies.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-stone-200 space-y-3">
            <Film size={32} className="text-[#f76e28] mx-auto" />
            <h3 className="text-base font-black text-stone-900">No movies match your selected genre or language filter</h3>
            <button
              onClick={() => { setActiveGenre('all'); setActiveLang('all'); setActiveFormat('all'); }}
              className="px-5 py-2 rounded-xl bg-[#f76e28] text-white text-xs font-bold uppercase tracking-wider cursor-pointer"
            >
              Show All Movies
            </button>
          </div>
        ) : (
          <div className="relative group/carousel">
            {/* Floating Desktop Carousel Arrows */}
            <button
              type="button"
              onClick={() => scrollCarousel(nowShowingCarouselRef, -1)}
              className="hidden md:flex absolute -left-3 top-[38%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-stone-200 hover:border-[#f76e28] text-stone-800 hover:text-[#f76e28] shadow-lg items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all cursor-pointer"
              aria-label="Previous Movies"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel(nowShowingCarouselRef, 1)}
              className="hidden md:flex absolute -right-3 top-[38%] -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-white border border-stone-200 hover:border-[#f76e28] text-stone-800 hover:text-[#f76e28] shadow-lg items-center justify-center opacity-0 group-hover/carousel:opacity-100 transition-all cursor-pointer"
              aria-label="Next Movies"
            >
              <ChevronRight size={20} />
            </button>

            <div
              ref={nowShowingCarouselRef}
              className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-3 no-scrollbar"
            >
              {filteredMovies.map((movie) => {
                const isWish = isTicketWishlisted(movie.id);
                return (
                  <div
                    key={movie.id}
                    className="w-[205px] sm:w-[245px] md:w-[270px] lg:w-[285px] shrink-0 snap-start bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-[#f76e28]/60 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col group"
                  >
                    <Link to={`/tickets/movie/${movie.id}`} className="relative aspect-[2/3] w-full overflow-hidden bg-stone-100 block">
                      <img
                        src={movie.poster || '/images/real/poster_1.jpg'}
                        alt={movie.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        onError={(e) => { e.target.onerror = null; e.target.src = '/images/real/poster_1.jpg'; }}
                      />

                      {(movie.id === 'mov_street_fighter' || movie.is_promoted) && (
                        <div className="absolute top-0 right-0 bg-[#f76e28] text-white font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-bl-lg shadow-xs">
                          PROMOTED
                        </div>
                      )}

                      <button
                        onClick={(e) => handleWishlistToggle(e, movie)}
                        className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-stone-800 hover:text-rose-500 flex items-center justify-center shadow-md transition-transform hover:scale-110 z-10 cursor-pointer"
                        title="Wishlist"
                      >
                        <Heart size={14} className={isWish ? 'fill-rose-500 text-rose-500' : ''} />
                      </button>

                      <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-900/90 via-stone-900/55 to-transparent p-3 pt-7 flex items-center justify-between text-white">
                        <div className="flex items-center gap-1.5 text-xs font-bold">
                          <Star size={12} className="fill-amber-300 text-amber-300" />
                          <span>{movie.rating}/10</span>
                          <span className="text-[10px] text-stone-200 font-normal">({movie.votes})</span>
                        </div>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/20">
                          {movie.certificate}
                        </span>
                      </div>
                    </Link>

                    <div className="p-3.5 sm:p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-stone-900 text-sm sm:text-base leading-snug group-hover:text-[#f76e28] transition-colors truncate">
                          {movie.title}
                        </h3>
                        <p className="text-xs text-stone-500 truncate mt-0.5">
                          {Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}
                        </p>
                        <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold uppercase text-[#f76e28]">
                          <span>{movie.language}</span>
                          <span>•</span>
                          <span className="text-stone-400">{movie.duration}</span>
                        </div>
                      </div>

                      <Link
                        to={`/tickets/movie/${movie.id}`}
                        className="mt-3 w-full py-2 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs uppercase tracking-wider text-center transition-all shadow-xs"
                      >
                        Book Now
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* ===================================================================== */}
      {/* SECTION 4: QUICK CINEMA SHOW FINDER (Movies Only)                     */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <form
          onSubmit={handleQuickSearch}
          className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-stone-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h2 className="text-sm sm:text-base font-black text-stone-900 uppercase tracking-wider flex items-center gap-2">
              <Search size={16} className="text-[#f76e28]" /> Quick Cinema Show Finder
            </h2>
            <span className="text-[11px] font-bold text-[#f76e28] bg-orange-50 px-2.5 py-0.5 rounded-full border border-orange-200 self-start sm:self-auto">
              Instant Seat Lock • {selectedCity}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
            <div className="lg:col-span-3 bg-[#fdfaf6] border border-stone-200 rounded-xl p-2.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                <MapPin size={11} className="text-[#f76e28]" /> Select City
              </label>
              <select
                value={quickCity}
                onChange={(e) => setQuickCity(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
              >
                {MOCK_CITIES.map(c => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-3 bg-[#fdfaf6] border border-stone-200 rounded-xl p-2.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                <Film size={11} className="text-[#f76e28]" /> Select Movie
              </label>
              <select
                value={quickMovie}
                onChange={(e) => setQuickMovie(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
              >
                <option value="all">All Now Showing Movies</option>
                {movies.map(m => (
                  <option key={m.id} value={m.id}>{m.title}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 bg-[#fdfaf6] border border-stone-200 rounded-xl p-2.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                <Building2 size={11} className="text-[#f76e28]" /> Select Cinema
              </label>
              <select
                value={quickCinema}
                onChange={(e) => setQuickCinema(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
              >
                <option value="all">All Partner Cinemas</option>
                {MOCK_CINEMAS.map(c => (
                  <option key={c.id} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 bg-[#fdfaf6] border border-stone-200 rounded-xl p-2.5">
              <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                <Calendar size={11} className="text-[#f76e28]" /> Select Date
              </label>
              <input
                type="date"
                value={quickDate}
                min={new Date().toISOString().split('T')[0]}
                onChange={(e) => setQuickDate(e.target.value)}
                className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
              />
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full h-[54px] rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 transition-all cursor-pointer"
              >
                <Search size={15} />
                <span>Find Shows</span>
              </button>
            </div>
          </div>
        </form>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 5: COMING SOON (Horizontal Carousel)                          */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-between mb-5 gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Upcoming Releases</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              Coming Soon to Theatres
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-stone-500 hidden md:inline">Tap Notify Me for early bird seat alerts</span>
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollCarousel(comingSoonCarouselRef, -1)}
                className="w-8 h-8 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Scroll Coming Soon Left"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                onClick={() => scrollCarousel(comingSoonCarouselRef, 1)}
                className="w-8 h-8 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Scroll Coming Soon Right"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={comingSoonCarouselRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar"
        >
          {comingSoonMovies.map((cs) => {
            const isNotified = notifiedMovies.includes(cs.id);
            return (
              <div key={cs.id} className="w-[260px] sm:w-[295px] lg:w-[320px] shrink-0 snap-start bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-lg transition-all flex flex-col">
                <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                  <img
                    src={cs.poster}
                    alt={cs.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.target.onerror = null; e.target.src = '/images/real/poster_5.jpg'; }}
                  />
                  <div className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#f76e28] text-white text-[10px] font-black uppercase tracking-wider shadow-sm">
                    Releasing {cs.releaseDate}
                  </div>
                  <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-white/95 text-stone-900 text-[9px] font-black uppercase">
                    {cs.formatBadge}
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-black text-stone-900 text-base truncate">{cs.title}</h3>
                    <p className="text-xs text-stone-500 mt-0.5">{cs.genre.join(' • ')}</p>
                    <p className="text-[11px] font-semibold text-[#f76e28] mt-1">{cs.language}</p>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-emerald-700 mt-2">
                      <ThumbsUp size={12} /> <span>{cs.interested}</span>
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleNotifyToggle(cs.id, cs.title)}
                      className={`flex-1 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                        isNotified
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-[#f76e28] hover:bg-[#de5713] text-white'
                      }`}
                    >
                      {isNotified ? <Check size={13} /> : <Bell size={13} />}
                      <span>{isNotified ? 'Notified' : 'Notify Me'}</span>
                    </button>
                    <Link
                      to="/tickets/movies"
                      className="px-3 py-2 rounded-xl bg-orange-50 hover:bg-orange-100 text-[#f76e28] text-xs font-bold transition-colors"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 6: POPULAR MOVIES (Warm GoMo Brand Orange Banner)             */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-gradient-to-br from-[#ea580c] via-[#f76e28] to-[#de5713] rounded-3xl p-5 sm:p-8 text-white shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full text-white mb-2">
                <Flame size={12} /> Trending Box Office
              </span>
              <h2 className="text-xl sm:text-2xl font-black tracking-tight">Popular &amp; Most-Booked Movies</h2>
            </div>
            <div className="flex items-center gap-3">
              <Link to="/tickets/movies" className="text-xs font-bold text-orange-50 hover:text-white flex items-center gap-1">
                View Top Charts <ChevronRight size={14} />
              </Link>
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollCarousel(popularCarouselRef, -1)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Scroll Popular Left"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCarousel(popularCarouselRef, 1)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
                  aria-label="Scroll Popular Right"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div
            ref={popularCarouselRef}
            className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-1 no-scrollbar"
          >
            {popularMovies.map((pm) => (
              <Link
                key={pm.id}
                to={`/tickets/movie/${pm.id}`}
                className="w-[265px] sm:w-[295px] shrink-0 snap-start bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/25 rounded-2xl p-3.5 flex items-center gap-3.5 transition-all group"
              >
                <div className="relative w-20 h-28 rounded-xl overflow-hidden shrink-0 shadow-md">
                  <img src={pm.poster} alt={pm.title} className="w-full h-full object-cover" />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-black text-white text-sm truncate">{pm.title}</h3>
                  <div className="flex items-center gap-1.5 text-xs text-amber-200 font-bold mt-1">
                    <Star size={12} className="fill-amber-200" /> {pm.rating}/10
                  </div>
                  <p className="text-[11px] text-orange-100 mt-0.5 truncate">{pm.bookedCount || pm.interested_count}</p>
                  <span className="inline-block mt-2 px-3 py-1 rounded-lg bg-white text-[#f76e28] text-[10px] font-black uppercase tracking-wider">
                    Book Now
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 7 & 8: MOVIE CATEGORIES / GENRES + LANGUAGES                  */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 bg-white rounded-3xl p-5 sm:p-7 border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-black text-stone-900">Explore by Genre</h2>
            {activeGenre !== 'all' && (
              <button onClick={() => setActiveGenre('all')} className="text-xs font-bold text-[#f76e28] cursor-pointer">
                Clear Genre
              </button>
            )}
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5">
            {GENRES_LIST.map((g) => {
              const selected = activeGenre.toLowerCase() === g.name.toLowerCase();
              return (
                <button
                  key={g.name}
                  type="button"
                  onClick={() => {
                    setActiveGenre(selected ? 'all' : g.name);
                    nowShowingRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-3 py-3.5 rounded-2xl border text-center transition-all cursor-pointer flex items-center justify-center ${
                    selected
                      ? 'bg-[#f76e28] text-white border-[#f76e28] shadow-md scale-[1.03]'
                      : `bg-gradient-to-br ${g.tint} hover:shadow-sm`
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold">{g.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-3xl p-5 sm:p-7 border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-black text-stone-900">Watch in Your Language</h2>
            {activeLang !== 'all' && (
              <button onClick={() => setActiveLang('all')} className="text-xs font-bold text-[#f76e28] cursor-pointer">
                All Languages
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-2.5">
            {LANGUAGES_LIST.map((lang) => {
              const selected = activeLang === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setActiveLang(selected ? 'all' : lang);
                    nowShowingRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#f76e28] text-white border-[#de5713] shadow-md'
                      : 'bg-[#fdfaf6] hover:bg-orange-50 text-stone-800 border-stone-200 hover:border-orange-200'
                  }`}
                >
                  {lang}
                </button>
              );
            })}
          </div>
          <p className="text-xs text-stone-500 mt-4 leading-relaxed">
            All regional blockbusters &amp; dubbed IMAX releases include verified multi-language subtitle tracks where supported.
          </p>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 9: NEARBY / POPULAR CINEMAS                                   */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Luxury Screens</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              Nearby &amp; Popular Cinemas in {selectedCity}
            </h2>
          </div>
          {selectedCinemaFilter !== 'all' && (
            <button
              onClick={() => setSelectedCinemaFilter('all')}
              className="text-xs font-bold text-[#f76e28] cursor-pointer"
            >
              Show All Cinemas
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOCK_CINEMAS.map((cinema) => (
            <div key={cinema.id} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#f76e28] flex items-center justify-center shrink-0">
                    <Building2 size={18} />
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-black border border-emerald-200">
                    {cinema.distance} away
                  </span>
                </div>
                <h3 className="font-black text-stone-900 text-sm sm:text-base">{cinema.name}</h3>
                <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
                  <MapPin size={12} className="text-[#f76e28] shrink-0" /> {cinema.location}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {cinema.facilities.map(f => (
                    <span key={f} className="px-2 py-0.5 rounded-md bg-[#fdfaf6] text-stone-700 text-[10px] font-bold border border-stone-200">
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-400 font-bold uppercase block">{cinema.availableShows} Shows Today</span>
                  <span className="text-xs font-black text-stone-900">From {formatLocalPrice(cinema.startingPrice)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCinemaFilter(cinema.name.split(':')[0]);
                    showsSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  View Shows
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 10: TODAY'S SHOWS                                             */}
      {/* ===================================================================== */}
      <section ref={showsSectionRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-3xl p-5 sm:p-8 border border-stone-200 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Live Seat Availability</span>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">Today's Shows</h2>
            </div>
            <span className="text-xs font-bold text-[#f76e28] bg-orange-50 px-3 py-1.5 rounded-xl border border-orange-200">
              Click any showtime to pick exact seats
            </span>
          </div>

          <div className="space-y-4">
            {filteredShows.map((show) => (
              <div key={show.id} className="p-4 sm:p-5 rounded-2xl bg-[#fdfaf6] border border-stone-200/80 hover:border-[#f76e28]/60 transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="min-w-[240px]">
                  <span className="text-[10px] font-black uppercase tracking-wider text-[#f76e28]">{show.language}</span>
                  <h3 className="font-black text-stone-900 text-base sm:text-lg">{show.movieTitle}</h3>
                  <p className="text-xs text-stone-500 flex items-center gap-1 mt-0.5">
                    <Building2 size={12} className="text-[#f76e28]" /> {show.cinema}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {show.timings.map((slot) => (
                    <Link
                      key={slot.time}
                      to={`/tickets/booking/${show.showtimeId}?movie=${show.movieId}&time=${encodeURIComponent(slot.time)}`}
                      className="px-3.5 py-2 rounded-xl bg-white border border-stone-200 hover:border-[#f76e28] hover:bg-orange-50/40 transition-all text-left group"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-black text-stone-800 group-hover:text-[#f76e28]">
                        <Clock size={12} /> {slot.time}
                      </div>
                      <div className="text-[10px] text-stone-500 font-semibold mt-0.5">
                        {formatLocalPrice(slot.price)} • <span className="text-emerald-600">{slot.seatsLeft} seats left</span>
                      </div>
                    </Link>
                  ))}
                </div>

                <Link
                  to={`/tickets/booking/${show.showtimeId}?movie=${show.movieId}`}
                  className="px-4 py-2.5 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white text-xs font-bold uppercase tracking-wider text-center shrink-0 shadow-xs"
                >
                  Select Seats
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 11: OFFERS & PROMOTIONS                                       */}
      {/* ===================================================================== */}
      <section id="gomo-offers-section" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Bank &amp; Wallet Savings</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">Cinema Offers &amp; Promo Codes</h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_COUPONS.map((c) => (
            <div key={c.code} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#f76e28] text-[10px] font-black uppercase border border-orange-200">
                    PROMO OFFER
                  </span>
                  <Percent size={15} className="text-[#f76e28]" />
                </div>
                <p className="text-sm font-black text-stone-900 mt-1">{c.description}</p>
                <p className="text-[11px] text-stone-500 mt-1">Min. booking {formatLocalPrice(c.minOrder)}</p>
              </div>

              <button
                type="button"
                onClick={() => handleCopyCoupon(c.code)}
                className="mt-4 w-full py-2 px-3 rounded-xl bg-[#fff8f3] hover:bg-orange-100/70 border border-dashed border-[#f76e28] text-[#de5713] font-mono font-black text-xs flex items-center justify-between cursor-pointer transition-colors"
              >
                <span>{c.code}</span>
                {copiedCode === c.code ? <CheckCircle2 size={14} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 12: FOOD & BEVERAGES                                          */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Skip Queue Counters</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">Cinema Food &amp; Beverages</h2>
          </div>
          <span className="text-xs font-bold text-[#f76e28]">Popcorn • Combos • Drinks • Delivered to Seat</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MOCK_CONCESSIONS.map((snk) => {
            const qty = preOrderSnacks[snk.id] || 0;
            return (
              <div key={snk.id} className="bg-white rounded-2xl overflow-hidden border border-stone-200 shadow-xs hover:shadow-md transition-all flex flex-col">
                <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                  <img src={snk.image} alt={snk.name} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#f76e28] text-white text-[10px] font-black uppercase">
                    {snk.tag}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#f76e28]">{snk.category}</span>
                    <h3 className="font-bold text-stone-900 text-sm mt-0.5">{snk.name}</h3>
                    <p className="text-xs text-stone-500 mt-1 line-clamp-2">{snk.desc}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-black text-stone-900">{formatLocalPrice(snk.price)}</span>
                      <span className="text-[11px] text-stone-400 line-through ml-1.5">{formatLocalPrice(snk.mrp)}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleSnackOrder(snk)}
                      className="px-3.5 py-1.5 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white text-xs font-bold transition-colors cursor-pointer"
                    >
                      {qty > 0 ? `Added (${qty})` : 'Pre-order'}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 13 & 14: WHY BOOK WITH GOMO + MY BOOKINGS REMINDER            */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
          <h2 className="text-lg sm:text-xl font-black text-stone-900 mb-4">Why Book Movie Tickets With GoMo?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {[
              { title: 'Instant Digital M-Tickets', desc: 'Scan QR pass straight at theatre gates with zero paper printouts.', icon: TicketIcon },
              { title: 'Verified Multiple Cinemas', desc: 'Compare IMAX, 4DX, Dolby Atmos & Recliner lounges in real time.', icon: Building2 },
              { title: 'Easy Cancellation & Refunds', desc: 'Cancel up to 4 hours before showtime for instant wallet credit.', icon: RotateCcw },
              { title: '256-bit Secure Payments', desc: 'Protected UPI, cards, netbanking & GoMo Deals zero-fee checkout.', icon: ShieldCheck }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="p-4 rounded-2xl bg-[#fdfaf6] border border-stone-200/80 flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#f76e28] text-white flex items-center justify-center shrink-0">
                    <Icon size={17} />
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-black text-stone-900">{item.title}</h3>
                    <p className="text-[11px] text-stone-600 mt-0.5 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-br from-[#fff5ec] to-[#fff8f3] rounded-3xl p-6 border border-orange-200 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-[10px] font-black uppercase tracking-widest bg-[#f76e28] text-white px-2.5 py-1 rounded-full">
                Upcoming Booking Reminder
              </span>
              <Calendar size={16} className="text-[#f76e28]" />
            </div>

            {savedBookings.length > 0 ? (
              <div className="bg-white rounded-2xl p-4 border border-orange-200/80 shadow-xs flex items-center gap-4">
                <img
                  src={savedBookings[0].poster || '/images/action_poster_1780401266913.png'}
                  alt={savedBookings[0].title}
                  className="w-16 h-22 rounded-xl object-cover shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h3 className="font-black text-stone-900 text-sm sm:text-base truncate">{savedBookings[0].title}</h3>
                  <p className="text-xs text-stone-600 truncate mt-0.5">{savedBookings[0].theatre}</p>
                  <p className="text-xs font-bold text-[#f76e28] mt-1.5">
                    {savedBookings[0].booking_date} • {savedBookings[0].booking_time}
                  </p>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Seats: <strong className="text-stone-800">{Array.isArray(savedBookings[0].seats) ? savedBookings[0].seats.join(', ') : savedBookings[0].seats}</strong>
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-xs text-stone-600">No upcoming shows yet. Pick any movie above to reserve your digital seat!</p>
            )}
          </div>

          <Link
            to="/tickets/my-tickets"
            className="mt-4 w-full py-2.5 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs uppercase tracking-wider text-center shadow-sm flex items-center justify-center gap-1.5"
          >
            <TicketIcon size={14} /> View Ticket &amp; QR Pass
          </Link>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* SECTION 15: APP PROMOTION                                             */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-gradient-to-r from-[#f76e28] via-[#ea580c] to-[#de5713] rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2.5 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 text-[10px] font-black uppercase tracking-widest text-white">
              <Smartphone size={13} /> GoMo Deals Mobile App
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Book Cinema Tickets &amp; Order Snacks in Seconds
            </h2>
            <p className="text-xs sm:text-sm text-orange-100 leading-relaxed">
              Get instant FDFS premiere alerts, digital QR passes synced offline, and flat ₹150 cashback on your first app booking.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <span className="px-4 py-2.5 rounded-xl bg-white text-[#de5713] font-black text-xs shadow-sm cursor-pointer">
                Android • Google Play
              </span>
              <span className="px-4 py-2.5 rounded-xl bg-stone-900 text-white font-black text-xs shadow-sm cursor-pointer">
                iOS • App Store
              </span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 text-center text-stone-900 shadow-lg shrink-0">
            <div className="w-24 h-24 mx-auto bg-orange-50 rounded-xl border border-orange-200 flex items-center justify-center text-[#f76e28]">
              <QrCode size={72} strokeWidth={1.5} />
            </div>
            <span className="block text-[10px] font-black uppercase tracking-wider text-stone-700 mt-2">
              Scan to Download
            </span>
          </div>
        </div>
      </section>

    </div>
  );
}
