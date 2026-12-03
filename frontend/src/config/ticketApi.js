// Base API URL for Tickets (using relative proxy /api in development and production)
export const API = import.meta.env.VITE_API_URL || '';

// RapidAPI Configuration for Travel Booking APIs (Flights, Trains, Buses)
export const RAPIDAPI_KEY =
  import.meta.env.VITE_RAPIDAPI_KEY || '901a844993msh30104b3658f71a3p1e1f41jsnfaa6b483a1e6';

const rapidHeaders = (host) => ({
  'X-RapidAPI-Key': RAPIDAPI_KEY,
  'X-RapidAPI-Host': host
});

const STATION_CODE_MAP = {
  coimbatore: 'CBE',
  chennai: 'MAS',
  bengaluru: 'SBC',
  bangalore: 'SBC',
  mumbai: 'CSMT',
  delhi: 'NDLS',
  kochi: 'ERS',
  hyderabad: 'SC'
};

export const rapidTravelApi = {
  /**
   * Search Flights via RapidAPI (Sky-Scrapper / AeroDataBox)
   * Returns normalized flight objects or [] if endpoint is unsubscribed/unavailable.
   */
  async searchFlights({ fromCode = 'CJB', toCode = 'DEL', departDate }) {
    try {
      const host = 'sky-scrapper.p.rapidapi.com';
      const dateStr = departDate || new Date().toISOString().split('T')[0];
      const url = `https://${host}/api/v1/flights/searchFlights?originSkyId=${encodeURIComponent(fromCode)}&destinationSkyId=${encodeURIComponent(toCode)}&date=${encodeURIComponent(dateStr)}&cabinClass=economy&adults=1&currency=INR`;
      const res = await fetch(url, { headers: rapidHeaders(host) });
      if (!res.ok) return [];
      const data = await res.json();
      const itineraries = data?.data?.itineraries;
      if (!Array.isArray(itineraries)) return [];

      return itineraries.slice(0, 8).map((it, idx) => {
        const leg = it.legs?.[0] || {};
        const carrier = leg.carriers?.marketing?.[0] || {};
        const mins = Number(leg.durationInMinutes || 150);
        return {
          id: `rapi_fl_${it.id || idx}`,
          flight_number: `${carrier.alternateId || 'GMD'} ${100 + idx}`,
          airline: carrier.name || 'Partner Airline',
          aircraft: 'Airbus A320neo',
          from_code: leg.origin?.displayCode || fromCode,
          from_city: leg.origin?.city || fromCode,
          from_airport: leg.origin?.name || `${fromCode} Airport`,
          from_time: leg.departure ? leg.departure.slice(11, 16) : '09:30 AM',
          to_code: leg.destination?.displayCode || toCode,
          to_city: leg.destination?.city || toCode,
          to_airport: leg.destination?.name || `${toCode} Airport`,
          to_time: leg.arrival ? leg.arrival.slice(11, 16) : '12:00 PM',
          duration: `${Math.floor(mins / 60)}h ${mins % 60}m`,
          durationMins: mins,
          stops: (leg.stopCount || 0) === 0 ? 'Direct' : `${leg.stopCount} Stop`,
          isDirect: (leg.stopCount || 0) === 0,
          price: Math.round(Number(it.price?.raw || 4499)),
          seats_left: 9,
          cabin_baggage: '7 Kg Cabin',
          checkin_baggage: '15 Kg Check-in',
          baggageKg: 15,
          features: ['RapidAPI Live Fare', 'Instant E-Ticket'],
          tags: ['LIVE API']
        };
      });
    } catch {
      return [];
    }
  },

  /**
   * Search Trains via RapidAPI (IRCTC1)
   * Returns normalized train objects or [] if endpoint is unsubscribed/unavailable.
   */
  async searchTrains({ fromCity = 'Coimbatore', toCity = 'Chennai', journeyDate }) {
    try {
      const host = 'irctc1.p.rapidapi.com';
      const fromCode = STATION_CODE_MAP[fromCity.toLowerCase().trim()] || fromCity.slice(0, 4).toUpperCase();
      const toCode = STATION_CODE_MAP[toCity.toLowerCase().trim()] || toCity.slice(0, 4).toUpperCase();
      const dateStr = journeyDate || new Date().toISOString().split('T')[0];
      const url = `https://${host}/api/v3/trainBetweenStations?fromStationCode=${encodeURIComponent(fromCode)}&toStationCode=${encodeURIComponent(toCode)}&dateOfJourney=${encodeURIComponent(dateStr)}`;
      const res = await fetch(url, { headers: rapidHeaders(host) });
      if (!res.ok) return [];
      const data = await res.json();
      const list = Array.isArray(data?.data) ? data.data : [];

      return list.slice(0, 8).map((tr, idx) => ({
        id: `rapi_tr_${tr.train_number || idx}`,
        train_number: tr.train_number || '12674',
        train_name: tr.train_name || 'Express',
        from_city: fromCity,
        from_station: tr.from_station_name || fromCode,
        from_time: tr.from_std || '06:00',
        to_city: toCity,
        to_station: tr.to_station_name || toCode,
        to_time: tr.to_std || '13:30',
        duration: tr.duration || '7h 30m',
        running_days: tr.run_days || ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        classes: [
          { code: '3A', name: 'AC 3 Tier', fare: 890, status: 'AVL 18', statusType: 'avail' },
          { code: 'SL', name: 'Sleeper', fare: 345, status: 'AVL 42', statusType: 'avail' }
        ],
        tags: ['LIVE IRCTC API']
      }));
    } catch {
      return [];
    }
  },

  /**
   * Search Bus Trips via RapidAPI Bus Booking API
   * Returns normalized bus trip objects or [] if endpoint is unsubscribed/unavailable.
   */
  async searchBuses({ fromCity = 'Coimbatore', toCity = 'Chennai', date }) {
    try {
      const host = 'redbus-bus-booking-api.p.rapidapi.com';
      const dateStr = date || new Date().toISOString().split('T')[0];
      const url = `https://${host}/search?from=${encodeURIComponent(fromCity)}&to=${encodeURIComponent(toCity)}&date=${encodeURIComponent(dateStr)}`;
      const res = await fetch(url, { headers: rapidHeaders(host) });
      if (!res.ok) return [];
      const data = await res.json();
      const buses = Array.isArray(data?.buses) ? data.buses : Array.isArray(data?.data) ? data.data : [];

      return buses.slice(0, 10).map((b, idx) => ({
        id: `rapi_bus_${b.id || idx}`,
        operator_name: b.operatorName || b.travels || 'Partner Travels',
        bus_type: b.busType || 'AC Sleeper (2+1)',
        category: (b.busType || '').toLowerCase().includes('sleeper') ? 'sleeper' : 'seater',
        is_ac: !(b.busType || '').toLowerCase().includes('non-ac'),
        from_city: fromCity,
        to_city: toCity,
        departure_time: b.departureTime || '21:30',
        arrival_time: b.arrivalTime || '05:45',
        duration: b.duration || '8h 15m',
        fare: Number(b.fare || b.price || 799),
        rating: Number(b.rating || 4.4),
        available_seats: Number(b.availableSeats || 16),
        amenities: b.amenities || ['Live Tracking', 'Charging Point', 'Water Bottle'],
        source: 'rapidapi'
      }));
    } catch {
      return [];
    }
  }
};

export default API;
