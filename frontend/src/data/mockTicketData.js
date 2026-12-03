// Comprehensive Mock Dataset for GoMo Deals Live Ticketing & Travel System

export const MOCK_CITIES = [
  { name: 'Coimbatore', state: 'Tamil Nadu', isTop: true },
  { name: 'Chennai', state: 'Tamil Nadu', isTop: true },
  { name: 'Bengaluru', state: 'Karnataka', isTop: true },
  { name: 'Mumbai', state: 'Maharashtra', isTop: true },
  { name: 'Hyderabad', state: 'Telangana', isTop: true },
  { name: 'Delhi-NCR', state: 'National Capital', isTop: true },
  { name: 'Kochi', state: 'Kerala', isTop: true },
  { name: 'Madurai', state: 'Tamil Nadu', isTop: false },
  { name: 'Tiruppur', state: 'Tamil Nadu', isTop: false },
  { name: 'Salem', state: 'Tamil Nadu', isTop: false }
];

export const MOCK_MOVIES = [
  {
    id: 'mov_street_fighter',
    title: 'Street Fighter (2026)',
    genre: ['Action', 'Adventure', 'Sci-Fi', 'Thriller'],
    rating: 8.9,
    votes: '42.8K',
    bookedCount: '50.7K+ booked',
    duration: '1h 59m',
    certificate: 'UA16+',
    release_date: '2026-10-16',
    interested_count: '50.7K+',
    description: 'Once inseparable fighters, Ryu and Ken are drawn out of their fractured lives when a covert force pulls them into the next World Warrior Tournament.',
    synopsis: 'Once inseparable fighters, Ryu and Ken are drawn out of their fractured lives when a covert force pulls them into the next World Warrior Tournament. What appears to be a contest of strength soon reveals a far more dangerous agenda, pushing them into a relentless battle not just for victory, but for survival against M. Bison and the shadowy syndicate of Shadaloo.',
    poster: '/images/action_poster_1780401266913.png',
    backdrop: '/images/cinematic_backdrop_1_1780401309164.png',
    trailer_url: 'Way9Dexny3w',
    languages: ['English', 'Tamil', 'Hindi', 'Telugu'],
    formats: ['2D', 'IMAX 2D', 'MX4D', 'DOLBY ATMOS', '2D SCREEN X'],
    is_promoted: true,
    is_popular: true,
    language: 'English',
    is_active: true,
    cast: [
      { name: 'Mike Moh', role: 'Ryu', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' },
      { name: 'Christian Howard', role: 'Ken Masters', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200' },
      { name: 'Natasha Liu Bordizzo', role: 'Chun-Li', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200' },
      { name: 'Alan Ritchson', role: 'Major Guile', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
      { name: 'Hiroyuki Sanada', role: 'Master Gouken', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' },
      { name: 'Jon Foo', role: 'Vega', image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200' }
    ],
    crew: [
      { name: 'Chad Stahelski', role: 'Director', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200' },
      { name: 'Derek Kolstad', role: 'Writer', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200' },
      { name: 'Hans Zimmer', role: 'Music Composer', image: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&q=80&w=200' }
    ]
  },
  {
    id: 'mov_coolie',
    title: 'Coolie',
    genre: ['Action', 'Drama', 'Thriller'],
    rating: 9.2,
    votes: '118.2K',
    bookedCount: '120.4K+ booked',
    duration: '2h 45m',
    certificate: 'UA16+',
    release_date: '2026-10-24',
    interested_count: '120.4K+',
    description: 'Superstar Rajinikanth stars in Lokesh Kanagaraj high-octane gold syndicate and port heist thriller.',
    synopsis: 'A stylish former ports operative is drawn into an underground syndicate war when a long-guarded consignment surfaces along the southern coast.',
    poster: '/images/real/poster_7.jpg',
    backdrop: '/images/real/backdrop_7.jpg',
    trailer_url: 'jxCRlebisbw',
    languages: ['Tamil', 'Telugu', 'Hindi', 'Kannada'],
    formats: ['2D', 'IMAX 2D', 'DOLBY ATMOS'],
    is_popular: true,
    language: 'Tamil',
    is_active: true,
    cast: [
      { name: 'Rajinikanth', role: 'Deva', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200' },
      { name: 'Nagarjuna', role: 'Simon', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200' },
      { name: 'Soubin Shahir', role: 'Dayal', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200' },
      { name: 'Shruti Haasan', role: 'Preethi', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200' }
    ],
    crew: [
      { name: 'Lokesh Kanagaraj', role: 'Director', image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200' },
      { name: 'Anirudh Ravichander', role: 'Music Composer', image: 'https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?auto=format&fit=crop&q=80&w=200' }
    ]
  },
  {
    id: 'mov_devara',
    title: 'Devara - Part 1',
    genre: ['Action', 'Drama', 'Thriller'],
    rating: 8.6,
    votes: '74.5K',
    bookedCount: '88.1K+ booked',
    duration: '2h 58m',
    certificate: 'UA16+',
    release_date: '2026-10-18',
    interested_count: '88.1K+',
    description: 'An epic coastal saga of courage, betrayal, and generational vengeance spanning the Bay of Bengal.',
    synopsis: 'Devara, a fearless sea guardian, defends his coastal tribe against ruthless mercenaries and clandestine maritime cartels.',
    poster: '/images/real/poster_8.jpg',
    backdrop: '/images/real/backdrop_8.jpg',
    trailer_url: 'Way9Dexny3w',
    languages: ['Telugu', 'Tamil', 'Hindi', 'Malayalam', 'Kannada'],
    formats: ['2D', '3D', 'IMAX 3D'],
    is_popular: true,
    language: 'Telugu',
    is_active: true
  },
  {
    id: 'mov_anbil_avan',
    title: 'Anbil Avan',
    genre: ['Romance', 'Drama', 'Family'],
    rating: 8.4,
    votes: '26.1K',
    bookedCount: '34.5K+ booked',
    duration: '2h 22m',
    certificate: 'U',
    release_date: '2026-10-16',
    interested_count: '34.5K+',
    description: 'An emotional romance celebrating lifelong loyalty, redemption, and musical serenity in the hills.',
    synopsis: 'Two childhood soulmates reunite in the hills of the Nilgiris, navigating family obligations and heartfelt promises.',
    poster: '/images/real/poster_9.jpg',
    backdrop: '/images/real/backdrop_9.jpg',
    trailer_url: 'Po3jStA673E',
    languages: ['Tamil', 'Malayalam'],
    formats: ['2D', 'DOLBY ATMOS'],
    is_popular: false,
    language: 'Tamil',
    is_active: true
  },
  {
    id: 'mov_dune2',
    title: 'Dune: Part Two',
    genre: ['Action', 'Sci-Fi', 'Adventure'],
    rating: 8.8,
    votes: '92.3K',
    bookedCount: '65.2K+ booked',
    duration: '2h 46m',
    certificate: 'UA16+',
    release_date: '2026-10-12',
    interested_count: '65.2K+',
    description: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
    synopsis: 'Paul Atreides faces a choice between the love of his life and the fate of the universe on Arrakis.',
    poster: '/images/real/poster_1.jpg',
    backdrop: '/images/real/backdrop_1.jpg',
    trailer_url: 'Way9Dexny3w',
    languages: ['English', 'Hindi'],
    formats: ['2D', 'IMAX 2D', '4DX'],
    is_popular: true,
    language: 'English',
    is_active: true
  },
  {
    id: 'mov_kungfu4',
    title: 'Kung Fu Panda 4',
    genre: ['Animation', 'Family', 'Comedy'],
    rating: 7.9,
    votes: '38.6K',
    bookedCount: '29.4K+ booked',
    duration: '1h 34m',
    certificate: 'U',
    release_date: '2026-10-10',
    interested_count: '29.4K+',
    description: 'Po must train a new warrior when he is chosen to become the spiritual leader of the Valley of Peace.',
    synopsis: 'After Po is tapped to become the Spiritual Leader of the Valley of Peace, he teams up with a sly fox thief against a shape-shifting sorceress.',
    poster: '/images/real/poster_2.jpg',
    backdrop: '/images/real/backdrop_2.jpg',
    trailer_url: 'Po3jStA673E',
    languages: ['English', 'Tamil', 'Hindi', 'Telugu'],
    formats: ['2D', '3D'],
    is_popular: false,
    language: 'English',
    is_active: true
  },
  {
    id: 'mov_conjuring_echo',
    title: 'Whispers of the Manor',
    genre: ['Horror', 'Thriller'],
    rating: 8.3,
    votes: '21.8K',
    bookedCount: '24.1K+ booked',
    duration: '2h 06m',
    certificate: 'A',
    release_date: '2026-10-20',
    interested_count: '24.1K+',
    description: 'A paranormal archivist uncovers a century-old sound recording that awakens a dormant presence in an abandoned Nilgiri estate.',
    synopsis: 'A chilling atmospheric horror thriller set amidst mist-shrouded colonial bungalows.',
    poster: '/images/real/poster_3.jpg',
    backdrop: '/images/real/backdrop_3.jpg',
    trailer_url: 'Way9Dexny3w',
    languages: ['English', 'Tamil', 'Malayalam', 'Hindi'],
    formats: ['2D', 'DOLBY ATMOS', '4DX'],
    is_popular: false,
    language: 'English',
    is_active: true
  },
  {
    id: 'mov_family_express',
    title: 'Kudumba Kondattam',
    genre: ['Comedy', 'Family', 'Drama'],
    rating: 8.7,
    votes: '31.4K',
    bookedCount: '38.9K+ booked',
    duration: '2h 18m',
    certificate: 'U',
    release_date: '2026-10-22',
    interested_count: '38.9K+',
    description: 'Three generations pack into a vintage tempo traveller for a chaotic wedding road trip from Coimbatore to Kanyakumari.',
    synopsis: 'A heartwarming laugh-out-loud family entertainer filled with nostalgia, music, and comic misadventures.',
    poster: '/images/comedy_poster_1780401294770.png',
    backdrop: '/images/real/backdrop_4.jpg',
    trailer_url: 'Po3jStA673E',
    languages: ['Tamil', 'Telugu', 'Kannada'],
    formats: ['2D'],
    is_popular: true,
    language: 'Tamil',
    is_active: true
  }
];

export const MOCK_COMING_SOON_MOVIES = [
  {
    id: 'cs_avengers_doomsday',
    title: 'Doomsday Horizon',
    releaseDate: '18 Dec 2026',
    language: 'English, Tamil, Hindi',
    genre: ['Sci-Fi', 'Action', 'Adventure'],
    poster: '/images/sci_fi_poster_1780401252835.png',
    interested: '142K+ Interested',
    formatBadge: 'IMAX 3D'
  },
  {
    id: 'cs_kantara_ch2',
    title: 'Mystic Forest: Chapter 1',
    releaseDate: '25 Dec 2026',
    language: 'Kannada, Tamil, Telugu, Hindi',
    genre: ['Drama', 'Thriller', 'Fantasy'],
    poster: '/images/fantasy_poster_1780401279813.png',
    interested: '98.5K+ Interested',
    formatBadge: 'DOLBY ATMOS'
  },
  {
    id: 'cs_malayalam_thriller',
    title: 'Midnight Backwaters',
    releaseDate: '01 Jan 2027',
    language: 'Malayalam, Tamil',
    genre: ['Thriller', 'Mystery', 'Drama'],
    poster: '/images/real/poster_5.jpg',
    interested: '41.2K+ Interested',
    formatBadge: '4K LASER'
  },
  {
    id: 'cs_sky_odyssey',
    title: 'Vaanam Beyond',
    releaseDate: '14 Jan 2027',
    language: 'Tamil, Telugu',
    genre: ['Family', 'Drama', 'Romance'],
    poster: '/images/real/poster_6.jpg',
    interested: '63.0K+ Interested',
    formatBadge: '2D & ATMOS'
  }
];

export const MOCK_CINEMAS = [
  {
    id: 'cin_broadway',
    name: 'Broadway Cinemas: 4K IMAX & Laser',
    location: 'Off Avinashi Road, Goldwins, Coimbatore',
    distance: '2.4 km',
    availableShows: 18,
    facilities: ['IMAX 2D', '4K Laser', 'Dolby Atmos', 'Recliner Lounges', 'Valet Parking'],
    rating: 4.9,
    startingPrice: 190
  },
  {
    id: 'cin_kg',
    name: 'KG Cinemas: 4K Dolby Atmos',
    location: 'Race Course Road, Coimbatore',
    distance: '3.1 km',
    availableShows: 14,
    facilities: ['4K Projection', 'Dolby Atmos', 'XL Slider Seats', 'Express Snack Counter'],
    rating: 4.8,
    startingPrice: 160
  },
  {
    id: 'cin_inox_prozone',
    name: 'INOX: Prozone Mall',
    location: 'Sathy Road, Saravanampatti, Coimbatore',
    distance: '5.8 km',
    availableShows: 22,
    facilities: ['4DX', 'INSIGNIA', 'Dolby 7.1', 'Wheelchair Friendly', 'Mall Food Court'],
    rating: 4.7,
    startingPrice: 210
  },
  {
    id: 'cin_pvr_brookefields',
    name: 'PVR: Brookefields Mall',
    location: 'Krishnasamy Road, RS Puram, Coimbatore',
    distance: '3.9 km',
    availableShows: 20,
    facilities: ['PVR LUXE', 'P[XL]', 'Dolby Atmos', 'Gourmet Concession'],
    rating: 4.8,
    startingPrice: 200
  }
];

export const MOCK_TODAYS_SHOWS = [
  {
    id: 'show_sf_broadway_1',
    showtimeId: 'sh_101',
    movieId: 'mov_street_fighter',
    movieTitle: 'Street Fighter (2026)',
    language: 'English • IMAX 2D',
    cinema: 'Broadway Cinemas: 4K IMAX',
    timings: [
      { time: '10:30 AM', seatsLeft: 48, price: 240, format: 'IMAX 2D' },
      { time: '01:45 PM', seatsLeft: 22, price: 280, format: 'IMAX 2D' },
      { time: '06:15 PM', seatsLeft: 14, price: 320, format: 'IMAX 2D' },
      { time: '09:45 PM', seatsLeft: 64, price: 260, format: 'DOLBY ATMOS' }
    ]
  },
  {
    id: 'show_coolie_kg_1',
    showtimeId: 'sh_102',
    movieId: 'mov_coolie',
    movieTitle: 'Coolie',
    language: 'Tamil • DOLBY ATMOS',
    cinema: 'KG Cinemas: 4K Dolby Atmos',
    timings: [
      { time: '09:30 AM', seatsLeft: 32, price: 190, format: '4K ATMOS' },
      { time: '01:20 PM', seatsLeft: 11, price: 210, format: '4K ATMOS' },
      { time: '05:00 PM', seatsLeft: 9, price: 220, format: '4K ATMOS' },
      { time: '09:00 PM', seatsLeft: 41, price: 210, format: '4K ATMOS' }
    ]
  },
  {
    id: 'show_dune_inox_1',
    showtimeId: 'sh_103',
    movieId: 'mov_dune2',
    movieTitle: 'Dune: Part Two',
    language: 'English • 4DX',
    cinema: 'INOX: Prozone Mall',
    timings: [
      { time: '11:15 AM', seatsLeft: 52, price: 310, format: '4DX' },
      { time: '03:30 PM', seatsLeft: 28, price: 340, format: '4DX' },
      { time: '07:45 PM', seatsLeft: 19, price: 360, format: '4DX' }
    ]
  },
  {
    id: 'show_kudumba_pvr_1',
    showtimeId: 'sh_104',
    movieId: 'mov_family_express',
    movieTitle: 'Kudumba Kondattam',
    language: 'Tamil • 2D',
    cinema: 'PVR: Brookefields Mall',
    timings: [
      { time: '10:00 AM', seatsLeft: 76, price: 180, format: '2D' },
      { time: '02:15 PM', seatsLeft: 45, price: 200, format: '2D' },
      { time: '06:45 PM', seatsLeft: 29, price: 220, format: '2D' }
    ]
  }
];

export const MOCK_CONCESSIONS = [
  {
    id: 'snk_caramel_combo',
    name: 'Jumbo Caramel Popcorn + 2 Pepsi Combo',
    category: 'Combos',
    price: 340,
    mrp: 450,
    tag: 'SAVE ₹110',
    desc: 'Freshly popped gourmet caramel tub (180g) paired with two chilled regular colas.',
    image: 'https://images.unsplash.com/photo-1585647347384-2593bc35786b?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'snk_butter_popcorn',
    name: 'Classic Theatre Butter Popcorn (Large)',
    category: 'Popcorn',
    price: 220,
    mrp: 280,
    tag: 'BESTSELLER',
    desc: 'Warm golden kernels tossed in signature creamy cinema butter.',
    image: 'https://images.unsplash.com/photo-1578849278619-e73505e9610f?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'snk_nachos_salsa',
    name: 'Loaded Peri-Peri Nachos & Cheese Dip',
    category: 'Pre-order Snacks',
    price: 260,
    mrp: 320,
    tag: 'CRISPY FAVORITE',
    desc: 'Crispy tortilla chips topped with warm jalapeno cheddar dip and tangy tomato salsa.',
    image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'snk_cold_brew_shake',
    name: 'Iced Belgian Mocha & Sparkling Mojito Duo',
    category: 'Drinks',
    price: 240,
    mrp: 310,
    tag: 'REFRESHING',
    desc: 'Barista-crafted chilled coffee & mint cooler delivered to your seat row.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600'
  }
];

export const MOCK_EVENTS = [
  {
    id: 'evt_gnr',
    title: "Guns N' Roses - Bandland World Tour",
    category: 'Concerts',
    genre: 'Rock / Arena Tour',
    artist: "Guns N' Roses",
    date: '14 Nov 2026',
    time: '06:30 PM',
    venue: 'NICE Grounds, Tumkur Road',
    city: 'Bengaluru',
    cityMatch: ['Bengaluru', 'Chennai', 'Coimbatore'],
    price: 3499,
    rating: 4.9,
    votes: '14.2K',
    age_limit: '16+ Only',
    duration: '3h 30m',
    languages: ['English'],
    entryFormat: 'Standing Zones + Elevated VIP Decks • Gates Open 04:00 PM',
    phaseStatus: 'Phase 2 Selling Fast',
    cover_image: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=1200',
    description: "Rock icons Axl Rose, Slash and Duff McKagan headline Bengaluru's open-air arena with stadium-scale acoustics, pyrotechnics, and classic anthems including 'Sweet Child O' Mine' and 'November Rain'.",
    terms: 'RFID wristband exchange at Gate 1–4. Valid government ID mandatory. Outside F&B, power banks & DSLR cameras strictly prohibited.',
    organizer: 'GoMo Live & Bandland Touring',
    tiers: [
      { id: 'fanpit', name: 'Super Fan Pit (Front Barricade)', price: 6999, description: 'Closest standing enclosure directly in front of the stage catwalk with dedicated entry lane & bar.' },
      { id: 'vip', name: 'VIP Elevated Deck Lounge', price: 5499, description: 'Raised viewing deck, shaded lounge access, AC restrooms & curated F&B stalls.' },
      { id: 'ga_p2', name: 'General Admission (Phase 2)', price: 3499, description: 'Open-ground festival lawn with panoramic LED delay towers & surround audio.' }
    ]
  },
  {
    id: 'evt_ar_rahman',
    title: 'A.R. Rahman Live in Symphony',
    category: 'Concerts',
    genre: 'Symphony / Film Music / Sufi',
    artist: 'A.R. Rahman & The Philharmonic Ensemble',
    date: '22 Nov 2026',
    time: '07:00 PM',
    venue: 'Jawaharlal Nehru Indoor Stadium',
    city: 'Chennai',
    cityMatch: ['Chennai', 'Coimbatore', 'Madurai'],
    price: 1499,
    rating: 4.95,
    votes: '28.6K',
    age_limit: 'All Ages (5+ ticketed)',
    duration: '3h 15m',
    languages: ['Tamil', 'Hindi'],
    entryFormat: 'Reserved Stadium Seating & Floor Orchestra • Gates Open 05:00 PM',
    phaseStatus: 'Limited Seats Left',
    cover_image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=1200',
    description: 'Oscar & Grammy winner A.R. Rahman conducts a 75-piece live symphony featuring celebrated South Indian vocalists and iconic compositions spanning three decades.',
    terms: 'E-ticket QR scan directly at Stadium Gates 2 & 4. Complimentary parking for Diamond pass holders.',
    organizer: 'GoMo Entertainment Live',
    tiers: [
      { id: 'diamond', name: 'Diamond Floor Orchestra', price: 4999, description: 'Direct front-of-stage acoustic seats near maestro podium with souvenir pass.' },
      { id: 'gold', name: 'Gold Lower Pavilion', price: 2799, description: 'Elevated lower-tier seats with unobstructed sightlines.' },
      { id: 'silver', name: 'Silver Upper Gallery', price: 1499, description: 'Upper gallery stadium seating with clear stage LED coverage.' }
    ]
  },
  {
    id: 'evt_lollapalooza_indie',
    title: 'Lollapalooza & Indie Echoes Festival',
    category: 'Concerts',
    genre: 'Multi-Genre Music Festival',
    artist: 'The Raghu Dixit Project, Prateek Kuhad & Global Headliners',
    date: '06 Dec 2026',
    time: '03:00 PM',
    venue: 'Mahalaxmi Race Course',
    city: 'Mumbai',
    cityMatch: ['Mumbai', 'Bengaluru', 'Delhi-NCR'],
    price: 2999,
    rating: 4.9,
    votes: '31.5K',
    age_limit: '18+ Recommended (12+ with Guardian)',
    duration: '8h 00m (4 Stages)',
    languages: ['English', 'Hindi'],
    entryFormat: 'Full-Day Multi-Stage Festival Wristband • Free Water Refill Stations',
    phaseStatus: 'Early Bird Open',
    cover_image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=1200',
    description: 'Four sprawling outdoor stages uniting indie folk, electronic dance music, alt-rock, and curated artisan food villages at Mumbai’s iconic heritage racecourse.',
    terms: 'Cashless NFC festival wristband provided on entry. Re-entry allowed before 6:00 PM with band intact.',
    organizer: 'GoMo Festival Network',
    tiers: [
      { id: 'lolla_vip', name: 'VIP Festival Pass (4-Stage Deck)', price: 7999, description: 'Access to shaded VIP decks at all 4 stages, golf-cart shuttles & AC washrooms.' },
      { id: 'lolla_ga', name: 'GA Weekend Day Pass', price: 2999, description: 'Access to all 4 live music stages, art installations & food flea market.' }
    ]
  },
  {
    id: 'evt_anirudh_kovai',
    title: 'Anirudh Hukum Arena Night - Coimbatore',
    category: 'Concerts',
    genre: 'Kollywood Rock / EDM',
    artist: 'Anirudh Ravichander Live Band',
    date: '19 Dec 2026',
    time: '06:45 PM',
    venue: 'CODISSIA Open Grounds',
    city: 'Coimbatore',
    cityMatch: ['Coimbatore', 'Salem', 'Tiruppur', 'Chennai'],
    price: 1299,
    rating: 4.96,
    votes: '39.8K',
    age_limit: '12+ Years',
    duration: '3h 30m',
    languages: ['Tamil', 'Telugu'],
    entryFormat: 'Standing Fan Pit + Seated VIP Pavilions • Gates Open 04:30 PM',
    phaseStatus: '88% Sold Out',
    cover_image: 'https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&q=80&w=1200',
    description: 'Coimbatore’s biggest musical spectacle! High-decibel live concert featuring chartbusters from Leo, Jailer, Vikram & Coolie with laser choreography.',
    terms: 'No outside water bottles. Hydration counters available inside every enclosure.',
    organizer: 'GoMo Live South',
    tiers: [
      { id: 'hukum_pit', name: 'Hukum Fan Pit (Stage Front)', price: 3999, description: 'Right beside the main catwalk with pyrotechnic views.' },
      { id: 'vip_sit', name: 'VIP Seated Lounge', price: 2499, description: 'Cushioned reserved seats in elevated side stands.' },
      { id: 'ga_early', name: 'GA Ground Standing', price: 1299, description: 'Main arena standing zone with giant dual screens.' }
    ]
  },
  {
    id: 'evt_zakir',
    title: 'Zakir Khan - Papa Yaar Live India Tour',
    category: 'Stand-up Comedy',
    genre: 'Observational & Shayari Comedy',
    artist: 'Zakir Khan',
    date: '28 Nov 2026',
    time: '08:00 PM',
    venue: 'The Music Academy, TTK Road',
    city: 'Chennai',
    cityMatch: ['Chennai', 'Bengaluru', 'Coimbatore'],
    price: 799,
    rating: 4.92,
    votes: '19.4K',
    age_limit: '16+ Recommended',
    duration: '1h 45m',
    languages: ['Hindi'],
    entryFormat: 'Reserved Auditorium Seats • Strict No Recording Policy',
    phaseStatus: 'Selling Fast',
    cover_image: 'https://images.unsplash.com/photo-1585699324551-f6c309eedeca?auto=format&fit=crop&q=80&w=1200',
    description: "The 'Sakht Launda' returns with a brand-new storytelling special celebrating fathers, middle-class growing pains, and heartfelt humor.",
    terms: 'Doors close strictly 10 minutes prior to showtime. Phone flash and video recording strictly prohibited.',
    organizer: 'OML Entertainment & GoMo Comedy',
    tiers: [
      { id: 'plat', name: 'Front Orchestra Stalls (Rows A–D)', price: 1999, description: 'Unmatched front-row auditorium acoustics & stage proximity.' },
      { id: 'exec', name: 'Executive Stalls (Ground Floor)', price: 1299, description: 'Central cushioned seats in the main hall.' },
      { id: 'balc', name: 'Balcony Elevated View', price: 799, description: 'Elevated first-floor theatre seats.' }
    ]
  },
  {
    id: 'evt_anubhav',
    title: 'Anubhav Singh Bassi - Kisi Ko Batana Mat',
    category: 'Stand-up Comedy',
    genre: 'Storytelling Comedy',
    artist: 'Anubhav Singh Bassi',
    date: '05 Dec 2026',
    time: '07:30 PM',
    venue: 'CODISSIA Auditorium, Hall E',
    city: 'Coimbatore',
    cityMatch: ['Coimbatore', 'Salem', 'Tiruppur'],
    price: 699,
    rating: 4.85,
    votes: '12.1K',
    age_limit: '16+ Years',
    duration: '1h 30m',
    languages: ['Hindi'],
    entryFormat: 'Theatre Seating (FCFS within Tier) • AC Venue',
    phaseStatus: 'Fast Filling',
    cover_image: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200',
    description: "Unfiltered storytelling unpacking hostel misadventures, courtroom comedy, and relatable Indian family chaos.",
    terms: 'Seats within each tier allocated on arrival. Snack counters open in lobby.',
    organizer: 'GoMo Comedy Club',
    tiers: [
      { id: 'gold', name: 'Gold Front Block', price: 1499, description: 'Rows 1–10 priority stage-facing seats.' },
      { id: 'silver', name: 'Silver Hall Pass', price: 699, description: 'General tier cushioned auditorium seating.' }
    ]
  },
  {
    id: 'evt_rahul_sub',
    title: 'Rahul Subramanian - Who Are You?',
    category: 'Stand-up Comedy',
    genre: 'Crowd Work & Improv',
    artist: 'Rahul Subramanian',
    date: '12 Dec 2026',
    time: '06:00 PM & 08:30 PM',
    venue: 'The Comedy Theatre, Indiranagar',
    city: 'Bengaluru',
    cityMatch: ['Bengaluru', 'Chennai', 'Mumbai'],
    price: 599,
    rating: 4.89,
    votes: '9.6K',
    age_limit: '18+ Only',
    duration: '1h 20m',
    languages: ['English', 'Hindi'],
    entryFormat: 'Intimate Comedy Club Table & Tier Seating • ₹199 F&B Cover Optional',
    phaseStatus: '2 Shows Tonight',
    cover_image: 'https://images.unsplash.com/photo-1527224857830-43a7acc85260?auto=format&fit=crop&q=80&w=1200',
    description: "100% unscripted crowd work and razor-sharp observational comedy in an intimate Bangalore comedy cellar setting.",
    terms: 'Front-row guests are encouraged to participate in friendly banter. Strictly 18+.',
    organizer: 'The Underground Comedy Circuit',
    tiers: [
      { id: 'table_vip', name: 'Front Cabaret Table (Includes ₹200 F&B)', price: 1199, description: 'Direct front-row club table with ₹200 redeemable snack voucher.' },
      { id: 'club_std', name: 'Standard Club Seating', price: 599, description: 'Elevated gallery club seating with clear sightlines.' }
    ]
  },
  {
    id: 'evt_praveen_tamil',
    title: 'Praveen Kumar - Retired NOT Hurt (Tamil Special)',
    category: 'Stand-up Comedy',
    genre: 'Clean Family & Regional Comedy',
    artist: 'Praveen Kumar & Evam Standup Tamasha',
    date: '15 Dec 2026',
    time: '07:00 PM',
    venue: 'Medai - The Stage, RS Puram',
    city: 'Coimbatore',
    cityMatch: ['Coimbatore', 'Chennai', 'Madurai'],
    price: 499,
    rating: 4.91,
    votes: '8.4K',
    age_limit: 'Family Friendly (12+)',
    duration: '1h 35m',
    languages: ['Tamil', 'English'],
    entryFormat: 'Black-Box Studio Seating • Family Friendly Clean Set',
    phaseStatus: 'Selling Fast',
    cover_image: 'https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&q=80&w=1200',
    description: "South India's beloved clean comedy veteran brings razor-sharp Tamil family observations, 90s nostalgia, and cricket tales live to Coimbatore & Chennai.",
    terms: '100% clean family comedy show. Wheelchair accessible studio venue.',
    organizer: 'Evam Standup Tamasha',
    tiers: [
      { id: 'front_st', name: 'Front Row Studio Pass', price: 899, description: 'First two rows right next to the performer mic.' },
      { id: 'std_st', name: 'Standard Gallery Pass', price: 499, description: 'Comfortable tiered black-box seating.' }
    ]
  },
  {
    id: 'evt_ipl_csk_rcb',
    title: 'TATA IPL 2026: CSK vs RCB Blockbuster',
    category: 'Sports',
    genre: 'Cricket / T20',
    artist: 'Chennai Super Kings vs Royal Challengers',
    date: '25 Oct 2026',
    time: '07:30 PM',
    venue: 'M. A. Chidambaram Stadium (Chepauk)',
    city: 'Chennai',
    cityMatch: ['Chennai', 'Coimbatore', 'Bengaluru'],
    price: 1200,
    rating: 4.95,
    votes: '64.5K',
    age_limit: 'All Ages',
    duration: '4h 00m',
    languages: ['Live Stadium Action'],
    cover_image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=1200',
    description: "The Southern Derby ignited under the floodlights of Chepauk in a high-stakes T20 encounter.",
    terms: 'Collect official wristband at Box Office. No power banks or outside bottles allowed.',
    organizer: 'BCCI & Tamil Nadu Cricket Association',
    tiers: [
      { id: 'hospitality', name: 'Pavilion Terrace Hospitality', price: 7500, description: 'AC lounge, gourmet buffet, and terrace seats.' },
      { id: 'c_lower', name: 'C & D Lower Tier', price: 2500, description: 'Boundary-side chairs behind dugouts.' },
      { id: 'k_upper', name: 'J & K Upper Stands', price: 1200, description: 'Panoramic view of the pitch.' }
    ]
  },
  {
    id: 'evt_ponniyin_selvan',
    title: 'Ponniyin Selvan - The Grand Stage Spectacle',
    category: 'Theatre',
    genre: 'Historical Drama',
    artist: 'Magic Lantern Theatre & Cholamandalam Troupe',
    date: '08 Nov 2026',
    time: '06:00 PM',
    venue: 'Kalasangam Auditorium, Race Course',
    city: 'Coimbatore',
    cityMatch: ['Coimbatore', 'Chennai', 'Madurai'],
    price: 450,
    rating: 4.9,
    votes: '7.8K',
    age_limit: 'All Ages',
    duration: '2h 45m',
    languages: ['Tamil'],
    cover_image: 'https://images.unsplash.com/photo-1469488865564-c2de10f69f96?auto=format&fit=crop&q=80&w=1200',
    description: "Kalki's magnum opus brought to life with over 40 classically trained stage actors, live percussion, and Chola era costume craft.",
    terms: 'Family friendly event. 15-minute intermission between Act 1 and Act 2.',
    organizer: 'Tamil Nadu Theatre Arts Collective',
    tiers: [
      { id: 'royal', name: 'Chola Royal Box', price: 1200, description: 'Front orchestra seats with program booklet.' },
      { id: 'first', name: 'First Class Row', price: 750, description: 'Mid-auditorium cushioned seating.' },
      { id: 'second', name: 'Second Class Row', price: 450, description: 'Rear auditorium seating.' }
    ]
  }
];

export const MOCK_COUPONS = [
  { code: 'GOMO10', discountPercent: 10, maxDiscount: 200, minOrder: 0, description: '10% instant off on all ticket bookings' },
  { code: 'MOVIE20', discountPercent: 20, maxDiscount: 150, minOrder: 250, description: '20% off up to ₹150 for cinema & snacks' },
  { code: 'WELCOME50', flatDiscount: 50, minOrder: 200, description: 'Flat ₹50 welcome discount for GoMo users' },
  { code: 'COPPER100', flatDiscount: 100, minOrder: 400, description: 'Flat ₹100 off with ICICI & HDFC Cards' }
];

// Helper functions
export function getMovieById(id) {
  return MOCK_MOVIES.find(m => m.id === id) || MOCK_MOVIES[0];
}

export function getEventById(id) {
  return MOCK_EVENTS.find(e => e.id === id) || null;
}

export function filterEvents({ category, city, query, maxPrice, sortBy }) {
  let list = [...MOCK_EVENTS];

  if (category && category !== 'all') {
    list = list.filter(e => e.category.toLowerCase() === category.toLowerCase());
  }

  if (city && city !== 'all') {
    list = list.filter(e => !e.cityMatch || e.cityMatch.some(c => c.toLowerCase() === city.toLowerCase()));
  }

  if (query && query.trim()) {
    const q = query.toLowerCase().trim();
    list = list.filter(e => 
      e.title.toLowerCase().includes(q) ||
      e.artist.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.category.toLowerCase().includes(q)
    );
  }

  if (maxPrice) {
    list = list.filter(e => e.price <= maxPrice);
  }

  if (sortBy === 'price_asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  }

  return list;
}

// Wishlist LocalStorage Helpers
export function getTicketWishlist() {
  try {
    return JSON.parse(localStorage.getItem('tb_wishlist') || '[]');
  } catch {
    return [];
  }
}

export function toggleTicketWishlist(item) {
  const current = getTicketWishlist();
  const exists = current.some(i => i.id === item.id);
  let updated;
  if (exists) {
    updated = current.filter(i => i.id !== item.id);
  } else {
    updated = [...current, { id: item.id, title: item.title, poster: item.poster || item.cover_image, type: item.category ? 'event' : 'movie' }];
  }
  localStorage.setItem('tb_wishlist', JSON.stringify(updated));
  return !exists;
}

export function isTicketWishlisted(id) {
  const current = getTicketWishlist();
  return current.some(i => i.id === id);
}

// Bookings LocalStorage Helpers
export function getSavedBookings() {
  try {
    const local = JSON.parse(localStorage.getItem('tb_bookings') || '[]');
    if (local && local.length > 0) return local;
  } catch {}
  
  return [
    {
      booking_id: 'GMD-BMS-849201',
      title: 'Street Fighter (2026)',
      theatre: 'KG Cinemas: 4K DOLBY ATMOS, Coimbatore',
      booking_date: '2026-10-18',
      booking_time: '01:20 PM',
      seats: ['A8', 'A9'],
      seat_tier: 'XLSLIDER (₹210.98)',
      total_amount: 497.91,
      status: 'Confirmed',
      qr_code: 'GMD-SF-2026-A8A9-KG',
      type: 'movie',
      poster: '/images/action_poster_1780401266913.png',
      created_at: new Date(Date.now() - 86400000).toISOString()
    },
    {
      booking_id: 'GMD-BMS-302195',
      title: "Guns N' Roses - Bandland World Tour",
      theatre: 'NICE Grounds, Tumkur Road, Bengaluru',
      booking_date: '2026-11-14',
      booking_time: '06:30 PM',
      seats: ['2x Super Fan Pit'],
      seat_tier: 'Super Fan Pit',
      total_amount: 14780.00,
      status: 'Confirmed',
      qr_code: 'GMD-GNR-VIP-02-BLR',
      type: 'event',
      poster: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?auto=format&fit=crop&q=80&w=1200',
      created_at: new Date(Date.now() - 172800000).toISOString()
    }
  ];
}

export function saveBookingRecord(booking) {
  try {
    const current = getSavedBookings();
    const updated = [booking, ...current.filter(b => b.booking_id !== booking.booking_id)];
    localStorage.setItem('tb_bookings', JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save booking to local storage', err);
  }
}

export const MOCK_TRAINS = [
  {
    id: 'tr_20644',
    train_number: '20644',
    train_name: 'Coimbatore - Chennai Central Vande Bharat Express',
    type: 'Vande Bharat',
    from_city: 'Coimbatore',
    from_station: 'Coimbatore Jn (CBE)',
    from_time: '06:00 AM',
    to_city: 'Chennai',
    to_station: 'MGR Chennai Central (MAS)',
    to_time: '11:50 AM',
    duration: '5h 50m',
    departure_days: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat', 'Sun'],
    rating: 4.8,
    speed: '130 km/h',
    classes: [
      { code: 'CC', name: 'AC Chair Car', fare: 1025, status: 'AVAILABLE 84', statusType: 'avail' },
      { code: 'EC', name: 'Exec Chair Car', fare: 1980, status: 'AVAILABLE 16', statusType: 'avail' }
    ],
    amenities: ['Catering Included', 'On-board Wi-Fi', 'Bio Vacuum Toilets', 'GPS Tracking'],
    pantry: 'Hot Veg & Non-Veg Breakfast Included',
    stops: ['Tiruppur (06:33 AM)', 'Erode Jn (07:12 AM)', 'Salem Jn (08:03 AM)', 'Katpadi Jn (10:15 AM)']
  },
  {
    id: 'tr_20643',
    train_number: '20643',
    train_name: 'Chennai Central - Coimbatore Vande Bharat Express',
    type: 'Vande Bharat',
    from_city: 'Chennai',
    from_station: 'MGR Chennai Central (MAS)',
    from_time: '02:25 PM',
    to_city: 'Coimbatore',
    to_station: 'Coimbatore Jn (CBE)',
    to_time: '08:15 PM',
    duration: '5h 50m',
    departure_days: ['Mon', 'Tue', 'Thu', 'Fri', 'Sat', 'Sun'],
    rating: 4.9,
    speed: '130 km/h',
    classes: [
      { code: 'CC', name: 'AC Chair Car', fare: 1025, status: 'AVAILABLE 54', statusType: 'avail' },
      { code: 'EC', name: 'Exec Chair Car', fare: 1980, status: 'AVAILABLE 11', statusType: 'avail' }
    ],
    amenities: ['Evening Snacks', 'Panoramic Windows', 'Infotainment', 'GPS Tracking'],
    pantry: 'High-Tea & Evening Snacks Included',
    stops: ['Katpadi Jn (03:50 PM)', 'Salem Jn (06:00 PM)', 'Erode Jn (06:50 PM)', 'Tiruppur (07:30 PM)']
  },
  {
    id: 'tr_12676',
    train_number: '12676',
    train_name: 'Kovai Superfast Express',
    type: 'Superfast',
    from_city: 'Coimbatore',
    from_station: 'Coimbatore Jn (CBE)',
    from_time: '03:15 PM',
    to_city: 'Chennai',
    to_station: 'MGR Chennai Central (MAS)',
    to_time: '10:50 PM',
    duration: '7h 35m',
    departure_days: ['Daily'],
    rating: 4.5,
    speed: '110 km/h',
    classes: [
      { code: 'SL', name: 'Sleeper', fare: 295, status: 'AVAILABLE 96', statusType: 'avail' },
      { code: 'CC', name: 'AC Chair Car', fare: 680, status: 'AVAILABLE 38', statusType: 'avail' },
      { code: '2A', name: 'AC 2 Tier', fare: 1140, status: 'AVAILABLE 12', statusType: 'avail' }
    ],
    amenities: ['Pantry Car', 'Clean Washrooms', 'Charging Sockets'],
    pantry: 'Pantry Car Available',
    stops: ['Tiruppur', 'Erode Jn', 'Salem Jn', 'Jolarpettai', 'Katpadi Jn', 'Arakkonam']
  },
  {
    id: 'tr_20641',
    train_number: '20641',
    train_name: 'Bengaluru - Coimbatore Uday Double Decker',
    type: 'Superfast',
    from_city: 'Bengaluru',
    from_station: 'KSR Bengaluru (SBC)',
    from_time: '01:40 PM',
    to_city: 'Coimbatore',
    to_station: 'Coimbatore Jn (CBE)',
    to_time: '08:00 PM',
    duration: '6h 20m',
    departure_days: ['Daily except Thu'],
    rating: 4.7,
    speed: '120 km/h',
    classes: [
      { code: 'CC', name: 'AC Chair Car', fare: 645, status: 'AVAILABLE 62', statusType: 'avail' },
      { code: 'EC', name: 'Exec Chair Car', fare: 1290, status: 'AVAILABLE 14', statusType: 'avail' }
    ],
    amenities: ['Double Decker AC Coaches', 'Gourmet Snacks', 'Automatic Vending'],
    pantry: 'Refreshments Available Onboard',
    stops: ['Krishnarajapuram', 'Bangarapet', 'Salem Jn', 'Erode Jn', 'Tiruppur']
  },
  {
    id: 'tr_12007',
    train_number: '12007',
    train_name: 'Chennai - Mysuru Shatabdi Express',
    type: 'Shatabdi',
    from_city: 'Chennai',
    from_station: 'MGR Chennai Central (MAS)',
    from_time: '06:00 AM',
    to_city: 'Bengaluru',
    to_station: 'KSR Bengaluru (SBC)',
    to_time: '10:45 AM',
    duration: '4h 45m',
    departure_days: ['Daily except Wed'],
    rating: 4.7,
    speed: '120 km/h',
    classes: [
      { code: 'CC', name: 'AC Chair Car', fare: 875, status: 'AVAILABLE 48', statusType: 'avail' },
      { code: 'EC', name: 'Executive Anubhuti', fare: 1680, status: 'AVAILABLE 8', statusType: 'avail' }
    ],
    amenities: ['Welcome Drink', 'Hot Breakfast', 'Newspaper', 'Mineral Water'],
    pantry: 'Complimentary Dining Service',
    stops: ['Katpadi Jn', 'Bengaluru Cantt']
  },
  {
    id: 'tr_12008',
    train_number: '12008',
    train_name: 'Bengaluru - Chennai Shatabdi Express',
    type: 'Shatabdi',
    from_city: 'Bengaluru',
    from_station: 'KSR Bengaluru (SBC)',
    from_time: '04:15 PM',
    to_city: 'Chennai',
    to_station: 'MGR Chennai Central (MAS)',
    to_time: '09:10 PM',
    duration: '4h 55m',
    departure_days: ['Daily except Wed'],
    rating: 4.8,
    speed: '120 km/h',
    classes: [
      { code: 'CC', name: 'AC Chair Car', fare: 895, status: 'AVAILABLE 41', statusType: 'avail' },
      { code: 'EC', name: 'Exec Chair Car', fare: 1710, status: 'AVAILABLE 9', statusType: 'avail' }
    ],
    amenities: ['Evening Tea', 'Hot Dinner Included', 'Charging Ports'],
    pantry: 'Complimentary Dinner Included',
    stops: ['Bengaluru Cantt', 'Katpadi Jn']
  },
  {
    id: 'tr_12952',
    train_number: '12952',
    train_name: 'New Delhi - Mumbai Central Tejas Rajdhani Express',
    type: 'Rajdhani',
    from_city: 'Delhi',
    from_station: 'New Delhi (NDLS)',
    from_time: '04:55 PM',
    to_city: 'Mumbai',
    to_station: 'Mumbai Central (MMCT)',
    to_time: '08:35 AM',
    duration: '15h 40m',
    departure_days: ['Daily'],
    rating: 4.9,
    speed: '140 km/h',
    classes: [
      { code: '3A', name: 'AC 3 Tier', fare: 2190, status: 'AVAILABLE 31', statusType: 'avail' },
      { code: '2A', name: 'AC 2 Tier', fare: 3180, status: 'RAC 6', statusType: 'rac' },
      { code: '1A', name: 'First AC', fare: 5290, status: 'AVAILABLE 4', statusType: 'avail' }
    ],
    amenities: ['Bedrolls & Linen', 'Multi-course Dinner', 'Morning Tea', 'Security CCTV'],
    pantry: 'All Meals Included in Ticket',
    stops: ['Kota Jn', 'Ratlam Jn', 'Vadodara Jn', 'Surat', 'Borivali']
  },
  {
    id: 'tr_12626',
    train_number: '12626',
    train_name: 'Kerala Superfast Express',
    type: 'Superfast',
    from_city: 'Delhi',
    from_station: 'New Delhi (NDLS)',
    from_time: '08:10 PM',
    to_city: 'Coimbatore',
    to_station: 'Coimbatore Jn (CBE)',
    to_time: '05:35 AM',
    duration: '33h 25m',
    departure_days: ['Daily'],
    rating: 4.4,
    speed: '110 km/h',
    classes: [
      { code: 'SL', name: 'Sleeper', fare: 840, status: 'WL 18', statusType: 'wl' },
      { code: '3A', name: 'AC 3 Tier', fare: 2210, status: 'AVAILABLE 19', statusType: 'avail' },
      { code: '2A', name: 'AC 2 Tier', fare: 3260, status: 'AVAILABLE 5', statusType: 'avail' }
    ],
    amenities: ['Pantry Car', 'Clean Linen on AC', 'Charging Ports'],
    pantry: 'Pantry Car On-board',
    stops: ['Mathura', 'Agra Cantt', 'Bhopal Jn', 'Nagpur', 'Vijayawada', 'Katpadi', 'Salem', 'Erode']
  }
];

export const MOCK_FLIGHTS = [
  {
    id: 'fl_6e243',
    flight_number: '6E 243',
    airline: 'IndiGo',
    aircraft: 'Airbus A321neo',
    from_city: 'Coimbatore',
    from_code: 'CJB',
    from_airport: 'Coimbatore International Airport',
    from_time: '08:15 AM',
    to_city: 'Delhi',
    to_code: 'DEL',
    to_airport: 'Indira Gandhi Int. Airport (T3)',
    to_time: '11:00 AM',
    duration: '2h 45m',
    durationMins: 165,
    stops: 'Direct',
    isDirect: true,
    price: 4299,
    seats_left: 7,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '15 Kg Check-in',
    baggageKg: 15,
    nearbyAirportNote: 'Also check departures from Kochi (COK)',
    features: ['Fastest Route', '0% Convenience Fee with UPI', 'Instant PNR'],
    tags: ['CHEAPEST', 'FASTEST']
  },
  {
    id: 'fl_ai589',
    flight_number: 'AI 589',
    airline: 'Air India',
    aircraft: 'Airbus A321neo',
    from_city: 'Coimbatore',
    from_code: 'CJB',
    from_airport: 'Coimbatore International Airport',
    from_time: '10:30 AM',
    to_city: 'Delhi',
    to_code: 'DEL',
    to_airport: 'Indira Gandhi Int. Airport (T3)',
    to_time: '01:25 PM',
    duration: '2h 55m',
    durationMins: 175,
    stops: 'Direct',
    isDirect: true,
    price: 4799,
    seats_left: 5,
    cabin_baggage: '8 Kg Cabin',
    checkin_baggage: '20 Kg Check-in',
    baggageKg: 20,
    nearbyAirportNote: 'Includes complimentary hot meal',
    features: ['Best Value', '20 Kg Baggage Included', 'Complimentary Meal'],
    tags: ['BEST VALUE']
  },
  {
    id: 'fl_6e112',
    flight_number: '6E 112',
    airline: 'IndiGo',
    aircraft: 'Airbus A320neo',
    from_city: 'Coimbatore',
    from_code: 'CJB',
    from_airport: 'Coimbatore International Airport',
    from_time: '06:40 AM',
    to_city: 'Chennai',
    to_code: 'MAA',
    to_airport: 'Chennai International Airport (T1)',
    to_time: '07:45 AM',
    duration: '1h 05m',
    durationMins: 65,
    stops: 'Direct',
    isDirect: true,
    price: 2499,
    seats_left: 9,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '15 Kg Check-in',
    baggageKg: 15,
    features: ['On-Time Leader', 'Web Check-in Ready'],
    tags: ['CHEAPEST', 'FASTEST']
  },
  {
    id: 'fl_ai582',
    flight_number: 'AI 582',
    airline: 'Air India',
    aircraft: 'Boeing 737 MAX 8',
    from_city: 'Coimbatore',
    from_code: 'CJB',
    from_airport: 'Coimbatore International Airport',
    from_time: '10:45 AM',
    to_city: 'Bengaluru',
    to_code: 'BLR',
    to_airport: 'Kempegowda Int. Airport (T2)',
    to_time: '11:45 AM',
    duration: '1h 00m',
    durationMins: 60,
    stops: 'Direct',
    isDirect: true,
    price: 3120,
    seats_left: 4,
    cabin_baggage: '8 Kg Cabin',
    checkin_baggage: '20 Kg Check-in',
    baggageKg: 20,
    features: ['Free Hot Snack', '20 Kg Baggage Included', 'Terminal 2 Lounge Access'],
    tags: ['BEST VALUE']
  },
  {
    id: 'fl_ek515',
    flight_number: 'EK 515',
    airline: 'Emirates',
    aircraft: 'Boeing 777-300ER',
    from_city: 'Coimbatore',
    from_code: 'CJB',
    from_airport: 'Coimbatore International Airport',
    from_time: '04:10 AM',
    to_city: 'Dubai',
    to_code: 'DXB',
    to_airport: 'Dubai International Airport (T3)',
    to_time: '06:50 AM',
    duration: '4h 10m',
    durationMins: 250,
    stops: 'Direct',
    isDirect: true,
    price: 12499,
    seats_left: 6,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '30 Kg Check-in',
    baggageKg: 30,
    features: ['30 Kg Check-in Bag', 'ICE In-Flight Entertainment', 'Three-Course Meal'],
    tags: ['BEST VALUE', 'FASTEST']
  },
  {
    id: 'fl_sq529',
    flight_number: 'SQ 529',
    airline: 'Singapore Airlines',
    aircraft: 'Airbus A350-900',
    from_city: 'Chennai',
    from_code: 'MAA',
    from_airport: 'Chennai International Airport (T4)',
    from_time: '11:15 PM',
    to_city: 'Singapore',
    to_code: 'SIN',
    to_airport: 'Singapore Changi Airport (T3)',
    to_time: '06:00 AM',
    duration: '4h 15m',
    durationMins: 255,
    stops: 'Direct',
    isDirect: true,
    price: 8999,
    seats_left: 8,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '25 Kg Check-in',
    baggageKg: 25,
    features: ['World Best Cabin Crew', 'Free KrisWorld Wi-Fi', '25 Kg Baggage'],
    tags: ['BEST VALUE']
  },
  {
    id: 'fl_6e891',
    flight_number: '6E 891',
    airline: 'IndiGo',
    aircraft: 'Airbus A320neo',
    from_city: 'Bengaluru',
    from_code: 'BLR',
    from_airport: 'Kempegowda Int. Airport (T1)',
    from_time: '06:00 AM',
    to_city: 'Delhi',
    to_code: 'DEL',
    to_airport: 'Indira Gandhi Int. Airport (T3)',
    to_time: '08:45 AM',
    duration: '2h 45m',
    durationMins: 165,
    stops: 'Direct',
    isDirect: true,
    price: 4299,
    seats_left: 9,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '15 Kg Check-in',
    baggageKg: 15,
    features: ['Morning Non-Stop', 'Metro Link at T3'],
    tags: ['CHEAPEST']
  },
  {
    id: 'fl_qp1384',
    flight_number: 'QP 1384',
    airline: 'Akasa Air',
    aircraft: 'Boeing 737 MAX 8-200',
    from_city: 'Chennai',
    from_code: 'MAA',
    from_airport: 'Chennai International Airport (T1)',
    from_time: '02:20 PM',
    to_city: 'Mumbai',
    to_code: 'BOM',
    to_airport: 'Chhatrapati Shivaji Maharaj Int. Airport (T1)',
    to_time: '04:10 PM',
    duration: '1h 50m',
    durationMins: 110,
    stops: 'Direct',
    isDirect: true,
    price: 3899,
    seats_left: 5,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '15 Kg Check-in',
    baggageKg: 15,
    features: ['USB-C Power', 'Café Akasa Meals', 'Zero Web Check-in Fee'],
    tags: ['CHEAPEST', 'FASTEST']
  },
  {
    id: 'fl_sg412',
    flight_number: 'SG 412',
    airline: 'SpiceJet',
    aircraft: 'Boeing 737-800',
    from_city: 'Coimbatore',
    from_code: 'CJB',
    from_airport: 'Coimbatore International Airport',
    from_time: '01:15 PM',
    to_city: 'Delhi',
    to_code: 'DEL',
    to_airport: 'Indira Gandhi Int. Airport (T3)',
    to_time: '05:45 PM',
    duration: '4h 30m (1 Stop BLR)',
    durationMins: 270,
    stops: '1 Stop (BLR)',
    isDirect: false,
    price: 3990,
    seats_left: 11,
    cabin_baggage: '7 Kg Cabin',
    checkin_baggage: '15 Kg Check-in',
    baggageKg: 15,
    features: ['Budget Layover Fare', '55m Connection at BLR'],
    tags: ['BUDGET']
  }
];

// =========================================================================
// LIVE TMDB MOVIE API INTEGRATION
// =========================================================================
const TMDB_API_KEY = 'f115c9fe33d19f323a2fc36ff1d6e676';
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_W500 = 'https://image.tmdb.org/t/p/w500';
const TMDB_IMAGE_W1280 = 'https://image.tmdb.org/t/p/w1280';

const TMDB_GENRE_MAP = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  10402: 'Music',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  10770: 'TV Movie',
  53: 'Thriller',
  10752: 'War',
  37: 'Western'
};

const TMDB_LANG_MAP = {
  en: 'English',
  ta: 'Tamil',
  hi: 'Hindi',
  te: 'Telugu',
  ml: 'Malayalam',
  kn: 'Kannada',
  ja: 'Japanese',
  ko: 'Korean',
  fr: 'French',
  es: 'Spanish'
};

const tmdbMovieCache = new Map();

function formatTmdbVotes(count) {
  const n = Number(count || 0);
  if (n >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n || 120);
}

function formatTmdbRuntime(minutes) {
  const m = Number(minutes || 0);
  if (!m) return '2h 15m';
  const hrs = Math.floor(m / 60);
  const mins = m % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

function pickBestYoutubeTrailer(videos) {
  if (!Array.isArray(videos)) return null;
  return (
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer' && v.official) ||
    videos.find((v) => v.site === 'YouTube' && v.type === 'Trailer') ||
    videos.find((v) => v.site === 'YouTube' && v.type === 'Teaser' && v.official) ||
    videos.find((v) => v.site === 'YouTube' && v.type === 'Teaser') ||
    videos.find((v) => v.site === 'YouTube') ||
    null
  );
}

export function mapTmdbMovie(m) {
  if (!m) return null;
  const primaryLang = TMDB_LANG_MAP[m.original_language] || (m.original_language ? m.original_language.toUpperCase() : 'English');
  const languages = Array.from(new Set([primaryLang, 'English', 'Hindi'])).slice(0, 4);
  const genres = Array.isArray(m.genres) && m.genres.length > 0
    ? m.genres.map((g) => g.name)
    : Array.isArray(m.genre_ids) && m.genre_ids.length > 0
      ? m.genre_ids.map((id) => TMDB_GENRE_MAP[id]).filter(Boolean)
      : ['Action', 'Drama'];

  const poster = m.poster_path
    ? `${TMDB_IMAGE_W500}${m.poster_path}`
    : '/images/action_poster_1780401266913.png';
  const backdrop = m.backdrop_path
    ? `${TMDB_IMAGE_W1280}${m.backdrop_path}`
    : poster;

  const trailer = pickBestYoutubeTrailer(m.videos?.results);

  const cast = Array.isArray(m.credits?.cast)
    ? m.credits.cast.slice(0, 8).map((c) => ({
        name: c.name,
        role: c.character || 'Cast',
        image: c.profile_path
          ? `${TMDB_IMAGE_W500}${c.profile_path}`
          : 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
      }))
    : [];

  const crew = Array.isArray(m.credits?.crew)
    ? m.credits.crew
        .filter((c) => ['Director', 'Producer', 'Original Music Composer', 'Screenplay'].includes(c.job))
        .slice(0, 6)
        .map((c) => ({
          name: c.name,
          role: c.job,
          image: c.profile_path
            ? `${TMDB_IMAGE_W500}${c.profile_path}`
            : 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200'
        }))
    : [];

  const mapped = {
    id: `tmdb_${m.id}`,
    tmdb_id: m.id,
    title: m.title || m.original_title || 'Untitled',
    genre: genres,
    rating: Number((m.vote_average || 7.5).toFixed(1)),
    votes: formatTmdbVotes(m.vote_count),
    bookedCount: `${formatTmdbVotes((m.vote_count || 50) * 12)}+ booked`,
    duration: formatTmdbRuntime(m.runtime),
    certificate: m.adult ? 'A' : 'UA16+',
    release_date: m.release_date || '2026-12-01',
    interested_count: formatTmdbVotes((m.popularity || 100) * 120),
    description: m.overview || 'Experience this theatrical release on the big screen.',
    synopsis: m.overview || 'Experience this theatrical release on the big screen.',
    poster,
    backdrop,
    trailer_url: trailer?.key || '',
    languages,
    formats: ['2D', 'IMAX 2D', 'DOLBY ATMOS'],
    is_promoted: (m.popularity || 0) > 120,
    is_popular: (m.vote_average || 0) >= 6.8 || (m.popularity || 0) > 40,
    language: primaryLang,
    is_active: true,
    cast,
    crew
  };

  tmdbMovieCache.set(mapped.id, mapped);
  return mapped;
}

export async function fetchNowPlayingMovies() {
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    if (!res.ok) throw new Error(`TMDB error ${res.status}`);
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    return results.filter((m) => m.poster_path).map(mapTmdbMovie);
  } catch (err) {
    console.warn('TMDB now_playing fetch failed:', err);
    return [];
  }
}

export async function fetchUpcomingMovies() {
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_API_KEY}&language=en-US&page=1`
    );
    if (!res.ok) throw new Error(`TMDB error ${res.status}`);
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    return results.filter((m) => m.poster_path).map(mapTmdbMovie);
  } catch (err) {
    console.warn('TMDB upcoming fetch failed:', err);
    return [];
  }
}

export async function searchTmdbMovies(query) {
  if (!query || !query.trim()) return [];
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_API_KEY}&language=en-US&query=${encodeURIComponent(query.trim())}&page=1`
    );
    if (!res.ok) throw new Error(`TMDB search error ${res.status}`);
    const data = await res.json();
    const results = Array.isArray(data?.results) ? data.results : [];
    return results.filter((m) => m.poster_path).map(mapTmdbMovie);
  } catch (err) {
    console.warn('TMDB search failed:', err);
    return [];
  }
}

export async function fetchTmdbMovieDetails(movieId) {
  if (!movieId) return null;
  const idStr = String(movieId);
  if (idStr.startsWith('imdb_') || idStr.startsWith('tt')) {
    return fetchImdbMovieDetails(idStr);
  }
  const rawId = idStr.startsWith('tmdb_')
    ? idStr.replace('tmdb_', '')
    : idStr;

  if (!/^\d+$/.test(rawId)) return null;

  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/movie/${rawId}?api_key=${TMDB_API_KEY}&language=en-US&append_to_response=credits,videos`
    );
    if (!res.ok) throw new Error(`TMDB detail error ${res.status}`);
    const data = await res.json();
    return mapTmdbMovie(data);
  } catch (err) {
    console.warn('TMDB detail fetch failed:', err);
    return tmdbMovieCache.get(`tmdb_${rawId}`) || null;
  }
}

export function getCachedTmdbMovie(movieId) {
  if (!movieId) return null;
  return tmdbMovieCache.get(String(movieId)) || null;
}

export async function fetchMovieTrailerKey(tmdbId) {
  if (!tmdbId) return '';
  const rawId = String(tmdbId).replace('tmdb_', '');
  if (!/^\d+$/.test(rawId)) return '';
  try {
    const res = await fetch(
      `${TMDB_BASE_URL}/movie/${rawId}/videos?api_key=${TMDB_API_KEY}&language=en-US`
    );
    if (!res.ok) return '';
    const data = await res.json();
    const match = pickBestYoutubeTrailer(data?.results);
    return match?.key || '';
  } catch {
    return '';
  }
}

export async function fetchMoviesWithTrailers(limit = 5) {
  const movies = await fetchNowPlayingMovies();
  if (movies.length === 0) return [];
  const top = movies.slice(0, limit);
  const enriched = await Promise.all(
    top.map(async (m) => {
      const key = m.trailer_url || (await fetchMovieTrailerKey(m.tmdb_id));
      const updated = { ...m, trailer_url: key };
      tmdbMovieCache.set(updated.id, updated);
      return updated;
    })
  );
  return [...enriched, ...movies.slice(limit)];
}

// =========================================================================
// LIVE RAPIDAPI IMDb (imdb236.p.rapidapi.com) INTEGRATION
// =========================================================================
const IMDB_RAPIDAPI_HOST = 'imdb236.p.rapidapi.com';
const IMDB_RAPIDAPI_KEY =
  import.meta.env?.VITE_RAPIDAPI_KEY || '901a844993msh30104b3658f71a3p1e1f41jsnfaa6b483a1e6';

function extractYoutubeId(url = '') {
  if (!url || typeof url !== 'string') return '';
  const match = url.match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  return match ? match[1] : '';
}

export function mapImdbMovie(m) {
  if (!m || !m.id) return null;
  const title = m.primaryTitle || m.originalTitle || 'Untitled';
  const poster = m.primaryImage || m.thumbnails?.[2]?.url || m.thumbnails?.[0]?.url || '/images/action_poster_1780401266913.png';
  const genres = Array.isArray(m.genres) && m.genres.length > 0 ? m.genres : ['Drama', 'Action'];
  const lang = Array.isArray(m.spokenLanguages) && m.spokenLanguages[0] ? m.spokenLanguages[0] : 'English';
  const votes = Number(m.numVotes || 1200);
  const trailerId = extractYoutubeId(m.trailer || '');

  const mapped = {
    id: `imdb_${m.id}`,
    imdb_id: m.id,
    title,
    genre: genres,
    rating: Number((m.averageRating || 7.6).toFixed(1)),
    votes: formatTmdbVotes(votes),
    bookedCount: `${formatTmdbVotes(Math.max(150, Math.round(votes / 10)))}+ booked`,
    duration: formatTmdbRuntime(m.runtimeMinutes),
    certificate: m.contentRating || (m.isAdult ? 'A' : 'UA16+'),
    release_date: m.releaseDate || `${m.startYear || 2026}-01-01`,
    interested_count: formatTmdbVotes(Math.max(500, votes)),
    description: m.description || 'Experience this IMDb trending release in theatres.',
    synopsis: m.description || 'Experience this IMDb trending release in theatres.',
    poster,
    backdrop: poster,
    trailer_url: trailerId,
    languages: Array.from(new Set([lang, 'English', 'Hindi'])).slice(0, 4),
    formats: ['2D', 'IMAX 2D', 'DOLBY ATMOS'],
    is_promoted: votes > 10000,
    is_popular: true,
    language: lang,
    is_active: true,
    cast: [],
    crew: [],
    source: 'imdb-rapidapi'
  };

  tmdbMovieCache.set(mapped.id, mapped);
  return mapped;
}

export async function fetchImdbPopularMovies() {
  try {
    const res = await fetch(`https://${IMDB_RAPIDAPI_HOST}/api/imdb/most-popular-movies`, {
      headers: {
        'x-rapidapi-key': IMDB_RAPIDAPI_KEY,
        'x-rapidapi-host': IMDB_RAPIDAPI_HOST
      }
    });
    if (!res.ok) throw new Error(`IMDb RapidAPI error ${res.status}`);
    const data = await res.json();
    const list = Array.isArray(data) ? data : [];
    return list.filter((m) => m.primaryImage).slice(0, 20).map(mapImdbMovie).filter(Boolean);
  } catch (err) {
    console.warn('IMDb RapidAPI popular fetch failed:', err?.message);
    return [];
  }
}

export async function fetchImdbMovieDetails(movieId) {
  if (!movieId) return null;
  const rawId = String(movieId).replace(/^imdb_/, '');
  const cached = tmdbMovieCache.get(`imdb_${rawId}`);
  try {
    const res = await fetch(`https://${IMDB_RAPIDAPI_HOST}/api/imdb/${encodeURIComponent(rawId)}`, {
      headers: {
        'x-rapidapi-key': IMDB_RAPIDAPI_KEY,
        'x-rapidapi-host': IMDB_RAPIDAPI_HOST
      }
    });
    if (!res.ok) return cached || null;
    const data = await res.json();
    return mapImdbMovie(data) || cached || null;
  } catch {
    return cached || null;
  }
}
