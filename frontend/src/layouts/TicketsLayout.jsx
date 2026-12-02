import React, { useState, useEffect } from 'react';
import { Outlet, Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  Ticket, Search, X, LogOut, ChevronDown, ChevronRight, Clapperboard,
  Film, MapPin, Menu, Bell, Check, Percent, Sparkles,
  Train, Plane, Bus, Music, Mic, ShieldCheck, Globe, PhoneCall
} from 'lucide-react';
import { useCurrency } from '../context/CurrencyContext';
import gmdLogo from '../assets/GMD_Logo.png';

const POPULAR_CITIES = [
  { name: 'Coimbatore', state: 'Tamil Nadu', isTop: true },
  { name: 'Chennai', state: 'Tamil Nadu', isTop: true },
  { name: 'Bengaluru', state: 'Karnataka', isTop: true },
  { name: 'Mumbai', state: 'Maharashtra', isTop: true },
  { name: 'Hyderabad', state: 'Telangana', isTop: true },
  { name: 'Delhi-NCR', state: 'National Capital', isTop: true },
  { name: 'Kochi', state: 'Kerala', isTop: true },
  { name: 'Madurai', state: 'Tamil Nadu', isTop: false },
  { name: 'Tiruppur', state: 'Tamil Nadu', isTop: false },
  { name: 'Salem', state: 'Tamil Nadu', isTop: false },
];

const NOTIFICATIONS_LIST = [
  { id: 'n1', title: 'Street Fighter (2026) IMAX Bookings Open', time: '10m ago', link: '/tickets/movie/mov_street_fighter' },
  { id: 'n2', title: 'Flat 20% Off Movie Snacks with MOVIE20', time: '1h ago', link: '/tickets/movies' },
  { id: 'n3', title: 'Vande Bharat Express Seats Open for Weekend', time: '3h ago', link: '/tickets/trains' },
  { id: 'n4', title: 'Price Alert: Coimbatore → Dubai from ₹12,499', time: '5h ago', link: '/tickets/flights' },
];

