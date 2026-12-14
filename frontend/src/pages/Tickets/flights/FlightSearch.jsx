import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Plane, MapPin, Calendar, Users, ArrowRightLeft, Search,
  ShieldCheck, Clock, Star, Tag, ChevronRight, CheckCircle2,
  Luggage, Zap, X, ArrowLeft, Bell, BellRing, Globe,
  Percent, Copy, Hotel, Car, Smartphone, QrCode, SlidersHorizontal, Sparkles
} from 'lucide-react';
import { MOCK_FLIGHTS, saveBookingRecord } from '../../../data/mockTicketData';
import { rapidTravelApi } from '../../../config/ticketApi';
import { useToast } from '../../../context/ToastContext';
import { useCurrency } from '../../../context/CurrencyContext';

const AIRPORTS = [
  { code: 'CJB', city: 'Coimbatore', name: 'Coimbatore International Airport' },
  { code: 'DEL', city: 'Delhi', name: 'Indira Gandhi International Airport' },
  { code: 'MAA', city: 'Chennai', name: 'Chennai International Airport' },
  { code: 'BLR', city: 'Bengaluru', name: 'Kempegowda International Airport' },
  { code: 'BOM', city: 'Mumbai', name: 'Chhatrapati Shivaji Maharaj Airport' },
  { code: 'DXB', city: 'Dubai', name: 'Dubai International Airport' },
  { code: 'SIN', city: 'Singapore', name: 'Singapore Changi Airport' },
  { code: 'COK', city: 'Kochi', name: 'Cochin International Airport' }
];

const BEST_DEALS = [
  { from: 'Coimbatore', fromCode: 'CJB', to: 'Dubai', toCode: 'DXB', price: 12499, tag: 'INTERNATIONAL' },
  { from: 'Chennai', fromCode: 'MAA', to: 'Singapore', toCode: 'SIN', price: 8999, tag: 'HOT DEAL' },
  { from: 'Bengaluru', fromCode: 'BLR', to: 'Delhi', toCode: 'DEL', price: 4299, tag: 'CHEAPEST' },
  { from: 'Chennai', fromCode: 'MAA', to: 'Mumbai', toCode: 'BOM', price: 3899, tag: 'NON-STOP' }
];

const EVERYWHERE_DESTINATIONS = [
  { destination: 'Chennai', code: 'MAA', price: 2499, duration: '1h 05m' },
  { destination: 'Bengaluru', code: 'BLR', price: 3120, duration: '1h 00m' },
  { destination: 'Mumbai', code: 'BOM', price: 4299, duration: '1h 50m' },
  { destination: 'Delhi', code: 'DEL', price: 4299, duration: '2h 45m' },
  { destination: 'Singapore', code: 'SIN', price: 8999, duration: '4h 15m' },
  { destination: 'Dubai', code: 'DXB', price: 12499, duration: '4h 10m' }
];

const CHEAPEST_CALENDAR_DAYS = [
  { day: 'Mon', date: '14 Dec', iso: '2026-12-14', fare: 5499, tier: 'avg' },
  { day: 'Tue', date: '15 Dec', iso: '2026-12-15', fare: 4899, tier: 'avg' },
  { day: 'Wed', date: '16 Dec', iso: '2026-12-16', fare: 4299, tier: 'cheap' },
  { day: 'Thu', date: '17 Dec', iso: '2026-12-17', fare: 5199, tier: 'avg' },
  { day: 'Fri', date: '18 Dec', iso: '2026-12-18', fare: 6299, tier: 'exp' },
  { day: 'Sat', date: '19 Dec', iso: '2026-12-19', fare: 7199, tier: 'exp' },
  { day: 'Sun', date: '20 Dec', iso: '2026-12-20', fare: 6499, tier: 'exp' }
];

const DOMESTIC_DESTINATIONS = ['Chennai', 'Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Kochi', 'Goa', 'Kolkata'];
const INTERNATIONAL_DESTINATIONS = ['Dubai', 'Singapore', 'Bangkok', 'Kuala Lumpur', 'London', 'Paris', 'Maldives', 'Colombo'];

const POPULAR_AIRLINES = [
  { name: 'IndiGo', fare: 2499, tag: 'On-Time Leader' },
  { name: 'Air India', fare: 3120, tag: 'Full Service + Meals' },
  { name: 'Akasa Air', fare: 3899, tag: 'Modern Cabin' },
  { name: 'SpiceJet', fare: 3990, tag: 'Budget Fares' },
  { name: 'Emirates', fare: 12499, tag: '30kg Baggage' },
  { name: 'Qatar Airways', fare: 16999, tag: 'World Luxury' },
  { name: 'Singapore Airlines', fare: 8999, tag: '5-Star Service' },
  { name: 'Malaysia Airlines', fare: 10499, tag: 'Great Connections' }
];

