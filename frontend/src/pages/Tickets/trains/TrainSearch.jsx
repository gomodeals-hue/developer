import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Train, MapPin, Calendar, ArrowRightLeft, Search, ShieldCheck,
  Clock, Star, Tag, ChevronRight, CheckCircle2, Info, Wifi,
  Zap, X, Ticket, AlertCircle, FileText, Smartphone, QrCode,
  ArrowLeft, Compass, Percent, Copy, BookOpen, RefreshCw, Activity
} from 'lucide-react';
import { MOCK_TRAINS, saveBookingRecord } from '../../../data/mockTicketData';
import { rapidTravelApi } from '../../../config/ticketApi';
import { useToast } from '../../../context/ToastContext';
import { useCurrency } from '../../../context/CurrencyContext';

const POPULAR_TRAIN_ROUTES = [
  { from: 'Chennai', to: 'Coimbatore', numTrains: 14, fare: 295, duration: '5h 50m', tag: 'VANDE BHARAT & EXPRESS' },
  { from: 'Coimbatore', to: 'Chennai', numTrains: 14, fare: 295, duration: '5h 50m', tag: 'MOST POPULAR' },
  { from: 'Bengaluru', to: 'Chennai', numTrains: 18, fare: 215, duration: '4h 45m', tag: 'SHATABDI & DOUBLE DECKER' },
  { from: 'Chennai', to: 'Bengaluru', numTrains: 18, fare: 215, duration: '4h 45m', tag: 'DAILY HIGH FREQUENCY' },
  { from: 'Coimbatore', to: 'Bengaluru', numTrains: 9, fare: 265, duration: '6h 20m', tag: 'UDAY AC EXPRESS' },
  { from: 'Delhi', to: 'Mumbai', numTrains: 22, fare: 790, duration: '15h 40m', tag: 'TEJAS RAJDHANI 140 KM/H' }
];

const TRAIN_CLASSES = [
  { code: 'SL', name: 'Sleeper', desc: 'Open-window budget sleeper berths across India', badge: 'Value' },
  { code: '3A', name: 'AC 3 Tier', desc: 'Air-conditioned 3-tier berths with fresh linen', badge: 'Most Booked' },
  { code: '2A', name: 'AC 2 Tier', desc: 'Spacious 2-tier AC cabins with reading lamps & curtains', badge: 'Comfort' },
  { code: '1A', name: 'First AC', desc: 'Private lockable coupe & full gourmet dining options', badge: 'Luxury' },
  { code: 'CC', name: 'Chair Car', desc: 'Reclining AC chair seating for Vande Bharat & Shatabdi', badge: 'Day Express' },
  { code: 'EC', name: 'Executive Chair Car', desc: '180° rotating ergonomic seats & included hot meals', badge: 'Premiere' }
];

const TRAIN_QUOTAS = [
  { id: 'GN', label: 'General' },
  { id: 'TQ', label: 'Tatkal' },
  { id: 'LD', label: 'Ladies' },
  { id: 'SS', label: 'Senior Citizen' }
];

const RAILWAY_SERVICES = [
  { id: 'pnr', title: 'PNR Status', desc: 'Real-time waitlist & chart confirmation status' },
  { id: 'running', title: 'Train Running Status', desc: 'Live GPS train location & platform updates' },
  { id: 'avail', title: 'Seat Availability', desc: 'Quota-wise live berth count across classes' },
  { id: 'schedule', title: 'Train Schedule', desc: 'Intermediate halts, arrival & departure times' },
  { id: 'fare', title: 'Fare Enquiry', desc: 'Dynamic base fare, GST & concession breakdown' },
  { id: 'station', title: 'Station Information', desc: 'Coach position, cloakroom & retiring rooms' },
  { id: 'refund', title: 'Cancellation / Refund', desc: 'Instant TDR filing & automated bank refunds' },
  { id: 'chart', title: 'Chart Vacancy', desc: 'Post-charting vacant berths on running trains' }
];

const TRAIN_OFFERS = [
  { code: 'RAILNEW', title: 'New User Offer', desc: 'Flat ₹120 OFF on your first IRCTC rail booking above ₹600.' },
  { code: 'HDFCRAIL', title: 'Credit / Debit Card Offer', desc: '10% Instant Discount up to ₹250 with HDFC & ICICI Cards.' },
  { code: 'UPIZERO', title: 'UPI Zero Gateway Offer', desc: 'Zero payment gateway fee + ₹50 assured UPI cashback.' },
  { code: 'FESTIVE15', title: 'Festival & Vacation Pass', desc: 'Zero cancellation protection free on festive Tatkal trips.' }
];

