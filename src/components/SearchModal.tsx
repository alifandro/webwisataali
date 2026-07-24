import React, { useState } from 'react';
import { Destination, Language } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { GALLERY_PHOTOS } from '../data/gallery';
import { X, Search, MapPin, ArrowRight, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onSelectDestination: (dest: Destination) => void;
  onOpenGallery: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  language,
  onSelectDestination,
  onOpenGallery,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const searchQuery = query.toLowerCase().trim();

  const matchingDestinations = searchQuery
    ? DESTINATIONS.filter(
        (d) =>
          d.title.toLowerCase().includes(searchQuery) ||
          d.titleEn.toLowerCase().includes(searchQuery) ||
          d.region.toLowerCase().includes(searchQuery) ||
          d.province.toLowerCase().includes(searchQuery)
      )
    : DESTINATIONS.slice(0, 4);

  const matchingPhotos = searchQuery
    ? GALLERY_PHOTOS.filter(
        (p) =>
          p.title.toLowerCase().includes(searchQuery) ||
          p.location.toLowerCase().includes(searchQuery) ||
          p.photographer.toLowerCase().includes(searchQuery)
      )
    : GALLERY_PHOTOS.slice(0, 4);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl z-10 space-y-6"
        >
          {/* Top Search Input */}
          <div className="relative flex items-center border-b border-slate-800 pb-4">
            <Search className="w-5 h-5 text-emerald-400 mr-3" />
            <input
              type="text"
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'id'
                  ? 'Cari destinasi, kota, wilayah, atau galeri foto...'
                  : 'Search destinations, regions, or photo gallery...'
              }
              className="w-full bg-transparent text-base text-white placeholder-slate-500 focus:outline-none"
            />
            <button
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Results List */}
          <div className="space-y-6 max-h-[60vh] overflow-y-auto">
            {/* Matching Destinations */}
            <div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-3">
                {language === 'id' ? 'Destinasi Wisata' : 'Destinations'} ({matchingDestinations.length})
              </span>
              <div className="space-y-2">
                {matchingDestinations.map((dest) => (
                  <div
                    key={dest.id}
                    onClick={() => {
                      onClose();
                      onSelectDestination(dest);
                    }}
                    className="p-3 bg-slate-800/60 hover:bg-slate-800 rounded-xl flex items-center justify-between cursor-pointer transition-colors border border-slate-700/50"
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={dest.heroImage}
                        alt={dest.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-12 rounded-lg object-cover"
                      />
                      <div>
                        <div className="text-sm font-bold text-white">
                          {language === 'id' ? dest.title : dest.titleEn}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-emerald-400 mt-0.5">
                          <MapPin className="w-3 h-3" />
                          <span>{dest.region}</span>
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-slate-500" />
                  </div>
                ))}
              </div>
            </div>

            {/* Matching Photos */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {language === 'id' ? 'Galeri Foto' : 'Photo Gallery'} ({matchingPhotos.length})
                </span>
                <button
                  onClick={() => {
                    onClose();
                    onOpenGallery();
                  }}
                  className="text-xs font-bold text-emerald-400 hover:underline cursor-pointer"
                >
                  {language === 'id' ? 'Lihat Semua Galeri' : 'View Full Gallery'}
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {matchingPhotos.map((p) => (
                  <div
                    key={p.id}
                    onClick={() => {
                      onClose();
                      onOpenGallery();
                    }}
                    className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                  >
                    <img
                      src={p.imageUrl}
                      alt={p.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <ImageIcon className="w-5 h-5 text-white" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
