import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, ZoomIn, ZoomOut, Edit2, Accessibility,
  Check, ChevronRight, MapPin, Popcorn, Armchair, ShieldCheck, Info,
  Bike, Car, Bus, Users
} from 'lucide-react';
import { useCurrency } from '../../context/CurrencyContext';
import { useToast } from '../../context/ToastContext';
import AddonsModal from '../../components/Tickets/AddonsModal';
import { API } from '../../config/ticketApi';
import { getMovieById, fetchTmdbMovieDetails, getCachedTmdbMovie } from '../../data/mockTicketData';

const SEAT_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

const VEHICLE_FOR_COUNT = {
  1: { Icon: Bike, label: 'Solo Ride' },
  2: { Icon: Bike, label: 'Two Wheeler' },
  3: { Icon: Car, label: 'Compact Ride' },
  4: { Icon: Car, label: 'Hatchback' },
  5: { Icon: Car, label: 'Sedan' },
  6: { Icon: Car, label: 'SUV' },
  7: { Icon: Bus, label: 'MPV Van' },
  8: { Icon: Bus, label: 'Mini Bus' },
  9: { Icon: Users, label: 'Traveller' },
  10: { Icon: Users, label: 'Coach Group' }
};

const SHOWTIME_SLOTS = [
  { time: '11:25 AM', format: '4K DOLBY ATMOS' },
  { time: '12:10 PM', format: '4K DOLBY ATMOS' },
  { time: '03:00 PM', format: '4K DOLBY ATMOS' },
  { time: '05:50 PM', format: '4K DOLBY ATMOS' },
  { time: '06:20 PM', format: '4K DOLBY ATMOS' },
  { time: '09:30 PM', format: '4K DOLBY ATMOS' },
  { time: '10:00 PM', format: '4K DOLBY ATMOS' },
  { time: '10:30 PM', format: 'GOLD' }
];

// Authentic Theatre Rows (Top = Back of Hall / Elite, Bottom = Front Rows Closest to Screen / Economy)
const ELITE_ROWS = [
  { row: 'A', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [10, 11], right: [12, 13, 14, 15, 16, 17, 18], sold: [1, 2, 17, 18], bestseller: [] },
  { row: 'B', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [10, 11], bestseller: [] },
  { row: 'C', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [], bestseller: [5, 6, 12, 13] },
  { row: 'D', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [4, 5], bestseller: [6, 7, 11, 12] },
  { row: 'E', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [8, 9], bestseller: [4, 5, 12, 13] },
  { row: 'F', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14], sold: [], bestseller: [5, 6] },
  { row: 'G', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14], sold: [], bestseller: [] },
  { row: 'H', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14], sold: [], bestseller: [] },
  { row: 'I', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14], sold: [], bestseller: [] },
  { row: 'J', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], center: [], right: [10, 11, 12, 13, 14], sold: [8, 9, 10, 11, 12], bestseller: [] }
];

const ELITE_LOWER_ROWS = [
  { row: 'K', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [] },
  { row: 'L', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [] },
  { row: 'M', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], right: [], sold: [] }
];

const ECONOMY_ROWS = [
  { row: 'M', left: [], right: [10, 11, 12, 13, 14, 15, 16, 17], sold: [10, 11, 12, 13] },
  { row: 'N', left: [1, 2, 3, 4, 5, 6, 7, 8, 9], right: [10, 11, 12, 13, 14, 15, 16], sold: [] }
];

const ELITE_PRICE = 183.80;
const ECONOMY_PRICE = 54.35;