export default function TicketsLayout() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMobileDrawer, setShowMobileDrawer] = useState(false);
  const [selectedCity, setSelectedCity] = useState(() => localStorage.getItem('tb_city') || 'Coimbatore');
  const [ssoUser, setSsoUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const { currency, setCurrency, EXCHANGE_RATES } = useCurrency();

  const [authMode, setAuthMode] = useState('login');
  const [authData, setAuthData] = useState({ email: '', password: '', full_name: '', otp: '', role: 'customer' });
  const [authLoading, setAuthLoading] = useState(false);

  const isTrainsRoute = location.pathname.startsWith('/tickets/trains');
  const isFlightsRoute = location.pathname.startsWith('/tickets/flights');
  const isBusesRoute = location.pathname.startsWith('/tickets/buses');
  const isConcertsRoute = location.pathname.startsWith('/tickets/concerts');
  const isComedyRoute = location.pathname.startsWith('/tickets/comedy');
  const isMoviesRoute = location.pathname.startsWith('/tickets/movies') || location.pathname.startsWith('/tickets/movie/') || location.pathname.startsWith('/tickets/booking/');
  const isEventsRoute = location.pathname.startsWith('/tickets/events') || isConcertsRoute || isComedyRoute || location.pathname.startsWith('/tickets/event/');

  useEffect(() => {
    const saved = localStorage.getItem('tb_user') || localStorage.getItem('gomo_customer_user');
    if (saved) {
      try { setSsoUser(JSON.parse(saved)); } catch { }
    }
  }, []);

  const handleSelectCity = (cityName) => {
    setSelectedCity(cityName);
    localStorage.setItem('tb_city', cityName);
    setShowCityModal(false);
  };

  const handleLogout = () => {
    setSsoUser(null);
    localStorage.removeItem('tb_user');
    localStorage.removeItem('tb_token');
    navigate('/tickets');
  };

  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthLoading(true);
    setTimeout(() => {
      const user = {
        id: `usr_${Date.now()}`,
        full_name: authData.full_name || authData.email.split('@')[0],
        email: authData.email,
        role: authData.role || 'customer'
      };
      setSsoUser(user);
      localStorage.setItem('tb_user', JSON.stringify(user));
      setShowAuthModal(false);
      setAuthLoading(false);
    }, 350);
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    const targetBase = isTrainsRoute
      ? '/tickets/trains'
      : isFlightsRoute
        ? '/tickets/flights'
        : isEventsRoute
          ? '/tickets/events'
          : '/tickets/movies';

    if (searchTerm.trim()) {
      navigate(`${targetBase}?search=${encodeURIComponent(searchTerm.trim())}`);
    } else {
      navigate(targetBase);
    }
  };

  const scrollToOffers = () => {
    const offersEl = document.getElementById('gomo-offers-section');
    if (offersEl) {
      offersEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/tickets/movies');
    }
  };

  return (
    <div className="min-h-screen bg-[#fdfaf6] text-stone-900 font-sans selection:bg-[#f76e28] selection:text-white flex flex-col">
      {/* Top Utility Bar — Warm GoMo Linen Strip */}
      <div className="bg-[#f7f2ec] text-stone-700 text-xs py-1.5 px-4 md:px-8 flex items-center justify-between border-b border-stone-200">
        <span className="text-stone-600 font-medium truncate">
          {isTrainsRoute
            ? 'IRCTC Authorized Rail Booking Partner'
            : isFlightsRoute
              ? 'Smart Flight Compare • 0% Convenience Fee'
              : `Live Ticketing & Experiences • Best Prices in ${selectedCity}`}
        </span>
        <div className="flex items-center gap-3 sm:gap-4 text-stone-600 shrink-0">
          <Link to="/flea-market" className="hover:text-[#f76e28] transition-colors flex items-center gap-1.5 font-medium">
            <span>Flea Market B2B</span>
          </Link>
        </div>
      </div>

      {/* Main GoMo Deals Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-2xs">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-18 gap-3 sm:gap-6">

            {/* GoMo Logo (redirects to store homepage '/') + GoMo tickets and Travels ('/tickets') */}
            <div className="flex items-center gap-2.5 flex-shrink-0">
              <Link to="/" className="group shrink-0" title="Go to GoMo Deals Homepage">
                <img
                  src={gmdLogo}
                  alt="GoMo Deals"
                  className="h-9 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                />
              </Link>
              <Link to="/tickets" className="flex items-center gap-1.5 leading-none whitespace-nowrap group">
                <span className="text-base sm:text-lg xl:text-xl font-black tracking-tight text-stone-900 group-hover:text-[#f76e28] transition-colors">GoMo</span>
                <span className="text-base sm:text-lg xl:text-xl font-black tracking-tight text-[#f76e28]">tickets and Travels</span>
              </Link>
            </div>

            {/* Central Search Bar */}
            <form onSubmit={handleSearchSubmit} className="hidden md:flex flex-1 max-w-xl lg:max-w-2xl relative text-stone-700">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#f76e28] pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={
                  isTrainsRoute
                    ? 'Search trains, stations, PNR or routes...'
                    : isFlightsRoute
                      ? 'Search flights, airlines, airports or destinations...'
                      : isEventsRoute
                        ? 'Search concerts, comedians, artists or venues...'
                        : 'Search movies, cinemas, genres or languages...'
                }
                className="w-full pl-11 pr-10 py-2.5 bg-[#fdfaf6] hover:bg-white focus:bg-white border border-stone-200 focus:border-[#f76e28] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#f76e28]/20 text-xs sm:text-sm font-normal placeholder-stone-400 transition-all text-stone-900"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchTerm('');
                    navigate(location.pathname);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 p-1"
                >
                  <X size={14} />
                </button>
              )}
            </form>

            {/* Right Actions */}
            <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
              {/* Location Selector */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => { setShowCityModal(!showCityModal); setShowNotifications(false); }}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg bg-[#fff8f3] hover:bg-orange-100/70 border border-orange-200 text-xs font-semibold text-stone-800 transition-colors cursor-pointer"
                  title="Change Location"
                >
                  <MapPin size={13} className="text-[#f76e28]" />
                  <span className="max-w-[80px] sm:max-w-none truncate">{selectedCity}</span>
                  <ChevronDown size={13} className="text-stone-400" />
                </button>

                {showCityModal && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-white rounded-2xl shadow-2xl border border-stone-200 p-4 z-50 animate-fadeIn">
                    <div className="flex items-center justify-between pb-3 border-b border-stone-100 mb-3">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-[#f76e28]" />
                        <span className="text-xs font-bold uppercase tracking-wider text-stone-900">Select City</span>
                      </div>
                      <button onClick={() => setShowCityModal(false)} className="text-stone-400 hover:text-stone-700 cursor-pointer">
                        <X size={15} />
                      </button>
                    </div>

                    <div className="space-y-1 max-h-60 overflow-y-auto custom-scrollbar">
                      {POPULAR_CITIES.map((c) => (
                        <button
                          key={c.name}
                          onClick={() => handleSelectCity(c.name)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${selectedCity === c.name
                              ? 'bg-orange-50 text-[#f76e28] font-bold'
                              : 'text-stone-700 hover:bg-stone-50'
                            }`}
                        >
                          <div>
                            <span className="block">{c.name}</span>
                            <span className="text-[10px] text-stone-400">{c.state}</span>
                          </div>
                          {selectedCity === c.name && <Check size={14} className="text-[#f76e28]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Offers */}
              <button
                type="button"
                onClick={scrollToOffers}
                className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-orange-50 text-xs font-semibold text-stone-700 hover:text-[#f76e28] transition-colors cursor-pointer"
              >
                <Percent size={14} className="text-[#f76e28]" />
                <span>Offers</span>
              </button>

              {/* Notifications Popover */}
              <div className="relative hidden sm:block">
                <button
                  type="button"
                  onClick={() => { setShowNotifications(!showNotifications); setShowCityModal(false); }}
                  className="relative p-2 rounded-lg hover:bg-orange-50 text-stone-600 hover:text-[#f76e28] transition-colors cursor-pointer"
                  title="Notifications"
                >
                  <Bell size={17} />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#f76e28]"></span>
                </button>

                {showNotifications && (
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-stone-200 p-4 z-50 animate-fadeIn">
                    <div className="flex items-center justify-between pb-2.5 border-b border-stone-100 mb-2.5">
                      <span className="text-xs font-black uppercase tracking-wider text-stone-900">Live Alerts</span>
                      <button onClick={() => setShowNotifications(false)} className="text-stone-400 hover:text-stone-700 cursor-pointer">
                        <X size={14} />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {NOTIFICATIONS_LIST.map((n) => (
                        <Link
                          key={n.id}
                          to={n.link}
                          onClick={() => setShowNotifications(false)}
                          className="block p-2.5 rounded-xl bg-[#fdfaf6] hover:bg-orange-50 transition-colors border border-stone-100"
                        >
                          <p className="text-xs font-bold text-stone-800">{n.title}</p>
                          <span className="text-[10px] text-[#f76e28] font-semibold">{n.time}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Currency Selector */}
              <div className="relative hidden xl:block">
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                  className="appearance-none bg-[#fdfaf6] border border-stone-200 text-stone-700 font-semibold py-1.5 pl-2.5 pr-6 rounded-lg hover:border-[#f76e28] transition-colors focus:outline-none cursor-pointer text-xs"
                >
                  {Object.keys(EXCHANGE_RATES).map(curr => (
                    <option key={curr} value={curr}>
                      {EXCHANGE_RATES[curr].symbol} {curr}
                    </option>
                  ))}
                </select>
                <ChevronDown size={12} className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
              </div>

              {/* My Bookings */}
              <Link
                to="/tickets/my-tickets"
                className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-orange-50 text-xs font-semibold text-stone-700 hover:text-[#f76e28] transition-all"
              >
                <Ticket size={14} className="text-[#f76e28]" />
                <span>My Bookings</span>
              </Link>

              {/* Sign In / Profile */}
              {ssoUser ? (
                <div className="flex items-center gap-2 bg-orange-50 px-2.5 sm:px-3 py-1.5 rounded-lg border border-orange-200">
                  <div className="w-5 h-5 rounded-full bg-[#f76e28] flex items-center justify-center text-[10px] font-black text-white">
                    {ssoUser.full_name?.charAt(0)?.toUpperCase() || 'U'}
                  </div>
                  <span className="hidden sm:inline text-xs font-bold text-stone-800 max-w-[90px] truncate">{ssoUser.full_name}</span>
                  <button
                    onClick={handleLogout}
                    className="text-stone-400 hover:text-rose-600 transition-colors p-0.5 cursor-pointer"
                    title="Sign Out"
                  >
                    <LogOut size={13} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuthModal(true)}
                  className="px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs shadow-xs transition-all cursor-pointer"
                >
                  Sign in
                </button>
              )}

              {/* Menu icon */}
              <button
                type="button"
                onClick={() => setShowMobileDrawer(true)}
                className="p-1.5 text-stone-700 hover:text-[#f76e28] hover:bg-orange-50 rounded-lg transition-colors cursor-pointer"
                title="Menu & Categories"
              >
                <Menu size={20} />
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <form onSubmit={handleSearchSubmit} className="md:hidden pb-3">
            <div className="relative text-stone-700">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#f76e28] pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search movies, trains, flights, events..."
                className="w-full pl-9 pr-4 py-2 bg-[#fdfaf6] border border-stone-200 focus:border-[#f76e28] rounded-xl text-xs focus:outline-none text-stone-900"
              />
            </div>
          </form>
        </div>
      </nav>

      {/* Slide-out Quick Menu Drawer */}
      {showMobileDrawer && (
        <div className="fixed inset-0 z-[100] flex justify-end bg-stone-900/40 backdrop-blur-xs animate-fadeIn">
          <div className="w-full max-w-xs bg-white h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-stone-100">
                <span className="text-sm font-black text-stone-900 uppercase tracking-wider">GoMo tickets and Travels</span>
                <button onClick={() => setShowMobileDrawer(false)} className="p-1.5 text-stone-400 hover:text-stone-700 cursor-pointer">
                  <X size={18} />
                </button>
              </div>

              <div className="mt-5 space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-stone-400 px-2">Booking Categories</p>
                {[
                  { label: 'Movies & Cinemas', path: '/tickets/movies', icon: Film, badge: 'NOW SHOWING' },
                  { label: 'Train Tickets (IRCTC)', path: '/tickets/trains', icon: Train, badge: 'IRCTC' },
                  { label: 'Flight Tickets', path: '/tickets/flights', icon: Plane, badge: 'COMPARE' },
                  { label: 'Bus Tickets', path: '/tickets/buses', icon: Bus, badge: 'VOLVO AC' },
                  { label: 'Concerts & Festivals', path: '/tickets/concerts', icon: Music, badge: 'LIVE' },
                  { label: 'Stand-up Comedy', path: '/tickets/comedy', icon: Mic, badge: 'CLUBS' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setShowMobileDrawer(false)}
                      className="flex items-center justify-between p-3 rounded-xl hover:bg-orange-50 text-stone-800 hover:text-[#f76e28] transition-colors font-semibold text-xs"
                    >
                      <span className="flex items-center gap-2.5">
                        <Icon size={16} className="text-[#f76e28]" />
                        {item.label}
                      </span>
                      <span className="text-[9px] font-black px-2 py-0.5 rounded-full bg-orange-50 text-[#f76e28] border border-orange-200">{item.badge}</span>
                    </Link>
                  );
                })}
              </div>

              <div className="mt-6 pt-5 border-t border-stone-100 space-y-2">
                <p className="text-[10px] font-black uppercase tracking-wider text-stone-400 px-2">Account & Partners</p>
                <Link to="/tickets/my-tickets" onClick={() => setShowMobileDrawer(false)} className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-orange-50 text-xs font-semibold text-stone-700">
                  <Ticket size={15} className="text-[#f76e28]" /> My Bookings & QR Passes
                </Link>
                <Link to="/tickets/owner" onClick={() => setShowMobileDrawer(false)} className="flex items-center gap-2.5 p-2.5 rounded-xl hover:bg-orange-50 text-xs font-semibold text-stone-700">
                  <Sparkles size={15} className="text-[#f76e28]" /> ListYourShow / Theatre Portal
                </Link>
              </div>
            </div>

            <div className="pt-4 border-t border-stone-100 text-[11px] text-stone-500">
              Need help? 24x7 GoMo Concierge Support
            </div>
          </div>
        </div>
      )}

      {/* Persistent Primary Booking & Live Experiences Strip Across All Tickets Pages */}
      <div className="bg-[#fdfaf6] border-b border-stone-200/80 py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-3">
          {/* Primary Booking */}
          <div className="lg:col-span-8 bg-white rounded-2xl p-3 sm:p-4 border border-stone-200 shadow-2xs">
            <span className="text-[10px] font-black uppercase tracking-widest text-[#f76e28] block mb-2">
              Primary Booking
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'movies', label: 'Movies', desc: 'IMAX, 4DX & Dolby Atmos', Icon: Clapperboard, path: '/tickets/movies', active: isMoviesRoute },
                { id: 'buses', label: 'Bus Tickets', desc: 'AC Sleepers & Volvo Coaches', Icon: Bus, path: '/tickets/buses', active: isBusesRoute },
                { id: 'trains', label: 'Train Tickets', desc: 'IRCTC Rail & PNR Status', Icon: Train, path: '/tickets/trains', active: isTrainsRoute },
                { id: 'flights', label: 'Flight Tickets', desc: 'Compare Domestic & Global', Icon: Plane, path: '/tickets/flights', active: isFlightsRoute }
              ].map(({ id, label, desc, Icon, path, active }) => (
                <Link
                  key={id}
                  to={path}
                  className={`p-2.5 sm:p-3 rounded-xl border transition-all group flex flex-col items-start gap-1.5 ${
                    active
                      ? 'bg-orange-50/90 border-[#f76e28] shadow-xs'
                      : 'bg-[#fdfaf6] hover:bg-orange-50/60 border-stone-200 hover:border-[#f76e28]'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${
                    active
                      ? 'bg-[#f76e28] border-[#f76e28] text-white'
                      : 'bg-white border-orange-200 text-[#f76e28] group-hover:bg-[#f76e28] group-hover:text-white'
                  }`}>
                    <Icon size={16} />
                  </div>
                  <div className="min-w-0 w-full">
                    <span className={`font-black text-xs sm:text-sm block truncate ${active ? 'text-[#de5713]' : 'text-stone-900 group-hover:text-[#f76e28]'}`}>
                      {label}
                    </span>
                    <span className="text-[10px] text-stone-500 line-clamp-1">{desc}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Live Experiences */}
          <div className="lg:col-span-4 bg-white rounded-2xl p-3 sm:p-4 border border-stone-200 shadow-2xs">
            <span className="text-[10px] font-black uppercase tracking-widest text-stone-500 block mb-2">
              Live Experiences
            </span>
            <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
              {[
                { id: 'concerts', label: 'Live Concerts', desc: 'Stadium tours & festivals', Icon: Music, path: '/tickets/concerts', active: isConcertsRoute },
                { id: 'comedy', label: 'Stand-up Comedy', desc: 'Live comedy clubs & specials', Icon: Mic, path: '/tickets/comedy', active: isComedyRoute }
              ].map(({ id, label, desc, Icon, path, active }) => (
                <Link
                  key={id}
                  to={path}
                  className={`p-2.5 rounded-xl border transition-all group flex items-center justify-between gap-2.5 ${
                    active
                      ? 'bg-orange-50/90 border-[#f76e28] shadow-xs'
                      : 'bg-[#fdfaf6] hover:bg-orange-50/60 border-stone-200 hover:border-[#f76e28]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      active ? 'bg-[#f76e28] text-white' : 'bg-orange-50 text-[#f76e28]'
                    }`}>
                      <Icon size={15} />
                    </div>
                    <div className="min-w-0">
                      <span className={`font-black text-xs block truncate ${active ? 'text-[#de5713]' : 'text-stone-900 group-hover:text-[#f76e28]'}`}>
                        {label}
                      </span>
                      <span className="text-[10px] text-stone-500 block truncate">{desc}</span>
                    </div>
                  </div>
                  <ChevronRight size={14} className={`shrink-0 ${active ? 'text-[#f76e28]' : 'text-stone-400 group-hover:text-[#f76e28]'}`} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Viewport */}
      <main className="flex-1">
        <Outlet context={{ selectedCity, setSelectedCity }} />
      </main>

      {/* GoMo Deals Signature Warm Linen Footer (Matches Main Website Footer) */}
      <footer className="border-t border-stone-200 bg-[#f7f2ec] text-stone-950 pt-10 pb-8 px-4 md:px-8 mt-auto">
        <div className="max-w-[1440px] mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-2">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <Link to="/" className="group shrink-0" title="Go to GoMo Deals Homepage">
                  <img
                    src={gmdLogo}
                    alt="GoMo Deals"
                    className="h-10 sm:h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105 filter drop-shadow-xs"
                  />
                </Link>
                <Link to="/tickets" className="flex items-center gap-1.5 leading-none whitespace-nowrap group">
                  <span className="text-lg sm:text-xl font-black tracking-tight text-stone-950 group-hover:text-[#f76e28] transition-colors">GoMo</span>
                  <span className="text-lg sm:text-xl font-black tracking-tight text-[#f76e28]">tickets and Travels</span>
                </Link>
              </div>
              <p className="text-xs text-stone-600 leading-relaxed max-w-md">
                India's unified entertainment and travel booking platform. Reserve IMAX cinema seats, IRCTC authorized trains, smart compared flights, Volvo AC buses, live concerts, and stand-up comedy passes across {selectedCity} and 200+ cities.
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-stone-200 text-stone-800 text-[10px] font-black uppercase tracking-wider shadow-2xs">
                  <ShieldCheck size={12} className="text-emerald-600" /> 256-bit Encrypted Checkout
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f76e28] text-white text-[10px] font-black uppercase tracking-wider">
                  Instant E-Tickets &amp; PNR
                </span>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-stone-900 mb-3">Movies &amp; Live Events</h4>
              <ul className="space-y-2 text-xs text-stone-600">
                <li><Link to="/tickets/movies" className="hover:text-[#f76e28] transition-colors">Now Showing in {selectedCity}</Link></li>
                <li><Link to="/tickets/movies" className="hover:text-[#f76e28] transition-colors">Partner Cinemas (IMAX / 4DX)</Link></li>
                <li><Link to="/tickets/concerts" className="hover:text-[#f76e28] transition-colors">Live Concerts &amp; Festivals</Link></li>
                <li><Link to="/tickets/comedy" className="hover:text-[#f76e28] transition-colors">Stand-up Comedy Shows</Link></li>
                <li><Link to="/tickets/owner" className="hover:text-[#f76e28] transition-colors">ListYourShow / Theatre Portal</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-stone-900 mb-3">Trains, Flights &amp; Buses</h4>
              <ul className="space-y-2 text-xs text-stone-600">
                <li><Link to="/tickets/trains" className="hover:text-[#f76e28] transition-colors">IRCTC Train Booking</Link></li>
                <li><Link to="/tickets/trains" className="hover:text-[#f76e28] transition-colors">PNR Status &amp; Train Schedule</Link></li>
                <li><Link to="/tickets/flights" className="hover:text-[#f76e28] transition-colors">Domestic &amp; Int. Flights</Link></li>
                <li><Link to="/tickets/flights" className="hover:text-[#f76e28] transition-colors">Flight Deals &amp; Airlines</Link></li>
                <li><Link to="/tickets/buses" className="hover:text-[#f76e28] transition-colors">Intercity AC Sleeper Buses</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-black uppercase tracking-wider text-stone-900 mb-3">Support &amp; Policies</h4>
              <ul className="space-y-2 text-xs text-stone-600">
                <li><Link to="/tickets/my-tickets" className="hover:text-[#f76e28] transition-colors">My Bookings &amp; Refunds</Link></li>
                <li><Link to="/terms" className="hover:text-[#f76e28] transition-colors">Terms &amp; Conditions</Link></li>
                <li><Link to="/legal/privacy-policy" className="hover:text-[#f76e28] transition-colors">Privacy Policy</Link></li>
                <li><Link to="/legal/return-policy" className="hover:text-[#f76e28] transition-colors">Cancellation &amp; Refund Policy</Link></li>
                <li className="flex items-center gap-2 pt-1 text-stone-900 font-semibold">
                  <PhoneCall size={12} className="text-[#f76e28]" /> 24x7 Help &amp; Support
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-stone-500">
            <p>© {new Date().getFullYear()} GoMo tickets and Travels. All Rights Reserved.</p>
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1"><Globe size={12} /> India ({selectedCity})</span>
              <span>Instagram • X • YouTube</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      {showAuthModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-xs animate-fadeIn">
          <div className="relative w-full max-w-md bg-white border border-stone-200 rounded-2xl p-6 sm:p-8 shadow-2xl">
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 transition-colors cursor-pointer"
            >
              <X size={20} />
            </button>
            <div className="flex items-center gap-3 mb-6">
              <img
                src={gmdLogo}
                alt="GoMo Deals"
                className="h-10 w-auto object-contain shrink-0"
              />
              <div>
                <h3 className="text-lg font-black text-stone-900">
                  {authMode === 'login' ? 'Sign In to GoMo tickets and Travels' : 'Create Free Account'}
                </h3>
                <p className="text-xs text-stone-500">Book movies, trains, flights &amp; events in {selectedCity}</p>
              </div>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              {authMode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={authData.full_name}
                    onChange={(e) => setAuthData({ ...authData, full_name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#fdfaf6] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#f76e28] text-sm font-medium"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  value={authData.email}
                  onChange={(e) => setAuthData({ ...authData, email: e.target.value })}
                  placeholder="name@example.com"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#fdfaf6] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#f76e28] text-sm font-medium"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">Password</label>
                <input
                  type="password"
                  required
                  value={authData.password}
                  onChange={(e) => setAuthData({ ...authData, password: e.target.value })}
                  placeholder="Password"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#fdfaf6] border border-stone-200 text-stone-900 focus:outline-none focus:border-[#f76e28] text-sm font-medium"
                />
              </div>

              <button
                type="submit"
                disabled={authLoading}
                className="w-full py-3 rounded-lg bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs uppercase tracking-wider shadow-md transition-all mt-6 cursor-pointer"
              >
                {authLoading ? 'Signing in...' : authMode === 'login' ? 'Continue' : 'Create Account'}
              </button>

              <div className="text-center pt-2">
                <button
                  type="button"
                  onClick={() => setAuthMode(authMode === 'login' ? 'register' : 'login')}
                  className="text-xs text-[#f76e28] hover:underline font-bold cursor-pointer"
                >
                  {authMode === 'login' ? "Don't have an account? Sign up free" : "Already have an account? Sign in"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
