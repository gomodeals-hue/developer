import React, { useState, useRef } from 'react';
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
  isTicketWishlisted
} from '../../data/mockTicketData';
import { useCurrency } from '../../context/CurrencyContext';
import { useToast } from '../../context/ToastContext';
import DistrictStyleMovieHero from '../../components/Tickets/DistrictStyleMovieHero';

export default function TicketsHome() {
  const navigate = useNavigate();
  const context = useOutletContext() || {};
  const selectedCity = context.selectedCity || 'Coimbatore';
  const { formatLocalPrice } = useCurrency();
  const { showToast } = useToast();

  const [bookingTab, setBookingTab] = useState('movies');
  const [searchCity, setSearchCity] = useState(selectedCity);
  const [selectedMovieId, setSelectedMovieId] = useState('all');
  const [travelFrom, setTravelFrom] = useState('Coimbatore');
  const [travelTo, setTravelTo] = useState('Chennai');
  const [travelDate, setTravelDate] = useState(() => new Date().toISOString().split('T')[0]);

  const [wishlistTick, setWishlistTick] = useState(0);
  const [copiedCode, setCopiedCode] = useState(null);

  const moviesCarouselRef = useRef(null);
  const eventsCarouselRef = useRef(null);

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
    setWishlistTick(prev => prev + 1);
    showToast(added ? `Saved "${item.title}" to wishlist` : `Removed from wishlist`, 'info');
  };

  const handleCopyPromo = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Promo code ${code} copied!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const popularMovies = MOCK_MOVIES.filter(m => m.is_popular || m.rating >= 8.4);

  return (
    <div className="bg-[#fdfaf6] min-h-screen text-stone-900 font-sans pb-20">
      {/* =================================================================== */}
      {/* LAYER 1: DISTRICT-STYLE SPOTLIGHT CAROUSEL + UNIFIED BOOKING WIDGET */}
      {/* =================================================================== */}
      <DistrictStyleMovieHero selectedCity={selectedCity} movies={MOCK_MOVIES} />

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div>
          {/* UNIFIED BOOKING WIDGET DIRECTLY UNDER SPOTLIGHT HERO */}
          <form
            onSubmit={handleWidgetSearch}
            className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-orange-200/80 text-stone-900"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 mb-4 border-b border-stone-100">
              <div className="flex items-center gap-1.5 flex-wrap">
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
                    className={`px-4 py-2 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer ${
                      bookingTab === id
                        ? 'bg-[#f76e28] text-white shadow-sm'
                        : 'bg-[#fdfaf6] text-stone-700 hover:text-[#f76e28] border border-stone-200'
                    }`}
                  >
                    <Icon size={14} />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
              <div className="flex items-center gap-3">
                <span className="text-[11px] font-bold text-stone-500 hidden sm:inline">
                  Quick Ticket &amp; Travel Finder
                </span>
                <Link
                  to="/tickets/my-tickets"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-orange-50 hover:bg-orange-100 border border-orange-200 text-[#f76e28] text-xs font-bold transition-colors"
                >
                  <Ticket size={13} />
                  <span>My Trips &amp; QR Passes</span>
                </Link>
              </div>
            </div>

            {bookingTab === 'movies' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                <div className="lg:col-span-3 bg-[#fdfaf6] border border-stone-200 rounded-xl p-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                    <MapPin size={11} className="text-[#f76e28]" /> City
                  </label>
                  <select
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
                  >
                    {MOCK_CITIES.map(c => (
                      <option key={c.name} value={c.name}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-4 bg-[#fdfaf6] border border-stone-200 rounded-xl p-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                    <Clapperboard size={11} className="text-[#f76e28]" /> Movie
                  </label>
                  <select
                    value={selectedMovieId}
                    onChange={(e) => setSelectedMovieId(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
                  >
                    <option value="all">All Now Showing in {searchCity}</option>
                    {MOCK_MOVIES.map(m => (
                      <option key={m.id} value={m.id}>{m.title} ({m.language})</option>
                    ))}
                  </select>
                </div>

                <div className="lg:col-span-3 bg-[#fdfaf6] border border-stone-200 rounded-xl p-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                    <Calendar size={11} className="text-[#f76e28]" /> Show Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-[56px] rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Search size={15} />
                    <span>Find Shows</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-end">
                <div className="lg:col-span-3 bg-[#fdfaf6] border border-stone-200 rounded-xl p-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                    <MapPin size={11} className="text-[#f76e28]" /> From
                  </label>
                  <input
                    type="text"
                    value={travelFrom}
                    onChange={(e) => setTravelFrom(e.target.value)}
                    placeholder="Origin city"
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none"
                  />
                </div>

                <div className="lg:col-span-4 bg-[#fdfaf6] border border-stone-200 rounded-xl p-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                    <MapPin size={11} className="text-[#f76e28]" /> To
                  </label>
                  <input
                    type="text"
                    value={travelTo}
                    onChange={(e) => setTravelTo(e.target.value)}
                    placeholder="Destination city"
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none"
                  />
                </div>

                <div className="lg:col-span-3 bg-[#fdfaf6] border border-stone-200 rounded-xl p-3">
                  <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 flex items-center gap-1 mb-1">
                    <Calendar size={11} className="text-[#f76e28]" /> Departure Date
                  </label>
                  <input
                    type="date"
                    value={travelDate}
                    min={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setTravelDate(e.target.value)}
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-stone-900 outline-none cursor-pointer"
                  />
                </div>

                <div className="lg:col-span-2">
                  <button
                    type="submit"
                    className="w-full h-[56px] rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                  >
                    <Search size={15} />
                    <span>Search {bookingTab === 'bus' ? 'Buses' : bookingTab === 'trains' ? 'Trains' : 'Flights'}</span>
                  </button>
                </div>
              </div>
            )}
          </form>
        </div>
      </section>

      {/* =================================================================== */}
      {/* LAYER 2: DISCOVERY — NOW SHOWING MOVIES HORIZONTAL CAROUSEL         */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Now Showing in {selectedCity}</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              Popular &amp; Now Showing Movies
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <Link to="/tickets/movies" className="text-xs font-bold text-[#f76e28] hover:underline flex items-center gap-1">
              <span>All Movies &amp; Cinemas</span>
              <ArrowRight size={13} />
            </Link>
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack(moviesCarouselRef, -1)}
                className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Scroll Movies Left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(moviesCarouselRef, 1)}
                className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Scroll Movies Right"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={moviesCarouselRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar"
        >
          {popularMovies.map((movie) => {
            const wished = isTicketWishlisted(movie.id);
            return (
              <div
                key={movie.id}
                className="w-[205px] sm:w-[245px] md:w-[275px] shrink-0 snap-start bg-white rounded-2xl overflow-hidden border border-stone-200/90 hover:border-[#f76e28]/60 shadow-xs hover:shadow-xl transition-all flex flex-col group"
              >
                <Link to={`/tickets/movie/${movie.id}`} className="relative aspect-[2/3] w-full overflow-hidden bg-stone-100 block">
                  <img
                    src={movie.poster}
                    alt={movie.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    onClick={(e) => handleWishlist(e, movie)}
                    className="absolute top-2.5 left-2.5 w-8 h-8 rounded-full bg-white/90 text-stone-800 hover:text-rose-500 flex items-center justify-center shadow-md cursor-pointer"
                    title="Wishlist"
                  >
                    <Heart size={14} className={wished ? 'fill-rose-500 text-rose-500' : ''} />
                  </button>
                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-stone-900/90 via-stone-900/50 to-transparent p-3 pt-7 flex items-center justify-between text-white">
                    <span className="flex items-center gap-1 text-xs font-bold">
                      <Star size={12} className="fill-amber-300 text-amber-300" /> {movie.rating}/10
                    </span>
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/20">{movie.certificate}</span>
                  </div>
                </Link>

                <div className="p-3.5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-stone-900 text-sm truncate group-hover:text-[#f76e28]">{movie.title}</h3>
                    <p className="text-[11px] text-stone-500 truncate mt-0.5">{movie.language} • {movie.duration}</p>
                  </div>
                  <Link
                    to={`/tickets/movie/${movie.id}`}
                    className="mt-3 w-full py-2 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs uppercase tracking-wider text-center transition-colors"
                  >
                    Book Tickets
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* =================================================================== */}
      {/* CONCERTS & STAND-UP COMEDY CAROUSEL                                 */}
      {/* =================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Live Experiences</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
              Concerts &amp; Stand-up Comedy
            </h2>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/tickets/events" className="text-xs font-bold text-[#f76e28] hover:underline flex items-center gap-1">
              <span>All Events</span>
              <ArrowRight size={13} />
            </Link>
            <div className="hidden sm:flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollTrack(eventsCarouselRef, -1)}
                className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Scroll Events Left"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack(eventsCarouselRef, 1)}
                className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] flex items-center justify-center shadow-xs cursor-pointer"
                aria-label="Scroll Events Right"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <div
          ref={eventsCarouselRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar"
        >
          {MOCK_EVENTS.slice(0, 6).map((evt) => (
            <Link
              key={evt.id}
              to={`/tickets/event/${evt.id}`}
              className="w-[260px] sm:w-[290px] shrink-0 snap-start bg-white rounded-2xl overflow-hidden border border-stone-200 hover:border-[#f76e28] shadow-xs hover:shadow-lg transition-all flex flex-col group"
            >
              <div className="relative aspect-[16/10] bg-stone-100 overflow-hidden">
                <img src={evt.cover_image} alt={evt.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#f76e28] text-white text-[10px] font-black uppercase">
                  {evt.category}
                </span>
              </div>
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-black text-stone-900 text-sm truncate group-hover:text-[#f76e28]">{evt.title}</h3>
                  <p className="text-xs text-stone-500 truncate mt-0.5">{evt.venue} • {evt.city}</p>
                </div>
                <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between text-xs">
                  <span className="font-black text-[#f76e28]">From {formatLocalPrice(evt.price)}</span>
                  <span className="font-bold text-stone-600">{evt.date}</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* LAYER 3: OFFERS & TRUST — PROMO CODES + WHY GOMO + APP              */}
      {/* =================================================================== */}
      <section id="gomo-offers-section" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="mb-5">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Verified Deals</span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">Offers &amp; Promo Codes</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_COUPONS.map((c) => (
            <div key={c.code} className="bg-white rounded-2xl p-5 border border-stone-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#f76e28] text-[10px] font-black uppercase border border-orange-200">
                    OFFER
                  </span>
                  <Percent size={15} className="text-[#f76e28]" />
                </div>
                <p className="text-sm font-black text-stone-900">{c.description}</p>
                <p className="text-[11px] text-stone-500 mt-1">Min. order {formatLocalPrice(c.minOrder)}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyPromo(c.code)}
                className="mt-4 w-full py-2 px-3 rounded-xl bg-[#fff8f3] hover:bg-orange-100/70 border border-dashed border-[#f76e28] text-[#de5713] font-mono font-black text-xs flex items-center justify-between cursor-pointer"
              >
                <span>{c.code}</span>
                {copiedCode === c.code ? <CheckCircle2 size={14} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
          <h2 className="text-lg sm:text-xl font-black text-stone-900 mb-4">Why Book With GoMo tickets and Travels?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { title: 'Instant QR Passes', desc: 'Direct entry at cinema gates, bus terminals & airports.', Icon: Ticket },
              { title: 'Zero Hidden Fees', desc: 'Full fare, taxes & baggage shown upfront before checkout.', Icon: ShieldCheck },
              { title: 'Instant Refunds', desc: 'Simple 1-click cancellation with transparent refund estimates.', Icon: RotateCcw }
            ].map(({ title, desc, Icon }) => (
              <div key={title} className="p-4 rounded-2xl bg-[#fdfaf6] border border-stone-200/80">
                <div className="w-9 h-9 rounded-xl bg-[#f76e28] text-white flex items-center justify-center mb-3">
                  <Icon size={17} />
                </div>
                <h3 className="text-xs sm:text-sm font-black text-stone-900">{title}</h3>
                <p className="text-[11px] text-stone-600 mt-1 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 bg-gradient-to-r from-[#f76e28] to-[#de5713] rounded-3xl p-6 text-white flex items-center justify-between gap-4 shadow-lg">
          <div className="space-y-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/20 text-[10px] font-black uppercase tracking-wider">
              <Smartphone size={12} /> GoMo App
            </span>
            <h3 className="text-lg font-black leading-snug">Offline QR Passes &amp; Live Gate Alerts</h3>
            <p className="text-xs text-orange-50">Manage all movie, bus, rail &amp; flight trips on the go.</p>
          </div>
          <div className="bg-white rounded-2xl p-3 text-center text-stone-900 shrink-0">
            <QrCode size={56} className="text-[#f76e28]" />
            <span className="block text-[9px] font-black uppercase mt-1">Get App</span>
          </div>
        </div>
      </section>
    </div>
  );
}
