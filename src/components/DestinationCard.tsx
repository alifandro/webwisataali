import React from 'react';
import { Destination, Language } from '../types';
import { MapPin, Star, Clock, Heart, ArrowRight, Compass } from 'lucide-react';
import { motion } from 'motion/react';

interface DestinationCardProps {
  destination: Destination;
  language: Language;
  isWishlisted: boolean;
  onToggleWishlist: (dest: Destination) => void;
  onSelect: (dest: Destination) => void;
}

export const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  language,
  isWishlisted,
  onToggleWishlist,
  onSelect,
}) => {
  const formattedPrice = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(destination.pricePerPerson);

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'pantai':
        return language === 'id' ? 'Pantai & Laut' : 'Beach & Sea';
      case 'gunung':
        return language === 'id' ? 'Gunung & Alam' : 'Mountain & Nature';
      case 'budaya':
        return language === 'id' ? 'Budaya & Sejarah' : 'Culture & Heritage';
      case 'kuliner':
        return language === 'id' ? 'Kuliner & Kota' : 'Culinary & City';
      default:
        return category;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.2 }}
      className="group bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:border-emerald-500/40 flex flex-col h-full"
    >
      {/* Image Header Container */}
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-950">
        <img
          src={destination.heroImage}
          alt={language === 'id' ? destination.title : destination.titleEn}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
          <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-emerald-400 text-xs font-semibold border border-slate-700/60 shadow-md">
            {getCategoryLabel(destination.category)}
          </span>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleWishlist(destination);
            }}
            className={`p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
              isWishlisted
                ? 'bg-rose-500 text-white shadow-lg'
                : 'bg-slate-900/80 text-slate-300 hover:text-rose-400 hover:bg-slate-900'
            }`}
            title={isWishlisted ? 'Hapus dari Simpanan' : 'Simpan Destinasi'}
          >
            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-white' : ''}`} />
          </button>
        </div>

        {/* Region / Location Badge */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 text-xs font-semibold text-slate-200 bg-slate-950/70 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800">
          <MapPin className="w-3.5 h-3.5 text-emerald-400" />
          <span>{destination.region}</span>
        </div>
      </div>

      {/* Card Content Body */}
      <div className="p-5 flex flex-col flex-grow justify-between">
        <div>
          {/* Title & Rating */}
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-1">
              {language === 'id' ? destination.title : destination.titleEn}
            </h3>
            <div className="flex items-center gap-1 text-amber-400 font-bold text-sm bg-amber-400/10 px-2 py-0.5 rounded-md border border-amber-400/20 shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{destination.rating}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-sm text-slate-400 line-clamp-2 mb-4 leading-relaxed">
            {language === 'id' ? destination.shortDesc : destination.shortDescEn}
          </p>

          {/* Key Info Pills */}
          <div className="flex items-center gap-4 text-xs text-slate-400 border-t border-slate-800/80 pt-3 mb-4">
            <div className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>{destination.durationDays} {language === 'id' ? 'Hari' : 'Days'}</span>
            </div>
            <div className="flex items-center gap-1">
              <Compass className="w-3.5 h-3.5 text-emerald-400" />
              <span>{destination.bestMonths}</span>
            </div>
          </div>
        </div>

        {/* Footer Price & Action */}
        <div className="flex items-center justify-between pt-3 border-t border-slate-800/80">
          <div>
            <span className="block text-[11px] font-medium text-slate-500 uppercase">
              {language === 'id' ? 'Mulai Dari' : 'Starting From'}
            </span>
            <span className="text-base font-extrabold text-emerald-400">
              {formattedPrice}
            </span>
            <span className="text-[11px] text-slate-400"> / {language === 'id' ? 'orang' : 'pax'}</span>
          </div>

          <button
            onClick={() => onSelect(destination)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-emerald-600 text-slate-200 hover:text-white font-semibold text-xs transition-all cursor-pointer group-hover:bg-emerald-600 group-hover:text-white"
          >
            <span>{language === 'id' ? 'Detail' : 'Explore'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
