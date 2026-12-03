import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import {
  Ticket, Search, X, LogOut, ChevronDown, ArrowLeft,
  MapPin, Bell, Check, User, ShieldCheck, Globe, PhoneCall
} from 'lucide-react';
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
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  const [selectedCity, setSelectedCity] = useState(() => localStorage.getItem('tb_city') || 'Coimbatore');
  const [ssoUser, setSsoUser] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const accountMenuRef = useRef(null);
  const cityMenuRef = useRef(null);

  const [authMode, setAuthMode] = useState('login');
  const [authData, setAuthData] = useState({ email: '', password: '', full_name: '', otp: '', role: 'customer' });
  const [authLoading, setAuthLoading] = useState(false);

  const isHomeRoute = location.pathname === '/tickets' || location.pathname === '/tickets/';
  const isTrainsRoute = location.pathname.startsWith('/tickets/trains');
  const isFlightsRoute = location.pathname.startsWith('/tickets/flights');
  const isBusesRoute = location.pathname.startsWith('/tickets/buses');
  const isTravelRoute = isTrainsRoute || isFlightsRoute || isBusesRoute;
  const isConcertsRoute = location.pathname.startsWith('/tickets/concerts');
  const isComedyRoute = location.pathname.startsWith('/tickets/comedy');
  const isExperiencesRoute = isConcertsRoute || isComedyRoute;
  const isMoviesRoute = location.pathname.startsWith('/tickets/movies') || location.pathname.startsWith('/tickets/movie/') || location.pathname.startsWith('/tickets/booking/');
  const isEventsRoute = location.pathname.startsWith('/tickets/events') || location.pathname.startsWith('/tickets/event/');
  const hasHeroTrailerNavbar =
    isHomeRoute ||
    location.pathname.startsWith('/tickets/movies') ||
    location.pathname.startsWith('/tickets/movie/');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target)) {
        setShowAccountMenu(false);
      }
      if (cityMenuRef.current && !cityMenuRef.current.contains(e.target)) {
        setShowCityModal(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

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

  const SECONDARY_LINKS = [
    { label: 'Home', path: '/tickets', active: isHomeRoute },
    { label: 'Movies', path: '/tickets/movies', active: isMoviesRoute },
    { label: 'Events', path: '/tickets/events', active: isEventsRoute },
    { label: 'Experiences', path: '/tickets/concerts', active: isExperiencesRoute },
    { label: 'Travel', path: '/tickets/flights', active: isTravelRoute }
  ];

  return (
    <div className="min-h-screen bg-[#fdfaf6] text-[#252525] font-sans selection:bg-[#f76e28] selection:text-white flex flex-col">
      {/* Two-Level Ticketing Header */}
      <header
        className={`${
          hasHeroTrailerNavbar
            ? `fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
                isScrolled
                  ? 'bg-white/95 backdrop-blur-md border-b border-[#EEEEEE] shadow-xs'
                  : 'bg-white/30 backdrop-blur-xl border-b border-white/25'
              }`
            : 'sticky top-0 z-50 bg-white border-b border-[#EEEEEE]'
        }`}
      >
        {/* ROW 1: Brand + Label | Expandable Search | Location | My Bookings | Sign In */}
        <div className={`border-b ${hasHeroTrailerNavbar && !isScrolled ? 'border-white/25' : 'border-[#EEEEEE]'}`}>
          <div className="max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 h-[66px] md:h-[76px] flex items-center justify-between gap-3 sm:gap-5">

            {/* 1. GoMo Deals Logo (links to '/') + Tickets & Experiences Section Label */}
            <div className="flex items-center gap-2.5 sm:gap-3 flex-shrink-0">
              <Link to="/" className="shrink-0 focus:outline-none" title="Back to GoMo Deals Homepage">
                <img
                  src={gmdLogo}
                  alt="GoMo Deals"
                  className="h-9 sm:h-11 w-auto object-contain"
                />
              </Link>
              <span className="h-5 w-px bg-[#EEEEEE] hidden xs:inline-block" />
              <Link
                to="/tickets"
                className="text-xs sm:text-sm font-semibold text-[#252525] hover:text-[#f76e28] transition-colors whitespace-nowrap"
              >
                Tickets &amp; Experiences
              </Link>
            </div>

            {/* 2. Expandable Prominent Search Bar (Desktop & Tablet) */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex flex-1 max-w-xl focus-within:max-w-2xl transition-all duration-200 relative"
            >
              <div className="w-full flex items-center h-11 rounded-full bg-[#FAFAFA] border border-[#EEEEEE] hover:border-stone-300 focus-within:bg-white focus-within:border-[#f76e28] focus-within:ring-2 focus-within:ring-[#f76e28]/15 pl-4 pr-1 transition-all">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search movies, events, experiences and more..."
                  className="bg-transparent text-sm text-[#252525] placeholder-[#858585] w-full focus:outline-none pr-2"
                />
                {searchTerm && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      navigate(location.pathname);
                    }}
                    className="p-1 text-[#858585] hover:text-[#252525] mr-1 cursor-pointer"
                    aria-label="Clear search"
                  >
                    <X size={15} />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Search tickets and experiences"
                  className="w-9 h-9 rounded-full bg-[#f76e28] hover:bg-[#de5713] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Search size={16} strokeWidth={2} />
                </button>
              </div>
            </form>

            {/* 3, 4, 5. Location Selector | My Bookings | Sign In (with Notifications inside Account) */}
            <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
              {/* 3. Location Selector */}
              <div ref={cityMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => { setShowCityModal(!showCityModal); setShowAccountMenu(false); }}
                  className="flex items-center gap-1.5 px-2.5 sm:px-3 h-9 rounded-full bg-[#FAFAFA] hover:bg-[#fff8f3] border border-[#EEEEEE] hover:border-[#f76e28]/40 text-xs font-medium text-[#252525] transition-colors cursor-pointer"
                  title="Change Location"
                >
                  <MapPin size={14} strokeWidth={1.75} className="text-[#f76e28] shrink-0" />
                  <span className="max-w-[72px] sm:max-w-none truncate">{selectedCity}</span>
                  <ChevronDown size={12} strokeWidth={1.75} className="text-[#858585]" />
                </button>

                {showCityModal && (
                  <div className="absolute right-0 top-full mt-2 w-68 bg-white rounded-2xl shadow-lg border border-[#EEEEEE] p-3.5 z-50">
                    <div className="flex items-center justify-between pb-2.5 border-b border-[#EEEEEE] mb-2.5">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-[#f76e28]" />
                        <span className="text-xs font-semibold text-[#252525]">Select City</span>
                      </div>
                      <button type="button" onClick={() => setShowCityModal(false)} className="text-[#858585] hover:text-[#252525] cursor-pointer">
                        <X size={14} />
                      </button>
                    </div>

                    <div className="space-y-1 max-h-60 overflow-y-auto custom-scrollbar">
                      {POPULAR_CITIES.map((c) => (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => handleSelectCity(c.name)}
                          className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium flex items-center justify-between transition-colors cursor-pointer ${
                            selectedCity === c.name
                              ? 'bg-[#fff8f3] text-[#f76e28] font-semibold'
                              : 'text-[#252525] hover:bg-[#FAFAFA]'
                          }`}
                        >
                          <div>
                            <span className="block">{c.name}</span>
                            <span className="text-[10px] text-[#858585]">{c.state}</span>
                          </div>
                          {selectedCity === c.name && <Check size={14} className="text-[#f76e28]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 4. My Bookings */}
              <Link
                to="/tickets/my-tickets"
                className="flex items-center gap-1.5 px-2.5 sm:px-3.5 h-9 rounded-full hover:bg-[#FAFAFA] border border-transparent hover:border-[#EEEEEE] text-xs font-medium text-[#252525] hover:text-[#f76e28] transition-colors"
                title="My Bookings"
              >
                <Ticket size={16} strokeWidth={1.75} className="text-[#f76e28] shrink-0" />
                <span className="hidden sm:inline whitespace-nowrap">My Bookings</span>
              </Link>

              {/* 5. Sign In / Account Area (includes Notifications inside dropdown) */}
              <div ref={accountMenuRef} className="relative">
                {ssoUser ? (
                  <button
                    type="button"
                    onClick={() => { setShowAccountMenu(!showAccountMenu); setShowCityModal(false); }}
                    className="flex items-center gap-2 px-2.5 sm:px-3 h-9 rounded-full bg-[#fff8f3] border border-[#f76e28]/30 text-xs font-semibold text-[#252525] cursor-pointer"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#f76e28] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                      {ssoUser.full_name?.charAt(0)?.toUpperCase() || 'U'}
                    </span>
                    <span className="hidden sm:inline max-w-[90px] truncate">{ssoUser.full_name}</span>
                    <ChevronDown size={12} className="text-[#858585]" />
                  </button>
                ) : (
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => setShowAuthModal(true)}
                      className="px-3.5 sm:px-4 h-9 rounded-full bg-[#f76e28] hover:bg-[#de5713] text-white font-semibold text-xs transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => { setShowAccountMenu(!showAccountMenu); setShowCityModal(false); }}
                      className="hidden sm:flex items-center justify-center w-8 h-9 rounded-full hover:bg-[#FAFAFA] text-[#858585] hover:text-[#252525] cursor-pointer relative"
                      aria-label="Account notifications"
                      title="Account & Alerts"
                    >
                      <User size={16} strokeWidth={1.75} />
                    </button>
                  </div>
                )}

                {/* Account & Notifications Popover */}
                {showAccountMenu && (
                  <div className="absolute right-0 top-full mt-2 w-72 sm:w-80 bg-white rounded-2xl shadow-lg border border-[#EEEEEE] p-3.5 z-50">
                    {ssoUser ? (
                      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#EEEEEE]">
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#252525] truncate">{ssoUser.full_name}</p>
                          <p className="text-[11px] text-[#858585] truncate">{ssoUser.email}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => { setShowAccountMenu(false); handleLogout(); }}
                          className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:underline cursor-pointer shrink-0"
                        >
                          <LogOut size={13} />
                          <span>Sign Out</span>
                        </button>
                      </div>
                    ) : (
                      <div className="pb-3 mb-3 border-b border-[#EEEEEE] flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#252525]">Account &amp; Alerts</span>
                        <button
                          type="button"
                          onClick={() => { setShowAccountMenu(false); setShowAuthModal(true); }}
                          className="text-xs font-semibold text-[#f76e28] hover:underline cursor-pointer"
                        >
                          Sign In →
                        </button>
                      </div>
                    )}

                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#858585] px-1">
                        <Bell size={12} className="text-[#f76e28]" />
                        <span>Notifications</span>
                      </div>
                      {NOTIFICATIONS_LIST.map((n) => (
                        <Link
                          key={n.id}
                          to={n.link}
                          onClick={() => setShowAccountMenu(false)}
                          className="block p-2.5 rounded-xl bg-[#FAFAFA] hover:bg-[#fff8f3] transition-colors border border-[#EEEEEE]"
                        >
                          <p className="text-xs font-medium text-[#252525]">{n.title}</p>
                          <span className="text-[10px] text-[#f76e28] font-medium">{n.time}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Search Bar (Separate Row on Mobile < md) */}
          <form onSubmit={handleSearchSubmit} className="md:hidden px-3.5 pb-2.5">
            <div className="flex items-center h-10 rounded-full bg-[#FAFAFA] border border-[#EEEEEE] focus-within:bg-white focus-within:border-[#f76e28] pl-3.5 pr-1">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search movies, events, experiences and more..."
                className="bg-transparent text-xs text-[#252525] placeholder-[#858585] w-full focus:outline-none pr-2"
              />
              <button
                type="submit"
                aria-label="Search"
                className="w-8 h-8 rounded-full bg-[#f76e28] text-white flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Search size={14} />
              </button>
            </div>
          </form>
        </div>

        {/* ROW 2: Secondary Category Navigation + Back to GoMo Deals */}
        <div className={hasHeroTrailerNavbar ? 'bg-transparent' : 'bg-white'}>
          <div className="max-w-[1920px] mx-auto px-3.5 sm:px-6 lg:px-8 xl:px-10 h-11 sm:h-12 flex items-center justify-between gap-4">
            {/* Horizontally Scrollable Category Links */}
            <nav
              aria-label="Tickets & Experiences Navigation"
              className="flex items-center gap-5 sm:gap-7 overflow-x-auto no-scrollbar h-full"
            >
              {SECONDARY_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className={`h-full inline-flex items-center text-xs sm:text-[13.5px] whitespace-nowrap transition-colors border-b-2 ${
                    item.active
                      ? 'text-[#f76e28] font-semibold border-[#f76e28]'
                      : 'text-[#252525] hover:text-[#f76e28] font-medium border-transparent'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Visible Back to GoMo Deals Link on Right */}
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#252525] hover:text-[#f76e28] transition-colors shrink-0 whitespace-nowrap"
            >
              <ArrowLeft size={14} className="text-[#f76e28]" />
              <span className="hidden xs:inline">Back to GoMo Deals</span>
              <span className="xs:hidden">GoMo Deals</span>
            </Link>
          </div>
        </div>
      </header>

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
