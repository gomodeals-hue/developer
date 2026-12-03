import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useOutletContext } from 'react-router-dom';
import {
  Clapperboard, Bus, Train, Plane,
  Search, MapPin, Calendar, ChevronLeft, ChevronRight,
  Star, Heart, Percent, Copy, CheckCircle2, ShieldCheck,
  Ticket, RotateCcw, ArrowRight, Smartphone, QrCode
} from 'lucide-react';
import {
  MOCK_MOVIES,
  MOCK_EVENTS,
  MOCK_COUPONS,
  MOCK_CITIES,
  toggleTicketWishlist,
  isTicketWishlisted,
  fetchMoviesWithTrailers,
  fetchImdbPopularMovies
} from '../../data/mockTicketData';
import { useCurrency } from '../../context/CurrencyContext';
import { useToast } from '../../context/ToastContext';

export default function TicketsHome() {
  const navigate = useNavigate();
  const context = useOutletContext() || {};
  const selectedCity = context.selectedCity || 'Coimbatore';
  const { formatLocalPrice } = useCurrency();
  const { showToast } = useToast();

  const [movies, setMovies] = useState(MOCK_MOVIES);
  const [bookingTab, setBookingTab] = useState('movies');
  const [searchCity, setSearchCity] = useState(selectedCity);
  const [selectedMovieId, setSelectedMovieId] = useState('all');
  const [travelFrom, setTravelFrom] = useState('Coimbatore');
  const [travelTo, setTravelTo] = useState('Chennai');
  const [travelDate, setTravelDate] = useState(() => new Date().toISOString().split('T')[0]);

  const [wishlistTick, setWishlistTick] = useState(0);
  const [copiedCode, setCopiedCode] = useState(null);
  const [bannerIdx, setBannerIdx] = useState(0);

  const bannerRef = useRef(null);
  const moviesCarouselRef = useRef(null);
  const eventsCarouselRef = useRef(null);

  useEffect(() => {
    let active = true;
    Promise.all([fetchMoviesWithTrailers(4), fetchImdbPopularMovies()]).then(
      ([tmdbList, imdbList]) => {
        if (!active) return;
        const seen = new Set(tmdbList.map((m) => m.title.toLowerCase().trim()));
        const extra = imdbList.filter((m) => !seen.has(m.title.toLowerCase().trim()));
        const combined = [...tmdbList, ...extra];
        if (combined.length > 0) {
          setMovies(combined);
        }
      }
    );
    return () => { active = false; };
  }, []);

  const heroBanners = movies.slice(0, 4).map((movie) => ({
    id: movie.id,
    tag: `${movie.language} • ${(movie.formats || ['2D']).slice(0, 2).join(' / ')}`,
    title: movie.title,
    subtitle: movie.description,
    cta: 'Book Tickets',
    link: `/tickets/movie/${movie.id}`,
    image: movie.backdrop || movie.poster,
    trailer_url: movie.trailer_url || '',
    rating: movie.rating,
    bookedCount: movie.bookedCount
  }));

  useEffect(() => {
    if (heroBanners.length === 0) return;
    const timer = setInterval(() => {
      setBannerIdx((prev) => (prev + 1) % heroBanners.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [heroBanners.length]);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    const child = el.children[bannerIdx];
    if (child) {
      el.scrollTo({
        left: child.offsetLeft - (el.clientWidth - child.clientWidth) / 2,
        behavior: 'smooth'
      });
    }
  }, [bannerIdx]);

  const scrollTrack = (ref, dir) => {
    ref.current?.scrollBy({ left: dir * 520, behavior: 'smooth' });
  };

  const handleWidgetSearch = (e) => {
    e.preventDefault();
    if (bookingTab === 'movies') {
      if (selectedMovieId !== 'all') {
        navigate(`/tickets/movie/${selectedMovieId}`);
      } else {
        navigate(`/tickets/movies?city=${encodeURIComponent(searchCity)}&date=${encodeURIComponent(travelDate)}`);
      }
      return;
    }
    const routeMap = {
      bus: '/tickets/buses',
      trains: '/tickets/trains',
      flights: '/tickets/flights'
    };
    navigate(`${routeMap[bookingTab]}?from=${encodeURIComponent(travelFrom)}&to=${encodeURIComponent(travelTo)}&date=${encodeURIComponent(travelDate)}`);
  };

  const handleWishlist = (e, item) => {
    e.preventDefault();
    e.stopPropagation();
    const added = toggleTicketWishlist(item);
    setWishlistTick((prev) => prev + 1);
    showToast(added ? `Saved "${item.title}" to wishlist` : `Removed from wishlist`, 'info');
  };

  const handleCopyPromo = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Promo code ${code} copied!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const recommendedMovies = movies.slice(0, 10);

  return (
    <div className="bg-white min-h-screen text-[#252525] font-sans pb-20">
      {/* =================================================================== */}
      {/* 1. BOOKMYSHOW-STYLE PEEK-SIDE HERO BANNER CAROUSEL                  */}
      {/* =================================================================== */}
      <section className="relative w-full bg-stone-950 pt-36 sm:pt-32 pb-4 border-b border-[#EEEEEE] overflow-hidden">
        {heroBanners[bannerIdx]?.image && (
          <img
            src={heroBanners[bannerIdx].image}
            alt=""
            className="absolute inset-0 w-full h-full object-cover opacity-45 blur-xl scale-110 pointer-events-none"
          />
        )}
        <div className="relative max-w-[1920px] mx-auto">
          <div
            ref={bannerRef}
            className="flex items-center gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory no-scrollbar px-3.5 sm:px-8"
          >
            {heroBanners.map((banner, idx) => (
              <Link
                key={banner.id}
                to={banner.link}
                className="relative w-[88vw] sm:w-[76vw] lg:w-[72vw] max-w-[1160px] h-[240px] sm:h-[360px] lg:h-[440px] xl:h-[500px] shrink-0 snap-center rounded-xl sm:rounded-2xl overflow-hidden bg-stone-900 group shadow-sm"
              >
                <img
                  src={banner.image}
                  alt={banner.title}
                  className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-103 transition-transform duration-700"
                />
                {banner.trailer_url && idx === bannerIdx && (
                  <iframe
                    src={`https://www.youtube.com/embed/${banner.trailer_url}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&showinfo=0&iv_load_policy=3&disablekb=1&fs=0`}
                    title={`${banner.title} Trailer`}
                    allow="autoplay; encrypted-media"
                    style={{ width: 'max(100%, 900px)', aspectRatio: '16 / 9', minHeight: '100%' }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 scale-110 pointer-events-none"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/50 to-transparent z-10 pointer-events-none" />

                <div className="absolute inset-0 z-20 p-5 sm:p-8 lg:p-10 flex flex-col justify-between text-white max-w-xl pointer-events-none">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-block w-fit px-2.5 py-0.5 rounded bg-[#f76e28] text-white text-[10px] font-bold uppercase tracking-wider">
                      {banner.tag}
                    </span>
                    {banner.rating && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-black/55 backdrop-blur-sm text-white text-[10px] font-bold">
                        <Star size={10} className="fill-[#f76e28] text-[#f76e28]" />
                        {banner.rating}/10
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="text-base sm:text-2xl lg:text-3xl font-extrabold leading-tight tracking-tight">
                      {banner.title}
                    </h2>
                    <p className="text-[11px] sm:text-xs text-stone-200 mt-1.5 line-clamp-2 max-w-md">
                      {banner.subtitle}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-white text-[#252525] group-hover:bg-[#f76e28] group-hover:text-white text-xs font-bold transition-colors">
                      <span>{banner.cta}</span>
                      <ArrowRight size={13} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Pagination Dots */}
          <div className="flex items-center justify-center gap-1.5 mt-3">
            {heroBanners.map((b, i) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBannerIdx(i)}
                aria-label={`Banner ${i + 1}`}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  bannerIdx === i ? 'w-5 bg-[#f76e28]' : 'w-1.5 bg-stone-300'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. RECOMMENDED MOVIES (5-COLUMN POSTER ROW — BOOKMYSHOW STYLE)      */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-7 sm:pt-9">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
            Recommended Movies
          </h2>
          <Link
            to="/tickets/movies"
            className="text-xs font-semibold text-[#f76e28] hover:text-[#de5713] inline-flex items-center gap-0.5 shrink-0"
          >
            <span>See All</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="relative group/row">
          <div
            ref={moviesCarouselRef}
            className="flex gap-3.5 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar"
          >
            {recommendedMovies.map((movie, idx) => {
              const wished = isTicketWishlisted(movie.id);
              const genreText = Array.isArray(movie.genre)
                ? movie.genre.join('/')
                : (movie.genre || `${movie.language} • ${movie.duration}`);

              return (
                <div
                  key={movie.id}
                  className="w-[155px] sm:w-[195px] md:w-[220px] lg:w-[calc((100%-80px)/5)] shrink-0 snap-start flex flex-col group"
                >
                  <Link
                    to={`/tickets/movie/${movie.id}`}
                    className="relative aspect-[2/3] w-full rounded-xl overflow-hidden bg-stone-100 block"
                  >
                    <img
                      src={movie.poster}
                      alt={movie.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />

                    {/* Top-Right Promoted Tag (First item) */}
                    {idx === 0 && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded bg-[#f76e28] text-white text-[9px] font-bold uppercase tracking-wider">
                        Promoted
                      </span>
                    )}

                    {/* Top-Left Wishlist Heart */}
                    <button
                      type="button"
                      onClick={(e) => handleWishlist(e, movie)}
                      className="absolute top-2 left-2 w-7 h-7 rounded-full bg-white/90 text-[#252525] hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                      title="Save to wishlist"
                    >
                      <Heart size={13} className={wished ? 'fill-[#f76e28] text-[#f76e28]' : ''} />
                    </button>

                    {/* Dark Bottom Rating Strip (BookMyShow Style) */}
                    <div className="absolute bottom-0 inset-x-0 bg-stone-950/90 text-white px-2.5 py-1.5 flex items-center justify-between text-[11px] font-semibold">
                      <span className="flex items-center gap-1">
                        <Star size={11} className="fill-[#f76e28] text-[#f76e28]" />
                        <span>{movie.rating}/10</span>
                      </span>
                      <span className="text-[10px] text-stone-300 font-medium">
                        {movie.certificate || 'UA'}
                      </span>
                    </div>
                  </Link>

                  <Link to={`/tickets/movie/${movie.id}`} className="mt-2.5 block">
                    <h3 className="font-bold text-sm sm:text-[15px] text-[#252525] line-clamp-1 group-hover:text-[#f76e28] transition-colors">
                      {movie.title}
                    </h3>
                    <p className="text-xs text-[#858585] line-clamp-1 mt-0.5">
                      {genreText}
                    </p>
                  </Link>
                </div>
              );
            })}
          </div>

          {/* Right-Edge Circular Scroll Button */}
          <button
            type="button"
            onClick={() => scrollTrack(moviesCarouselRef, 1)}
            aria-label="Scroll Recommended Movies"
            className="hidden lg:flex absolute -right-3 top-[38%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-stone-700/85 hover:bg-[#f76e28] text-white items-center justify-center shadow-md cursor-pointer transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 3. WHAT'S HAPPENING + CATEGORY SHORTCUTS + QUICK BOOKING FINDER     */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-10">
        <div className="bg-[#fdfaf6] rounded-2xl border border-[#EEEEEE] p-4 sm:p-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
            <div>
              <h1 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
                What&apos;s happening around you?
              </h1>
              <p className="text-xs sm:text-sm text-[#858585] mt-0.5">
                Discover movies, events, experiences and places to explore in {selectedCity}.
              </p>
            </div>
            <Link
              to="/tickets/my-tickets"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#fff8f3] border border-[#EEEEEE] hover:border-[#f76e28]/40 text-[#f76e28] text-xs font-semibold transition-colors self-start md:self-auto"
            >
              <Ticket size={14} />
              <span>My Bookings &amp; QR Passes</span>
            </Link>
          </div>

          {/* 4 Visual Category Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-5">
            {[
              {
                title: 'Movies',
                desc: 'IMAX, 4DX & latest releases',
                image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500&auto=format&fit=crop&q=80',
                path: '/tickets/movies'
              },
              {
                title: 'Events',
                desc: 'Festivals, sports & live shows',
                image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=500&auto=format&fit=crop&q=80',
                path: '/tickets/events'
              },
              {
                title: 'Experiences',
                desc: 'Concerts, comedy & nightlife',
                image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=500&auto=format&fit=crop&q=80',
                path: '/tickets/concerts'
              },
              {
                title: 'Travel',
                desc: 'Flights, IRCTC trains & buses',
                image: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=500&auto=format&fit=crop&q=80',
                path: '/tickets/flights'
              }
            ].map((cat) => (
              <Link
                key={cat.title}
                to={cat.path}
                className="group relative rounded-xl overflow-hidden h-[96px] sm:h-[115px] bg-stone-900 border border-[#EEEEEE]"
              >
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 z-10 flex items-end justify-between gap-2 text-white">
                  <div>
                    <span className="text-xs sm:text-sm font-bold block leading-tight">{cat.title}</span>
                    <span className="text-[10px] text-stone-200 line-clamp-1">{cat.desc}</span>
                  </div>
                  <ArrowRight size={13} className="text-[#f76e28] shrink-0" />
                </div>
              </Link>
            ))}
          </div>

          {/* Unified Quick Booking Widget */}
          <form
            onSubmit={handleWidgetSearch}
            className="bg-white rounded-xl p-3.5 sm:p-4 border border-[#EEEEEE] text-[#252525]"
          >
            <div className="flex items-center gap-1.5 flex-wrap pb-3 mb-3 border-b border-[#EEEEEE]">
              {[
                { id: 'movies', label: 'Movies', Icon: Clapperboard },
                { id: 'bus', label: 'Bus', Icon: Bus },
                { id: 'trains', label: 'Trains', Icon: Train },
                { id: 'flights', label: 'Flights', Icon: Plane }
              ].map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBookingTab(id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer ${
                    bookingTab === id
                      ? 'bg-[#f76e28] text-white'
                      : 'bg-[#FAFAFA] text-[#252525] hover:text-[#f76e28] border border-[#EEEEEE]'
                  }`}
                >
                  <Icon size={13} />
                  <span>{label}</span>
                </button>
              ))}
            </div>

            {bookingTab === 'movies' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end">
                <div className="lg:col-span-3 bg-[#FAFAFA] border border-[#EEEEEE] rounded-xl p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-[#858585] flex items-center gap-1 mb-0.5">
                    <MapPin size={10} className="text-[#f76e28]" /> City
                  </label>
                  <select
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#252525] outline-none cursor-pointer"
                  >
                    {MOCK_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-4 bg-[#FAFAFA] border border-[#EEEEEE] rounded-xl p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-[#858585] flex items-center gap-1 mb-0.5">
                    <Clapperboard size={10} className="text-[#f76e28]" /> Movie
                  </label>
                  <select
                    value={selectedMovieId}
                    onChange={(e) => setSelectedMovieId(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#252525] outline-none cursor-pointer"
                  >
                    <option value="all">All Now Showing in {searchCity}</option>
                    {movies.map((m) => (
                      <option key={m.id} value={m.id}>{m.title} ({m.language})</option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3 bg-[#FAFAFA] border border-[#EEEEEE] rounded-xl p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-[#858585] flex items-center gap-1 mb-0.5">
                    <Calendar size={10} className="text-[#f76e28]" /> Show Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#252525] outline-none cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-[50px] rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Search size={14} />
                    <span>Find Shows</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end">
                <div className="lg:col-span-3 bg-[#FAFAFA] border border-[#EEEEEE] rounded-xl p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-[#858585] flex items-center gap-1 mb-0.5">
                    <MapPin size={10} className="text-[#f76e28]" /> From
                  </label>
                  <input
                    type="text"
                    value={travelFrom}
                    onChange={(e) => setTravelFrom(e.target.value)}
                    placeholder="Origin city"
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#252525] outline-none"
                  />
                </div>

                <div className="lg:col-span-4 bg-[#FAFAFA] border border-[#EEEEEE] rounded-xl p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-[#858585] flex items-center gap-1 mb-0.5">
                    <MapPin size={10} className="text-[#f76e28]" /> To
                  </label>
                  <input
                    type="text"
                    value={travelTo}
                    onChange={(e) => setTravelTo(e.target.value)}
                    placeholder="Destination city"
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#252525] outline-none"
                  />
                </div>

                <div className="lg:col-span-3 bg-[#FAFAFA] border border-[#EEEEEE] rounded-xl p-2.5">
                  <label className="text-[10px] font-semibold uppercase tracking-wider text-[#858585] flex items-center gap-1 mb-0.5">
                    <Calendar size={10} className="text-[#f76e28]" /> Departure Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#252525] outline-none cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-[50px] rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-semibold text-xs flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Search size={14} />
                    <span>Search {bookingTab === 'bus' ? 'Buses' : bookingTab === 'trains' ? 'Trains' : 'Flights'}</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 4. LIVE EVENTS & EXPERIENCES (BOOKMYSHOW-STYLE POSTER ROW)          */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">
            Live Events &amp; Experiences
          </h2>
          <Link
            to="/tickets/events"
            className="text-xs font-semibold text-[#f76e28] hover:text-[#de5713] inline-flex items-center gap-0.5 shrink-0"
          >
            <span>See All</span>
            <ChevronRight size={14} />
          </Link>
        </div>

        <div className="relative">
          <div
            ref={eventsCarouselRef}
            className="flex gap-3.5 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar"
          >
            {MOCK_EVENTS.slice(0, 6).map((evt) => (
              <Link
                key={evt.id}
                to={`/tickets/event/${evt.id}`}
                className="w-[175px] sm:w-[215px] md:w-[235px] lg:w-[calc((100%-80px)/5)] shrink-0 snap-start flex flex-col group"
              >
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-stone-100">
                  <img
                    src={evt.cover_image}
                    alt={evt.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-[#f76e28] text-white text-[9.5px] font-bold uppercase">
                    {evt.category}
                  </span>
                  <div className="absolute bottom-0 inset-x-0 bg-stone-950/90 text-white px-2.5 py-1.5 flex items-center justify-between text-[11px] font-semibold">
                    <span className="truncate">{evt.date}</span>
                    <span className="text-orange-300 shrink-0 ml-2">{formatLocalPrice(evt.price)}</span>
                  </div>
                </div>

                <div className="mt-2.5">
                  <h3 className="font-bold text-sm text-[#252525] line-clamp-1 group-hover:text-[#f76e28] transition-colors">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-[#858585] line-clamp-1 mt-0.5">
                    {evt.venue} • {evt.city}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack(eventsCarouselRef, 1)}
            aria-label="Scroll Events Right"
            className="hidden lg:flex absolute -right-3 top-[38%] -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-stone-700/85 hover:bg-[#f76e28] text-white items-center justify-center shadow-md cursor-pointer transition-colors"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. OFFERS & PROMO CODES + WHY BOOK WITH GOMO                        */}
      {/* =================================================================== */}
      <section id="gomo-offers-section" className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-10">
        <div className="mb-4">
          <h2 className="text-lg sm:text-2xl font-bold text-[#252525] tracking-tight">Offers &amp; Promo Codes</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {MOCK_COUPONS.map((c) => (
            <div key={c.code} className="bg-[#fdfaf6] rounded-2xl p-4 border border-[#EEEEEE] flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-white text-[#f76e28] text-[10px] font-bold uppercase border border-[#f76e28]/25">
                    Offer
                  </span>
                  <Percent size={14} className="text-[#f76e28]" />
                </div>
                <p className="text-sm font-bold text-[#252525]">{c.description}</p>
                <p className="text-[11px] text-[#858585] mt-1">Min. order {formatLocalPrice(c.minOrder)}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyPromo(c.code)}
                className="mt-3.5 w-full py-2 px-3 rounded-xl bg-white hover:bg-[#fff8f3] border border-dashed border-[#f76e28] text-[#de5713] font-mono font-bold text-xs flex items-center justify-between cursor-pointer"
              >
                <span>{c.code}</span>
                {copiedCode === c.code ? <CheckCircle2 size={14} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-3.5 sm:px-6 lg:px-8 pt-10 grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-[#fdfaf6] rounded-2xl p-5 sm:p-6 border border-[#EEEEEE]">
          <h2 className="text-base sm:text-lg font-bold text-[#252525] mb-4">Why Book With GoMo Tickets &amp; Experiences?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {[
              { title: 'Instant QR Passes', desc: 'Direct entry at cinema gates, bus terminals & airports.', Icon: Ticket },
              { title: 'Zero Hidden Fees', desc: 'Full fare, taxes & baggage shown upfront before checkout.', Icon: ShieldCheck },
              { title: 'Instant Refunds', desc: 'Simple 1-click cancellation with transparent refund estimates.', Icon: RotateCcw }
            ].map(({ title, desc, Icon }) => (
              <div key={title} className="p-4 rounded-xl bg-white border border-[#EEEEEE]">
                <div className="w-8 h-8 rounded-lg bg-[#fff8f3] text-[#f76e28] flex items-center justify-center mb-2.5">
                  <Icon size={16} />
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-[#252525]">{title}</h3>
                <p className="text-[11px] text-[#858585] mt-1 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-r from-[#f76e28] to-[#de5713] rounded-2xl p-6 text-white flex items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-bold uppercase tracking-wider">
              <Smartphone size={12} /> GoMo App
            </span>
            <h3 className="text-lg font-bold leading-snug">Offline QR Passes &amp; Live Gate Alerts</h3>
            <p className="text-xs text-orange-50">Manage all movie, bus, rail &amp; flight trips on the go.</p>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center text-[#252525] shrink-0">
            <QrCode size={54} className="text-[#f76e28]" />
            <span className="block text-[9px] font-bold uppercase mt-1">Get App</span>
          </div>
        </div>
      </section>
    </div>
  );
}
