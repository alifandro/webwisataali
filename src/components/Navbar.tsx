import React, { useState } from 'react';
import { TabType, Language } from '../types';
import { 
  Compass, 
  MapPin, 
  Image as ImageIcon, 
  Info, 
  Heart, 
  Globe, 
  Menu, 
  X, 
  Search, 
  BookOpen,
  Phone
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  activeTab: TabType;
  setActiveTab: (tab: TabType) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  wishlistCount: number;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  wishlistCount,
  onOpenWishlist,
  onOpenSearch,
  onOpenBooking
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { 
      id: 'home' as TabType, 
      label: language === 'id' ? 'Beranda' : 'Home', 
      icon: Compass 
    },
    { 
      id: 'destinations' as TabType, 
      label: language === 'id' ? 'Destinasi' : 'Destinations', 
      icon: MapPin 
    },
    { 
      id: 'gallery' as TabType, 
      label: language === 'id' ? 'Galeri Foto' : 'Photo Gallery', 
      icon: ImageIcon 
    },
    { 
      id: 'blog' as TabType, 
      label: language === 'id' ? 'Blog & Artikel' : 'Blog & Articles', 
      icon: BookOpen 
    },
    { 
      id: 'about' as TabType, 
      label: language === 'id' ? 'Tentang Kami' : 'About Us', 
      icon: Info 
    }
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'id' ? 'en' : 'id');
  };

  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-slate-900/85 border-b border-slate-800 text-slate-100 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <button 
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
          >
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-lg shadow-emerald-900/30 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                <Compass className="w-6 h-6 text-emerald-400 group-hover:rotate-45 transition-transform duration-500" />
              </div>
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-emerald-300 bg-clip-text text-transparent">
                Wisata Nusantara
              </span>
              <span className="block text-[11px] font-medium tracking-wider text-emerald-400 uppercase -mt-0.5">
                {language === 'id' ? 'Jelajah Indonesia' : 'Explore Indonesia'}
              </span>
            </div>
          </button>

          {/* Desktop Taskbar Navigation */}
          <nav className="hidden md:flex items-center gap-1 bg-slate-800/60 p-1.5 rounded-full border border-slate-700/50 shadow-inner">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                    isActive 
                      ? 'text-white shadow-sm' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-700/40'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabIndicator"
                      className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full z-0"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                  <Icon className={`w-4 h-4 relative z-10 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Action Tools */}
          <div className="flex items-center gap-2">
            
            {/* Search Trigger Button */}
            <button
              onClick={onOpenSearch}
              className="p-2.5 rounded-full text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors cursor-pointer"
              title={language === 'id' ? 'Cari Destinasi' : 'Search Destinations'}
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Language Switcher */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs font-semibold text-slate-200 hover:border-emerald-500/50 transition-colors cursor-pointer"
              title={language === 'id' ? 'Ganti Bahasa' : 'Switch Language'}
            >
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              <span>{language.toUpperCase()}</span>
            </button>

            {/* Wishlist / Saved Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2.5 rounded-full text-slate-300 hover:text-rose-400 hover:bg-slate-800/80 transition-colors cursor-pointer"
              title={language === 'id' ? 'Destinasi Tersimpan' : 'Saved Destinations'}
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow-lg border-2 border-slate-900 animate-pulse">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* CTA Button */}
            <button
              onClick={onOpenBooking}
              className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-semibold text-sm shadow-md shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-all cursor-pointer"
            >
              <Phone className="w-4 h-4" />
              <span>{language === 'id' ? 'Pesan Paket' : 'Book Tour'}</span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-2 overflow-hidden"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold'
                      : 'text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <Icon className="w-5 h-5 text-emerald-400" />
                  <span>{item.label}</span>
                </button>
              );
            })}

            <div className="pt-4 border-t border-slate-800 flex flex-col gap-2">
              <button
                onClick={() => {
                  onOpenBooking();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-bold text-sm shadow-md"
              >
                <Phone className="w-4 h-4" />
                <span>{language === 'id' ? 'Pesan Paket Wisata' : 'Book Tour Package'}</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
