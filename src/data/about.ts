import { GuideTeam, Review } from '../types';

export const COMPANY_STATS = [
  { value: '150+', label: 'Destinasi Impian', labelEn: 'Dream Destinations' },
  { value: '50.000+', label: 'Wisatawan Puas', labelEn: 'Happy Travelers' },
  { value: '4.9/5', label: 'Rating Kepuasan', labelEn: 'Satisfaction Rating' },
  { value: '100%', label: 'Pemandu Lokal Berlisensi', labelEn: 'Licensed Local Guides' }
];

export const TOUR_GUIDES: GuideTeam[] = [
  {
    id: 'guide-1',
    name: 'I Made Suardana',
    role: 'Senior Cultural & Hiking Specialist',
    roleEn: 'Senior Cultural & Hiking Specialist',
    experienceYears: 12,
    specialty: 'Eksplorasi Bali, Bromo, & Budaya Lokal',
    specialtyEn: 'Bali, Bromo Exploration & Local Culture',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    rating: 4.98
  },
  {
    id: 'guide-2',
    name: 'Siti Nurhaliza',
    role: 'Marine & Diving Expedition Leader',
    roleEn: 'Marine & Diving Expedition Leader',
    experienceYears: 8,
    specialty: 'Raja Ampat, Labuan Bajo, & Scuba Diving',
    specialtyEn: 'Raja Ampat, Labuan Bajo & Scuba Diving',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    rating: 4.95
  },
  {
    id: 'guide-3',
    name: 'Bambang Triyono',
    role: 'Heritage & Culinary Specialist',
    roleEn: 'Heritage & Culinary Specialist',
    experienceYears: 10,
    specialty: 'Yogyakarta, Candi, & Tur Kuliner Nusantara',
    specialtyEn: 'Yogyakarta, Temples & Heritage Culinary',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80',
    rating: 4.92
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    destinationId: 'labuan-bajo',
    userName: 'Dewi Lestari',
    userAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '12 Juni 2026',
    comment: 'Pengalaman luar biasa di Labuan Bajo! Kapal phinisi sangat bersih, makanan lezat, dan pemandangan Pulau Padar luar biasa indah. Terima kasih atas kordinasi yang sangat profesional!',
    commentEn: 'Amazing experience in Labuan Bajo! The phinisi boat was spotless, delicious food, and Padar Island views were divine. Thanks for the seamless coordination!'
  },
  {
    id: 'rev-2',
    destinationId: 'raja-ampat',
    userName: 'Marcus Vance',
    userAvatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '03 Mei 2026',
    comment: 'Raja Ampat exceeded all my expectations! Diving at Piaynemo was surreal. The tour team ensured everything was safe, eco-friendly, and enjoyable.',
    commentEn: 'Raja Ampat exceeded all my expectations! Diving at Piaynemo was surreal. The tour team ensured everything was safe, eco-friendly, and enjoyable.'
  },
  {
    id: 'rev-3',
    destinationId: 'candi-borobudur',
    userName: 'Anisa Rahmawati',
    userAvatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80',
    rating: 5,
    date: '20 April 2026',
    comment: 'Paket tur Borobudur & Jogja sangat memuaskan. Pemandu kami Pak Bambang menjelaskan sejarah dengan sangat rinci dan menyenangkan!',
    commentEn: 'The Borobudur & Jogja package was so satisfying. Our guide Bambang explained history with great depth and humor!'
  }
];

export const FAQS = [
  {
    question: 'Bagaimana cara memesan paket wisata di Wisata Nusantara?',
    questionEn: 'How do I book a tour package with Wisata Nusantara?',
    answer: 'Anda dapat memilih destinasi yang diinginkan, klik "Pesan Paket", isi formulir informasi tanggal dan jumlah peserta, lalu tim kami akan menghubungi Anda melalui WhatsApp atau Email untuk konfirmasi dalam waktu kurang dari 30 menit.',
    answerEn: 'You can choose your preferred destination, click "Book Package", fill out travel dates and group details, and our team will contact you via WhatsApp/Email within 30 minutes.'
  },
  {
    question: 'Apakah harga paket sudah termasuk tiket penerbangan?',
    questionEn: 'Are flight tickets included in the package price?',
    answer: 'Secara standar paket kami berfokus pada land arrangement (Akomodasi, Transportasi Lokal, Pemandu, Konsumsi, Tiket Masuk). Namun kami juga menyediakan opsi penambahan tiket pesawat resmi dengan penawaran promo khusus.',
    answerEn: 'Standard packages cover land arrangements (Hotels, Local Transport, Guides, Meals, Entrance Tickets). Optional flight bookings can be added upon request with special deals.'
  },
  {
    question: 'Bagaimana kebijakan pembatalan dan perubahan tanggal (Reschedule)?',
    questionEn: 'What is the cancellation and rescheduling policy?',
    answer: 'Kami menyediakan fleksibilitas gratis reschedule hingga H-7 sebelum keberangkatan tanpa biaya tambahan. Pembatalan dengan pengembalian dana penuh berlaku jika diajukan sebelum H-14.',
    answerEn: 'We offer free rescheduling up to 7 days before departure. Full refund cancellation applies when requested 14 days prior.'
  },
  {
    question: 'Apakah tersedia perjalanan privat (Private Tour) khusus keluarga atau perusahaan?',
    questionEn: 'Do you offer private custom tours for families or corporate outings?',
    answer: 'Ya! Lebih dari 70% perjalanan kami disesuaikan khusus (custom private tour) sesuai preferensi ritme perjalanan, budget, dan kebutuhan peserta Anda.',
    answerEn: 'Yes! Over 70% of our tours are tailored custom private trips designed around your group pace, budget, and preferences.'
  }
];
