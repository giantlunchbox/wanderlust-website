// =============================================================
// WANDERLUST TRAVEL - Backend Server (Node.js / Express)
// Run: npm install && node server.js
// =============================================================

const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ─── IN-MEMORY DATABASE ────────────────────────────────────────
let users = [
  { id: 'u1', name: 'Admin User', email: 'admin@wanderlust.com', password: 'admin123', role: 'admin', avatar: 'AU', joinedAt: '2024-01-01' },
  { id: 'u2', name: 'Jane Doe', email: 'jane@example.com', password: 'password', role: 'user', avatar: 'JD', joinedAt: '2024-03-15' }
];

let tours = [
  {
    id: 't1', slug: 'safari-kenya',
    title: 'Wild Kenya Safari', subtitle: 'Witness the Great Migration',
    destination: 'Kenya, Africa', region: 'Africa',
    duration: 8, groupSize: 12, difficulty: 'Moderate',
    price: 3200, originalPrice: 3800, discount: 16,
    rating: 4.9, reviews: 284, booked: 1230,
    category: 'Safari', featured: true, trending: true,
    images: ['https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=800', 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800'],
    highlights: ['Big Five game drives', 'Maasai village visit', 'Hot air balloon safari', 'Bush dinner under stars'],
    itinerary: [
      { day: 1, title: 'Arrival in Nairobi', description: 'Airport pickup, hotel check-in, welcome dinner.' },
      { day: 2, title: 'Amboseli National Park', description: 'Drive to Amboseli, afternoon game drive with Kilimanjaro views.' },
      { day: 3, title: 'Maasai Mara Transfer', description: 'Morning game drive, afternoon transfer to the Mara.' },
      { day: 4, title: 'Masai Mara Game Drives', description: 'Full day game drives. Optional hot air balloon at dawn.' },
      { day: 5, title: 'Great Migration', description: 'Track the wildebeest migration along the Mara River.' },
      { day: 6, title: 'Lake Nakuru', description: 'Transfer to Lake Nakuru, famous for flamingos and rhinos.' },
      { day: 7, title: 'Samburu National Reserve', description: 'Rare Northern species: Grevy\'s zebra, reticulated giraffe.' },
      { day: 8, title: 'Departure', description: 'Morning at leisure, transfer to Nairobi airport.' }
    ],
    includes: ['All park fees', 'Accommodation', 'Meals (FB)', 'Expert guide', 'Transport', 'Airport transfers'],
    excludes: ['International flights', 'Travel insurance', 'Visa fees', 'Tips & gratuities'],
    description: 'Experience the raw beauty of Kenya on this unforgettable 8-day safari. From the sweeping plains of the Masai Mara to the shadow of Kilimanjaro in Amboseli, this journey places you at the heart of Africa\'s greatest wildlife spectacle.',
    startDates: ['2026-03-15', '2026-04-10', '2026-05-20', '2026-07-05', '2026-08-12', '2026-10-01'],
    location: { lat: -1.2921, lng: 36.8219 }
  },
  {
    id: 't2', slug: 'bali-paradise',
    title: 'Bali Paradise Escape', subtitle: 'Gods, Temples & Rice Terraces',
    destination: 'Bali, Indonesia', region: 'Asia',
    duration: 10, groupSize: 15, difficulty: 'Easy',
    price: 1850, originalPrice: 2200, discount: 16,
    rating: 4.8, reviews: 412, booked: 2340,
    category: 'Cultural', featured: true, trending: true,
    images: ['https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800', 'https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?w=800'],
    highlights: ['Tegalalang Rice Terraces', 'Tanah Lot sunset', 'Traditional cooking class', 'Temple ceremonies'],
    itinerary: [
      { day: 1, title: 'Welcome to Bali', description: 'Arrival in Denpasar, transfer to Ubud, welcome dinner.' },
      { day: 2, title: 'Ubud Art & Culture', description: 'Monkey Forest, Ubud Palace, traditional dance performance.' },
      { day: 3, title: 'Rice Terraces & Volcanoes', description: 'Tegalalang terraces, Mount Batur sunrise hike.' },
      { day: 4, title: 'Sacred Temples', description: 'Tirta Empul water temple, Gunung Kawi, Goa Gajah.' },
      { day: 5, title: 'Cooking Class', description: 'Market visit, traditional Balinese cooking masterclass.' },
      { day: 6, title: 'Seminyak Beach', description: 'Transfer to Seminyak, beach, sunset at Tanah Lot.' },
      { day: 7, title: 'Water Sports', description: 'Snorkeling at Nusa Penida, coral gardens.' },
      { day: 8, title: 'Spa & Wellness', description: 'Traditional Balinese massage, yoga, meditation.' },
      { day: 9, title: 'North Bali', description: 'Gitgit waterfalls, Singaraja, dolphin watching at Lovina.' },
      { day: 10, title: 'Departure', description: 'Last morning at beach, airport transfer.' }
    ],
    includes: ['Accommodation (4-star)', 'Breakfast daily', 'Guided tours', 'Transport', 'Cooking class'],
    excludes: ['International flights', 'Lunch & dinner', 'Travel insurance', 'Personal expenses'],
    description: 'Immerse yourself in the spiritual heart of the "Island of the Gods." This 10-day journey weaves through ancient temples, emerald rice terraces, volcanic peaks, and pristine beaches.',
    startDates: ['2026-02-15', '2026-03-22', '2026-04-05', '2026-06-10', '2026-09-01'],
    location: { lat: -8.3405, lng: 115.0920 }
  },
  {
    id: 't3', slug: 'patagonia-trek',
    title: 'Patagonia Trek', subtitle: 'End of the Earth Adventures',
    destination: 'Patagonia, Chile & Argentina', region: 'South America',
    duration: 14, groupSize: 10, difficulty: 'Challenging',
    price: 4500, originalPrice: 5000, discount: 10,
    rating: 4.9, reviews: 156, booked: 780,
    category: 'Adventure', featured: true, trending: false,
    images: ['https://images.unsplash.com/photo-1516738901171-8eb4fc13bd20?w=800', 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=800'],
    highlights: ['Torres del Paine W Trek', 'Perito Moreno Glacier', 'Condor watching', 'Wild camping'],
    itinerary: [
      { day: 1, title: 'Arrive Punta Arenas', description: 'Airport pickup, city orientation, gear check.' },
      { day: 2, title: 'Strait of Magellan', description: 'Penguin colony at Isla Magdalena, Fuerte Bulnes.' },
      { day: 3, title: 'Torres del Paine Entry', description: 'Drive to TdP National Park, setup base camp.' },
      { day: 4, title: 'Mirador Las Torres', description: 'Epic hike to the iconic three towers viewpoint.' },
      { day: 5, title: 'Valle del Francés', description: 'British Camp to Italiano camp, hanging glaciers.' },
      { day: 6, title: 'Grey Glacier', description: 'Trek along Lake Grey, kayak near the glacier.' },
      { day: 7, title: 'Rest Day', description: 'Optional hike or rest at luxury eco-lodge.' },
      { day: 8, title: 'El Calafate, Argentina', description: 'Cross border, arrive El Calafate.' },
      { day: 9, title: 'Perito Moreno Glacier', description: 'Full day at the legendary advancing glacier, ice trek.' },
      { day: 10, title: 'El Chaltén', description: 'Drive to Chaltén, base village of Argentine Patagonia.' },
      { day: 11, title: 'Fitz Roy Trek', description: 'Iconic hike to Laguna de los Tres, Fitz Roy massif.' },
      { day: 12, title: 'Lago del Desierto', description: 'Boat across the lake, forest hiking, condors.' },
      { day: 13, title: 'Free Day', description: 'Optional rafting on Río de las Vueltas.' },
      { day: 14, title: 'Departure', description: 'Transfer to El Calafate airport, farewell.' }
    ],
    includes: ['Park entry fees', 'Camping/lodge accommodation', 'All meals on trek', 'Professional guide', 'Equipment'],
    excludes: ['Flights', 'Travel insurance', 'Argentina/Chile visa (if applicable)', 'Alcoholic beverages'],
    description: 'Trek to the ends of the earth across two countries. This 14-day expedition through Chilean and Argentine Patagonia delivers some of the planet\'s most jaw-dropping scenery: the three granite towers, the Fitz Roy massif, and the thundering Perito Moreno glacier.',
    startDates: ['2026-11-10', '2026-11-25', '2026-12-10', '2027-01-05', '2027-01-20'],
    location: { lat: -51.6230, lng: -72.9124 }
  },
  {
    id: 't4', slug: 'iceland-northern-lights',
    title: 'Iceland Aurora Hunt', subtitle: 'Chasing the Northern Lights',
    destination: 'Iceland', region: 'Europe',
    duration: 7, groupSize: 12, difficulty: 'Easy',
    price: 2750, originalPrice: 3100, discount: 11,
    rating: 4.7, reviews: 198, booked: 950,
    category: 'Adventure', featured: false, trending: true,
    images: ['https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=800', 'https://images.unsplash.com/photo-1520769945061-0a448c463865?w=800'],
    highlights: ['Northern Lights viewing', 'Golden Circle', 'Blue Lagoon', 'Glacier hiking'],
    itinerary: [
      { day: 1, title: 'Arrive Reykjavik', description: 'Hotel check-in, city walk, Northern Lights forecast briefing.' },
      { day: 2, title: 'Golden Circle', description: 'Þingvellir, Geysir hot springs, Gullfoss waterfall.' },
      { day: 3, title: 'South Coast', description: 'Seljalandsfoss, Skógafoss, black sand beaches of Vík.' },
      { day: 4, title: 'Glacier Adventure', description: 'Vatnajökull glacier hike and ice cave exploration.' },
      { day: 5, title: 'Westfjords', description: 'Arctic fox center, Dynjandi waterfall, remote fjords.' },
      { day: 6, title: 'Snæfellsnes', description: 'Snæfellsjökull volcano, Arnarstapi, Kirkjufell mountain.' },
      { day: 7, title: 'Blue Lagoon & Departure', description: 'Morning at Blue Lagoon geothermal spa, flight home.' }
    ],
    includes: ['Hotel accommodation', 'Breakfast daily', 'Guided tours', '4WD transport', 'Glacier equipment'],
    excludes: ['Flights', 'Travel insurance', 'Blue Lagoon entry', 'Dinner', 'Personal expenses'],
    description: 'Iceland in winter is a land of fire and ice, darkness and light. Chase the Aurora Borealis across volcanic landscapes, explore ice caves, and soak in geothermal springs under the midnight sky.',
    startDates: ['2026-01-10', '2026-01-25', '2026-02-08', '2026-03-01', '2026-11-15', '2026-12-01'],
    location: { lat: 64.9631, lng: -19.0208 }
  },
  {
    id: 't5', slug: 'japan-cherry-blossom',
    title: 'Japan Sakura Journey', subtitle: 'Cherry Blossoms & Ancient Temples',
    destination: 'Japan', region: 'Asia',
    duration: 12, groupSize: 16, difficulty: 'Easy',
    price: 3400, originalPrice: 3900, discount: 13,
    rating: 4.8, reviews: 320, booked: 1560,
    category: 'Cultural', featured: true, trending: true,
    images: ['https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800', 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?w=800'],
    highlights: ['Cherry blossom hanami', 'Mt Fuji views', 'Geisha district Kyoto', 'Shinkansen bullet train'],
    itinerary: [
      { day: 1, title: 'Arrive Tokyo', description: 'Arrival at Narita, transfer to Shinjuku hotel.' },
      { day: 2, title: 'Tokyo Modern', description: 'Shibuya crossing, Harajuku, teamLab digital art.' },
      { day: 3, title: 'Tokyo Traditional', description: 'Senso-ji temple, Ueno Park hanami, Akihabara.' },
      { day: 4, title: 'Mt Fuji Day', description: 'Hakone, Lake Ashi, Fuji views, ryokan overnight.' },
      { day: 5, title: 'Bullet Train to Kyoto', description: 'Shinkansen experience, arrive Kyoto, Nishiki Market.' },
      { day: 6, title: 'Kyoto Temples', description: 'Fushimi Inari, Kinkaku-ji (Golden Pavilion), Gion.' },
      { day: 7, title: 'Arashiyama', description: 'Bamboo grove, Tenryu-ji gardens, monkey park.' },
      { day: 8, title: 'Nara Day Trip', description: 'Sacred deer park, Todai-ji Great Buddha, Kasuga shrine.' },
      { day: 9, title: 'Osaka', description: 'Transfer to Osaka, Dotonbori street food, castle.' },
      { day: 10, title: 'Hiroshima', description: 'Peace Memorial, Miyajima Island, floating torii gate.' },
      { day: 11, title: 'Osaka Free Day', description: 'Shopping, street food tour, teamLab Planets.' },
      { day: 12, title: 'Departure', description: 'Airport transfer from Osaka Kansai.' }
    ],
    includes: ['Hotels (3-4 star)', 'Breakfast & select dinners', 'JR Rail Pass', 'All entrances', 'English guide'],
    excludes: ['International flights', 'Most lunches', 'Travel insurance', 'Personal shopping'],
    description: 'Time your journey with Japan\'s legendary cherry blossom season. This 12-day adventure blends Tokyo\'s neon future with Kyoto\'s ancient elegance, all framed by clouds of pink sakura.',
    startDates: ['2026-03-25', '2026-04-01', '2026-04-08'],
    location: { lat: 35.6762, lng: 139.6503 }
  },
  {
    id: 't6', slug: 'morocco-desert',
    title: 'Sahara Desert Magic', subtitle: 'Kasbahs, Souks & Sand Dunes',
    destination: 'Morocco', region: 'Africa',
    duration: 9, groupSize: 14, difficulty: 'Moderate',
    price: 1650, originalPrice: 1900, discount: 13,
    rating: 4.7, reviews: 241, booked: 1100,
    category: 'Cultural', featured: false, trending: true,
    images: ['https://images.unsplash.com/photo-1539650116574-75c0c6d73f6e?w=800', 'https://images.unsplash.com/photo-1488085061387-422e29b40080?w=800'],
    highlights: ['Sahara camel trek', 'Fes medina labyrinth', 'Chefchaouen blue city', 'Berber village stay'],
    itinerary: [
      { day: 1, title: 'Casablanca Arrival', description: 'Hassan II Mosque, transfer to Marrakech.' },
      { day: 2, title: 'Marrakech', description: 'Jemaa el-Fna, souks, Bahia Palace, tanneries.' },
      { day: 3, title: 'Atlas Mountains', description: 'High Atlas drive, Ait Benhaddou kasbah, Berber lunch.' },
      { day: 4, title: 'Draa Valley to Sahara', description: 'Palm groves, rose valley, arrive Merzouga desert.' },
      { day: 5, title: 'Sahara Sunrise', description: 'Camel trek at sunset, sleep in luxury desert camp.' },
      { day: 6, title: 'Fes Journey', description: 'Drive north through Middle Atlas cedar forests.' },
      { day: 7, title: 'Fes Medina', description: 'UNESCO world heritage medina, Chouara tanneries, madrasa.' },
      { day: 8, title: 'Chefchaouen', description: 'The famous blue-painted city in the Rif Mountains.' },
      { day: 9, title: 'Departure', description: 'Transfer to Casablanca airport.' }
    ],
    includes: ['Riads & hotels', 'Breakfast & dinner', 'Desert camp', 'Camel trek', 'Private transport', 'Guide'],
    excludes: ['Flights', 'Travel insurance', 'Lunch', 'Entry fees (some)'],
    description: 'From the labyrinthine souks of Marrakech to the star-filled skies of the Sahara, this 9-day Moroccan adventure delivers an intoxicating blend of ancient culture, dramatic landscapes, and legendary hospitality.',
    startDates: ['2026-02-20', '2026-03-10', '2026-04-01', '2026-10-15', '2026-11-01'],
    location: { lat: 31.7917, lng: -7.0926 }
  }
];

let bookings = [
  {
    id: 'b1', tourId: 't1', userId: 'u2', tourTitle: 'Wild Kenya Safari',
    date: '2026-07-05', travelers: 2, totalPrice: 6400,
    status: 'confirmed', createdAt: '2025-12-01',
    travelerDetails: { firstName: 'Jane', lastName: 'Doe', email: 'jane@example.com', phone: '+1234567890' }
  }
];

let reviews = [
  { id: 'r1', tourId: 't1', userId: 'u2', userName: 'Jane D.', avatar: 'JD', rating: 5, title: 'Life-changing experience!', body: 'The Great Migration was beyond words. Our guide Samuel was exceptional — his knowledge of the animals and the land was encyclopedic. The bush dinner was magical.', date: '2025-11-20', helpful: 47 },
  { id: 'r2', tourId: 't1', userId: 'u3', userName: 'Marcus T.', avatar: 'MT', rating: 5, title: 'Best trip of my life', body: 'Saw all of the Big Five on day 2! The lodge was stunning and the staff incredibly attentive. The hot air balloon over the Mara at sunrise is something I\'ll never forget.', date: '2025-10-15', helpful: 32 },
  { id: 'r3', tourId: 't2', userId: 'u4', userName: 'Sophie K.', avatar: 'SK', rating: 5, title: 'Magical island', body: 'Bali completely stole my heart. The cooking class was the highlight — learning to make rendang from scratch was incredible. Our guide Wayan was so knowledgeable.', date: '2025-09-28', helpful: 28 },
  { id: 'r4', tourId: 't3', userId: 'u5', userName: 'Alex R.', avatar: 'AR', rating: 5, title: 'Challenging but worth every step', body: 'The Torres del Paine W Trek is not for the faint-hearted but the views are absolutely jaw-dropping. Standing at Mirador Las Torres at sunrise was a religious experience.', date: '2025-12-10', helpful: 51 },
  { id: 'r5', tourId: 't5', userId: 'u6', userName: 'Yuki M.', avatar: 'YM', rating: 5, title: 'Perfect sakura timing', body: 'The company timed this perfectly — we caught peak bloom in both Tokyo and Kyoto. Hanami in Ueno Park with sake and cherry blossoms... pure magic. Highly recommend.', date: '2025-04-15', helpful: 63 }
];

let wishlist = {};
let tokens = {};

// ─── UTILITY ─────────────────────────────────────────────────
function generateId(prefix) {
  return prefix + crypto.randomBytes(4).toString('hex');
}

function generateToken(userId) {
  const token = crypto.randomBytes(32).toString('hex');
  tokens[token] = userId;
  return token;
}

function authenticate(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ error: 'Unauthorized' });
  const token = auth.slice(7);
  const userId = tokens[token];
  if (!userId) return res.status(401).json({ error: 'Invalid token' });
  req.userId = userId;
  req.user = users.find(u => u.id === userId);
  next();
}

// ─── AUTH ROUTES ──────────────────────────────────────────────
app.post('/api/auth/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) return res.status(400).json({ error: 'All fields required' });
  if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Email already exists' });
  const user = {
    id: generateId('u'), name, email, password, role: 'user',
    avatar: name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(),
    joinedAt: new Date().toISOString().slice(0,10)
  };
  users.push(user);
  const token = generateToken(user.id);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar } });
});

