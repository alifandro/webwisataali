import React, { useState } from 'react';
import { GalleryPhoto, Category, Language } from '../types';
import { GALLERY_PHOTOS } from '../data/gallery';
import { LightboxModal } from './LightboxModal';
import { Search, Heart, Eye, MapPin, Camera, Sparkles, Filter, Grid, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

interface GallerySectionProps {
  language: Language;
}

export const GallerySection: React.FC<GallerySectionProps> = ({ language }) => {
  const [photos, setPhotos] = useState<GalleryPhoto[]>(GALLERY_PHOTOS);
  const [selectedCategory, setSelectedCategory] = useState<Category>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activePhoto, setActivePhoto] = useState<GalleryPhoto | null>(null);
  const [likedPhotoIds, setLikedPhotoIds] = useState<string[]>([]);

  const handleLikePhoto = (id: string) => {
    setLikedPhotoIds((prev) =>
      prev.includes(id) ? prev.filter((photoId) => photoId !== id) : [...prev, id]
    );
  };

  const filteredPhotos = photos.filter((photo) => {
    const matchesCategory =
      selectedCategory === 'semua' || photo.category === selectedCategory;

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      photo.title.toLowerCase().includes(query) ||
      photo.titleEn.toLowerCase().includes(query) ||
      photo.location.toLowerCase().includes(query) ||
      photo.photographer.toLowerCase().includes(query) ||
      photo.tags.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const categories: { id: Category; label: string; labelEn: string }[] = [
    { id: 'semua', label: 'Semua Foto', labelEn: 'All Photos' },
    { id: 'pantai', label: 'Pantai & Laut', labelEn: 'Beach & Marine' },
    { id: 'gunung', label: 'Gunung & Alam', labelEn: 'Mountain & Nature' },
    { id: 'budaya', label: 'Budaya & Sejarah', labelEn: 'Culture & Heritage' },
    { id: 'kuliner', label: 'Kuliner & Kota', labelEn: 'Culinary & City' }
  ];

  return (
    <section className="py-16 bg-slate-950 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <ImageIcon className="w-4 h-4 text-emerald-400" />
            <span>{language === 'id' ? 'Galeri Foto Wisata' : 'Destination Photo Gallery'}</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {language === 'id' ? (
              <>
                Keindahan <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Indonesia</span> Dalam Lensa
              </>
            ) : (
              <>
                Visual Splendor of <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Indonesia</span>
              </>
            )}
          </h2>

          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === 'id'
              ? 'Koleksi potret fotografi resolusi tinggi yang menangkap panorama alam, kebudayaan luhur, serta lanskap eksotis Nusantara.'
              : 'Curated high-resolution photo collection capturing exotic landscapes, vibrant cultures, and natural wonders.'}
          </p>
        </div>

        {/* Filter Controls Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 mb-10 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xl">
          
          {/* Category Chips */}
          <div className="flex flex-wrap items-center gap-2 w-full md:w-auto">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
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

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'id' ? 'Cari lokasi / fotografer...' : 'Search location / photographer...'}
              className="w-full bg-slate-800 border border-slate-700/80 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

        </div>

        {/* Gallery Grid */}
        {filteredPhotos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredPhotos.map((photo, index) => {
              const isLiked = likedPhotoIds.includes(photo.id);
              return (
                <motion.div
                  key={photo.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  onClick={() => setActivePhoto(photo)}
                  className="group relative bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg cursor-pointer hover:border-emerald-500/50 transition-all duration-300"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-950">
                    <img
                      src={photo.imageUrl}
                      alt={language === 'id' ? photo.title : photo.titleEn}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

                  {/* Top Category Badge & Like Button */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
                    <span className="px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md text-emerald-400 text-[10px] font-bold uppercase border border-slate-800">
                      {photo.category}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleLikePhoto(photo.id);
                      }}
                      className={`p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                        isLiked
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-950/70 text-slate-300 hover:text-rose-400'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
                    </button>
                  </div>

                  {/* Bottom Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-emerald-400 mb-1">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="line-clamp-1">{photo.location}</span>
                    </div>

                    <h3 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors line-clamp-1">
                      {language === 'id' ? photo.title : photo.titleEn}
                    </h3>

                    <div className="flex items-center justify-between mt-3 text-[11px] text-slate-400 border-t border-slate-800/80 pt-2">
                      <span className="text-slate-300 font-medium">📷 {photo.photographer}</span>
                      <span className="flex items-center gap-1 font-bold text-slate-300">
                        <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                        {(photo.likes + (isLiked ? 1 : 0)).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="py-20 text-center bg-slate-900/40 rounded-3xl border border-slate-800">
            <p className="text-slate-400 text-sm">
              {language === 'id'
                ? 'Tidak ada foto yang cocok dengan pencarian Anda.'
                : 'No photos match your search criteria.'}
            </p>
          </div>
        )}

      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        photo={activePhoto}
        photosList={filteredPhotos}
        language={language}
        onClose={() => setActivePhoto(null)}
        onLikePhoto={handleLikePhoto}
        likedPhotoIds={likedPhotoIds}
      />
    </section>
  );
};
