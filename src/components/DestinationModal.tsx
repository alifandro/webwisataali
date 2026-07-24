import React, { useState } from 'react';
import { Destination, Language } from '../types';
import { REVIEWS } from '../data/about';
import { 
  X, 
  MapPin, 
  Star, 
  Clock, 
  Calendar, 
  CheckCircle2, 
  Heart, 
  Phone, 
  ChevronLeft, 
  ChevronRight, 
  User, 
  Sparkles,
  Navigation,
  ShieldCheck,
  Compass,
  Zap,
  Info
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface DestinationModalProps {
  destination: Destination | null;
  language: Language;
  onClose: () => void;
  isWishlisted: boolean;
  onToggleWishlist: (dest: Destination) => void;
  onBookNow: (dest: Destination) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  language,
  onClose,
  isWishlisted,
  onToggleWishlist,
  onBookNow,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'overview' | 'highlights' | 'gallery' | 'reviews'>('overview');

  if (!destination) return null;

  const destinationReviews = REVIEWS.filter((r) => r.destinationId === destination.id);

  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(destination.pricePerPerson);

  const images = destination.galleryImages.length > 0 
    ? destination.galleryImages 
    : [destination.heroImage];

  const handleNextImage = () => {
    setActiveImageIndex((prev) => (prev + 1) % images.length);
  };

  const handlePrevImage = () => {
    setActiveImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        {/* Dialog Content - Enlarged Max-Width and Fixed Height for Desktop Readability */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-[1300px] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 h-[92vh] max-h-[880px] flex flex-col"
        >
          {/* Top Actions Floating Buttons */}
          <div className="absolute top-4 right-4 z-30 flex items-center gap-2">
            <button
              onClick={() => onToggleWishlist(destination)}
              className={`p-3 rounded-full backdrop-blur-md shadow-xl transition-all cursor-pointer ${
                isWishlisted
                  ? 'bg-rose-500 text-white'
                  : 'bg-slate-950/80 text-slate-300 hover:text-rose-400 hover:bg-slate-900'
              }`}
              title={isWishlisted ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
            >
              <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-white' : ''}`} />
            </button>
            <button
              onClick={onClose}
              className="p-3 rounded-full bg-slate-950/80 backdrop-blur-md text-slate-300 hover:text-white hover:bg-slate-900 shadow-xl transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Hero Banner Carousel (Scaled compact banner to allow room for content & scroll on desktop) */}
          <div className="relative h-56 sm:h-72 lg:h-80 w-full bg-slate-950 shrink-0 overflow-hidden">
            <img
              src={images[activeImageIndex]}
              alt={destination.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />

            {/* Carousel Arrow Controls */}
            {images.length > 1 && (
              <>
                <button
                  onClick={handlePrevImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-950/80 text-white hover:bg-slate-900 hover:scale-110 backdrop-blur-md transition-all cursor-pointer z-10 shadow-lg"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={handleNextImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-slate-950/80 text-white hover:bg-slate-900 hover:scale-110 backdrop-blur-md transition-all cursor-pointer z-10 shadow-lg"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}

            {/* Title Overlay Banner Info */}
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 lg:left-8 right-4 sm:right-6 lg:right-8 flex flex-col md:flex-row md:items-end justify-between gap-3 z-10">
              <div className="space-y-1.5 max-w-4xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 backdrop-blur-md">
                    {destination.province}
                  </span>
                  <span className="px-3 py-1 rounded-lg bg-slate-900/80 text-slate-300 text-xs font-medium border border-slate-700/60 backdrop-blur-md flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                    {destination.region}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-amber-400 font-bold bg-slate-900/90 px-3 py-1 rounded-lg border border-amber-500/20 backdrop-blur-md">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    {destination.rating} ({destination.reviewsCount} {language === 'id' ? 'ulasan' : 'reviews'})
                  </span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-md">
                  {language === 'id' ? destination.title : destination.titleEn}
                </h2>
              </div>

              {/* Quick Image Counter */}
              <div className="hidden sm:flex items-center gap-1.5 bg-slate-950/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-slate-800 text-xs text-slate-300">
                <span>{activeImageIndex + 1}</span>
                <span className="text-slate-500">/</span>
                <span>{images.length} Foto</span>
              </div>
            </div>
          </div>

          {/* Navigation Bar inside Modal */}
          <div className="border-b border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center gap-6 sm:gap-8 bg-slate-900/95 shrink-0 overflow-x-auto scrollbar-none">
            <button
              onClick={() => setActiveTab('overview')}
              className={`py-3.5 text-sm font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'overview'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {language === 'id' ? 'Ringkasan & Detail' : 'Overview & Details'}
            </button>
            <button
              onClick={() => setActiveTab('highlights')}
              className={`py-3.5 text-sm font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'highlights'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {language === 'id' ? 'Fasilitas & Daya Tarik' : 'Highlights & Inclusions'}
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`py-3.5 text-sm font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'gallery'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {language === 'id' ? 'Galeri Foto Lengkap' : 'Photo Gallery'} ({images.length})
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-3.5 text-sm font-bold border-b-2 whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'reviews'
                  ? 'border-emerald-400 text-emerald-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {language === 'id' ? 'Ulasan Wisatawan' : 'Traveler Reviews'} ({destinationReviews.length})
            </button>
          </div>

          {/* Roomy & Wide Scrollable Content Area with Custom Emerald Scrollbar */}
          <div className="p-5 sm:p-8 lg:p-10 overflow-y-auto space-y-8 flex-grow custom-scrollbar">
            
            {/* TAB 1: OVERVIEW & DETAILS */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                
                {/* Left Main Column (8 Cols) */}
                <div className="lg:col-span-8 space-y-8">
                  <div>
                    <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-widest mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4" />
                      <span>{language === 'id' ? 'Tentang Destinasi Ini' : 'About This Destination'}</span>
                    </h3>
                    <p className="text-slate-200 text-base sm:text-lg leading-relaxed whitespace-pre-line">
                      {language === 'id' ? destination.fullDesc : destination.fullDescEn}
                    </p>
                  </div>

                  {/* Highlights Grid Preview */}
                  <div className="bg-slate-800/40 border border-slate-700/50 rounded-2xl p-6 space-y-4">
                    <h4 className="text-sm font-bold text-white flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      <span>{language === 'id' ? 'Pengalaman Utama Paket' : 'Key Package Highlights'}</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(language === 'id' ? destination.highlights : destination.highlightsEn).map((h, i) => (
                        <div key={i} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-300">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Included Services Guarantee */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-1">
                      <ShieldCheck className="w-5 h-5 text-emerald-400" />
                      <div className="text-xs font-bold text-white">{language === 'id' ? 'Asuransi Trip' : 'Trip Insurance'}</div>
                      <div className="text-[11px] text-slate-400">{language === 'id' ? 'Terproteksi penuh 100%' : 'Fully protected'}</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-1">
                      <User className="w-5 h-5 text-teal-400" />
                      <div className="text-xs font-bold text-white">{language === 'id' ? 'Pemandu Asli' : 'Native Guide'}</div>
                      <div className="text-[11px] text-slate-400">{language === 'id' ? 'Berlisensi HPI' : 'Certified guide'}</div>
                    </div>
                    <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-1">
                      <Zap className="w-5 h-5 text-amber-400" />
                      <div className="text-xs font-bold text-white">{language === 'id' ? 'Pasti Berangkat' : 'Guaranteed Depart'}</div>
                      <div className="text-[11px] text-slate-400">{language === 'id' ? 'Tanpa syarat kuota' : 'No min quota'}</div>
                    </div>
                  </div>
                </div>

                {/* Right Sticky Summary Sidebar Card (4 Cols) */}
                <div className="lg:col-span-4 bg-slate-800/80 border border-slate-700/60 rounded-2xl p-6 space-y-6 shadow-xl sticky top-0">
                  <div className="space-y-1 pb-4 border-b border-slate-700/80">
                    <span className="text-xs text-slate-400 block">{language === 'id' ? 'Harga Terbaik Per Orang' : 'Price Per Person'}</span>
                    <div className="text-2xl font-black text-emerald-400">{formattedPrice}</div>
                    <span className="text-xs text-slate-400">{language === 'id' ? 'Termasuk tiket, kapal/transport, & konsumsi' : 'Includes entry, transport & meals'}</span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <Clock className="w-4 h-4 text-emerald-400" />
                        {language === 'id' ? 'Durasi Paket:' : 'Duration:'}
                      </span>
                      <span className="font-bold text-white">{destination.durationDays} {language === 'id' ? 'Hari' : 'Days'}</span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-teal-400" />
                        {language === 'id' ? 'Musim Terbaik:' : 'Best Season:'}
                      </span>
                      <span className="font-bold text-white">{destination.bestMonths}</span>
                    </div>

                    <div className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60">
                      <span className="text-slate-400 flex items-center gap-1.5">
                        <Navigation className="w-4 h-4 text-cyan-400" />
                        {language === 'id' ? 'Koordinat Map:' : 'GPS Spot:'}
                      </span>
                      <span className="font-mono text-slate-300">{destination.coordinates.lat.toFixed(2)}, {destination.coordinates.lng.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onClose();
                      onBookNow(destination);
                    }}
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>{language === 'id' ? 'Pesan Paket Ini' : 'Book Package'}</span>
                  </button>
                </div>

              </div>
            )}

            {/* TAB 2: HIGHLIGHTS & INCLUSIONS */}
            {activeTab === 'highlights' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-4">
                  {language === 'id' ? 'Fasilitas Lengkap & Aktivitas Utama' : 'Complete Inclusions & Main Activities'}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(language === 'id' ? destination.highlights : destination.highlightsEn).map((item, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60 flex items-start gap-3.5"
                    >
                      <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold text-xs shrink-0 mt-0.5">
                        {idx + 1}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-white mb-1">{item}</div>
                        <div className="text-xs text-slate-400 leading-relaxed">
                          {language === 'id' 
                            ? 'Didampingi oleh kru lokal profesional, perlengkapan standar keselamatan lengkap.' 
                            : 'Guided by certified professionals with safety gear included.'}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 3: GALLERY GRID */}
            {activeTab === 'gallery' && (
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white mb-2">
                  {language === 'id' ? 'Galeri Foto Suasana Destinasi' : 'Destination Photo Gallery'}
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveImageIndex(idx)}
                      className={`relative h-40 sm:h-48 rounded-xl overflow-hidden border-2 cursor-pointer transition-all ${
                        activeImageIndex === idx ? 'border-emerald-400 scale-[1.02] shadow-xl' : 'border-slate-800 hover:border-slate-600'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${destination.title} ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                <h3 className="text-lg font-bold text-white mb-2">
                  {language === 'id' ? 'Ulasan Wisatawan Yang Telah Berkunjung' : 'Verified Guest Reviews'}
                </h3>
                {destinationReviews.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {destinationReviews.map((rev) => (
                      <div key={rev.id} className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/50 space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <img
                              src={rev.userAvatar}
                              alt={rev.userName}
                              referrerPolicy="no-referrer"
                              className="w-10 h-10 rounded-full object-cover border border-slate-700"
                            />
                            <div>
                              <div className="text-sm font-bold text-white">{rev.userName}</div>
                              <div className="text-[11px] text-slate-400">{rev.date}</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-1 text-amber-400 text-xs font-bold bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/20">
                            <Star className="w-3.5 h-3.5 fill-amber-400" />
                            <span>{rev.rating}.0</span>
                          </div>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed italic">
                          "{language === 'id' ? rev.comment : rev.commentEn}"
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-10 text-center bg-slate-800/40 rounded-2xl border border-slate-700/50 text-slate-400 text-sm">
                    {language === 'id'
                      ? 'Belum ada ulasan teks langsung, namun destinasi ini memiliki kepuasan wisatawan 98.8%.'
                      : 'No written reviews yet, satisfaction rate for this tour is 98.8%.'}
                  </div>
                )}
              </div>
            )}

          </div>

          {/* Modal Bottom Fixed CTA Bar */}
          <div className="p-4 sm:p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
            <div>
              <span className="block text-xs text-slate-400">
                {language === 'id' ? 'Total Estimasi Paket' : 'Total Package Estimate'}
              </span>
              <span className="text-xl sm:text-3xl font-black text-emerald-400">
                {formattedPrice}
              </span>
              <span className="text-xs text-slate-400"> / {language === 'id' ? 'orang' : 'pax'}</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onBookNow(destination);
              }}
              className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>{language === 'id' ? 'Pesan Sekarang' : 'Book Tour Now'}</span>
            </button>
          </div>

        </motion.div>
      </div>
    </AnimatePresence>
  );
};