app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) return res.status(401).json({ error: 'Invalid credentials' });
  const token = generateToken(user.id);
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role, avatar: user.avatar } });
});

app.get('/api/auth/me', authenticate, (req, res) => {
  const u = req.user;
  res.json({ id: u.id, name: u.name, email: u.email, role: u.role, avatar: u.avatar, joinedAt: u.joinedAt });
});

// ─── TOURS ROUTES ─────────────────────────────────────────────
app.get('/api/tours', (req, res) => {
  const { region, category, minPrice, maxPrice, duration, difficulty, search, featured, trending, sort, page = 1, limit = 12 } = req.query;
  let result = [...tours];
  if (region) result = result.filter(t => t.region === region);
  if (category) result = result.filter(t => t.category === category);
  if (difficulty) result = result.filter(t => t.difficulty === difficulty);
  if (featured === 'true') result = result.filter(t => t.featured);
  if (trending === 'true') result = result.filter(t => t.trending);
  if (minPrice) result = result.filter(t => t.price >= Number(minPrice));
  if (maxPrice) result = result.filter(t => t.price <= Number(maxPrice));
  if (duration) result = result.filter(t => t.duration <= Number(duration));
  if (search) {
    const q = search.toLowerCase();
    result = result.filter(t => t.title.toLowerCase().includes(q) || t.destination.toLowerCase().includes(q) || t.description.toLowerCase().includes(q));
  }
  if (sort === 'price_asc') result.sort((a,b) => a.price - b.price);
  else if (sort === 'price_desc') result.sort((a,b) => b.price - a.price);
  else if (sort === 'rating') result.sort((a,b) => b.rating - a.rating);
  else if (sort === 'duration') result.sort((a,b) => a.duration - b.duration);
  const total = result.length;
  const start = (page - 1) * limit;
  result = result.slice(start, start + Number(limit));
  res.json({ tours: result, total, page: Number(page), pages: Math.ceil(total / limit) });
});

