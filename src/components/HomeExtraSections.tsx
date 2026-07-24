import React, { useState } from 'react';
import { Destination, Language, Category } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { ARTICLES } from '../data/articles';
import { REVIEWS } from '../data/about';
import { FaqSection } from './FaqSection';
import { 
  Sparkles, 
  Play, 
  Star, 
  ArrowRight, 
  Compass, 
  MapPin, 
  Clock, 
  Quote, 
  BookOpen, 
  Check, 
  RotateCcw,
  Video,
  Award,
  Users
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HomeExtraSectionsProps {
  language: Language;
  onSelectDestination: (dest: Destination) => void;
  onNavigateBlog: () => void;
}

export const HomeExtraSections: React.FC<HomeExtraSectionsProps> = ({
  language,
  onSelectDestination,
  onNavigateBlog,
}) => {
  // Quiz State
  const [quizVibe, setQuizVibe] = useState<Category>('pantai');
  const [quizBudget, setQuizBudget] = useState<number>(5000000);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  // Video Modal State
  const [activeVideo, setActiveVideo] = useState<{
    title: string;
    location: string;
    videoUrl: string;
    coverUrl: string;
  } | null>(null);

  const videoHighlights = [
    {
      id: 'vid-1',
      title: 'Pesona Bahari Raja Ampat & Karang Purba',
      location: 'Papua Barat',
      coverUrl: 'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=800&q=80',
      duration: '02:45',
      views: '45.2K'
    },
    {
      id: 'vid-2',
      title: 'Eksplorasi Lautan Pasir & Sunrise Gunung Bromo',
      location: 'Jawa Timur',
      coverUrl: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?auto=format&fit=crop&w=800&q=80',
      duration: '03:10',
      views: '62.8K'
    },
    {
      id: 'vid-3',
      title: 'Sailing Liveaboard Phinisi di Taman Nasional Komodo',
      location: 'Nusa Tenggara Timur',
      coverUrl: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
      duration: '02:15',
      views: '38.9K'
    }
  ];

  // Recommendations based on quiz
  const recommendedDestinations = DESTINATIONS.filter(
    (d) => d.category === quizVibe && d.pricePerPerson <= quizBudget + 2000000
  ).slice(0, 3);

  const fallbackRecommended = recommendedDestinations.length > 0 
    ? recommendedDestinations 
    : DESTINATIONS.slice(0, 3);

  const recentArticles = ARTICLES.slice(0, 3);

  return (
    <div className="space-y-24 py-12">
      
      {/* SECTION 1: INTERACTIVE TRAVEL MATCH QUIZ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-slate-900/95 to-emerald-950/40 border border-emerald-500/20 rounded-3xl p-6 sm:p-10 lg:p-12 shadow-2xl relative overflow-hidden group">
          {/* Ambient Glows */}
          <div className="absolute -top-24 -left-24 w-72 h-72 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl space-y-3 mb-8 relative z-10">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider shadow-sm">
              <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              <span>{language === 'id' ? 'Kuis Rekomendasi Pintar' : 'Smart Travel Matcher'}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              {language === 'id'
                ? 'Temukan Destinasi Wisata Yang Paling Cocok Untukmu'
                : 'Discover Your Ideal Indonesian Travel Vibe'}
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              {language === 'id'
                ? 'Pilih gaya liburan dan anggaran impianmu, sistem kami akan merekomendasikan destinasi terbaik.'
                : 'Select your preferred travel atmosphere and budget to get instant tailored recommendations.'}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
            {/* Quiz Form Column */}
            <div className="lg:col-span-6 space-y-6 bg-slate-950/70 border border-slate-800/90 p-6 sm:p-7 rounded-2xl backdrop-blur-md shadow-xl">
              
              {/* Question 1: Vibe */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                  1. {language === 'id' ? 'Apa Suasana Liburan Impianmu?' : 'What is your preferred travel style?'}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { id: 'pantai', label: 'Pantai & Laut', labelEn: 'Beach & Island', emoji: '🏖️' },
                    { id: 'gunung', label: 'Gunung & Alam', labelEn: 'Mountain & Nature', emoji: '⛰️' },
                    { id: 'budaya', label: 'Budaya & Sejarah', labelEn: 'Culture & Heritage', emoji: '🏛️' },
                    { id: 'kuliner', label: 'Kuliner & Kota', labelEn: 'Culinary & City', emoji: '🍜' }
                  ].map((v) => (
                    <button
                      key={v.id}
                      onClick={() => setQuizVibe(v.id as Category)}
                      className={`p-3.5 rounded-xl border text-xs font-bold text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                        quizVibe === v.id
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/20 scale-[1.02]'
                          : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span className="text-base">{v.emoji}</span>
                      <span>{language === 'id' ? v.label : v.labelEn}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Question 2: Budget */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="text-slate-300 uppercase tracking-wider">
                    2. {language === 'id' ? 'Batas Maksimal Anggaran Per Orang:' : 'Max Budget Per Person:'}
                  </span>
                  <span className="text-emerald-400 font-mono text-sm px-2.5 py-1 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                    Rp {(quizBudget / 1000000).toFixed(1)} Juta
                  </span>
                </div>
                <input
                  type="range"
                  min={2000000}
                  max={12000000}
                  step={500000}
                  value={quizBudget}
                  onChange={(e) => setQuizBudget(Number(e.target.value))}
                  className="w-full accent-emerald-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              <button
                onClick={() => setQuizSubmitted(true)}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-500 hover:from-emerald-400 hover:to-teal-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/25 transition-all cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.01]"
              >
                <Compass className="w-4 h-4" />
                <span>{language === 'id' ? 'Tampilkan Rekomendasi' : 'Show My Matches'}</span>
              </button>
            </div>

            {/* Quiz Results Preview Column */}
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-400" />
                <span>
                  {language === 'id' ? 'Destinasi Yang Sangat Cocok Untukmu:' : 'Top Matched Destinations For You:'}
                </span>
              </h3>

              <div className="space-y-3">
                {fallbackRecommended.map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => onSelectDestination(dest)}
                    className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/60 p-4 rounded-2xl flex items-center gap-4 group cursor-pointer transition-all shadow-lg hover:shadow-emerald-500/10 hover:-translate-y-0.5"
                  >
                    <img
                      src={dest.heroImage}
                      alt={dest.title}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-xl object-cover shrink-0 group-hover:scale-105 transition-transform"
                    />
                    <div className="flex-grow min-w-0">
                      <div className="flex items-center gap-2 text-[10px] text-emerald-400 font-bold mb-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{dest.province}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white truncate group-hover:text-emerald-400 transition-colors">
                        {language === 'id' ? dest.title : dest.titleEn}
                      </h4>
                      <div className="flex items-center gap-3 text-xs text-slate-400 mt-1">
                        <span className="flex items-center gap-1 text-amber-400 font-bold">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          {dest.rating}
                        </span>
                        <span>•</span>
                        <span className="font-bold text-emerald-400">
                          Rp {(dest.pricePerPerson / 1000000).toFixed(1)} Jt/pax
                        </span>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all shrink-0" />
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* SECTION 2: VIRTUAL TOUR & VIDEO SHOWCASE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Video className="w-4 h-4 text-cyan-400" />
              <span>{language === 'id' ? 'Jelajah Visual Video 360°' : '360° Video Tour Highlights'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              {language === 'id' ? 'Resapi Keindahan Sebelum Melangkah' : 'Experience The Journey in Motion'}
            </h2>
          </div>
          <p className="text-xs text-slate-400 max-w-md">
            {language === 'id'
              ? 'Tonton cuplikan keindahan alam dan suasana tarian lokal dalam dokumenter singkat resolusi tinggi.'
              : 'Watch high-definition video previews of Indonesia’s breathtaking landscapes and culture.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videoHighlights.map((vid) => (
            <div
              key={vid.id}
              onClick={() => setActiveVideo({
                title: vid.title,
                location: vid.location,
                videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1',
                coverUrl: vid.coverUrl
              })}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl group cursor-pointer hover:border-cyan-500/40 transition-all flex flex-col"
            >
              <div className="relative h-56 w-full bg-slate-950 overflow-hidden">
                <img
                  src={vid.coverUrl}
                  alt={vid.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-slate-950/40 group-hover:bg-slate-950/20 transition-colors" />

                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-cyan-500/90 text-slate-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                    <Play className="w-6 h-6 fill-slate-950 ml-1" />
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-md text-[11px] font-mono font-bold text-white">
                  {vid.duration}
                </div>
              </div>

              <div className="p-5 space-y-2 flex-grow">
                <div className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider">
                  {vid.location}
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                  {vid.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: TESTIMONIALS & TRAVELER STORIES */}
      <section className="bg-slate-900/60 border-y border-slate-800 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-500/10 border border-teal-500/30 text-teal-400 text-xs font-bold uppercase tracking-wider">
              <Quote className="w-4 h-4 text-teal-400" />
              <span>{language === 'id' ? 'Kisah Nyata Wisatawan' : 'Authentic Traveler Reviews'}</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              {language === 'id' ? 'Apa Kata Mereka Yang Telah Berlayar?' : 'Memories From Our Travelers'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.slice(0, 3).map((rev) => (
              <div
                key={rev.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl relative"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={rev.userAvatar}
                      alt={rev.userName}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-emerald-500/40"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">{rev.userName}</div>
                      <div className="text-xs text-slate-400">{rev.date}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-amber-400 text-xs font-bold">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{rev.rating}.0</span>
                  </div>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed italic">
                  "{language === 'id' ? rev.comment : rev.commentEn}"
                </p>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-emerald-400 font-semibold">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5" />
                    {language === 'id' ? 'Wisatawan Terverifikasi' : 'Verified Traveler'}
                  </span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: LATEST TRAVEL ARTICLES PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              <span>{language === 'id' ? 'Artikel & Tips Terbaru' : 'Latest Articles'}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-black text-white">
              {language === 'id' ? 'Bacaan Inspirasi Perjalanan' : 'Travel Insights & Guides'}
            </h2>
          </div>

          <button
            onClick={onNavigateBlog}
            className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold text-xs uppercase tracking-wider group cursor-pointer"
          >
            <span>{language === 'id' ? 'Lihat Semua Artikel' : 'View All Articles'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {recentArticles.map((art) => (
            <div
              key={art.id}
              onClick={onNavigateBlog}
              className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-emerald-500/40 transition-all flex flex-col group cursor-pointer"
            >
              <div className="relative h-48 w-full bg-slate-950 overflow-hidden">
                <img
                  src={art.coverImage}
                  alt={art.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 bg-slate-950/80 px-2.5 py-1 rounded-md text-[10px] font-bold text-emerald-400">
                  {language === 'id' ? art.categoryLabel : art.categoryLabelEn}
                </div>
              </div>

              <div className="p-5 flex flex-col justify-between flex-grow space-y-3">
                <div className="space-y-1.5">
                  <div className="text-[11px] text-slate-400">{art.publishedDate}</div>
                  <h3 className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                    {language === 'id' ? art.title : art.titleEn}
                  </h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {language === 'id' ? art.excerpt : art.excerptEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800 text-xs font-bold text-emerald-400 flex items-center justify-between">
                  <span>{language === 'id' ? 'Baca Selengkapnya' : 'Read Article'}</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 5: INTERACTIVE FAQ SECTION */}
      <FaqSection language={language} />

      {/* Video Preview Modal */}
      <AnimatePresence>
        {activeVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              onClick={() => setActiveVideo(null)}
              className="fixed inset-0 bg-slate-950/90 backdrop-blur-md"
            />
            <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden z-10 shadow-2xl space-y-4 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{activeVideo.title}</h3>
                  <p className="text-xs text-slate-400">{activeVideo.location}</p>
                </div>
                <button
                  onClick={() => setActiveVideo(null)}
                  className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:text-white text-xs font-bold"
                >
                  Tutup
                </button>
              </div>

              <div className="relative aspect-video rounded-2xl overflow-hidden bg-slate-950">
                <img
                  src={activeVideo.coverUrl}
                  alt={activeVideo.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-slate-950/60 flex flex-col items-center justify-center space-y-3">
                  <Play className="w-16 h-16 text-cyan-400 animate-pulse" />
                  <p className="text-sm font-bold text-white">Memutar Video Highlight...</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
