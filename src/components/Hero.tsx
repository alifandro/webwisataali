import React, { useState } from 'react';
import { Language, Category } from '../types';
import { Search, MapPin, Sparkles, Filter, Users, Star, Compass, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  language: Language;
  onSearch: (query: string, category: Category, budget: number) => void;
  onExploreClick: () => void;
}

const HERO_BACKGROUNDS = [
  'https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1609137144813-7d9921338f24?auto=format&fit=crop&w=1920&q=80',
  'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1920&q=80'
];

export const Hero: React.FC<HeroProps> = ({ language, onSearch, onExploreClick }) => {
  const [bgIndex, setBgIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('semua');
  const [maxBudget, setMaxBudget] = useState<number>(10000000);

  // Rotate hero background image
  React.useEffect(() => {
    const timer = setInterval(() => {
      setBgIndex((prev) => (prev + 1) % HERO_BACKGROUNDS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery, selectedCategory, maxBudget);
  };

  return (
    <div className="relative min-h-[88vh] flex items-center justify-center overflow-hidden bg-slate-950">
      
      {/* Background Slideshow with Overlay */}
      {HERO_BACKGROUNDS.map((bg, idx) => (
        <motion.div
          key={bg}
          initial={{ opacity: 0 }}
          animate={{ opacity: idx === bgIndex ? 1 : 0 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center pointer-events-none"
          style={{ backgroundImage: `url(${bg})` }}
        />
      ))}

      {/* Dark Gradient Overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/40" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 z-10 w-full text-center">
        
        {/* Badge Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs sm:text-sm font-semibold tracking-wide uppercase mb-6 backdrop-blur-md"
        >
          <Sparkles className="w-4 h-4 text-emerald-400 animate-spin" style={{ animationDuration: '4s' }} />
          <span>
            {language === 'id' 
              ? 'Portal Jelajah Wisata Indonesia Terpercaya' 
              : 'Official Indonesia Tourism Discovery Portal'}
          </span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl lg:text-7xl font-black text-white tracking-tight leading-tight max-w-4xl mx-auto"
        >
          {language === 'id' ? (
            <>
              Jelajahi Pesona <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Nusantara</span>, Ciptakan Kenangan Abadi
            </>
          ) : (
            <>
              Explore the Wonder of <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">Indonesia</span>, Craft Lifelong Memories
            </>
          )}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 text-base sm:text-xl text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed"
        >
          {language === 'id'
            ? 'Temukan surga tersembunyi dari pantai kristal Raja Ampat, bukit Komodo, hingga kemegahan candi abad antik bersama pemandu lokal berlisensi.'
            : 'Discover hidden paradise from turquoise Raja Ampat waters to Komodo dragon hills and ancient temples with certified local tour guides.'}
        </motion.p>

        {/* Interactive Search & Filter Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 max-w-4xl mx-auto bg-slate-900/90 border border-slate-700/60 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-xl text-left"
        >
          <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
            
            {/* Input Search Query */}
            <div className="md:col-span-4">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                {language === 'id' ? 'Cari Destinasi / Wilayah' : 'Search Location / Spot'}
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={language === 'id' ? 'mis. Labuan Bajo, Bromo, Bali...' : 'e.g. Labuan Bajo, Bromo, Bali...'}
                  className="w-full bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                />
              </div>
            </div>

            {/* Category Dropdown */}
            <div className="md:col-span-3">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-emerald-400" />
                {language === 'id' ? 'Kategori Wisata' : 'Tour Category'}
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as Category)}
                className="w-full bg-slate-800/90 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 transition-colors cursor-pointer"
              >
                <option value="semua">{language === 'id' ? 'Semua Kategori' : 'All Categories'}</option>
                <option value="pantai">{language === 'id' ? 'Pantai & Laut' : 'Beach & Ocean'}</option>
                <option value="gunung">{language === 'id' ? 'Gunung & Alam' : 'Mountain & Nature'}</option>
                <option value="budaya">{language === 'id' ? 'Budaya & Sejarah' : 'Culture & Heritage'}</option>
                <option value="kuliner">{language === 'id' ? 'Kuliner & Kota' : 'Culinary & City'}</option>
              </select>
            </div>

            {/* Budget Range */}
            <div className="md:col-span-3">
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  {language === 'id' ? 'Max Anggaran' : 'Max Budget'}
                </label>
                <span className="text-xs font-bold text-emerald-400">
                  Rp {(maxBudget / 1000000).toFixed(1)}JT
                </span>
              </div>
              <input
                type="range"
                min="1000000"
                max="10000000"
                step="500000"
                value={maxBudget}
                onChange={(e) => setMaxBudget(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Search Submit Button */}
            <div className="md:col-span-2">
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Search className="w-4 h-4" />
                <span>{language === 'id' ? 'Cari' : 'Search'}</span>
              </button>
            </div>
          </form>
        </motion.div>

        {/* Quick Stats Pill Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-4xl mx-auto"
        >
          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-white">150+</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              {language === 'id' ? 'Destinasi Terpilih' : 'Top Destinations'}
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-white">50.000+</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              {language === 'id' ? 'Wisatawan Bahagia' : 'Happy Travelers'}
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 flex items-center justify-center gap-1">
              4.9 <Star className="w-5 h-5 fill-emerald-400 text-emerald-400" />
            </div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              {language === 'id' ? 'Ulasan Bintang 5' : '5-Star Reviews'}
            </div>
          </div>
          <div className="bg-slate-900/60 border border-slate-800/80 p-4 rounded-2xl backdrop-blur-md">
            <div className="text-2xl sm:text-3xl font-black text-teal-400">100%</div>
            <div className="text-xs text-slate-400 font-medium mt-0.5">
              {language === 'id' ? 'Pemandu Berlisensi' : 'Licensed Guides'}
            </div>
          </div>
        </motion.div>

        {/* Secondary Action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <button
            onClick={onExploreClick}
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300 transition-colors group cursor-pointer"
          >
            <span>{language === 'id' ? 'Lihat Semua Destinasi Populer' : 'Browse All Popular Destinations'}</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>

      </div>
    </div>
  );
};