app.get('/api/tours/:slug', (req, res) => {
  const tour = tours.find(t => t.slug === req.params.slug || t.id === req.params.slug);
  if (!tour) return res.status(404).json({ error: 'Tour not found' });
  const tourReviews = reviews.filter(r => r.tourId === tour.id);
  res.json({ ...tour, reviewsList: tourReviews });
});

app.post('/api/tours', authenticate, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  const tour = { id: generateId('t'), ...req.body, rating: 0, reviews: 0, booked: 0 };
  tours.push(tour);
  res.status(201).json(tour);
});

app.put('/api/tours/:id', authenticate, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  const idx = tours.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tour not found' });
  tours[idx] = { ...tours[idx], ...req.body };
  res.json(tours[idx]);
});

app.delete('/api/tours/:id', authenticate, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  const idx = tours.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tour not found' });
  tours.splice(idx, 1);
  res.json({ message: 'Tour deleted' });
});

// ─── BOOKINGS ROUTES ──────────────────────────────────────────
app.get('/api/bookings', authenticate, (req, res) => {
  if (req.user.role === 'admin') return res.json(bookings);
  res.json(bookings.filter(b => b.userId === req.userId));
});

app.post('/api/bookings', authenticate, (req, res) => {
  const { tourId, date, travelers, travelerDetails } = req.body;
  const tour = tours.find(t => t.id === tourId);
  if (!tour) return res.status(404).json({ error: 'Tour not found' });
  const booking = {
    id: generateId('b'), tourId, userId: req.userId,
    tourTitle: tour.title, date, travelers,
    totalPrice: tour.price * travelers,
    status: 'confirmed', createdAt: new Date().toISOString().slice(0,10),
    travelerDetails
  };
  bookings.push(booking);
  tour.booked += travelers;
  res.status(201).json(booking);
});