export default function TicketBooking() {
  const { showtimeId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { formatLocalPrice } = useCurrency();

  const movieIdParam = searchParams.get('movie') || 'mov_street_fighter';
  const initialTime = searchParams.get('time') || '12:10 PM';
  const theatre = searchParams.get('theatre') || 'Broadway Cinemas: Coimbatore';
  const date = searchParams.get('date') || '2026-12-02';
  const lang = searchParams.get('lang') || 'Tamil';

  const [activeTime, setActiveTime] = useState(initialTime);
  const [seats, setSeats] = useState([]);
  const [showtime, setShowtime] = useState(null);
  const [movie, setMovie] = useState(() => getCachedTmdbMovie(movieIdParam) || getMovieById(movieIdParam));
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [maxTickets, setMaxTickets] = useState(2);
  const [pendingSeatCount, setPendingSeatCount] = useState(2);
  const [showTicketModal, setShowTicketModal] = useState(true);
  const [preferBestseller, setPreferBestseller] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [isAddonsModalOpen, setIsAddonsModalOpen] = useState(false);
  const [quickPopcornAdded, setQuickPopcornAdded] = useState(false);

  useEffect(() => {
    let active = true;
    if (String(movieIdParam).startsWith('tmdb_') || /^\d+$/.test(String(movieIdParam))) {
      fetchTmdbMovieDetails(movieIdParam).then((tmdbMovie) => {
        if (active && tmdbMovie) setMovie(tmdbMovie);
      });
    }
    return () => { active = false; };
  }, [movieIdParam]);

  useEffect(() => {
    fetch(`${API}/api/showtimes/${showtimeId}/seats?date=${date}&time=${encodeURIComponent(activeTime)}`)
      .then(res => res.json())
      .then(data => {
        if (data && data.seats && data.seats.length > 0) {
          setSeats(data.seats);
          if (data.showtime) setShowtime(data.showtime);
          if (data.movie && !String(movieIdParam).startsWith('tmdb_')) setMovie(data.movie);
        }
      })
      .catch(() => {});
  }, [showtimeId, date, activeTime, movieIdParam]);

  const handleConfirmSeatCountModal = () => {
    setMaxTickets(pendingSeatCount);
    setSelectedSeats(prev => prev.slice(0, pendingSeatCount));
    setShowTicketModal(false);

    if (preferBestseller) {
      // Auto-suggest available bestseller seats in Row D
      const suggestions = ['D06', 'D07', 'D11', 'D12'].slice(0, pendingSeatCount);
      setSelectedSeats(suggestions);
      showToast(`Auto-highlighted ${suggestions.length} Bestseller seat(s) in Row D`, 'success');
    }
  };

  const handleSeatClick = (seatId, price, tier, isSold) => {
    if (isSold) return;
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      }
      if (prev.length >= maxTickets) {
        return [...prev.slice(1), seatId];
      }
      return [...prev, seatId];
    });
  };

  const getSeatPrice = (seatId) => {
    const apiSeat = seats.find(s => s.id === seatId);
    if (apiSeat) return Number(apiSeat.price);
    if (seatId.startsWith('N')) return ECONOMY_PRICE;
    if (seatId.startsWith('M') && Number(seatId.slice(1)) >= 10) return ECONOMY_PRICE;
    return ELITE_PRICE;
  };

  const calculateTotal = () => {
    const base = selectedSeats.reduce((sum, id) => sum + getSeatPrice(id), 0);
    return base + (quickPopcornAdded ? 249 : 0);
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      showToast('Please select at least one seat to continue', 'warning');
      return;
    }
    setIsAddonsModalOpen(true);
  };

  const handleProceedWithAddons = (addons) => {
    const selectedSeatObjects = selectedSeats.map(id => {
      const price = getSeatPrice(id);
      const isEconomy = price === ECONOMY_PRICE;
      return {
        id,
        number: id.slice(1),
        row: id[0],
        price,
        tier: isEconomy ? 'ECONOMY' : 'ELITE'
      };
    });

    const finalAddons = [...(addons || [])];
    if (quickPopcornAdded && !finalAddons.some(a => a.name?.toLowerCase().includes('popcorn'))) {
      finalAddons.push({
        id: 'addon_popcorn_combo',
        name: 'Caramel Popcorn & Pepsi Combo',
        price: 249,
        quantity: 1
      });
    }

    navigate('/tickets/checkout', {
      state: {
        showtimeId,
        selectedSeats: selectedSeatObjects,
        theatre,
        time: activeTime,
        date,
        showtime: showtime || {
          id: showtimeId,
          theatre,
          base_price: ELITE_PRICE,
          screen: 'Screen 1'
        },
        movie: movie || {
          id: movieIdParam,
          title: 'Street Fighter (2026)',
          poster: '/images/action_poster_1780401266913.png'
        },
        addons: finalAddons
      }
    });
  };

  const formattedDate = useMemo(() => {
    const parsed = new Date(date);
    if (isNaN(parsed.getTime())) return date;
    return parsed.toLocaleDateString('en-US', {
      weekday: 'short',
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });
  }, [date]);

  const renderSeatBox = (row, num, tier, price, soldList = [], bestsellerList = []) => {
    const numStr = String(num).padStart(2, '0');
    const seatId = `${row}${numStr}`;
    const isSold = soldList.includes(num);
    const isBestseller = bestsellerList.includes(num) && !isSold;
    const isSelected = selectedSeats.includes(seatId);

    return (
      <button
        key={`${tier}-${seatId}`}
        type="button"
        disabled={isSold}
        onClick={() => handleSeatClick(seatId, price, tier, isSold)}
        title={`${seatId} • ${tier} • ${formatLocalPrice(price)}`}
        className={`w-6 h-6 sm:w-7 sm:h-7 rounded-[4px] text-[10px] font-bold flex items-center justify-center transition-all select-none ${
          isSold
            ? 'bg-stone-200 text-stone-400 border border-stone-200 cursor-not-allowed'
            : isSelected
            ? 'bg-[#16a34a] text-white border border-[#15803d] shadow-xs scale-105 cursor-pointer'
            : isBestseller
            ? 'bg-amber-50 text-amber-800 border border-amber-400 hover:bg-amber-100 cursor-pointer'
            : 'bg-white text-emerald-700 border border-emerald-500 hover:bg-emerald-50 cursor-pointer'
        }`}
      >
        {numStr}
      </button>
    );
  };

  const vehicleInfo = VEHICLE_FOR_COUNT[pendingSeatCount] || VEHICLE_FOR_COUNT[2];

  return (
    <div className="bg-white min-h-screen text-stone-900 font-sans flex flex-col selection:bg-[#f76e28] selection:text-white">
      {/* ===================================================================== */}
      {/* 1. TOP THEATRE & SHOW INFO BAR                                        */}
      {/* ===================================================================== */}
      <header className="sticky top-0 z-40 bg-white border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              onClick={() => navigate(-1)}
              className="p-2 rounded-full hover:bg-orange-50 text-stone-700 hover:text-[#f76e28] transition-colors cursor-pointer shrink-0"
              aria-label="Back"
            >
              <ArrowLeft size={19} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-0.5">
                <span>Showtime</span>
                <span>→</span>
                <span className="text-[#f76e28]">Select Your Seats</span>
                <span>→</span>
                <span>Checkout</span>
              </div>
              <h1 className="text-sm sm:text-base font-black text-stone-900 truncate">
                {movie?.title || 'Street Fighter (2026)'} - {lang}
              </h1>
              <p className="text-[11px] sm:text-xs text-stone-500 font-medium truncate flex items-center gap-1">
                <MapPin size={11} className="text-[#f76e28] shrink-0" />
                <span>{theatre} | {formattedDate} | {activeTime}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <span
              className="hidden sm:flex w-8 h-8 rounded-full border border-stone-200 text-stone-500 items-center justify-center"
              title="Wheelchair Accessible Auditorium"
            >
              <Accessibility size={16} />
            </span>

            <button
              type="button"
              onClick={() => {
                setPendingSeatCount(maxTickets);
                setShowTicketModal(true);
              }}
              className="flex items-center gap-1.5 px-3 sm:px-4 py-1.5 rounded-lg border border-orange-300 bg-orange-50/70 hover:bg-orange-100 text-[#f76e28] text-xs font-bold transition-colors cursor-pointer"
            >
              <Edit2 size={12} />
              <span>{maxTickets} {maxTickets === 1 ? 'Ticket' : 'Tickets'}</span>
            </button>
          </div>
        </div>

        {/* =================================================================== */}
        {/* 2. HORIZONTAL SHOWTIME PICKER STRIP                                 */}
        {/* =================================================================== */}
        <div className="bg-[#fdfaf6] border-t border-stone-200/80 py-2.5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-[1440px] mx-auto flex items-center gap-2.5 overflow-x-auto no-scrollbar">
            {SHOWTIME_SLOTS.map((slot) => {
              const isActive = activeTime === slot.time;
              return (
                <button
                  key={slot.time}
                  type="button"
                  onClick={() => {
                    setActiveTime(slot.time);
                    setSelectedSeats([]);
                  }}
                  className={`px-3.5 py-1.5 rounded-md border text-center shrink-0 transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#16a34a] border-[#15803d] text-white shadow-xs'
                      : 'bg-white border-emerald-500/70 hover:bg-emerald-50 text-emerald-700'
                  }`}
                >
                  <span className="block text-xs font-bold leading-tight">{slot.time}</span>
                  <span className={`block text-[8px] font-black uppercase tracking-wider mt-0.5 ${isActive ? 'text-emerald-100' : 'text-stone-400'}`}>
                    {slot.format}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* 3. AUDITORIUM SEAT LAYOUT + RIGHT MINI-MAP PREVIEW                    */}
      {/* ===================================================================== */}
      <div className="flex-1 relative bg-white py-6 px-3 sm:px-6 lg:px-10 overflow-x-auto">
        <div className="max-w-[1380px] mx-auto relative flex items-start justify-center gap-8">

          {/* MAIN SEAT GRID COLUMN */}
          <div
            style={{ transform: `scale(${zoomLevel})`, transformOrigin: 'top center' }}
            className="transition-transform duration-200 select-none flex-1 max-w-4xl pb-12"
          >
            {/* TIER 1 HEADER: ELITE */}
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-3 w-full max-w-2xl">
                <div className="h-px bg-stone-200 flex-1" />
                <span className="text-xs font-bold text-stone-700 tracking-wide uppercase">
                  {formatLocalPrice(ELITE_PRICE)} ELITE
                </span>
                <div className="h-px bg-stone-200 flex-1" />
              </div>
            </div>

            {/* ROWS A TO J */}
            <div className="space-y-1.5 mb-5">
              {ELITE_ROWS.map((r) => (
                <div key={r.row} className="flex items-center justify-center">
                  <span className="w-6 text-left font-bold text-[11px] text-stone-400 mr-2 sm:mr-4 shrink-0">
                    {r.row}
                  </span>

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    {r.left.map(n => renderSeatBox(r.row, n, 'ELITE', ELITE_PRICE, r.sold, r.bestseller))}

                    {r.center.length > 0 ? (
                      <div className="flex items-center gap-1 sm:gap-1.5 mx-1 sm:mx-2">
                        {r.center.map(n => renderSeatBox(r.row, n, 'ELITE', ELITE_PRICE, r.sold, r.bestseller))}
                      </div>
                    ) : (
                      <div className="w-6 sm:w-12 shrink-0" />
                    )}

                    {r.right.map(n => renderSeatBox(r.row, n, 'ELITE', ELITE_PRICE, r.sold, r.bestseller))}
                    {/* Align Rows F-J cleanly against A-E */}
                    {r.right.length === 5 && <div className="w-[100px] sm:w-[114px] shrink-0" />}
                  </div>
                </div>
              ))}
            </div>

            {/* AISLE WALKWAY GAP */}
            <div className="flex items-center justify-center my-3 text-[9px] text-stone-300 font-bold uppercase tracking-widest">
              <span className="w-6 mr-4 text-left text-stone-300">-</span>
              <div className="flex-1 max-w-lg h-px border-b border-dashed border-stone-200" />
            </div>

            {/* ROWS K, L, M (ELITE LOWER) */}
            <div className="space-y-1.5 mb-8">
              {ELITE_LOWER_ROWS.map((r) => (
                <div key={`lower-${r.row}`} className="flex items-center justify-center">
                  <span className="w-6 text-left font-bold text-[11px] text-stone-400 mr-2 sm:mr-4 shrink-0">
                    {r.row}
                  </span>

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    {r.left.map(n => renderSeatBox(r.row, n, 'ELITE', ELITE_PRICE, r.sold))}
                    <div className="w-6 sm:w-12 shrink-0" />
                    {r.right.length > 0 ? (
                      r.right.map(n => renderSeatBox(r.row, n, 'ELITE', ELITE_PRICE, r.sold))
                    ) : (
                      <div className="w-[228px] sm:w-[270px] shrink-0" />
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* TIER 2 HEADER: ECONOMY (FRONT ROWS NEAREST SCREEN) */}
            <div className="text-center mb-4">
              <div className="inline-flex items-center gap-3 w-full max-w-2xl">
                <div className="h-px bg-stone-200 flex-1" />
                <span className="text-xs font-bold text-stone-700 tracking-wide uppercase">
                  {formatLocalPrice(ECONOMY_PRICE)} ECONOMY
                </span>
                <div className="h-px bg-stone-200 flex-1" />
              </div>
            </div>

            {/* ECONOMY ROWS M (right) & N (front) */}
            <div className="space-y-1.5 mb-10">
              {ECONOMY_ROWS.map((r) => (
                <div key={`econ-${r.row}`} className="flex items-center justify-center">
                  <span className="w-6 text-left font-bold text-[11px] text-stone-400 mr-2 sm:mr-4 shrink-0">
                    {r.row}
                  </span>

                  <div className="flex items-center gap-1 sm:gap-1.5">
                    {r.left.length > 0 ? (
                      r.left.map(n => renderSeatBox(r.row, n, 'ECONOMY', ECONOMY_PRICE, r.sold))
                    ) : (
                      <div className="w-[260px] sm:w-[306px] shrink-0" />
                    )}
                    <div className="w-6 sm:w-12 shrink-0" />
                    {r.right.map(n => renderSeatBox(r.row, n, 'ECONOMY', ECONOMY_PRICE, r.sold))}
                    {r.row === 'N' && <div className="w-7 sm:w-8 shrink-0" />}
                  </div>
                </div>
              ))}
            </div>

            {/* =============================================================== */}
            {/* BOTTOM CURVED SCREEN FACING UPWARD TOWARD ARRANGED SEATS        */}
            {/* =============================================================== */}
            <div className="text-center pt-4 pb-6">
              <div className="w-full max-w-md mx-auto relative px-4">
                {/* Upward Light Cone Facing Row N -> Row A */}
                <div className="mx-auto w-[85%] h-8 bg-gradient-to-t from-orange-200/45 via-sky-100/40 to-transparent blur-sm pointer-events-none" />

                <svg
                  viewBox="0 0 460 44"
                  className="w-full h-10 overflow-visible drop-shadow-[0_-4px_12px_rgba(247,110,40,0.25)]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient id="screenCurveOrange" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#f76e28" stopOpacity="0.45" />
                      <stop offset="50%" stopColor="#f76e28" stopOpacity="1" />
                      <stop offset="100%" stopColor="#f76e28" stopOpacity="0.45" />
                    </linearGradient>
                    <linearGradient id="screenGlassUp" x1="0%" y1="100%" x2="0%" y2="0%">
                      <stop offset="0%" stopColor="#fed7aa" stopOpacity="0.85" />
                      <stop offset="100%" stopColor="#fff7ed" stopOpacity="0.25" />
                    </linearGradient>
                  </defs>

                  {/* Trapezoid angled UP toward the seats (narrower front-edge at bottom, wider illuminated screen plane facing rows) */}
                  <path
                    d="M 10 10 Q 230 2 450 10 L 424 30 Q 230 22 36 30 Z"
                    fill="url(#screenGlassUp)"
                    stroke="#f76e28"
                    strokeWidth="1.2"
                    strokeOpacity="0.45"
                  />

                  {/* Glowing Top Edge Facing Audience */}
                  <path
                    d="M 10 10 Q 230 2 450 10"
                    stroke="url(#screenCurveOrange)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>

                <p className="text-[11px] font-bold text-stone-500 tracking-wide mt-2">
                  All eyes this way please! (Screen faces Rows N → A)
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE MINI-MAP AUDITORIUM PREVIEW & ZOOM CONTROLS (Matches Screenshot 2) */}
          <div className="hidden xl:flex flex-col items-end gap-4 sticky top-36 shrink-0">
            <div className="w-48 bg-[#6b7280]/90 rounded-lg p-3 shadow-lg border border-stone-300 text-white">
              <div className="text-[7px] font-black text-center text-stone-200 tracking-wider uppercase mb-1">
                {formatLocalPrice(ELITE_PRICE)} ELITE
              </div>
              <div className="h-[2px] bg-rose-400/90 mb-1.5" />

              {/* Miniature dot representation of seat blocks */}
              <div className="space-y-[3px] px-1">
                {[0, 1, 2, 3, 4, 5, 6, 7].map(rowIdx => (
                  <div key={rowIdx} className="flex justify-between gap-2">
                    <div className="flex gap-[2px]">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 rounded-[1px] bg-white/90 inline-block" />
                      ))}
                    </div>
                    <div className="flex gap-[2px]">
                      {Array.from({ length: rowIdx > 3 ? 5 : 8 }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 rounded-[1px] bg-white/90 inline-block" />
                      ))}
                    </div>
                  </div>
                ))}

                <div className="h-1" />
                {[0, 1].map(rowIdx => (
                  <div key={rowIdx} className="flex justify-between gap-2">
                    <div className="flex gap-[2px]">
                      {Array.from({ length: 9 }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 rounded-[1px] bg-white/90 inline-block" />
                      ))}
                    </div>
                    <div className="flex gap-[2px]">
                      {Array.from({ length: 7 }).map((_, i) => (
                        <span key={i} className="w-1.5 h-1.5 rounded-[1px] bg-white/90 inline-block" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-[6px] font-bold text-center text-stone-200 tracking-wider uppercase mt-2 mb-1">
                {formatLocalPrice(ECONOMY_PRICE)} ECONOMY
              </div>
              <div className="h-[2px] bg-rose-400/90 mb-2" />

              {/* Miniature Screen Trapezoid at BOTTOM matching seat orientation */}
              <div className="w-20 h-2.5 mx-auto bg-sky-200/80 rounded-t-sm clip-screen" style={{ clipPath: 'polygon(0 0, 100% 0, 88% 100%, 12% 100%)' }} />
            </div>

            {/* Zoom +/- Circle Controls */}
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => setZoomLevel(p => Math.min(p + 0.12, 1.3))}
                className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] shadow-sm flex items-center justify-center cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn size={16} />
              </button>
              <button
                type="button"
                onClick={() => setZoomLevel(p => Math.max(p - 0.12, 0.8))}
                className="w-9 h-9 rounded-full bg-white border border-stone-200 hover:border-[#f76e28] text-stone-700 hover:text-[#f76e28] shadow-sm flex items-center justify-center cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut size={16} />
              </button>
            </div>
          </div>

        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4. BOTTOM LEGEND & STICKY PAY BAR                                     */}
      {/* ===================================================================== */}
      <div className="sticky bottom-0 z-40 bg-white border-t border-stone-200 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
        {/* Legend Bar */}
        <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex flex-wrap items-center justify-center gap-4 sm:gap-7 text-[11px] font-semibold text-stone-600 border-b border-stone-100">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] border border-emerald-500 bg-white inline-block" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] bg-stone-200 border border-stone-200 inline-block" />
            <span>Sold</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] border border-amber-400 bg-amber-50 inline-block" />
            <span className="flex items-center gap-1">Bestseller <Info size={11} className="text-stone-400" /></span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[3px] bg-[#16a34a] inline-block" />
            <span className="text-stone-900 font-bold">Selected</span>
          </div>
        </div>

        {/* Action / Pay Bar when Seats Selected OR Offer Strip */}
        {selectedSeats.length > 0 ? (
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 bg-[#fdfaf6]">
            <div className="flex items-center gap-3 flex-wrap justify-center sm:justify-start">
              <div className="flex items-center gap-1.5">
                <Armchair size={16} className="text-[#f76e28]" />
                <span className="text-xs font-black text-stone-800">
                  Seats ({selectedSeats.length}/{maxTickets}):
                </span>
              </div>
              {selectedSeats.map(s => (
                <span key={s} className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 font-mono text-xs font-bold">
                  {s}
                </span>
              ))}

              <button
                type="button"
                onClick={() => setQuickPopcornAdded(!quickPopcornAdded)}
                className={`ml-2 px-3 py-1 rounded-full text-[11px] font-bold border flex items-center gap-1.5 cursor-pointer ${
                  quickPopcornAdded
                    ? 'bg-orange-50 border-[#f76e28] text-[#f76e28]'
                    : 'bg-white border-stone-200 text-stone-600'
                }`}
              >
                <Popcorn size={13} /> +Popcorn Combo ₹249
              </button>
            </div>

            <button
              type="button"
              onClick={handleProceed}
              className="w-full sm:w-auto px-8 py-3 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <span>Continue • {formatLocalPrice(calculateTotal())}</span>
              <ChevronRight size={16} />
            </button>
          </div>
        ) : (
          <div className="max-w-[1440px] mx-auto px-4 py-2.5 flex items-center justify-center gap-2 text-xs text-stone-600 font-medium bg-[#fdfaf6]">
            <ShieldCheck size={14} className="text-[#f76e28]" />
            <span><strong>GoMo Exclusive:</strong> Zero Queue Pre-order Snacks &amp; Instant Digital QR Ticket</span>
          </div>
        )}
      </div>

      {/* ===================================================================== */}
      {/* 5. "HOW MANY SEATS?" MODAL (Exact Match to Screenshot 1 + GoMo Theme) */}
      {/* ===================================================================== */}
      <AnimatePresence>
        {showTicketModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-stone-200 overflow-hidden text-center"
            >
              <div className="px-6 pt-6 pb-4">
                <h2 className="text-base sm:text-lg font-black text-stone-900">How many seats?</h2>

                {/* Vehicle Illustration Icon */}
                <div className="my-5 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#f76e28] shadow-xs">
                    {(() => {
                      const VehicleIcon = vehicleInfo.Icon;
                      return <VehicleIcon size={34} strokeWidth={1.8} />;
                    })()}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 mt-2">
                    {vehicleInfo.label}
                  </span>
                </div>

                {/* 1 to 10 Number Row */}
                <div className="flex items-center justify-center gap-1 sm:gap-1.5 flex-wrap pb-5 border-b border-stone-200">
                  {SEAT_COUNT_OPTIONS.map((cnt) => {
                    const active = pendingSeatCount === cnt;
                    return (
                      <button
                        key={cnt}
                        type="button"
                        onClick={() => setPendingSeatCount(cnt)}
                        className={`w-8 h-8 rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center ${
                          active
                            ? 'bg-[#f76e28] text-white shadow-sm scale-110'
                            : 'text-stone-700 hover:bg-orange-50 hover:text-[#f76e28]'
                        }`}
                      >
                        {cnt}
                      </button>
                    );
                  })}
                </div>

                {/* Tier Price & Availability Summary */}
                <div className="grid grid-cols-2 gap-4 py-4 max-w-xs mx-auto">
                  <div className="text-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">ELITE</span>
                    <span className="text-sm font-black text-stone-900 block mt-0.5">{formatLocalPrice(ELITE_PRICE)}</span>
                    <span className="text-[10px] font-black text-[#16a34a] uppercase tracking-wider block mt-0.5">AVAILABLE</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">ECONOMY</span>
                    <span className="text-sm font-black text-stone-900 block mt-0.5">{formatLocalPrice(ECONOMY_PRICE)}</span>
                    <span className="text-[10px] font-black text-[#16a34a] uppercase tracking-wider block mt-0.5">AVAILABLE</span>
                  </div>
                </div>
              </div>

              {/* Bestseller Opt-in Notice Bar */}
              <div className="bg-[#fdfaf6] border-t border-b border-stone-100 px-5 py-2.5 flex items-center justify-center gap-2 text-xs text-stone-600">
                <label className="flex items-center gap-2 cursor-pointer">
                  <span>Book the</span>
                  <input
                    type="checkbox"
                    checked={preferBestseller}
                    onChange={(e) => setPreferBestseller(e.target.checked)}
                    className="w-3.5 h-3.5 accent-amber-500 cursor-pointer"
                  />
                  <strong className="text-stone-900">Bestseller Seats</strong>
                  <span>in this cinema at no extra cost!</span>
                </label>
              </div>

              {/* Primary "Select Seats" CTA */}
              <div className="p-4 bg-white">
                <button
                  type="button"
                  onClick={handleConfirmSeatCountModal}
                  className="w-full py-3 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white font-bold text-xs sm:text-sm tracking-wide shadow-md transition-all cursor-pointer"
                >
                  Select Seats
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Addons / Concessions Modal */}
      <AddonsModal
        isOpen={isAddonsModalOpen}
        onClose={() => setIsAddonsModalOpen(false)}
        ownerId={showtime?.owner_id}
        onProceed={handleProceedWithAddons}
      />
    </div>
  );
}