const FLIGHT_OFFERS = [
  { code: 'FLYGOMO', title: 'First Booking Offer', desc: 'Flat ₹750 OFF on first domestic or international flight.' },
  { code: 'HDFCFLY', title: 'Credit Card Discounts', desc: 'Up to ₹1,800 instant discount on HDFC & Axis Bank Cards.' },
  { code: 'UPIFLIGHT', title: 'UPI Zero Fee & Cashback', desc: '0% convenience fee + ₹250 UPI cashback.' },
  { code: 'STUDENT10', title: 'Student & Corporate Fares', desc: 'Extra 10kg baggage allowance + free date rescheduling.' }
];

export default function FlightSearch() {
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const { formatLocalPrice } = useCurrency();
  const resultsRef = useRef(null);

  const [tripType, setTripType] = useState('roundtrip'); // 'roundtrip' | 'oneway' | 'multicity'
  const [fromCode, setFromCode] = useState(searchParams.get('from') || 'CJB');
  const [toCode, setToCode] = useState(searchParams.get('to') || 'DEL');
  const [departDate, setDepartDate] = useState('2026-12-12');
  const [returnDate, setReturnDate] = useState('2026-12-18');
  const [passengers, setPassengers] = useState(1);
  const [cabinClass, setCabinClass] = useState('Economy');
  const [flexibleMode, setFlexibleMode] = useState('Cheapest dates');
  const [directOnly, setDirectOnly] = useState(false);
  const [baggage20Only, setBaggage20Only] = useState(false);
  const [includeNearbyAirports, setIncludeNearbyAirports] = useState(false);
  const [sortBy, setSortBy] = useState('best'); // 'cheapest' | 'fastest' | 'best'
  const [selectedAirlineFilter, setSelectedAirlineFilter] = useState('ALL');
  const [liveFlights, setLiveFlights] = useState([]);

  useEffect(() => {
    let active = true;
    rapidTravelApi.searchFlights({ fromCode, toCode, departDate }).then((res) => {
      if (active && Array.isArray(res) && res.length > 0) {
        setLiveFlights(res);
      }
    });
    return () => { active = false; };
  }, [fromCode, toCode, departDate]);
  const [destTab, setDestTab] = useState('Domestic');
  const [everywhereFrom, setEverywhereFrom] = useState('Coimbatore');
  const [everywhereWhen, setEverywhereWhen] = useState('December 2026');
  const [priceAlertActive, setPriceAlertActive] = useState(false);
  const [copiedCode, setCopiedCode] = useState(null);

  // Booking Modal + Travel Add-ons
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [passengerName, setPassengerName] = useState('');
  const [passengerEmail, setPassengerEmail] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('');
  const [addons, setAddons] = useState({
    extraBaggage: false,
    seatSelect: true,
    mealPack: false,
    insurance: false,
    airportTransfer: false
  });
  const [bookingSuccess, setBookingSuccess] = useState(null);

  const handleSwap = () => {
    setFromCode(toCode);
    setToCode(fromCode);
  };

  const handleRouteSelect = (fCode, tCode) => {
    setFromCode(fCode);
    setToCode(tCode);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Comparing live fares: ${fCode} → ${tCode}`, 'info');
  };

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Coupon ${code} copied!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredFlights = useMemo(() => {
    const allFlights = [...liveFlights, ...MOCK_FLIGHTS];
    let list = allFlights.filter(f => {
      const matchRoute = (!fromCode || f.from_code === fromCode) && (!toCode || f.to_code === toCode);
      const matchLoose = !fromCode || f.from_code === fromCode || f.to_code === toCode;
      const matchDirect = !directOnly || f.isDirect;
      const matchBag = !baggage20Only || f.baggageKg >= 20;
      const matchAirline = selectedAirlineFilter === 'ALL' || f.airline.toLowerCase() === selectedAirlineFilter.toLowerCase();
      return (matchRoute || matchLoose) && matchDirect && matchBag && matchAirline;
    });

    if (sortBy === 'cheapest') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'fastest') {
      list = [...list].sort((a, b) => (a.durationMins || 180) - (b.durationMins || 180));
    } else {
      // Best Value priority: direct + baggage value
      list = [...list].sort((a, b) => (a.isDirect ? -1 : 1) || a.price - b.price);
    }
    return list;
  }, [liveFlights, fromCode, toCode, directOnly, baggage20Only, selectedAirlineFilter, sortBy]);

  const addonTotal = (addons.extraBaggage ? 950 : 0) + (addons.mealPack ? 450 : 0) + (addons.insurance ? 249 : 0) + (addons.airportTransfer ? 699 : 0);

  const handleConfirmBooking = (e) => {
    e.preventDefault();
    if (!passengerName.trim() || !passengerEmail.includes('@') || passengerPhone.length < 10) {
      showToast('Please enter full name, valid email, and 10-digit phone number', 'warning');
      return;
    }

    const pnr = `GMD${Math.floor(100000 + Math.random() * 900000)}`;
    const totalAmount = selectedFlight.price * passengers + addonTotal;

    const record = {
      booking_id: `FL-${Math.floor(100000 + Math.random() * 900000)}`,
      pnr,
      booking_type: 'flight',
      type: 'flight',
      title: `${selectedFlight.airline} ${selectedFlight.flight_number}`,
      theatre: `${selectedFlight.from_code} → ${selectedFlight.to_code}`,
      booking_date: departDate,
      booking_time: selectedFlight.from_time,
      seats: [`${passengers}x ${cabinClass}`],
      seat_tier: cabinClass,
      total_amount: totalAmount,
      status: 'Confirmed',
      qr_code: `GMD-EBOARD-${pnr}`,
      created_at: new Date().toISOString()
    };

    saveBookingRecord(record);
    setSelectedFlight(null);
    setBookingSuccess(record);
    showToast(`Flight E-Ticket Confirmed! PNR: ${pnr}`, 'success');
  };

  return (
    <div className="bg-[#fdfaf6] min-h-screen text-stone-900 font-sans pb-20">

      {/* Dedicated Flights Sub-Header */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-stone-500">
            <Link to="/tickets" className="hover:text-[#f76e28] font-semibold flex items-center gap-1">
              <ArrowLeft size={13} /> All Categories
            </Link>
            <span>/</span>
            <span className="text-stone-900 font-black flex items-center gap-1.5">
              <Plane size={14} className="text-[#f76e28]" /> Smart Flight Compare
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-bold text-[#f76e28]">
            <a href="#explore-everywhere" className="hover:text-[#f76e28] hidden sm:inline">Explore Everywhere</a>
            <a href="#price-alert-cta" className="hover:text-[#f76e28] hidden sm:inline">Price Alerts</a>
            <Link to="/tickets/my-tickets" className="hover:text-[#f76e28]">My Trips</Link>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. SKYSCANNER-INSPIRED FLIGHT SEARCH HERO                             */}
      {/* ===================================================================== */}
      <section className="bg-[#f76e28] text-white pt-10 sm:pt-12 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/tickets/flight-hero-bg.jpg"
            alt="Commercial jet flying over sunlit golden clouds"
            className="w-full h-full object-cover object-[center_62%] saturate-[1.15]"
          />
          {/* Balanced warm theme blend: keeps plane & sunset clouds clear while ensuring white headline contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#2f1608]/60 via-[#9b3d10]/32 to-[#f76e28]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#2a1206]/45 via-transparent to-[#f76e28]/15" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#fdfaf6] via-[#fdfaf6]/70 to-transparent" />
        </div>
        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-stone-950/30 backdrop-blur-md border border-white/30 text-xs font-bold text-white mb-3 shadow-xs">
              <Plane size={13} className="text-orange-300" /> Compare Airlines • Direct Flights • Cheapest Month • Price Alerts
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white drop-shadow-[0_2px_12px_rgba(24,10,2,0.5)]">
              Compare &amp; Book Flights Worldwide
            </h1>
            <p className="text-xs sm:text-sm text-orange-50 mt-2 font-medium drop-shadow-[0_1px_6px_rgba(24,10,2,0.55)]">
              Find the cheapest, fastest, and best value flights across domestic &amp; international routes with 0% convenience fee.
            </p>
          </div>

          {/* Search Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-[0_24px_60px_-15px_rgba(120,45,10,0.28)] border border-orange-100 text-stone-900 max-w-6xl mx-auto"
          >
            {/* Booking Type Tabs: Round Trip | One Way | Multi-City */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-stone-200">
              <div className="flex items-center gap-2">
                {[
                  { id: 'roundtrip', label: 'Round Trip' },
                  { id: 'oneway', label: 'One Way' },
                  { id: 'multicity', label: 'Multi-City' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setTripType(tab.id)}
                    className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${tripType === tab.id
                        ? 'bg-[#f76e28] text-white shadow-xs'
                        : 'bg-orange-50 text-stone-700 hover:bg-orange-100/70'
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4 text-xs font-bold text-stone-600">
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={directOnly} onChange={(e) => setDirectOnly(e.target.checked)} className="accent-[#f76e28] w-3.5 h-3.5" />
                  <span>Direct flights</span>
                </label>
                <label className="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" checked={includeNearbyAirports} onChange={(e) => setIncludeNearbyAirports(e.target.checked)} className="accent-[#f76e28] w-3.5 h-3.5" />
                  <span>Add nearby airports</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* FROM */}
              <div className="md:col-span-3 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                <span className="text-[10px] font-black uppercase text-[#f76e28] block mb-0.5">From</span>
                <select value={fromCode} onChange={(e) => setFromCode(e.target.value)} className="w-full bg-transparent font-black text-sm text-stone-900 outline-none cursor-pointer">
                  {AIRPORTS.map(a => <option key={a.code} value={a.code}>{a.city} ({a.code})</option>)}
                </select>
              </div>

              {/* SWAP */}
              <div className="md:col-span-1 flex justify-center -my-1 md:my-0">
                <button
                  type="button"
                  onClick={handleSwap}
                  className="w-9 h-9 rounded-full bg-orange-50 hover:bg-orange-50 text-[#f76e28] hover:text-[#f76e28] border border-orange-200 flex items-center justify-center cursor-pointer active:rotate-180 duration-300"
                  title="Swap Airports"
                >
                  <ArrowRightLeft size={15} />
                </button>
              </div>

              {/* TO */}
              <div className="md:col-span-3 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                <span className="text-[10px] font-black uppercase text-[#f76e28] block mb-0.5">To</span>
                <select value={toCode} onChange={(e) => setToCode(e.target.value)} className="w-full bg-transparent font-black text-sm text-stone-900 outline-none cursor-pointer">
                  {AIRPORTS.map(a => <option key={a.code} value={a.code}>{a.city} ({a.code})</option>)}
                </select>
              </div>

              {/* DEPARTURE */}
              <div className="md:col-span-2 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                <span className="text-[10px] font-black uppercase text-[#f76e28] block mb-0.5">Departure</span>
                <input type="date" value={departDate} onChange={(e) => setDepartDate(e.target.value)} className="w-full bg-transparent font-black text-xs sm:text-sm outline-none cursor-pointer" />
              </div>

              {/* RETURN OR TRAVELLERS */}
              {tripType !== 'oneway' ? (
                <div className="md:col-span-2 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                  <span className="text-[10px] font-black uppercase text-[#f76e28] block mb-0.5">Return</span>
                  <input type="date" value={returnDate} min={departDate} onChange={(e) => setReturnDate(e.target.value)} className="w-full bg-transparent font-black text-xs sm:text-sm outline-none cursor-pointer" />
                </div>
              ) : (
                <div className="md:col-span-2 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                  <span className="text-[10px] font-black uppercase text-[#f76e28] block mb-0.5">Travellers &amp; Cabin</span>
                  <select value={cabinClass} onChange={(e) => setCabinClass(e.target.value)} className="w-full bg-transparent font-bold text-xs outline-none cursor-pointer">
                    <option>{passengers} Adult • Economy</option>
                    <option>{passengers} Adult • Premium Eco</option>
                    <option>{passengers} Adult • Business</option>
                  </select>
                </div>
              )}

              {/* SEARCH */}
              <div className="md:col-span-1">
                <button
                  type="submit"
                  className="w-full h-[58px] rounded-xl bg-[#f76e28] hover:bg-[#e05b16] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Search size={16} />
                  <span className="md:hidden">Search Flights</span>
                </button>
              </div>
            </div>

            {tripType === 'multicity' && (
              <div className="mt-3 p-3 rounded-xl bg-[#fdfaf6] border border-dashed border-orange-200 text-xs flex flex-wrap items-center justify-between gap-2 text-stone-900 font-semibold">
                <span className="flex items-center gap-1.5"><Plane size={13} className="text-[#f76e28]" /> Multi-City Leg 2 enabled: {toCode} → BOM / DXB • Add flexible stopover combinations at checkout</span>
                <span className="px-2 py-0.5 rounded bg-white text-[#f76e28] font-bold">Multi-Leg Savings Active</span>
              </div>
            )}

            {/* 3. FLEXIBLE SEARCH BAR */}
            <div className="mt-4 pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-black text-stone-900">Flexible with dates?</span>
                {['Cheapest dates', 'This weekend', 'Next weekend', 'Whole month', 'Cheapest month'].map(opt => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setFlexibleMode(opt);
                      showToast(`Scanning ${opt} fares across airlines`, 'info');
                    }}
                    className={`px-3 py-1 rounded-full font-bold transition-all cursor-pointer ${flexibleMode === opt
                        ? 'bg-[#f76e28] text-white shadow-xs'
                        : 'bg-orange-50 text-stone-900 border border-orange-200 hover:bg-orange-100/70'
                      }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs">
                <Users size={14} className="text-[#f76e28]" />
                <select value={passengers} onChange={(e) => setPassengers(Number(e.target.value))} className="bg-orange-50 border border-orange-200 rounded-lg px-2 py-1 font-bold outline-none">
                  {[1, 2, 3, 4, 5].map(n => <option key={n} value={n}>{n} {n === 1 ? 'Adult' : 'Adults'}</option>)}
                </select>
                <select value={cabinClass} onChange={(e) => setCabinClass(e.target.value)} className="bg-orange-50 border border-orange-200 rounded-lg px-2 py-1 font-bold outline-none">
                  <option value="Economy">Economy</option>
                  <option value="Premium Economy">Premium Economy</option>
                  <option value="Business">Business</option>
                </select>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. BEST FLIGHT DEALS                                                  */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="flex items-center justify-between mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Fare Drop Radar</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">Best Flight Deals</h2>
          </div>
          <button
            onClick={() => resultsRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="text-xs font-bold text-[#f76e28] hover:text-[#f76e28] flex items-center gap-1 cursor-pointer"
          >
            Explore Deals <ChevronRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BEST_DEALS.map((deal, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleRouteSelect(deal.fromCode, deal.toCode)}
              className="bg-white rounded-2xl p-5 border border-stone-200 hover:border-[#f76e28] shadow-xs hover:shadow-lg transition-all text-left cursor-pointer group"
            >
              <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-[#f76e28] text-[10px] font-black uppercase border border-orange-200">
                {deal.tag}
              </span>
              <h3 className="text-base font-black text-stone-900 mt-3 group-hover:text-[#f76e28]">
                {deal.from} → {deal.to}
              </h3>
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-sky-50">
                <span className="text-sm font-black text-[#f76e28]">From {formatLocalPrice(deal.price)}</span>
                <span className="text-xs font-bold text-[#f76e28]">Compare →</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. EXPLORE EVERYWHERE ("Where can I go?")                             */}
      {/* ===================================================================== */}
      <section id="explore-everywhere" className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-gradient-to-br from-[#fff5ec] via-[#fff8f3] to-white rounded-3xl p-6 sm:p-8 border border-orange-200 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Skyscanner-Style Discovery</span>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900">Explore Everywhere — "Where can I go?"</h2>
            </div>
            <div className="flex flex-wrap gap-2 text-xs">
              <div className="bg-white px-3 py-2 rounded-xl border border-orange-200">
                <span className="text-stone-400 mr-1.5 font-bold">From:</span>
                <select value={everywhereFrom} onChange={(e) => setEverywhereFrom(e.target.value)} className="font-black text-stone-900 outline-none bg-transparent cursor-pointer">
                  <option>Coimbatore</option>
                  <option>Chennai</option>
                  <option>Bengaluru</option>
                </select>
              </div>
              <div className="bg-white px-3 py-2 rounded-xl border border-orange-200">
                <span className="text-stone-400 mr-1.5 font-bold">When:</span>
                <select value={everywhereWhen} onChange={(e) => setEverywhereWhen(e.target.value)} className="font-black text-stone-900 outline-none bg-transparent cursor-pointer">
                  <option>December 2026</option>
                  <option>January 2027</option>
                  <option>Cheapest Month</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
            {EVERYWHERE_DESTINATIONS.map((dest) => (
              <button
                key={dest.code}
                type="button"
                onClick={() => handleRouteSelect('CJB', dest.code)}
                className="bg-white rounded-2xl p-4 border border-orange-200/80 hover:border-[#f76e28] text-left transition-all cursor-pointer shadow-2xs hover:shadow-md"
              >
                <span className="text-[10px] font-black uppercase text-[#f76e28]">{dest.code} • {dest.duration}</span>
                <h3 className="font-black text-stone-900 text-sm mt-1">{dest.destination}</h3>
                <p className="text-sm font-black text-[#f76e28] mt-2">{formatLocalPrice(dest.price)}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. CHEAPEST DAYS TO FLY (INTERACTIVE CALENDAR)                        */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div>
              <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Whole-Month Price Graph</span>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900">Cheapest Days to Fly — December 2026</h2>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold">
              <span className="flex items-center gap-1.5 text-emerald-700"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Cheapest</span>
              <span className="flex items-center gap-1.5 text-amber-700"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" /> Average</span>
              <span className="flex items-center gap-1.5 text-rose-700"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" /> Expensive</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            {CHEAPEST_CALENDAR_DAYS.map((d) => {
              const colorMap = d.tier === 'cheap'
                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                : d.tier === 'avg'
                  ? 'bg-amber-50/70 border-amber-200 text-amber-900'
                  : 'bg-rose-50/70 border-rose-200 text-rose-900';
              return (
                <button
                  key={d.iso}
                  type="button"
                  onClick={() => {
                    setDepartDate(d.iso);
                    resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
                    showToast(`Selected ${d.date} (${formatLocalPrice(d.fare)})`, 'info');
                  }}
                  className={`p-3.5 rounded-2xl border text-center transition-all hover:scale-105 cursor-pointer ${colorMap} ${departDate === d.iso ? 'ring-2 ring-[#f76e28]' : ''}`}
                >
                  <span className="text-[10px] font-black uppercase block opacity-75">{d.day}</span>
                  <span className="text-xs font-bold block mt-0.5">{d.date}</span>
                  <span className="text-sm font-black block mt-1.5">{formatLocalPrice(d.fare)}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 9. COMPARE OPTIONS (CHEAPEST / FASTEST / BEST VALUE) + LIVE FLIGHTS   */}
      {/* ===================================================================== */}
      <section ref={resultsRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Smart Comparison</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">
              Flight Results ({filteredFlights.length} Airlines Compared)
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <label className="flex items-center gap-1.5 bg-white border border-orange-200 px-3 py-1.5 rounded-xl font-bold cursor-pointer">
              <input type="checkbox" checked={baggage20Only} onChange={(e) => setBaggage20Only(e.target.checked)} className="accent-[#f76e28]" />
              <span>20kg+ Baggage</span>
            </label>
            {selectedAirlineFilter !== 'ALL' && (
              <button onClick={() => setSelectedAirlineFilter('ALL')} className="px-3 py-1.5 rounded-xl bg-orange-50 text-[#f76e28] font-bold cursor-pointer">
                Clear: {selectedAirlineFilter}
              </button>
            )}
          </div>
        </div>

        {/* 3 Comparison Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {[
            { id: 'cheapest', label: 'Cheapest', value: formatLocalPrice(4299), sub: 'IndiGo • 2h 45m • 15kg bag' },
            { id: 'fastest', label: 'Fastest', value: '2h 45m', sub: 'Non-stop Direct • From ₹4,299' },
            { id: 'best', label: 'Best Value', value: formatLocalPrice(4799), sub: '2h 55m • 20kg baggage + meal' }
          ].map(tab => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSortBy(tab.id)}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${sortBy === tab.id
                  ? 'bg-gradient-to-r from-[#f76e28] to-[#de5713] text-white border-orange-200 shadow-md'
                  : 'bg-white border-orange-200 hover:border-[#f76e28] text-stone-900'
                }`}
            >
              <span className="text-xs font-black uppercase tracking-wider">{tab.label}</span>
              <p className="text-lg font-black mt-1">{tab.value}</p>
              <p className={`text-[11px] mt-0.5 ${sortBy === tab.id ? 'text-orange-100' : 'text-stone-500'}`}>{tab.sub}</p>
            </button>
          ))}
        </div>

        {/* Flights List */}
        <div className="space-y-4">
          {filteredFlights.map((flight) => (
            <div key={flight.id} className="bg-white rounded-2xl p-5 border border-stone-200 hover:border-[#f76e28] shadow-xs hover:shadow-lg transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="flex items-center gap-4 min-w-[210px]">
                <div className="w-12 h-12 rounded-2xl bg-orange-50 border border-orange-200 flex items-center justify-center text-[#f76e28] font-black text-xs shrink-0">
                  {flight.airline.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-black text-stone-900 text-sm sm:text-base">{flight.airline}</h3>
                  <p className="text-xs text-stone-500">{flight.flight_number} • {flight.aircraft}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-8">
                <div>
                  <span className="text-base sm:text-lg font-black text-stone-900 block">{flight.from_time}</span>
                  <span className="text-xs font-bold text-[#f76e28]">{flight.from_code}</span>
                </div>
                <div className="text-center">
                  <span className="text-[11px] font-bold text-stone-600 block">{flight.duration}</span>
                  <div className="w-24 h-0.5 bg-orange-200 my-1"></div>
                  <span className={`text-[10px] font-black ${flight.isDirect ? 'text-emerald-600' : 'text-amber-600'}`}>
                    {flight.stops}
                  </span>
                </div>
                <div>
                  <span className="text-base sm:text-lg font-black text-stone-900 block">{flight.to_time}</span>
                  <span className="text-xs font-bold text-[#f76e28]">{flight.to_code}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-[11px] text-stone-600 font-semibold">
                <span className="px-2.5 py-1 rounded-lg bg-orange-50 border border-stone-200 flex items-center gap-1">
                  <Luggage size={12} className="text-[#f76e28]" /> {flight.checkin_baggage}
                </span>
                {flight.tags?.map(tg => (
                  <span key={tg} className="px-2.5 py-1 rounded-lg bg-orange-50 text-[#f76e28] font-black text-[10px]">
                    {tg}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-0 border-sky-50">
                <div className="text-left lg:text-right">
                  <span className="text-lg sm:text-xl font-black text-stone-900 block">{formatLocalPrice(flight.price)}</span>
                  <span className="text-[10px] text-emerald-600 font-bold">{flight.seats_left} seats at this fare</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedFlight(flight)}
                  className="px-5 py-2.5 rounded-xl bg-[#f76e28] hover:bg-[#e05b16] text-white font-bold text-xs uppercase tracking-wider shadow-sm cursor-pointer"
                >
                  Select Flight
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. POPULAR DESTINATIONS (DOMESTIC & INTERNATIONAL) + 8. AIRLINES      */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg sm:text-xl font-black text-stone-900">Popular Destinations</h2>
            <div className="flex gap-1.5 bg-orange-50 p-1 rounded-full border border-orange-200 text-xs">
              {['Domestic', 'International'].map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setDestTab(t)}
                  className={`px-3 py-1 rounded-full font-bold cursor-pointer ${destTab === t ? 'bg-[#f76e28] text-white' : 'text-stone-600'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {(destTab === 'Domestic' ? DOMESTIC_DESTINATIONS : INTERNATIONAL_DESTINATIONS).map(city => (
              <button
                key={city}
                type="button"
                onClick={() => {
                  resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
                  showToast(`Exploring flights to ${city}`, 'info');
                }}
                className="p-3 rounded-xl bg-[#fdfaf6] hover:bg-orange-50 border border-stone-200 hover:border-[#f76e28] text-xs font-black text-stone-900 hover:text-[#f76e28] transition-all cursor-pointer"
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
          <h2 className="text-lg sm:text-xl font-black text-stone-900 mb-4">Popular Partner Airlines</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {POPULAR_AIRLINES.map(a => (
              <button
                key={a.name}
                type="button"
                onClick={() => {
                  setSelectedAirlineFilter(a.name);
                  resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="p-3 rounded-xl bg-[#fdfaf6] hover:bg-orange-100/70 border border-stone-200 text-left transition-all cursor-pointer"
              >
                <span className="font-black text-xs text-stone-900 block">{a.name}</span>
                <span className="text-[11px] font-bold text-[#f76e28] block mt-0.5">From {formatLocalPrice(a.fare)}</span>
                <span className="text-[9px] text-[#f76e28] font-semibold">View flights →</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 10. FIND THE FLIGHT THAT FITS YOU + 11. PRICE ALERT CTA               */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="mb-5">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Intelligent Search Tools</span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">Find the Flight That Fits You</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
          {[
            { Icon: Tag, title: 'Cheapest', desc: 'Lowest available fare' },
            { Icon: Zap, title: 'Fastest', desc: 'Shortest travel time' },
            { Icon: Plane, title: 'Direct Flights', desc: 'No layovers' },
            { Icon: Luggage, title: 'Baggage Included', desc: 'Compare 15–30kg allowances' },
            { Icon: MapPin, title: 'Nearby Airports', desc: 'Find cheaper alternatives' },
            { Icon: Bell, title: 'Price Alerts', desc: 'Get notified on fare drops' }
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="bg-white rounded-2xl p-4 border border-stone-200 shadow-xs">
              <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#f76e28] flex items-center justify-center">
                <Icon size={18} />
              </div>
              <h3 className="font-black text-xs sm:text-sm text-stone-900 mt-2.5">{title}</h3>
              <p className="text-[11px] text-stone-500 mt-0.5">{desc}</p>
            </div>
          ))}
        </div>

        {/* Dedicated Price Alert Banner */}
        <div id="price-alert-cta" className="bg-gradient-to-r from-[#f76e28] to-[#de5713] rounded-3xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-lg">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-100">Not ready to book?</span>
            <h3 className="text-xl font-black">Track Flight Price: Coimbatore → Dubai (12 Dec – 18 Dec)</h3>
            <p className="text-xs text-orange-50">We'll notify you instantly via push &amp; email whenever the fare drops.</p>
          </div>
          <button
            type="button"
            onClick={() => {
              setPriceAlertActive(!priceAlertActive);
              showToast(!priceAlertActive ? 'Price alert created for CJB → DXB!' : 'Price alert paused', 'success');
            }}
            className={`px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider flex items-center gap-2 shrink-0 cursor-pointer transition-all shadow-sm ${priceAlertActive ? 'bg-emerald-500 text-white' : 'bg-white hover:bg-orange-50 text-[#de5713]'
              }`}
          >
            {priceAlertActive ? <BellRing size={15} /> : <Bell size={15} />}
            <span>{priceAlertActive ? 'Price Alert Active' : 'Create Price Alert'}</span>
          </button>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 13. COMPLETE YOUR TRIP + 14. OFFERS + 15. WHY GOMO + 16. APP          */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-10">
        {/* Complete Your Trip */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <div className="mb-4">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Flight + Hotel + Car</span>
            <h2 className="text-xl font-black text-stone-900">Complete Your Trip Bundles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: 'Dubai Trip Package', desc: 'Round-trip Flight + 4-Star Hotel + Airport Transfer', price: 18999 },
              { title: 'Singapore City Break', desc: 'Non-stop Flight + Marina Stay + Changi Car Pickup', price: 15499 }
            ].map(pkg => (
              <div key={pkg.title} className="p-5 rounded-2xl bg-[#fdfaf6] border border-orange-200 flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-black text-stone-900 text-base">{pkg.title}</h3>
                  <p className="text-xs text-stone-600 mt-1">{pkg.desc}</p>
                  <span className="text-sm font-black text-[#f76e28] block mt-2">From {formatLocalPrice(pkg.price)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => showToast(`${pkg.title} selected! Customizing itinerary...`, 'info')}
                  className="px-4 py-2 rounded-xl bg-[#f76e28] text-white text-xs font-bold shrink-0 cursor-pointer"
                >
                  View Bundle
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Flight Offers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {FLIGHT_OFFERS.map(off => (
            <div key={off.code} className="bg-white rounded-2xl p-4 border border-orange-200/80 shadow-xs flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-black uppercase text-[#f76e28] bg-orange-50 px-2 py-0.5 rounded-full">{off.title}</span>
                <p className="text-xs font-bold text-stone-800 mt-2">{off.desc}</p>
              </div>
              <button
                type="button"
                onClick={() => handleCopyCoupon(off.code)}
                className="mt-3 py-2 px-3 rounded-xl bg-orange-50 border border-dashed border-[#f76e28] text-stone-900 font-mono text-xs font-black flex items-center justify-between cursor-pointer"
              >
                <span>{off.code}</span>
                {copiedCode === off.code ? <CheckCircle2 size={14} className="text-emerald-600" /> : <Copy size={13} />}
              </button>
            </div>
          ))}
        </div>

        {/* Why Book Flights With GoMo */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: 'Transparent Pricing', d: 'See base fare + airport taxes + baggage charges upfront.' },
            { t: 'Compare All Options', d: 'Compare airlines, layovers, and cabin perks side by side.' },
            { t: 'Flexible Date Search', d: 'Discover cheaper whole-month dates and nearby airports.' },
            { t: 'Secure Instant Booking', d: '256-bit protected payment and instant airline PNR issuance.' }
          ].map(w => (
            <div key={w.t} className="bg-white rounded-2xl p-5 border border-stone-200">
              <h3 className="font-black text-sm text-stone-900">{w.t}</h3>
              <p className="text-xs text-stone-600 mt-1 leading-relaxed">{w.d}</p>
            </div>
          ))}
        </div>

        {/* GoMo Travel App Promotion */}
        <div className="bg-gradient-to-r from-[#ea580c] via-[#f76e28] to-[#de5713] rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-[10px] font-black uppercase tracking-widest text-orange-200">
              <Smartphone size={13} /> GoMo Travel Super-App
            </span>
            <h2 className="text-2xl sm:text-3xl font-black">Flights. Trains. Movies. All in One App.</h2>
            <p className="text-xs sm:text-sm text-orange-100">
              Track bookings live, receive instant fare drop price alerts, and keep digital boarding passes ready offline.
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center text-stone-900 shadow-lg shrink-0">
            <QrCode size={72} className="mx-auto text-stone-900" strokeWidth={1.5} />
            <span className="block text-[10px] font-black uppercase text-[#f76e28] mt-1.5">Scan for iOS &amp; Android</span>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* FLIGHT BOOKING & TRAVEL ADD-ONS MODAL (12. TRAVEL ADD-ONS)            */}
      {/* ===================================================================== */}
      {selectedFlight && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-orange-200 shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
            <div className="bg-gradient-to-r from-[#f76e28] to-[#de5713] text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-black text-base">{selectedFlight.airline} {selectedFlight.flight_number}</h3>
                <p className="text-xs text-orange-100">{selectedFlight.from_code} → {selectedFlight.to_code} • {departDate}</p>
              </div>
              <button onClick={() => setSelectedFlight(null)} className="text-white/80 hover:text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmBooking} className="p-6 space-y-4 text-xs">
              <div>
                <label className="font-bold uppercase text-stone-600 block mb-1">Passenger Full Name</label>
                <input type="text" required value={passengerName} onChange={(e) => setPassengerName(e.target.value)} placeholder="As printed on Passport / ID" className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 outline-none focus:border-[#f76e28]" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold uppercase text-stone-600 block mb-1">Email for E-Boarding Pass</label>
                  <input type="email" required value={passengerEmail} onChange={(e) => setPassengerEmail(e.target.value)} placeholder="you@example.com" className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 outline-none focus:border-[#f76e28]" />
                </div>
                <div>
                  <label className="font-bold uppercase text-stone-600 block mb-1">Mobile Number</label>
                  <input type="tel" required value={passengerPhone} onChange={(e) => setPassengerPhone(e.target.value)} placeholder="10-digit mobile" className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 outline-none focus:border-[#f76e28]" />
                </div>
              </div>

              {/* Section 12: Travel Add-ons */}
              <div className="p-4 rounded-2xl bg-[#fdfaf6] border border-orange-200 space-y-2">
                <p className="font-black text-stone-900 uppercase text-[11px]">Optional Travel Add-ons</p>
                {[
                  { key: 'extraBaggage', label: 'Extra +10kg Check-in Baggage (+₹950)' },
                  { key: 'seatSelect', label: 'Preferred Window / Aisle Seat (Included)' },
                  { key: 'mealPack', label: 'Hot Gourmet In-Flight Meal (+₹450)' },
                  { key: 'insurance', label: 'Comprehensive Travel & Delay Insurance (+₹249)' },
                  { key: 'airportTransfer', label: 'AC Airport Cab Pickup (+₹699)' }
                ].map(opt => (
                  <label key={opt.key} className="flex items-center gap-2 cursor-pointer font-semibold text-stone-700">
                    <input
                      type="checkbox"
                      checked={addons[opt.key]}
                      onChange={() => setAddons(prev => ({ ...prev, [opt.key]: !prev[opt.key] }))}
                      className="accent-[#f76e28]"
                    />
                    <span>{opt.label}</span>
                  </label>
                ))}
              </div>

              <button type="submit" className="w-full py-3 rounded-xl bg-[#f76e28] hover:bg-[#e05b16] text-white font-black uppercase tracking-wider shadow-md cursor-pointer">
                Issue E-Ticket • {formatLocalPrice(selectedFlight.price * passengers + addonTotal)}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* FLIGHT BOOKING CONFIRMATION MODAL */}
      {bookingSuccess && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/55 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl border border-orange-200 shadow-2xl p-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="text-xl font-black text-stone-900">Flight E-Ticket Issued!</h3>
            <p className="text-xs font-mono font-black text-[#f76e28] bg-orange-50 py-2 px-4 rounded-xl inline-block border border-orange-200">
              Airline PNR: {bookingSuccess.pnr}
            </p>
            <p className="text-xs text-stone-600">{bookingSuccess.title} • {bookingSuccess.theatre}</p>
            <div className="flex gap-3 pt-2">
              <Link to="/tickets/my-tickets" className="flex-1 py-2.5 rounded-xl bg-[#f76e28] text-white text-xs font-bold uppercase tracking-wider">
                View Boarding Pass
              </Link>
              <button onClick={() => setBookingSuccess(null)} className="px-4 py-2.5 rounded-xl bg-orange-50 text-stone-900 text-xs font-bold cursor-pointer">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