app.put('/api/bookings/:id/cancel', authenticate, (req, res) => {
  const booking = bookings.find(b => b.id === req.params.id && b.userId === req.userId);
  if (!booking) return res.status(404).json({ error: 'Booking not found' });
  booking.status = 'cancelled';
  res.json(booking);
});

// ─── REVIEWS ROUTES ───────────────────────────────────────────
app.get('/api/tours/:tourId/reviews', (req, res) => {
  res.json(reviews.filter(r => r.tourId === req.params.tourId));
});

app.post('/api/tours/:tourId/reviews', authenticate, (req, res) => {
  const { rating, title, body } = req.body;
  const tour = tours.find(t => t.id === req.params.tourId);
  if (!tour) return res.status(404).json({ error: 'Tour not found' });
  const review = {
    id: generateId('r'), tourId: req.params.tourId,
    userId: req.userId, userName: req.user.name, avatar: req.user.avatar,
    rating, title, body, date: new Date().toISOString().slice(0,10), helpful: 0
  };
  reviews.push(review);
  const tourReviews = reviews.filter(r => r.tourId === tour.id);
  tour.rating = Math.round((tourReviews.reduce((s,r) => s + r.rating, 0) / tourReviews.length) * 10) / 10;
  tour.reviews = tourReviews.length;
  res.status(201).json(review);
});

