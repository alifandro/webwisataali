import React, { useState } from 'react';
import { Destination, TabType, Language, Category } from './types';
import { DESTINATIONS } from './data/destinations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DestinationCard } from './components/DestinationCard';
import { DestinationModal } from './components/DestinationModal';
import { GallerySection } from './components/GallerySection';
import { AboutUsSection } from './components/AboutUsSection';
import { BlogSection } from './components/BlogSection';
import { HomeExtraSections } from './components/HomeExtraSections';
import { FloatingWidget } from './components/FloatingWidget';
import { WishlistDrawer } from './components/WishlistDrawer';
import { BookingModal } from './components/BookingModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import { 
  Compass, 
  MapPin, 
  Sparkles, 
  Search, 
  Filter, 
  Star, 
  ArrowRight, 
  ShieldCheck, 
  Users, 
  Trees, 
  Flame,
  Phone
} from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [language, setLanguage] = useState<Language>('id');
  
  // Modals & Drawers state
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [bookingInitDest, setBookingInitDest] = useState<Destination | null>(null);

  // Saved Wishlist Items
  const [wishlist, setWishlist] = useState<Destination[]>([]);

  // Search & Filter State for Destinations View
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('semua');
  const [maxBudget, setMaxBudget] = useState<number>(10000000);
  const [sortBy, setSortBy] = useState<'popular' | 'priceAsc' | 'priceDesc' | 'rating'>('popular');

  const handleToggleWishlist = (dest: Destination) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === dest.id);
      if (exists) {
        return prev.filter((item) => item.id !== dest.id);
      } else {
        return [...prev, dest];
      }
    });
  };

  const handleHeroSearch = (query: string, category: Category, budget: number) => {
    setSearchQuery(query);
    setSelectedCategory(category);
    setMaxBudget(budget);
    setActiveTab('destinations');
  };

  const handleOpenBookingWithDest = (dest: Destination) => {
    setBookingInitDest(dest);
    setIsBookingOpen(true);
  };

  // Filtered & Sorted Destinations list
  const filteredDestinations = DESTINATIONS.filter((dest) => {
    const matchesCategory =
      selectedCategory === 'semua' || dest.category === selectedCategory;

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      dest.title.toLowerCase().includes(query) ||
      dest.titleEn.toLowerCase().includes(query) ||
      dest.region.toLowerCase().includes(query) ||
      dest.province.toLowerCase().includes(query) ||
      dest.highlights.some((h) => h.toLowerCase().includes(query));

    const matchesBudget = dest.pricePerPerson <= maxBudget;

    return matchesCategory && matchesSearch && matchesBudget;
  }).sort((a, b) => {
    if (sortBy === 'priceAsc') return a.pricePerPerson - b.pricePerPerson;
    if (sortBy === 'priceDesc') return b.pricePerPerson - a.pricePerPerson;
    if (sortBy === 'rating') return b.rating - a.rating;
    return (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0);
  });

  const popularDestinations = DESTINATIONS.filter((d) => d.isPopular);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950 overflow-x-hidden w-full max-w-full">
      
      {/* Floating Top Banner & Quick Floating IG/WA Widgets */}
      <FloatingWidget
        language={language}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Top Interactive Navigation / Taskbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        wishlistCount={wishlist.length}
        onOpenWishlist={() => setIsWishlistOpen(true)}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Main Render Views */}
      <main>
        {/* TAB 1: HOMEPAGE */}
        {activeTab === 'home' && (
          <div>
            {/* Interactive Hero Banner */}
            <Hero
              language={language}
              onSearch={handleHeroSearch}
              onExploreClick={() => setActiveTab('destinations')}
            />

            {/* Featured Popular Destinations Grid */}
            <section className="py-20 bg-slate-950">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-3">
                      <Flame className="w-4 h-4 text-emerald-400" />
                      <span>{language === 'id' ? 'Destinasi Terfavorit' : 'Top Trending Spots'}</span>
                    </div>
                    <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                      {language === 'id' ? (
                        <>
                          Pilihan Wisata <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Nusantara</span>
                        </>
                      ) : (
                        <>
                          Featured <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Destinations</span>
                        </>
                      )}
                    </h2>
                  </div>

                  <button
                    onClick={() => setActiveTab('destinations')}
                    className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-bold text-sm cursor-pointer group"
                  >
                    <span>{language === 'id' ? 'Lihat Semua Destinasi' : 'View All Destinations'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Grid list */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {popularDestinations.map((dest) => (
                    <DestinationCard
                      key={dest.id}
                      destination={dest}
                      language={language}
                      isWishlisted={wishlist.some((w) => w.id === dest.id)}
                      onToggleWishlist={handleToggleWishlist}
                      onSelect={(d) => setSelectedDestination(d)}
                    />
                  ))}
                </div>

              </div>
            </section>

            {/* Eco & Local Guide Values Banner */}
            <section className="py-16 bg-slate-900 border-y border-slate-800">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <ShieldCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {language === 'id' ? 'Garansi Keamanan 100%' : '100% Safe Journey'}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {language === 'id'
                          ? 'Setiap perjalanan terlindungi oleh asuransi perjalanan & tim evakuasi siaga.'
                          : 'All tours are backed by comprehensive trip insurance and responsive support.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-teal-500/10 border border-teal-500/30 flex items-center justify-center text-teal-400 shrink-0">
                      <Users className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {language === 'id' ? 'Pemandu Asli Daerah' : 'Native Local Guides'}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {language === 'id'
                          ? 'Didampingi oleh pemandu lokal berlisensi yang memahami kisah lokal autentik.'
                          : 'Guided by certified local experts sharing rich history and hidden local gems.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                      <Trees className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">
                        {language === 'id' ? 'Wisata Berkelanjutan' : 'Eco-Friendly Tourism'}
                      </h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                        {language === 'id'
                          ? 'Mendukung konservasi laut, perlindungan flora fauna, dan pemberdayaan desa adat.'
                          : 'Dedicated to marine conservation, wildlife protection, and indigenous village empowerment.'}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </section>

            {/* Additional Interactive Sections for Homepage */}
            <HomeExtraSections
              language={language}
              onSelectDestination={(d) => setSelectedDestination(d)}
              onNavigateBlog={() => setActiveTab('blog')}
            />

          </div>
        )}

        {/* TAB 2: DESTINATIONS CATALOG */}
        {activeTab === 'destinations' && (
          <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 min-h-[85vh]">
            
            {/* Header */}
            <div>
              <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
                {language === 'id' ? 'Katalog Destinasi Wisata' : 'Destination Directory'}
              </h1>
              <p className="text-slate-400 text-sm mt-2">
                {language === 'id'
                  ? 'Temukan berbagai pilihan destinasi wisata unggulan Nusantara sesuai anggaran dan gaya liburan Anda.'
                  : 'Discover top Indonesian tour spots curated for every budget and travel style.'}
              </p>
            </div>

            {/* Filter Controls Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
              
              {/* Row 1: Search & Sort */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                
                {/* Search */}
                <div className="md:col-span-8 relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={language === 'id' ? 'Cari nama tempat, provinsi, atau aktivitas...' : 'Search destination, province, activity...'}
                    className="w-full bg-slate-800 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                {/* Sort */}
                <div className="md:col-span-4 flex items-center justify-end gap-2">
                  <span className="text-xs text-slate-400 font-medium whitespace-nowrap">
                    {language === 'id' ? 'Urutkan:' : 'Sort By:'}
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    <option value="popular">{language === 'id' ? 'Terpopuler' : 'Most Popular'}</option>
                    <option value="rating">{language === 'id' ? 'Rating Tertinggi' : 'Highest Rated'}</option>
                    <option value="priceAsc">{language === 'id' ? 'Harga: Rendah ke Tinggi' : 'Price: Low to High'}</option>
                    <option value="priceDesc">{language === 'id' ? 'Harga: Tinggi ke Rendah' : 'Price: High to Low'}</option>
                  </select>
                </div>

              </div>

              {/* Row 2: Category Chips */}
              <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/80">
                {[
                  { id: 'semua', label: 'Semua', labelEn: 'All' },
                  { id: 'pantai', label: 'Pantai & Laut', labelEn: 'Beach & Marine' },
                  { id: 'gunung', label: 'Gunung & Alam', labelEn: 'Mountain & Nature' },
                  { id: 'budaya', label: 'Budaya & Sejarah', labelEn: 'Culture & Heritage' },
                  { id: 'kuliner', label: 'Kuliner & Kota', labelEn: 'Culinary & City' }
                ].map((cat) => {
                  const isActive = selectedCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id as Category)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 shadow-md'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white'
                      }`}
                    >
                      {language === 'id' ? cat.label : cat.labelEn}
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Results Grid */}
            {filteredDestinations.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredDestinations.map((dest) => (
                  <DestinationCard
                    key={dest.id}
                    destination={dest}
                    language={language}
                    isWishlisted={wishlist.some((w) => w.id === dest.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onSelect={(d) => setSelectedDestination(d)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-20 text-center bg-slate-900/50 rounded-3xl border border-slate-800">
                <p className="text-slate-400 text-sm">
                  {language === 'id'
                    ? 'Tidak ada destinasi yang sesuai dengan kriteria pencarian Anda.'
                    : 'No destinations match your search filters.'}
                </p>
              </div>
            )}

          </div>
        )}

        {/* TAB 3: GALLERY */}
        {activeTab === 'gallery' && <GallerySection language={language} />}

        {/* TAB 4: BLOG & ARTIKEL */}
        {activeTab === 'blog' && <BlogSection language={language} />}

        {/* TAB 5: ABOUT US */}
        {activeTab === 'about' && (
          <AboutUsSection
            language={language}
            onOpenBooking={() => setIsBookingOpen(true)}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        language={language}
        setActiveTab={setActiveTab}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      {/* Global Modals & Drawers */}
      <DestinationModal
        destination={selectedDestination}
        language={language}
        onClose={() => setSelectedDestination(null)}
        isWishlisted={selectedDestination ? wishlist.some((w) => w.id === selectedDestination.id) : false}
        onToggleWishlist={handleToggleWishlist}
        onBookNow={(d) => handleOpenBookingWithDest(d)}
      />

      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        wishlist={wishlist}
        language={language}
        onRemoveItem={handleToggleWishlist}
        onSelectDestination={(d) => setSelectedDestination(d)}
        onOpenBooking={() => setIsBookingOpen(true)}
      />

      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        language={language}
        initialDestination={bookingInitDest}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        language={language}
        onSelectDestination={(d) => setSelectedDestination(d)}
        onOpenGallery={() => setActiveTab('gallery')}
      />

    </div>
  );
}
