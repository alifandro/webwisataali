import React, { useState } from 'react';
import { Language } from '../types';
import { TOUR_GUIDES, FAQS, COMPANY_STATS } from '../data/about';
import { 
  ShieldCheck, 
  Trees, 
  Award, 
  Users, 
  ChevronDown, 
  ChevronUp, 
  Phone, 
  Mail, 
  MapPin, 
  Star, 
  Info, 
  Sparkles,
  HeartHandshake
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AboutUsSectionProps {
  language: Language;
  onOpenBooking: () => void;
}

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({ language, onOpenBooking }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const toggleFaq = (idx: number) => {
    setOpenFaqIndex(openFaqIndex === idx ? null : idx);
  };

  const whyChooseUs = [
    {
      icon: ShieldCheck,
      title: language === 'id' ? 'Garansi Keamanan & Keselamatan' : 'Safety First Guarantee',
      desc: language === 'id' 
        ? 'Perjalanan terproteksi asuransi dengan standar keselamatan tinggi serta perlengkapan rekreasi standar internasional.'
        : 'Fully insured tours with strict international safety standards and certified marine & hiking equipment.'
    },
    {
      icon: Users,
      title: language === 'id' ? '100% Pemandu Lokal Ahli' : '100% Expert Local Guides',
      desc: language === 'id'
        ? 'Bekerja sama dengan warga asli daerah destinasi yang menguasai wawasan sejarah, spot tersembunyi, dan kearifan lokal.'
        : 'Partnered with native local guides with rich deep knowledge of hidden spots, folklore, and indigenous customs.'
    },
    {
      icon: Trees,
      title: language === 'id' ? 'Komitmen Wisata Ramah Lingkungan' : 'Eco-Tourism Commitment',
      desc: language === 'id'
        ? 'Sebagian keuntungan kami dialokasikan untuk konservasi terumbu karang, penanaman mangrove, dan edukasi kebersihan pantai.'
        : 'A portion of trip revenues goes directly to coral reef restoration, mangrove planting, and beach cleanups.'
    },
    {
      icon: Award,
      title: language === 'id' ? 'Harga Transparan Tanpa Biaya Tersembunyi' : 'Transparent Pricing',
      desc: language === 'id'
        ? 'Semua harga tercantum jelas mencakup fasilitas utama tanpa tambahan biaya tersembunyi di lokasi.'
        : 'All packages are clear with no unexpected surprise fees on site.'
    }
  ];

  return (
    <div className="py-16 bg-slate-950 text-slate-100 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* Header Hero Story */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Info className="w-4 h-4 text-emerald-400" />
            <span>{language === 'id' ? 'Tentang Wisata Nusantara' : 'About Wisata Nusantara'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {language === 'id' ? (
              <>
                Menghubungkan Hati Wisatawan Dengan <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Keajaiban Indonesia</span>
              </>
            ) : (
              <>
                Connecting Travelers to the <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Wonders of Indonesia</span>
              </>
            )}
          </h1>

          <p className="mt-6 text-slate-300 text-base sm:text-lg leading-relaxed">
            {language === 'id'
              ? 'Wisata Nusantara didirikan dengan misi memperkenalkan keindahan lanskap Indonesia dari Sabang sampai Merauke secara autentik, aman, dan berkelanjutan.'
              : 'Wisata Nusantara was founded with a mission to showcase Indonesia authentic landscapes from Sabang to Merauke safely and sustainably.'}
          </p>
        </div>

        {/* Company Stats Counter Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-xl">
          {COMPANY_STATS.map((stat, idx) => (
            <div key={idx} className="text-center space-y-1">
              <div className="text-3xl sm:text-4xl font-black text-emerald-400">{stat.value}</div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium">
                {language === 'id' ? stat.label : stat.labelEn}
              </div>
            </div>
          ))}
        </div>

        {/* Why Choose Us Section */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              {language === 'id' ? 'Mengapa Memilih Kami?' : 'Why Choose Us?'}
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              {language === 'id'
                ? 'Standar pelayanan terbaik untuk perjalanan yang berkesan tanpa rasa khawatir.'
                : 'Top-tier hospitality standards for unforgettable stress-free adventures.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-emerald-500/40 transition-colors space-y-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tour Guides Section */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-4xl font-bold text-white">
              {language === 'id' ? 'Pemandu Wisata Profesional Kami' : 'Meet Our Certified Tour Guides'}
            </h2>
            <p className="text-sm text-slate-400 mt-2">
              {language === 'id'
                ? 'Pemandu lokal bersertifikasi nasional yang siap mendampingi perjalanan Anda.'
                : 'Nationally certified local guides passionate about delivering great travel memories.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOUR_GUIDES.map((guide) => (
              <div
                key={guide.id}
                className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center text-center space-y-4 hover:border-teal-500/40 transition-colors"
              >
                <img
                  src={guide.avatar}
                  alt={guide.name}
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 rounded-full object-cover border-2 border-emerald-400/50 shadow-md"
                />
                <div>
                  <h3 className="text-lg font-bold text-white">{guide.name}</h3>
                  <span className="text-xs font-semibold text-emerald-400 block mt-0.5">
                    {language === 'id' ? guide.role : guide.roleEn}
                  </span>
                </div>

                <div className="flex items-center gap-1 text-xs text-amber-400 font-bold bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{guide.rating} ({guide.experienceYears} {language === 'id' ? 'Thn Pengalaman' : 'Yrs Exp'})</span>
                </div>

                <p className="text-xs text-slate-400">
                  {language === 'id' ? guide.specialty : guide.specialtyEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-8 max-w-3xl mx-auto">
          <div className="text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              {language === 'id' ? 'Pertanyaan Sering Diajukan (FAQ)' : 'Frequently Asked Questions'}
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-6 py-4 flex items-center justify-between text-left font-semibold text-sm sm:text-base text-slate-200 hover:text-emerald-400 transition-colors cursor-pointer"
                  >
                    <span>{language === 'id' ? faq.question : faq.questionEn}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="px-6 pb-5 text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-slate-800/60 pt-3"
                      >
                        {language === 'id' ? faq.answer : faq.answerEn}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>

        {/* Contact Banner */}
        <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/30 rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-4xl font-black text-white">
            {language === 'id' ? 'Siap Memulai Petualangan Anda?' : 'Ready to Start Your Journey?'}
          </h2>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            {language === 'id'
              ? 'Konsultasikan rencana liburan impian Anda bersama konsultan perjalanan Wisata Nusantara secara gratis!'
              : 'Consult your dream vacation plan with our travel consultants for free today!'}
          </p>

          <button
            onClick={onOpenBooking}
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm hover:from-emerald-400 hover:to-teal-400 shadow-xl shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <Phone className="w-4 h-4" />
            <span>{language === 'id' ? 'Hubungi Konsultan Perjalanan' : 'Contact Travel Consultant'}</span>
          </button>
        </div>

      </div>
    </div>
  );
};