// ─── WISHLIST ROUTES ──────────────────────────────────────────
app.get('/api/wishlist', authenticate, (req, res) => {
  const ids = wishlist[req.userId] || [];
  res.json(tours.filter(t => ids.includes(t.id)));
});

app.post('/api/wishlist/:tourId', authenticate, (req, res) => {
  if (!wishlist[req.userId]) wishlist[req.userId] = [];
  const idx = wishlist[req.userId].indexOf(req.params.tourId);
  if (idx === -1) wishlist[req.userId].push(req.params.tourId);
  else wishlist[req.userId].splice(idx, 1);
  res.json({ wishlisted: idx === -1, wishlist: wishlist[req.userId] });
});

// ─── STATS (Admin) ────────────────────────────────────────────
app.get('/api/admin/stats', authenticate, (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Admin only' });
  res.json({
    totalTours: tours.length,
    totalBookings: bookings.length,
    totalUsers: users.length,
    totalRevenue: bookings.filter(b => b.status === 'confirmed').reduce((s, b) => s + b.totalPrice, 0),
    recentBookings: bookings.slice(-5).reverse(),
    popularTours: [...tours].sort((a,b) => b.booked - a.booked).slice(0,5)
  });
});

// ─── DESTINATIONS ─────────────────────────────────────────────
app.get('/api/destinations', (req, res) => {
  const destinations = [
    { name: 'Africa', image: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=600', tours: tours.filter(t => t.region === 'Africa').length, tagline: 'Wildlife & Wonders' },
    { name: 'Asia', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=600', tours: tours.filter(t => t.region === 'Asia').length, tagline: 'Ancient Cultures' },
    { name: 'Europe', image: 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=600', tours: tours.filter(t => t.region === 'Europe').length, tagline: 'History & Nature' },
    { name: 'South America', image: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600', tours: tours.filter(t => t.region === 'South America').length, tagline: 'Wild Frontiers' }
  ];
  res.json(destinations);
});

// ─── NEWSLETTER ───────────────────────────────────────────────
let subscribers = [];
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ error: 'Email required' });
  if (!subscribers.includes(email)) subscribers.push(email);
  res.json({ message: 'Successfully subscribed! Welcome to Wanderlust.' });
});

// ─── CONTACT ──────────────────────────────────────────────────
app.post('/api/contact', (req, res) => {
  const { name, email, subject, message } = req.body;
  if (!name || !email || !message) return res.status(400).json({ error: 'All fields required' });
  console.log(`Contact form: ${name} <${email}> - ${subject}: ${message}`);
  res.json({ message: 'Message received! We\'ll get back to you within 24 hours.' });
});

// ─── CATCH ALL ────────────────────────────────────────────────
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`\n🌍 Wanderlust Travel Server running on http://localhost:${PORT}\n`);
  console.log('Admin credentials: admin@wanderlust.com / admin123');
  console.log('Test user: jane@example.com / password\n');
});
