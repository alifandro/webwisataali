import { Destination } from '../types';

export const DESTINATIONS: Destination[] = [
  {
    id: 'labuan-bajo',
    title: 'Labuan Bajo & Taman Nasional Komodo',
    titleEn: 'Labuan Bajo & Komodo National Park',
    region: 'Nusa Tenggara Timur',
    province: 'NTT',
    category: 'pantai',
    rating: 4.9,
    reviewsCount: 342,
    pricePerPerson: 3850000,
    durationDays: 3,
    heroImage: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Saksikan keajaiban dunia komodo purba, bukit Padar yang legendaris, dan Pantai Merah Muda yang memesona.',
    shortDescEn: 'Witness ancient Komodo dragons, iconic Padar Island views, and breathtaking Pink Beach.',
    fullDesc: 'Labuan Bajo adalah gerbang utama menuju Taman Nasional Komodo. Jelajahi gugusan pulau spektakuler dengan kapal phinisi, mendaki bukit Pulau Padar saat matahari terbit, snorkeling bersama Manta Ray di Manta Point, serta menikmati hamparan pasir merah muda unik di Pink Beach.',
    fullDescEn: 'Labuan Bajo is the gateway to Komodo National Park. Cruise through spectacular islands on a phinisi boat, trek Padar Island for sunrise, swim with Manta Rays at Manta Point, and relax on the vibrant Pink Beach.',
    highlights: [
      'Pelayaran Kapal Phinisi Mewah',
      'Trekking Sunrise di Pulau Padar',
      'Melihat Komodo di Pulau Rinca',
      'Snorkeling bersama Manta Ray',
      'Foto di Pink Beach'
    ],
    highlightsEn: [
      'Luxury Phinisi Boat Cruise',
      'Sunrise Trekking on Padar Island',
      'Dragon Sightseeing on Rinca Island',
      'Snorkeling with Manta Rays',
      'Photos at Pink Beach'
    ],
    bestMonths: 'April - November',
    coordinates: { lat: -8.4539, lng: 119.8728 },
    isPopular: true
  },
  {
    id: 'raja-ampat',
    title: 'Kepulauan Raja Ampat',
    titleEn: 'Raja Ampat Islands',
    region: 'Papua Barat',
    province: 'Papua Barat Daya',
    category: 'pantai',
    rating: 5.0,
    reviewsCount: 218,
    pricePerPerson: 7500000,
    durationDays: 5,
    heroImage: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1516815231560-8f41ec531527?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Surga laut dunia dengan keanekaragaman hayati bawah laut tertinggi di planet bumi dan karang Piaynemo.',
    shortDescEn: 'The world marine paradise boasting the highest underwater biodiversity on Earth and Piaynemo karst.',
    fullDesc: 'Raja Ampat menawarkan gugusan pulau karang karst yang muncul dari laut biru jernih bagai zamrud. Menjadi rumah bagi 75% spesies terumbu karang dunia, pulau ini adalah destinasi diving teratas bagi para penyelam internasional.',
    fullDescEn: 'Raja Ampat offers iconic karst islands rising from turquoise waters. Home to 75% of the world coral species, it is the ultimate bucket-list diving destination.',
    highlights: [
      'Pemandangan Karst Piaynemo & Wayag',
      'Diving di Blue Magic & Cape Kri',
      'Berenang bersama Hiu Paus Misool',
      'Desa Wisata Arborek'
    ],
    highlightsEn: [
      'Piaynemo & Wayag Karst Views',
      'Diving at Blue Magic & Cape Kri',
      'Swimming with Whale Sharks in Misool',
      'Arborek Cultural Village Tour'
    ],
    bestMonths: 'Oktober - April',
    coordinates: { lat: -0.2333, lng: 130.5167 },
    isPopular: true
  },
  {
    id: 'gunung-bromo',
    title: 'Gunung Bromo & Kawah Ijen',
    titleEn: 'Mount Bromo & Ijen Crater',
    region: 'Jawa Timur',
    province: 'Jawa Timur',
    category: 'gunung',
    rating: 4.8,
    reviewsCount: 512,
    pricePerPerson: 1850000,
    durationDays: 2,
    heroImage: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Nikmati sunrise fantastis di Penanjakan Bromo, lautan pasir berbisik, dan nyala api biru spektakuler Kawah Ijen.',
    shortDescEn: 'Experience golden sunrise at Bromo, the sea of sand, and the rare blue fire phenomenon at Ijen Crater.',
    fullDesc: 'Lakukan perjalanan magis melintasi lautan pasir dengan Hardtop Jeep 4x4, menyaksikan sunrise di atas awan, lalu berpetualang malam hari untuk menyaksikan fenomena langka Api Biru (Blue Fire) di Kawah Ijen.',
    fullDescEn: 'Embark on a mythical 4x4 jeep ride across the Bromo sand sea for golden sunrise, followed by a night trek to witness the rare natural Blue Flames of Ijen Crater.',
    highlights: [
      'Jeep 4x4 Sunrise Penanjakan',
      'Trekking Kawah Aktif Bromo',
      'Lautan Pasir Berbisik & Bukit Teletubbies',
      'Fenomena Blue Fire Kawah Ijen'
    ],
    highlightsEn: [
      '4x4 Jeep Sunrise Tour',
      'Bromo Active Crater Hike',
      'Whispering Sand Sea & Teletubbies Hill',
      'Ijen Crater Blue Fire Phenomenon'
    ],
    bestMonths: 'Mei - Oktober',
    coordinates: { lat: -7.9425, lng: 112.9530 },
    isPopular: true
  },
  {
    id: 'candi-borobudur',
    title: 'Candi Borobudur & Kultur Yogyakarta',
    titleEn: 'Borobudur Temple & Yogyakarta Culture',
    region: 'DI Yogyakarta',
    province: 'D.I. Yogyakarta',
    category: 'budaya',
    rating: 4.9,
    reviewsCount: 620,
    pricePerPerson: 1250000,
    durationDays: 2,
    heroImage: 'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1584810359583-96fc3448beaa?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Mahakarya candi Buddha terbesar di dunia, dikelilingi perbukitan Menoreh, kuliner gudeg, serta warisan seni batik.',
    shortDescEn: 'World largest Buddhist temple surrounded by Menoreh hills, rich Javanese heritage, batik, and gudeg culinary.',
    fullDesc: 'Jelajahi keagungan Candi Borobudur abad ke-9, warisan budaya UNESCO. Lengkapi perjalanan Anda dengan tur sepeda di desa sekitar, mengunjungi Candi Prambanan, menyaksikan pertunjukan Ramayana Ballet, dan menikmati suasana malam Malioboro.',
    fullDescEn: 'Discover the magnificent 9th-century UNESCO World Heritage Site of Borobudur Temple. Experience village cycling tours, Prambanan, Ramayana Ballet, and lively Malioboro nights.',
    highlights: [
      'Eksplorasi Struktur Candi Borobudur',
      'Candi Prambanan & Ramayana Ballet',
      'Tur Sepeda Ontel Desa Candirejo',
      'Wisata Kuliner Malam Jalan Malioboro'
    ],
    highlightsEn: [
      'Borobudur Temple Exploration',
      'Prambanan Temple & Ramayana Ballet',
      'Village Cycling Tour in Candirejo',
      'Malioboro Street Culinary Walking Tour'
    ],
    bestMonths: 'Sepanjang Tahun',
    coordinates: { lat: -7.6079, lng: 110.2038 },
    isPopular: true
  },
  {
    id: 'ubud-bali',
    title: 'Ubud & Kintamani Bali',
    titleEn: 'Ubud & Kintamani Bali',
    region: 'Bali',
    province: 'Bali',
    category: 'budaya',
    rating: 4.9,
    reviewsCount: 890,
    pricePerPerson: 2100000,
    durationDays: 3,
    heroImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Pusat seni spiritual Bali dengan terasering sawah Tegallalang, hutan kera sakral, serta panorama Danau Batur.',
    shortDescEn: 'The spiritual heart of Bali with Tegallalang rice terraces, Sacred Monkey Forest, and Lake Batur views.',
    fullDesc: 'Ubud menawarkan ketenangan jiwa dengan terasering sawah hijau bertingkat, tradisi yoga dan spa spiritual, gallery seni ukir, serta pemandangan menakjubkan Gunung dan Danau Batur di Kintamani.',
    fullDescEn: 'Ubud offers spiritual serenity with lush stepped rice terraces, holistic wellness retreats, art galleries, and panoramic volcano vistas over Lake Batur.',
    highlights: [
      'Terasering Sawah Tegallalang',
      'Sacred Monkey Forest Sanctuary',
      'Tirta Empul Holy Water Temple',
      'Sarapan View Gunung Batur Kintamani'
    ],
    highlightsEn: [
      'Tegallalang Rice Terraces',
      'Sacred Monkey Forest Sanctuary',
      'Tirta Empul Holy Water Purification',
      'Kintamani Volcano Breakfast View'
    ],
    bestMonths: 'Mei - Oktober',
    coordinates: { lat: -8.5069, lng: 115.2625 },
    isPopular: true
  },
  {
    id: 'danau-toba',
    title: 'Danau Toba & Pulau Samosir',
    titleEn: 'Lake Toba & Samosir Island',
    region: 'Sumatera Utara',
    province: 'Sumatera Utara',
    category: 'gunung',
    rating: 4.7,
    reviewsCount: 195,
    pricePerPerson: 2450000,
    durationDays: 3,
    heroImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Danau vulkanik raksasa terbesar di Asia Tenggara dengan keunikan budaya Batak dan lanskap Bukit Holbung.',
    shortDescEn: 'Southeast Asia largest volcanic lake featuring unique Batak heritage and scenic Holbung Hill.',
    fullDesc: 'Terbentuk dari letusan supervolcano kuno, Danau Toba adalah keajaiban alam dengan Pulau Samosir di tengahnya. Nikmati udara sejuk pegunungan, tarian Tor-Tor tradisional, dan lanskap sabana Bukit Holbung.',
    fullDescEn: 'Formed by an ancient supervolcano explosion, Lake Toba features Samosir Island at its core. Enjoy cool mountain air, traditional Tor-Tor dances, and scenic Holbung hills.',
    highlights: [
      'Penyeberangan ke Pulau Samosir',
      'Desa Adat Tomok & Pertunjukan Sigale-gale',
      'Trekking Bukit Holbung & Bukit Sibea-bea',
      'Air Terjun Sipiso-piso'
    ],
    highlightsEn: [
      'Ferry Ride to Samosir Island',
      'Tomok Village & Sigale-gale Puppet Dance',
      'Holbung & Sibea-bea Hill Scenic Trek',
      'Sipiso-piso Waterfall Viewpoint'
    ],
    bestMonths: 'Mei - September',
    coordinates: { lat: 2.6845, lng: 98.8756 },
    isPopular: false
  },
  {
    id: 'kuliner-bandung',
    title: 'Kota Wisata & Kuliner Bandung',
    titleEn: 'Bandung Culinary & Highlands',
    region: 'Jawa Barat',
    province: 'Jawa Barat',
    category: 'kuliner',
    rating: 4.8,
    reviewsCount: 430,
    pricePerPerson: 950000,
    durationDays: 2,
    heroImage: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=80',
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1000&q=80'
    ],
    shortDesc: 'Kota Paris van Java dengan surga kuliner legendaris, kebun teh Ciwidey, dan kawah Tangkuban Perahu.',
    shortDescEn: 'The Paris of Java featuring legendary food scene, tea plantations, and Tangkuban Perahu crater.',
    fullDesc: 'Jelajahi perpaduan hawa dingin pegunungan Lembang dan Ciwidey dengan wisata belanja serta kafe bertema unik. Cicipi batagor, siomay, mie kocok, dan kopi khas Parahyangan.',
    fullDescEn: 'Enjoy the cool mountain breeze of Lembang and Ciwidey paired with chic cafes, fashion outlets, and iconic Sundanese street foods.',
    highlights: [
      'Kawah Putih Ciwidey & Kebun Teh',
      'Wisata Kuliner Cafe & Angkringan',
      'Floating Market Lembang',
      'Gedung Sate & Jalan Braga Historical Walk'
    ],
    highlightsEn: [
      'Kawah Putih Crater & Tea Plantations',
      'Culinary Cafe & Sundanese Food Tour',
      'Lembang Floating Market',
      'Braga Heritage Street Walk'
    ],
    bestMonths: 'Sepanjang Tahun',
    coordinates: { lat: -6.9175, lng: 107.6191 },
    isPopular: false
  }
];
