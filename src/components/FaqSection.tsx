import React, { useState } from 'react';
import { Language } from '../types';
import { HelpCircle, ChevronDown, Search, Sparkles, MessageCircle, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FaqItem {
  id: string;
  category: 'booking' | 'payment' | 'trip' | 'policy';
  questionId: string;
  questionEn: string;
  answerId: string;
  answerEn: string;
}

interface FaqSectionProps {
  language: Language;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'booking',
    questionId: 'Bagaimana cara melakukan pemesanan paket wisata?',
    questionEn: 'How do I book a tour package?',
    answerId: 'Pemesanan sangat mudah! Anda dapat memilih destinasi yang diinginkan di website ini, klik tombol "Pesan Paket Wisata", lalu isi formulir reservasi online atau langsung menghubungi Admin kami via WhatsApp 24/7. Tim kami akan segera mengonfirmasi ketersediaan jadwal.',
    answerEn: 'Booking is very easy! Select your desired destination on this website, click "Book Tour", and fill out the online form or contact our 24/7 WhatsApp Admin directly. Our team will instantly confirm schedule availability.'
  },
  {
    id: 'faq-2',
    category: 'trip',
    questionId: 'Apakah jadwal dan itinerary trip dapat disesuaikan (custom trip)?',
    questionEn: 'Can the tour schedule and itinerary be customized?',
    answerId: 'Ya, tentu saja! Kami melayani Privat Trip & Custom Itinerary khusus untuk keluarga, pasangan, maupun rombongan kantor. Anda dapat fleksibel menentukan tanggal keberangkatan, destinasi prioritas, hingga pilihan hotel.',
    answerEn: 'Yes, absolutely! We provide Private Trips & Custom Itineraries tailored for families, couples, or corporate groups. You can flexibly set departure dates, priority spots, and hotel preferences.'
  },
  {
    id: 'faq-3',
    category: 'payment',
    questionId: 'Bagaimana sistem pembayaran dan ketentuan Uang Muka (DP)?',
    questionEn: 'What are the payment options and Down Payment (DP) terms?',
    answerId: 'Reservasi dianggap sah setelah pembayaran DP sebesar 30% dari total biaya trip. Pelunasan sisa tagihan dapat dilakukan maksimal H-3 sebelum keberangkatan. Pembayaran mendukung Transfer Bank Resmi, QRIS, dan Kartu Kredit.',
    answerEn: 'Reservation is valid upon paying a 30% DP of the total tour cost. Remaining balance is due at least 3 days prior to departure via Official Bank Transfer, QRIS, or Credit Cards.'
  },
  {
    id: 'faq-4',
    category: 'policy',
    questionId: 'Bagaimana kebijakan pembatalan dan pengembalian dana (refund)?',
    questionEn: 'What is the cancellation and refund policy?',
    answerId: 'Pembatalan sebelum H-14 keberangkatan berhak mendapatkan pengembalian DP sebesar 80%. Pembatalan H-7 hingga H-3 dikenakan pemotongan 50%. Jika terjadi force majeure (cuaca buruk, penutupan resmi kawasan wisata), jadwal dapat dijadwalkan ulang (reschedule) tanpa biaya tambahan.',
    answerEn: 'Cancellations made 14+ days before departure receive an 80% DP refund. Cancellations 7 to 3 days prior incur a 50% fee. In cases of force majeure (bad weather, official park closure), trip can be rescheduled at no extra charge.'
  },
  {
    id: 'faq-5',
    category: 'trip',
    questionId: 'Apakah paket wisata sudah termasuk asuransi dan pemandu lokal?',
    questionEn: 'Are tour packages inclusive of travel insurance and local guides?',
    answerId: 'Seluruh paket wisata reguler dan privat kami sudah mencakup Asuransi Perjalanan Wisata, Pemandu Lokal (Local Guide) lisensi resmi, Tiket Masuk Objek Wisata, serta Perlengkapan Keselamatan (seperti pelampung / life jacket untuk wisata bahari).',
    answerEn: 'All our regular and private tour packages include Travel Insurance, Licensed Native Local Guides, Destination Entrance Tickets, and Safety Equipment (such as life jackets for marine tours).'
  },
  {
    id: 'faq-6',
    category: 'booking',
    questionId: 'Berapa batas minimal peserta untuk Open Trip dan Private Trip?',
    questionEn: 'What is the minimum number of participants for Open Trip vs Private Trip?',
    answerId: 'Open Trip dapat diikuti oleh peserta solo/1 orang yang akan bergabung dengan rombongan lain. Sedangkan Private Trip tidak ada batasan minimal—mulai dari 2 orang (pasangan) dapat langsung berangkat tanpa digabung peserta lain.',
    answerEn: 'Open Trips accept solo travelers (1 person) joining a shared group. Private Trips require no minimum headcount—from 2 persons (couples), you can launch a private tour without outside participants.'
  },
  {
    id: 'faq-7',
    category: 'policy',
    questionId: 'Perlengkapan apa saja yang wajib disiapkan oleh peserta trip?',
    questionEn: 'What items should participants prepare before departing?',
    answerId: 'Kami menyarankan membawa identitas diri (KTP/Paspor), pakaian berenang/outfit outdoor, sunscreen, obat-obatan pribadi, kamera/sepatu tracking, serta uang tunai secukupnya untuk pengeluaran pribadi di area lokal.',
    answerEn: 'We recommend bringing personal ID (KTP/Passport), swimwear/outdoor outfit, sunscreen, personal medication, camera/trekking shoes, and sufficient cash for personal expenses in local areas.'
  }
];