const TRAVEL_TIPS = [
  { q: 'How to book Tatkal tickets seamlessly?', a: 'Tatkal booking opens at 10:00 AM for AC classes (1A/2A/3A/CC/EC) and 11:00 AM for Non-AC Sleeper one day prior to journey. Keep passenger master list & UPI pre-verified.' },
  { q: 'Best trains for weekend South India travel', a: 'Vande Bharat Express (20643/20644) and Shatabdi Express offer sub-6 hour day commutes between Coimbatore, Chennai, and Bengaluru with hot meals.' },
  { q: 'How to check live PNR confirmation?', a: 'Enter your 10-digit PNR in GoMo PNR Status tool above to inspect current RAC/WL movement and final coach/berth allotment.' },
  { q: 'IRCTC Cancellation & Refund rules', a: 'Confirmed AC tickets cancelled >48h prior incur flat clerkage (₹240 for 1A, ₹200 for 2A, ₹180 for 3A). Waitlisted tickets auto-refund automatically after charting.' },
  { q: 'Train travel guide & Digital ID rules', a: 'Carry original or DigiLocker Aadhaar/Passport/Driving License for onboard TTE verification alongside your GoMo SMS/WhatsApp e-ticket.' }
];

export default function TrainSearch() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { showToast } = useToast();
  const { formatLocalPrice } = useCurrency();
  const resultsRef = useRef(null);

  const [fromCity, setFromCity] = useState(searchParams.get('from') || 'Coimbatore');
  const [toCity, setToCity] = useState(searchParams.get('to') || 'Chennai');
  const [journeyDate, setJourneyDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [returnDate, setReturnDate] = useState('');
  const [selectedQuota, setSelectedQuota] = useState('GN');
  const [selectedClass, setSelectedClass] = useState('ALL');
  const [availableSeatsOnly, setAvailableSeatsOnly] = useState(true);
  const [flexibleDate, setFlexibleDate] = useState(false);

  // Quick Service Modals (PNR, Track Train, Schedule)
  const [activeServiceModal, setActiveServiceModal] = useState(null); // 'pnr' | 'schedule' | 'track' | 'station' | null
  const [pnrInput, setPnrInput] = useState('4512890341');
  const [pnrResult, setPnrResult] = useState(null);
  const [copiedCode, setCopiedCode] = useState(null);
  const [liveTrains, setLiveTrains] = useState([]);

  useEffect(() => {
    let active = true;
    rapidTravelApi.searchTrains({ fromCity, toCity, journeyDate }).then((res) => {
      if (active && Array.isArray(res) && res.length > 0) {
        setLiveTrains(res);
      }
    });
    return () => { active = false; };
  }, [fromCity, toCity, journeyDate]);

  // Booking Modal States
  const [selectedTrainForBooking, setSelectedTrainForBooking] = useState(null);
  const [selectedClassForBooking, setSelectedClassForBooking] = useState(null);
  const [passengerName, setPassengerName] = useState('');
  const [passengerAge, setPassengerAge] = useState('');
  const [passengerGender, setPassengerGender] = useState('Male');
  const [berthPreference, setBerthPreference] = useState('Lower Berth');
  const [irctcUser, setIrctcUser] = useState('');
  const [bookingSuccessModal, setBookingSuccessModal] = useState(null);

  const handleSwapStations = () => {
    setFromCity(toCity);
    setToCity(fromCity);
  };

  const handleRouteSelect = (from, to) => {
    setFromCity(from);
    setToCity(to);
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Showing live IRCTC trains: ${from} → ${to}`, 'info');
  };

  const handleSearchSubmit = (e) => {
    e?.preventDefault();
    resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast(`Updated train results for ${fromCity} → ${toCity}`, 'info');
  };

  const handlePnrLookup = (e) => {
    e.preventDefault();
    if (!pnrInput || pnrInput.trim().length < 6) {
      showToast('Enter a valid 10-digit PNR number', 'warning');
      return;
    }
    setPnrResult({
      pnr: pnrInput.trim(),
      train: '20644 - CBE MAS Vande Bharat Exp',
      route: 'Coimbatore Jn (CBE) → MGR Chennai Central (MAS)',
      date: journeyDate,
      status: 'CNF / C4 / 22 (Window Side)',
      chartStatus: 'Chart Prepared • Platform 1'
    });
  };

  const handleCopyCoupon = (code) => {
    navigator.clipboard?.writeText(code);
    setCopiedCode(code);
    showToast(`Rail coupon ${code} copied!`, 'success');
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const filteredTrains = useMemo(() => {
    const allTrains = [...liveTrains, ...MOCK_TRAINS];
    return allTrains.filter(train => {
      const qFrom = fromCity.trim().toLowerCase();
      const qTo = toCity.trim().toLowerCase();
      const matchFrom = !qFrom || train.from_city.toLowerCase().includes(qFrom) || train.from_station.toLowerCase().includes(qFrom);
      const matchTo = !qTo || train.to_city.toLowerCase().includes(qTo) || train.to_station.toLowerCase().includes(qTo);
      const matchClass = selectedClass === 'ALL' || train.classes.some(c => c.code === selectedClass);
      const matchAvail = !availableSeatsOnly || train.classes.some(c => c.statusType === 'avail');
      return (matchFrom || matchTo) && matchClass && matchAvail;
    });
  }, [liveTrains, fromCity, toCity, selectedClass, availableSeatsOnly]);

  const handleConfirmTrainBooking = (e) => {
    e.preventDefault();
    if (!passengerName.trim() || !passengerAge || Number(passengerAge) < 1 || !irctcUser.trim()) {
      showToast('Please enter passenger name, valid age, and IRCTC User ID', 'warning');
      return;
    }

    const pnr = `PNR${Math.floor(1000000000 + Math.random() * 9000000000)}`;
    const bookingId = `GMD-TR-${Math.floor(100000 + Math.random() * 900000)}`;

    const bookingRecord = {
      booking_id: bookingId,
      pnr,
      booking_type: 'train',
      type: 'train',
      title: `${selectedTrainForBooking.train_number} - ${selectedTrainForBooking.train_name}`,
      train_number: selectedTrainForBooking.train_number,
      train_name: selectedTrainForBooking.train_name,
      theatre: `${selectedTrainForBooking.from_station} ➔ ${selectedTrainForBooking.to_station}`,
      booking_date: journeyDate,
      booking_time: selectedTrainForBooking.from_time,
      seats: [`Coach ${selectedClassForBooking.code}-2 / Berth ${Math.floor(Math.random() * 58) + 1} (${berthPreference})`],
      seat_tier: `${selectedClassForBooking.name} (${selectedClassForBooking.code})`,
      total_amount: selectedClassForBooking.fare,
      status: 'Confirmed',
      qr_code: `GMD-IRCTC-${pnr}`,
      passenger: { name: passengerName, age: passengerAge, gender: passengerGender, berth: berthPreference, irctc: irctcUser },
      created_at: new Date().toISOString()
    };

    saveBookingRecord(bookingRecord);
    setSelectedTrainForBooking(null);
    setBookingSuccessModal(bookingRecord);
    showToast(`Train Ticket Confirmed! PNR: ${pnr}`, 'success');
  };

  return (
    <div className="bg-[#fdfaf6] min-h-screen text-stone-900 font-sans pb-20">

      {/* Dedicated Trains Navigation Bar */}
      <div className="bg-white border-b border-stone-200">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-stone-500">
            <Link to="/tickets" className="hover:text-[#f76e28] font-semibold flex items-center gap-1">
              <ArrowLeft size={13} /> All Categories
            </Link>
            <span>/</span>
            <span className="text-stone-900 font-black flex items-center gap-1.5">
              <Train size={14} className="text-[#f76e28]" /> IRCTC Train Booking
            </span>
          </div>
          <div className="flex items-center gap-4 text-[11px] font-bold text-[#f76e28]">
            <button onClick={() => setActiveServiceModal('pnr')} className="hover:text-[#f76e28] cursor-pointer hidden sm:inline">PNR Status</button>
            <button onClick={() => setActiveServiceModal('track')} className="hover:text-[#f76e28] cursor-pointer hidden sm:inline">Live Train Tracking</button>
            <Link to="/tickets/my-tickets" className="hover:text-[#f76e28]">My Train Bookings</Link>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. HERO SECTION + IRCTC-STYLE TRAIN SEARCH                            */}
      {/* ===================================================================== */}
      <section className="bg-[#f76e28] text-white pt-10 sm:pt-12 pb-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="/images/tickets/train-hero-bg.jpg"
            alt="High-speed express train crossing a sunlit scenic viaduct"
            className="w-full h-full object-cover object-[center_58%] saturate-[1.12]"
          />
          {/* Balanced warm theme blend: keeps express train & sunlit valley clear while preserving headline contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#2c1507]/62 via-[#8e370d]/32 to-[#f76e28]/25" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#281105]/40 via-transparent to-[#281105]/25" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#fdfaf6] via-[#fdfaf6]/70 to-transparent" />
        </div>

        <div className="max-w-[1440px] mx-auto relative z-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className="inline-flex items-center gap-2 bg-stone-950/35 backdrop-blur-md border border-white/30 px-3.5 py-1 rounded-full text-xs font-bold text-white shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-300 animate-pulse"></span>
              IRCTC Authorized Partner • 0% UPI Payment Gateway Charges
            </span>
            <span className="text-xs font-semibold text-orange-50 hidden sm:inline drop-shadow-[0_1px_6px_rgba(24,10,2,0.55)]">
              Vande Bharat • Shatabdi • Rajdhani • Superfast Express
            </span>
          </div>

          <div className="text-center max-w-3xl mx-auto mb-8">
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight text-white leading-tight drop-shadow-[0_2px_12px_rgba(24,10,2,0.5)]"
            >
              Book <span className="text-orange-300">IRCTC Train Tickets</span> Online
            </motion.h1>
            <p className="text-xs sm:text-sm text-orange-50 mt-2 font-medium drop-shadow-[0_1px_6px_rgba(24,10,2,0.55)]">
              Check live PNR confirmation probability, quota-based seat availability, and reserve confirmed railway berths in seconds.
            </p>
          </div>

          {/* TRAIN SEARCH CARD */}
          <form onSubmit={handleSearchSubmit} className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-7 shadow-[0_24px_60px_-15px_rgba(120,45,10,0.28)] border border-orange-100 text-stone-900 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              {/* FROM STATION */}
              <div className="md:col-span-3 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3 hover:border-[#f76e28] transition-colors">
                <span className="text-[10px] uppercase font-black tracking-wider text-[#f76e28] block mb-0.5">From Station</span>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#f76e28] shrink-0" />
                  <input
                    type="text"
                    value={fromCity}
                    onChange={(e) => setFromCity(e.target.value)}
                    placeholder="City or Station Code"
                    className="w-full bg-transparent font-black text-sm text-stone-900 outline-none"
                  />
                </div>
              </div>

              {/* SWAP BUTTON */}
              <div className="md:col-span-1 flex items-center justify-center -my-1 md:my-0">
                <button
                  type="button"
                  onClick={handleSwapStations}
                  className="w-9 h-9 rounded-full bg-orange-50 hover:bg-orange-50 text-[#f76e28] hover:text-[#f76e28] border border-orange-200 flex items-center justify-center transition-all cursor-pointer active:rotate-180 duration-300"
                  title="Swap Stations"
                >
                  <ArrowRightLeft size={15} />
                </button>
              </div>

              {/* TO STATION */}
              <div className="md:col-span-3 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3 hover:border-[#f76e28] transition-colors">
                <span className="text-[10px] uppercase font-black tracking-wider text-[#f76e28] block mb-0.5">To Station</span>
                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#f76e28] shrink-0" />
                  <input
                    type="text"
                    value={toCity}
                    onChange={(e) => setToCity(e.target.value)}
                    placeholder="City or Station Code"
                    className="w-full bg-transparent font-black text-sm text-stone-900 outline-none"
                  />
                </div>
              </div>

              {/* JOURNEY DATE */}
              <div className="md:col-span-2 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                <span className="text-[10px] uppercase font-black tracking-wider text-[#f76e28] block mb-0.5">Journey Date</span>
                <input
                  type="date"
                  value={journeyDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setJourneyDate(e.target.value)}
                  className="w-full bg-transparent font-black text-xs sm:text-sm text-stone-900 outline-none cursor-pointer"
                />
              </div>

              {/* RETURN DATE (OPTIONAL) */}
              <div className="md:col-span-2 bg-[#fdfaf6] border border-orange-200 rounded-xl p-3">
                <span className="text-[10px] uppercase font-black tracking-wider text-stone-400 block mb-0.5">Return (Optional)</span>
                <input
                  type="date"
                  value={returnDate}
                  min={journeyDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="w-full bg-transparent font-bold text-xs sm:text-sm text-stone-700 outline-none cursor-pointer"
                />
              </div>

              {/* SEARCH TRAINS BUTTON */}
              <div className="md:col-span-1">
                <button
                  type="submit"
                  className="w-full h-[58px] rounded-xl bg-[#f76e28] hover:bg-[#e05b16] text-white font-black text-xs uppercase tracking-wider shadow-md flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                >
                  <Search size={16} />
                  <span className="md:hidden">Search Trains</span>
                </button>
              </div>
            </div>

            {/* CLASS, QUOTA & IRCTC CHECKBOXES ROW */}
            <div className="mt-4 pt-4 border-t border-stone-200 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                {/* Class Dropdown */}
                <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 px-3 py-1.5 rounded-xl">
                  <span className="text-[10px] font-black uppercase text-[#f76e28]">Class:</span>
                  <select
                    value={selectedClass}
                    onChange={(e) => setSelectedClass(e.target.value)}
                    className="bg-transparent font-bold text-stone-900 outline-none cursor-pointer"
                  >
                    <option value="ALL">All Classes</option>
                    <option value="SL">Sleeper (SL)</option>
                    <option value="3A">AC 3 Tier (3A)</option>
                    <option value="2A">AC 2 Tier (2A)</option>
                    <option value="1A">First AC (1A)</option>
                    <option value="CC">Chair Car (CC)</option>
                    <option value="EC">Exec Chair Car (EC)</option>
                  </select>
                </div>

                {/* Quota Pills */}
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-black uppercase text-stone-400 mr-1">Quota:</span>
                  {TRAIN_QUOTAS.map(q => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setSelectedQuota(q.id)}
                      className={`px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${selectedQuota === q.id
                          ? 'bg-[#f76e28] text-white shadow-xs'
                          : 'bg-[#fdfaf6] border border-orange-200 text-stone-700 hover:border-[#f76e28]'
                        }`}
                    >
                      {q.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* IRCTC Checkboxes */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-stone-700">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={availableSeatsOnly}
                    onChange={(e) => setAvailableSeatsOnly(e.target.checked)}
                    className="w-4 h-4 accent-[#f76e28] cursor-pointer"
                  />
                  <span>Trains with available seats</span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={flexibleDate}
                    onChange={(e) => setFlexibleDate(e.target.checked)}
                    className="w-4 h-4 accent-[#f76e28] cursor-pointer"
                  />
                  <span>Flexible with date</span>
                </label>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 3. QUICK ACTIONS (PNR, SCHEDULE, TRACK TRAIN, MY BOOKINGS)            */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 -mt-7 relative z-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setActiveServiceModal('pnr')}
            className="bg-white rounded-2xl p-4 border border-orange-200 shadow-md hover:border-[#f76e28] transition-all flex items-center gap-3 text-left cursor-pointer group"
          >
            <span className="w-11 h-11 rounded-xl bg-orange-50 text-[#f76e28] group-hover:bg-[#f76e28] group-hover:text-white flex items-center justify-center transition-colors">
              <Search size={18} />
            </span>
            <div>
              <h3 className="font-black text-stone-900 text-xs sm:text-sm">PNR Status</h3>
              <p className="text-[11px] text-stone-500">Live confirmation check</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveServiceModal('schedule')}
            className="bg-white rounded-2xl p-4 border border-orange-200 shadow-md hover:border-[#f76e28] transition-all flex items-center gap-3 text-left cursor-pointer group"
          >
            <span className="w-11 h-11 rounded-xl bg-orange-50 text-[#f76e28] group-hover:bg-[#f76e28] group-hover:text-white flex items-center justify-center transition-colors">
              <Train size={18} />
            </span>
            <div>
              <h3 className="font-black text-stone-900 text-xs sm:text-sm">Train Schedule</h3>
              <p className="text-[11px] text-stone-500">Timetable &amp; stops</p>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setActiveServiceModal('track')}
            className="bg-white rounded-2xl p-4 border border-orange-200 shadow-md hover:border-[#f76e28] transition-all flex items-center gap-3 text-left cursor-pointer group"
          >
            <span className="w-11 h-11 rounded-xl bg-orange-50 text-[#f76e28] group-hover:bg-[#f76e28] group-hover:text-white flex items-center justify-center transition-colors">
              <MapPin size={18} />
            </span>
            <div>
              <h3 className="font-black text-stone-900 text-xs sm:text-sm">Track Train</h3>
              <p className="text-[11px] text-stone-500">Real-time running spot</p>
            </div>
          </button>

          <Link
            to="/tickets/my-tickets"
            className="bg-white rounded-2xl p-4 border border-orange-200 shadow-md hover:border-[#f76e28] transition-all flex items-center gap-3 text-left group"
          >
            <span className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white flex items-center justify-center transition-colors">
              <Ticket size={18} />
            </span>
            <div>
              <h3 className="font-black text-stone-900 text-xs sm:text-sm">My Bookings</h3>
              <p className="text-[11px] text-stone-500">Upcoming IRCTC tickets</p>
            </div>
          </Link>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 4. POPULAR TRAIN ROUTES                                               */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="mb-5">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Top Rail Corridors</span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">Popular Train Routes</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POPULAR_TRAIN_ROUTES.map((r, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-stone-200 hover:border-[#f76e28] shadow-xs hover:shadow-md transition-all flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-black uppercase tracking-wider bg-orange-50 text-[#f76e28] px-2.5 py-0.5 rounded-full border border-orange-200">
                    {r.tag}
                  </span>
                  <span className="text-xs font-bold text-stone-500">{r.numTrains} Trains Daily</span>
                </div>
                <h3 className="text-base sm:text-lg font-black text-stone-900">
                  {r.from} → {r.to}
                </h3>
                <p className="text-xs text-stone-500 mt-1 flex items-center gap-2">
                  <Clock size={12} className="text-[#f76e28]" /> Fastest Duration: <strong>{r.duration}</strong>
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-sky-50 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-bold uppercase text-stone-400 block">Starting Fare</span>
                  <span className="text-base font-black text-stone-900">{formatLocalPrice(r.fare)}</span>
                </div>
                <button
                  type="button"
                  onClick={() => handleRouteSelect(r.from, r.to)}
                  className="px-4 py-2 rounded-xl bg-[#f76e28] hover:bg-[#de5713] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  View Trains
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 5. POPULAR TRAINS & LIVE AVAILABILITY LIST                            */}
      {/* ===================================================================== */}
      <section ref={resultsRef} className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Live IRCTC Inventory</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">
              Available Trains ({filteredTrains.length})
            </h2>
          </div>
          {selectedClass !== 'ALL' && (
            <button onClick={() => setSelectedClass('ALL')} className="text-xs font-bold text-[#f76e28] hover:underline cursor-pointer">
              Show All Train Classes
            </button>
          )}
        </div>

        <div className="space-y-4">
          {filteredTrains.map((train) => (
            <div key={train.id} className="bg-white rounded-2xl p-5 border border-stone-200 hover:border-[#f76e28]/70 shadow-xs hover:shadow-lg transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-sky-50">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className="px-2 py-0.5 rounded bg-[#f76e28] text-white font-mono text-[11px] font-black">
                      #{train.train_number}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-orange-50 text-[#f76e28] text-[10px] font-black uppercase border border-orange-200">
                      {train.type}
                    </span>
                    <span className="text-[11px] text-stone-500 font-semibold flex items-center gap-1">
                      <Zap size={12} className="text-emerald-600" /> {train.speed}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-stone-900">{train.train_name}</h3>
                </div>

                <div className="flex items-center gap-4 sm:gap-8">
                  <div>
                    <span className="text-base sm:text-lg font-black text-stone-900 block">{train.from_time}</span>
                    <span className="text-xs text-stone-500">{train.from_station}</span>
                  </div>
                  <div className="text-center px-3">
                    <span className="text-[11px] font-bold text-[#f76e28] block">{train.duration}</span>
                    <div className="w-20 h-0.5 bg-orange-200 my-1 mx-auto"></div>
                    <span className="text-[10px] text-stone-400">Runs: {train.departure_days.join(', ')}</span>
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-black text-stone-900 block">{train.to_time}</span>
                    <span className="text-xs text-stone-500">{train.to_station}</span>
                  </div>
                </div>
              </div>

              {/* Classes Row */}
              <div className="pt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap gap-2.5">
                  {train.classes.map((cls) => (
                    <button
                      key={cls.code}
                      type="button"
                      onClick={() => {
                        setSelectedTrainForBooking(train);
                        setSelectedClassForBooking(cls);
                      }}
                      className="min-w-[140px] p-3 rounded-xl bg-[#fdfaf6] hover:bg-orange-50 border border-orange-200 hover:border-[#f76e28] transition-all text-left cursor-pointer group"
                    >
                      <div className="flex items-center justify-between text-xs font-black text-stone-900">
                        <span>{cls.name} ({cls.code})</span>
                        <span className="text-[#f76e28]">{formatLocalPrice(cls.fare)}</span>
                      </div>
                      <span className={`text-[10px] font-bold mt-1 block ${cls.statusType === 'avail' ? 'text-emerald-600' : cls.statusType === 'rac' ? 'text-amber-600' : 'text-rose-600'
                        }`}>
                        {cls.status}
                      </span>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedTrainForBooking(train);
                    setSelectedClassForBooking(train.classes[0]);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-[#f76e28] hover:bg-[#e05b16] text-white text-xs font-bold uppercase tracking-wider shadow-xs cursor-pointer"
                >
                  View Availability
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 6. TRAIN CLASSES                                                      */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="mb-5">
          <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">Filter by Coach Comfort</span>
          <h2 className="text-xl sm:text-2xl font-black text-stone-900">Explore Indian Railways Classes</h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {TRAIN_CLASSES.map((tc) => (
            <button
              key={tc.code}
              type="button"
              onClick={() => {
                setSelectedClass(tc.code);
                resultsRef.current?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex flex-col justify-between ${selectedClass === tc.code
                  ? 'bg-[#f76e28] text-white border-orange-200 shadow-md'
                  : 'bg-white border-stone-200 hover:border-[#f76e28] text-stone-900'
                }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className={`text-[10px] font-bold uppercase tracking-wider ${selectedClass === tc.code ? 'text-orange-100' : 'text-stone-400'}`}>
                    {tc.badge}
                  </span>
                  <span className={`text-[9px] font-black uppercase px-2 py-0.5 rounded-full ${selectedClass === tc.code ? 'bg-white/20 text-white' : 'bg-orange-50 text-[#f76e28]'
                    }`}>
                    {tc.code}
                  </span>
                </div>
                <h3 className="font-black text-sm">{tc.name}</h3>
                <p className={`text-[11px] mt-1 leading-snug ${selectedClass === tc.code ? 'text-orange-100' : 'text-stone-500'}`}>
                  {tc.desc}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 7. RAILWAY SERVICES                                                   */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-xs">
          <div className="mb-5">
            <span className="text-[11px] font-black uppercase tracking-widest text-[#f76e28]">All-in-One Rail Desk</span>
            <h2 className="text-xl sm:text-2xl font-black text-stone-900">IRCTC &amp; Indian Railways Services</h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {RAILWAY_SERVICES.map((svc) => (
              <button
                key={svc.id}
                type="button"
                onClick={() => setActiveServiceModal(svc.id === 'running' ? 'track' : svc.id === 'schedule' ? 'schedule' : 'pnr')}
                className="p-4 rounded-2xl bg-[#fdfaf6] hover:bg-orange-100/70/70 border border-stone-200 hover:border-[#f76e28] text-left transition-all cursor-pointer"
              >
                <h3 className="font-black text-xs sm:text-sm text-stone-900">{svc.title}</h3>
                <p className="text-[11px] text-stone-600 mt-1">{svc.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 8. OFFERS & DISCOUNTS + 9. TRAVEL TIPS / RAILWAY INFORMATION          */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 space-y-4">
          <h2 className="text-xl font-black text-stone-900">Rail Offers &amp; Zero-Fee Coupons</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TRAIN_OFFERS.map((off) => (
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
        </div>

        <div className="lg:col-span-6 bg-white rounded-3xl p-6 border border-stone-200 shadow-xs">
          <h2 className="text-xl font-black text-stone-900 mb-4 flex items-center gap-2">
            <BookOpen size={18} className="text-[#f76e28]" /> Railway Travel Tips &amp; Guides
          </h2>
          <div className="space-y-3">
            {TRAVEL_TIPS.map((tip, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-[#fdfaf6] border border-stone-200">
                <h3 className="text-xs font-black text-stone-900">{tip.q}</h3>
                <p className="text-[11px] text-stone-600 mt-1 leading-relaxed">{tip.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* 10. GOMO APP PROMOTION                                                */}
      {/* ===================================================================== */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="bg-gradient-to-r from-[#ea580c] via-[#f76e28] to-[#de5713] rounded-3xl p-6 sm:p-10 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-xl">
          <div className="space-y-2.5 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-[10px] font-black uppercase tracking-widest text-orange-200">
              <Smartphone size={13} /> GoMo Rail App
            </span>
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
              Book Trains Anywhere With Live PNR Alerts
            </h2>
            <p className="text-xs sm:text-sm text-orange-100">
              Instant push notifications on chart preparation, live platform numbers, and 1-tap Tatkal autofill on Android &amp; iOS.
            </p>
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
              <span className="px-4 py-2.5 rounded-xl bg-white text-stone-900 font-black text-xs">Android • Google Play</span>
              <span className="px-4 py-2.5 rounded-xl bg-[#f76e28] text-white font-black text-xs">iOS • App Store</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-4 text-center text-stone-900 shadow-lg shrink-0">
            <div className="w-24 h-24 mx-auto bg-orange-50 rounded-xl border border-orange-200 flex items-center justify-center text-stone-900">
              <QrCode size={72} strokeWidth={1.5} />
            </div>
            <span className="block text-[10px] font-black uppercase tracking-wider text-[#f76e28] mt-2">Scan for App</span>
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* INTERACTIVE RAILWAY SERVICE MODAL (PNR / SCHEDULE / TRACK)            */}
      {/* ===================================================================== */}
      {activeServiceModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-orange-200 shadow-2xl p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="font-black text-stone-900 text-base">
                {activeServiceModal === 'pnr' && 'Live IRCTC PNR Status Enquiry'}
                {activeServiceModal === 'schedule' && 'Train Route & Stoppages Schedule'}
                {activeServiceModal === 'track' && 'Live GPS Train Running Status'}
              </h3>
              <button onClick={() => setActiveServiceModal(null)} className="text-stone-400 hover:text-stone-700 cursor-pointer">
                <X size={18} />
              </button>
            </div>

            {activeServiceModal === 'pnr' && (
              <form onSubmit={handlePnrLookup} className="space-y-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={pnrInput}
                    onChange={(e) => setPnrInput(e.target.value)}
                    placeholder="Enter 10-digit PNR Number"
                    className="flex-1 px-4 py-2.5 rounded-xl bg-orange-50 border border-orange-200 text-sm font-mono font-bold outline-none focus:border-[#f76e28]"
                  />
                  <button type="submit" className="px-4 py-2.5 rounded-xl bg-[#f76e28] text-white font-bold text-xs uppercase cursor-pointer">
                    Check
                  </button>
                </div>
                {pnrResult && (
                  <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 space-y-1.5 text-xs">
                    <p className="font-black text-stone-900 text-sm">{pnrResult.train}</p>
                    <p className="text-stone-700">{pnrResult.route}</p>
                    <p className="text-emerald-700 font-black">Current Status: {pnrResult.status}</p>
                    <p className="text-stone-500">{pnrResult.chartStatus}</p>
                  </div>
                )}
              </form>
            )}

            {activeServiceModal === 'schedule' && (
              <div className="space-y-2 max-h-72 overflow-y-auto text-xs">
                <p className="font-black text-stone-900">{MOCK_TRAINS[0].train_number} — {MOCK_TRAINS[0].train_name}</p>
                {MOCK_TRAINS[0].stops.map((st, idx) => (
                  <div key={idx} className="p-2.5 rounded-lg bg-[#fdfaf6] border border-stone-200 flex justify-between font-semibold">
                    <span>{st}</span>
                    <span className="text-[#f76e28]">2 min halt</span>
                  </div>
                ))}
              </div>
            )}

            {activeServiceModal === 'track' && (
              <div className="p-4 rounded-xl bg-orange-50 border border-orange-200 space-y-2 text-xs">
                <div className="flex items-center gap-2 font-black text-emerald-700">
                  <Activity size={15} /> Running On Time (0 min delay)
                </div>
                <p className="font-bold text-stone-900">#20644 Vande Bharat Express</p>
                <p className="text-stone-600">Last Crossed: <strong>Salem Jn (SA)</strong> at 08:03 AM • Next Halt: <strong>Katpadi Jn</strong></p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* TRAIN BOOKING PASSENGER MODAL (Copper Sulphate Blue)                  */}
      {/* ===================================================================== */}
      {selectedTrainForBooking && selectedClassForBooking && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/50 backdrop-blur-xs">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-orange-200 shadow-2xl overflow-hidden">
            <div className="bg-gradient-to-r from-[#f76e28] to-[#de5713] text-white p-5 flex items-center justify-between">
              <div>
                <h3 className="font-black text-base">{selectedTrainForBooking.train_name}</h3>
                <p className="text-xs text-orange-100">{selectedClassForBooking.name} ({selectedClassForBooking.code}) • {formatLocalPrice(selectedClassForBooking.fare)}</p>
              </div>
              <button onClick={() => setSelectedTrainForBooking(null)} className="text-white/80 hover:text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleConfirmTrainBooking} className="p-6 space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold uppercase text-stone-600 block mb-1">Passenger Full Name</label>
                  <input
                    type="text"
                    required
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    placeholder="As per Govt. ID"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 outline-none focus:border-[#f76e28] font-semibold"
                  />
                </div>
                <div>
                  <label className="font-bold uppercase text-stone-600 block mb-1">Age</label>
                  <input
                    type="number"
                    required
                    min="1"
                    max="110"
                    value={passengerAge}
                    onChange={(e) => setPassengerAge(e.target.value)}
                    placeholder="Age"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 outline-none focus:border-[#f76e28] font-semibold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold uppercase text-stone-600 block mb-1">Gender</label>
                  <select value={passengerGender} onChange={(e) => setPassengerGender(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 font-semibold outline-none">
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold uppercase text-stone-600 block mb-1">Berth Preference</label>
                  <select value={berthPreference} onChange={(e) => setBerthPreference(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 font-semibold outline-none">
                    <option>Lower Berth</option>
                    <option>Window Side</option>
                    <option>Side Lower</option>
                    <option>Upper Berth</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-bold uppercase text-stone-600 block mb-1">IRCTC User ID</label>
                <input
                  type="text"
                  required
                  value={irctcUser}
                  onChange={(e) => setIrctcUser(e.target.value)}
                  placeholder="Enter IRCTC Username"
                  className="w-full px-3 py-2.5 rounded-xl bg-[#fdfaf6] border border-orange-200 outline-none focus:border-[#f76e28] font-semibold"
                />
              </div>

              <button type="submit" className="w-full py-3 rounded-xl bg-[#f76e28] hover:bg-[#e05b16] text-white font-black uppercase tracking-wider shadow-md cursor-pointer">
                Confirm &amp; Pay {formatLocalPrice(selectedClassForBooking.fare)}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* TRAIN BOOKING SUCCESS MODAL */}
      {bookingSuccessModal && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-stone-900/55 backdrop-blur-sm">
          <div className="w-full max-w-md bg-white rounded-3xl border border-orange-200 shadow-2xl p-6 text-center space-y-4">
            <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
              <CheckCircle2 size={30} />
            </div>
            <h3 className="text-xl font-black text-stone-900">IRCTC Ticket Confirmed!</h3>
            <p className="text-xs font-mono font-black text-[#f76e28] bg-orange-50 py-2 px-4 rounded-xl inline-block border border-orange-200">
              PNR: {bookingSuccessModal.pnr}
            </p>
            <p className="text-xs text-stone-600">{bookingSuccessModal.title}</p>
            <div className="flex gap-3 pt-2">
              <Link to="/tickets/my-tickets" className="flex-1 py-2.5 rounded-xl bg-[#f76e28] text-white text-xs font-bold uppercase tracking-wider">
                View E-Ticket
              </Link>
              <button onClick={() => setBookingSuccessModal(null)} className="px-4 py-2.5 rounded-xl bg-orange-50 text-stone-900 text-xs font-bold cursor-pointer">
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
