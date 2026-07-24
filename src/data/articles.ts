import { Article } from '../types';

export const ARTICLES: Article[] = [
  {
    id: 'art-1',
    title: '10 Panduan Praktis Island Hopping Pertama Kali di Labuan Bajo & Komodo',
    titleEn: '10 Practical Island Hopping Tips for First-Timers in Labuan Bajo',
    slug: 'panduan-island-hopping-labuan-bajo',
    excerpt: 'Siapkan perjalanan impianmu ke Taman Nasional Komodo. Mulai dari memilih jenis kapal Phinisi, waktu terbaik melihat Komodo, hingga spot foto Pulau Padar.',
    excerptEn: 'Prepare your dream trip to Komodo National Park. From choosing the right Phinisi boat to finding the best photo spots on Padar Island.',
    content: `Labuan Bajo telah bertransformasi menjadi salah satu destinasi wisata prioritas utama Indonesia. Dengan ribuan pulau kecil berbatu karst dan air laut jernih berwarna pirus, melakukan liveaboard atau island hopping adalah pengalaman sekali seumur hidup yang wajib kamu rasakan.

### 1. Pilih Jenis Kapal Sesuai Anggaran
Ada tiga opsi utama pelayaran di Labuan Bajo:
- **Speedboat Day Tour**: Sangat cocok jika kamu memiliki waktu singkat (1 hari) dan menginap di hotel darat.
- **Open Deck / Standard Phinisi**: Opsi hemat bagi back-packer atau rombongan kecil yang ingin menginap 3D2N di laut.
- **Luxury Liveaboard Phinisi**: Dilengkapi kabin AC pribadi, chef kapal, jacuzzi, dan balkon pribadi untuk pemandangan sunset tanpa batas.

### 2. Waktu Terbaik Berkunjung
Waktu ideal untuk berlayar adalah bulan **April hingga November**. Pada rentang bulan ini, cuaca cenderung cerah dengan gelombang laut yang tenang. Jika kamu ingin melihat bukit-bukit hijau segar di Pulau Padar seperti di Selandia Baru, datanglah pada bulan Januari–Maret, namun pastikan memeriksa prediksi cuaca.

### 3. Persiapan Fisik & Perlengkapan Penting
- **Sepatu Trekking Ringan**: Pendakian ke Puncak Pulau Padar membutuhkan sekitar 815 anak tangga. Sepatu kets dengan grip yang baik sangat direkomendasikan daripada sandal flipper.
- **Sunscreen Friendly Coral Reef**: Lindungi kulitmu tanpa merusak terumbu karang saat snorkeling di Manta Point dan Pink Beach.
- **Dry Bag**: Lindungi kamera dan ponselmu dari percikan air saat naik kapal sekoci.`,
    contentEn: `Labuan Bajo has transformed into one of Indonesia's premier travel destinations. Floating through turquoise waters aboard a traditional Phinisi boat is a bucket-list experience.

### 1. Choose Your Boat Type
- **Speedboat Day Tour**: Perfect for tight schedules.
- **Standard Phinisi**: Budget-friendly liveaboard option.
- **Luxury Phinisi**: Premium cabins with private balcony, chef, and open sun decks.

### 2. Best Season to Visit
From **April to November**, sea conditions are calm and weather is dry. March offers lush green scenery on Padar Island.`,
    category: 'panduan',
    categoryLabel: 'Panduan Wisata',
    categoryLabelEn: 'Travel Guide',
    coverImage: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Rian Setyawan',
      role: 'Senior Travel Writer & Guide',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    publishedDate: '18 Juli 2026',
    readTimeMinutes: 6,
    featured: true,
    tags: ['Labuan Bajo', 'Komodo', 'Phinisi', 'Sailing', 'Tips']
  },
  {
    id: 'art-2',
    title: 'Rahasia Menikmati Sunrise Gunung Bromo Tanpa Kerumunan Masif',
    titleEn: 'Secret Guide to Enjoying Mount Bromo Sunrise Without Massive Crowds',
    slug: 'rahasia-sunrise-gunung-bromo',
    excerpt: 'Penasaran dengan spot terbaik selain Penanjakan 1? Simak rute alternatif dan tips fotografi lanskap Gunung Bromo di pagi hari.',
    excerptEn: 'Discover alternative viewpoints for Mount Bromo sunrise avoiding crowd congestion.',
    content: `Gunung Bromo selalu menyajikan pemandangan magis lautan pasir dan lautan awan yang tak terlupakan. Namun, kepadatan Jeep di titik Penanjakan 1 seringkali membuat wisatawan kurang nyaman.

### Spot Alternatif Terbaik
1. **Bukit Cinta (Love Hill)**: Terletak sedikit lebih rendah dari Penanjakan 1, menyajikan sudut pandang unik yang sangat dekat dengan kawah Bromo dan Batok.
2. **King Kong Hill**: Menyediakan area pandang yang lebih luas dan susunan tangga alami untuk mengabadikan lanskap erupsi tipis Bromo saat matahari terbit.
3. **Pos Dingklik**: Pilihan terbaik jika kamu tiba agak terlambat dan ingin menghindari kemacetan panjang antrean Jeep.

### Tips Pakaian & Perlengkapan
Suhu di Bromo saat subuh bisa turun hingga **3°C - 7°C**. Pastikan kamu mengenakan jaket *windbreaker* tebal, sarung tangan fleece, kupluk, serta masker kain untuk menahan debu pasir vulkanik.`,
    contentEn: `Mount Bromo offers a breathtaking sea of clouds and volcanic landscape. Here is how to skip the main crowded points.`,
    category: 'tips',
    categoryLabel: 'Tips Perjalanan',
    categoryLabelEn: 'Travel Tips',
    coverImage: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Maya Indah',
      role: 'Landscape Photographer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
    },
    publishedDate: '12 Juli 2026',
    readTimeMinutes: 5,
    featured: true,
    tags: ['Bromo', 'Jawa Timur', 'Sunrise', 'Fotografi']
  },
  {
    id: 'art-3',
    title: 'Jelajah Kuliner Khas Raja Ampat: Dari Papeda Hingga Ikan Kuah Kuning',
    titleEn: 'Raja Ampat Culinary Wonders: From Papeda to Yellow Fish Soup',
    slug: 'kuliner-khas-raja-ampat',
    excerpt: 'Mengenal keaslian rasa kuliner pesisir Papua Barat yang kaya akan rempah alami dan kesegaran hasil tangkapan laut segar.',
    excerptEn: 'Explore authentic West Papuan seafood dishes made from fresh daily catch.',
    content: `Raja Ampat tidak hanya memanjakan mata dengan keindahan alam bawah lautnya, tetapi juga memanjakan lidah melalui sajian hidangan tradisional khas Papua.

### 1. Papeda Sagu & Ikan Kuah Kuning
Papeda adalah makanan pokok yang terbuat dari olahan sagu dengan tekstur kenyal dan lembut. Disajikan bersama Ikan Kuah Kuning yang dibumbui kunyit, jeruk nipis, kemangi, dan cabai rawit segar, cita rasanya memberikan sensasi gurih dan segar yang seimbang.

### 2. Udang Selingkuh
Meskipun lebih terkenal di daerah Wamena, beberapa penginapan lokal di Raja Ampat juga menyajikan udang lobster air tawar dengan capit besar yang memiliki daging gurih dan manis alami.`,
    contentEn: `Discover local culinary delights while staying at homestays around Raja Ampat.`,
    category: 'kuliner',
    categoryLabel: 'Kuliner Khas',
    categoryLabelEn: 'Culinary Highlights',
    coverImage: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Budi Hartono',
      role: 'Culinary Explorer',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80'
    },
    publishedDate: '05 Juli 2026',
    readTimeMinutes: 4,
    featured: false,
    tags: ['Raja Ampat', 'Kuliner Papua', 'Seafood', 'Papeda']
  },
  {
    id: 'art-4',
    title: 'Menyelami Makna Ritual Upacara Kasada di Kawah Bromo',
    titleEn: 'Understanding the Sacred Yadnya Kasada Ceremony at Mount Bromo',
    slug: 'upacara-kasada-bromo',
    excerpt: 'Melihat lebih dekat tradisi suci suku Tengger yang melarung hasil bumi ke kawah Gunung Bromo sebagai wujud syukur.',
    excerptEn: 'Experience the ancient cultural traditions of the Tengger tribe during Yadnya Kasada.',
    content: `Yadnya Kasada adalah ritual keagamaan dan kebudayaan tahunan masyarakat Suku Tengger yang memeluk agama Hindu Bromo. Ritual ini diadakan pada hari ke-14 bulan Kasada menurut penanggalan tradisional Tengger.

Ribuan masyarakat Tengger berjalan mendaki bibir kawah Gunung Bromo pada tengah malam membawa *ongkek*—berupa hasil panen sayuran, ternak, dan makanan—untuk dilarung ke dalam kawah aktif Bromo.`,
    contentEn: `Learn about the Tenggerese culture and sacred rituals held at Mount Bromo's crater.`,
    category: 'budaya',
    categoryLabel: 'Budaya & Tradisi',
    categoryLabelEn: 'Culture & Heritage',
    coverImage: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Siti Nurhaliza',
      role: 'Culture Researcher',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80'
    },
    publishedDate: '28 Juni 2026',
    readTimeMinutes: 7,
    featured: false,
    tags: ['Suku Tengger', 'Kasada', 'Budaya Jawa', 'Tradsional']
  },
  {
    id: 'art-5',
    title: '5 Surga Tersembunyi di Indonesia yang Wajib Kamu Kunjungi Sebelum Umur 30',
    titleEn: '5 Hidden Gem Travel Destinations in Indonesia to Visit Before 30',
    slug: '5-surga-tersembunyi-indonesia',
    excerpt: 'Dari keindahan Danau Toba, pesona Wakatobi, hingga keajaiban budaya Toraja. Destinasi eksotis yang tenang dan jauh dari kebisingan kota.',
    excerptEn: 'Explore pristine off-the-beaten-path destinations across the Indonesian archipelago.',
    content: `Indonesia memiliki lebih dari 17.000 pulau, namun seringkali perhatian kita hanya tertuju pada destinasi populer. Berikut adalah 5 destinasi eksotis luar biasa yang menawarkan ketenangan mutlak dan pesona lanskap autentik:

1. **Kepulauan Derawan & Kakaban (Kalimantan Timur)**: Berenang bersama ubur-ubur tidak menyengat di Danau Kakaban.
2. **Sumba (Nusa Tenggara Timur)**: Savana emas, air terjun bermata air biru jernih, serta rumah adat beratap menjulang.
3. **Wakatobi (Sulawesi Tenggara)**: Pusat biodiversitas karang laut paling kaya di segitiga terumbu karang dunia.
4. **Tana Toraja (Sulawesi Selatan)**: Arsitektur tongkonan bernilai seni tinggi dan tradisi pekuburan batu unik.
5. **Belitung (Bangka Belitung)**: Pantai berpasir putih sehalus tepung dengan gugusan batu granit raksasa purba.`,
    contentEn: `Discover breathtaking hidden gems around Indonesia beyond standard tourist hubs.`,
    category: 'rekomendasi',
    categoryLabel: 'Rekomendasi Destinasi',
    categoryLabelEn: 'Recommended Spots',
    coverImage: 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
    author: {
      name: 'Rian Setyawan',
      role: 'Senior Travel Writer & Guide',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    },
    publishedDate: '20 Juni 2026',
    readTimeMinutes: 8,
    featured: true,
    tags: ['Hidden Gems', 'Sumba', 'Derawan', 'Toraja', 'Belitung']
  }
];