export const FaqSection: React.FC<FaqSectionProps> = ({ language }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'booking' | 'payment' | 'trip' | 'policy'>('all');

  const filteredFaqs = FAQ_ITEMS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const q = (language === 'id' ? item.questionId : item.questionEn).toLowerCase();
    const a = (language === 'id' ? item.answerId : item.answerEn).toLowerCase();
    const s = searchQuery.toLowerCase();
    const matchesSearch = q.includes(s) || a.includes(s);
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(
    language === 'id'
      ? 'Halo Admin, saya punya pertanyaan seputar paket wisata Wisata Nusantara.'
      : 'Hello Admin, I have a question regarding Wisata Nusantara tour packages.'
  )}`;

  return (
    <section className="py-16 sm:py-20 bg-slate-950/80 border-t border-slate-900 overflow-x-hidden w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-emerald-400" />
            <span>{language === 'id' ? 'Pusat Bantuan & Informasi' : 'Help Center & Information'}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {language === 'id' ? (
              <>
                Pertanyaan Yang <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Sering Diajukan</span>
              </>
            ) : (
              <>
                Frequently Asked <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Questions</span>
              </>
            )}
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === 'id'
              ? 'Temukan jawaban lengkap seputar cara reservasi, metode pembayaran, hingga persiapan perjalanan liburan Anda.'
              : 'Find complete answers about reservation procedures, payment methods, and trip preparation.'}
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="max-w-4xl mx-auto space-y-4 mb-8">
          
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                language === 'id'
                  ? 'Cari pertanyaan (contoh: DP, pembatalan, custom trip, asuransi)...'
                  : 'Search questions (e.g., DP, refund, custom trip, insurance)...'
              }
              className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-11 pr-4 py-3.5 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500/80 transition-colors shadow-lg"
            />
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'Semua Pertanyaan', labelEn: 'All Questions' },
              { id: 'booking', label: 'Cara Pemesanan', labelEn: 'Booking' },
              { id: 'payment', label: 'DP & Pembayaran', labelEn: 'Payment & DP' },
              { id: 'trip', label: 'Layanan & Guide', labelEn: 'Trip & Guide' },
              { id: 'policy', label: 'Kebijakan Refund', labelEn: 'Cancellation' }
            ].map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id as any)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md scale-105'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700'
                  }`}
                >
                  {language === 'id' ? cat.label : cat.labelEn}
                </button>
              );
            })}
          </div>

        </div>

        {/* FAQ Accordion List */}
        <div className="max-w-4xl mx-auto space-y-3">
          {filteredFaqs.length > 0 ? (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              const question = language === 'id' ? faq.questionId : faq.questionEn;
              const answer = language === 'id' ? faq.answerId : faq.answerEn;

              return (
                <div
                  key={faq.id}
                  className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-slate-900/90 border-emerald-500/40 shadow-xl shadow-emerald-500/5'
                      : 'bg-slate-900/50 border-slate-800/80 hover:border-slate-700 hover:bg-slate-900/80'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 cursor-pointer focus:outline-none"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                          isOpen
                            ? 'bg-emerald-500 text-slate-950 font-bold'
                            : 'bg-slate-800 text-emerald-400'
                        }`}
                      >
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <span className="text-sm sm:text-base font-bold text-white leading-snug">
                        {question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-5 h-5 text-slate-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 text-emerald-400' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <div className="px-5 pb-5 pt-1 border-t border-slate-800/60 text-slate-300 text-xs sm:text-sm leading-relaxed space-y-3">
                          <p>{answer}</p>
                          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 pt-1">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                            <span>{language === 'id' ? 'Informasi Terverifikasi Resmi' : 'Official Verified Information'}</span>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          ) : (
            <div className="text-center py-12 bg-slate-900/40 border border-slate-800 rounded-2xl p-6">
              <p className="text-slate-400 text-sm">
                {language === 'id'
                  ? 'Tidak ada pertanyaan yang sesuai dengan kata kunci pencarian Anda.'
                  : 'No questions match your search keyword.'}
              </p>
            </div>
          )}
        </div>

        {/* WhatsApp Direct Help Banner */}
        <div className="max-w-4xl mx-auto mt-10 bg-gradient-to-r from-slate-900 via-emerald-950/40 to-slate-900 border border-emerald-500/20 rounded-2xl p-6 sm:p-8 text-center space-y-4 shadow-2xl">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto">
            <Sparkles className="w-6 h-6 animate-pulse" />
          </div>
          <div className="space-y-1">
            <h3 className="text-lg sm:text-xl font-bold text-white">
              {language === 'id' ? 'Masih Punya Pertanyaan Lain?' : 'Still Have Questions?'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
              {language === 'id'
                ? 'Tim Konsultan Perjalanan Wisata Nusantara siap melayani kebutuhan konsultasi & custom trip Anda 24 jam.'
                : 'Our travel consultation team is ready to assist your custom itinerary inquiries 24/7.'}
            </p>
          </div>
          <div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/20 transition-all cursor-pointer hover:scale-105"
            >
              <MessageCircle className="w-4 h-4 fill-slate-950" />
              <span>{language === 'id' ? 'Tanya Admin via WhatsApp' : 'Ask Admin on WhatsApp'}</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
