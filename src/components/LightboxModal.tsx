import React, { useState } from 'react';
import { GalleryPhoto, Language } from '../types';
import { 
  X, 
  Heart, 
  Download, 
  Share2, 
  Camera, 
  MapPin, 
  User, 
  ChevronLeft, 
  ChevronRight, 
  Tag, 
  Eye, 
  Check 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LightboxModalProps {
  photo: GalleryPhoto | null;
  photosList: GalleryPhoto[];
  language: Language;
  onClose: () => void;
  onLikePhoto: (id: string) => void;
  likedPhotoIds: string[];
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photo,
  photosList,
  language,
  onClose,
  onLikePhoto,
  likedPhotoIds
}) => {
  const [copied, setCopied] = useState(false);

  if (!photo) return null;

  const currentIndex = photosList.findIndex((p) => p.id === photo.id);
  const isLiked = likedPhotoIds.includes(photo.id);

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + photosList.length) % photosList.length;
    // We can navigate by passing or selecting from parent if needed
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/90 backdrop-blur-xl"
        />

        {/* Content Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative max-w-5xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col lg:flex-row max-h-[92vh]"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/70 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Photo Preview Container */}
          <div className="relative flex-1 bg-slate-950 flex items-center justify-center p-4 min-h-[300px] lg:min-h-[500px]">
            <img
              src={photo.imageUrl}
              alt={language === 'id' ? photo.title : photo.titleEn}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-auto max-w-full object-contain rounded-xl shadow-2xl"
            />
          </div>

          {/* Photo Details Sidebar */}
          <div className="w-full lg:w-96 bg-slate-900 p-6 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-slate-800 overflow-y-auto">
            <div className="space-y-6">
              
              {/* Category & Date */}
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 font-semibold uppercase tracking-wider">
                  {photo.category}
                </span>
                <span>{photo.dateTaken}</span>
              </div>

              {/* Title */}
              <div>
                <h3 className="text-xl font-bold text-white leading-snug">
                  {language === 'id' ? photo.title : photo.titleEn}
                </h3>
                <div className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 mt-2">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{photo.location}</span>
                </div>
              </div>

              {/* Photographer Info */}
              <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center text-emerald-400 font-bold">
                    <User className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">{language === 'id' ? 'Fotografer' : 'Photographer'}</div>
                    <div className="text-sm font-bold text-white">{photo.photographer}</div>
                  </div>
                </div>
              </div>

              {/* Camera Specs */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <Camera className="w-4 h-4 text-emerald-400" />
                  <span>{language === 'id' ? 'Spesifikasi Kamera' : 'Camera Shot Spec'}</span>
                </div>
                <p className="text-xs font-mono text-slate-300 bg-slate-950 p-3 rounded-lg border border-slate-800">
                  {photo.cameraInfo}
                </p>
              </div>

              {/* Tags */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-wider">
                  <Tag className="w-4 h-4 text-teal-400" />
                  <span>Tags</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {photo.tags.map((tag) => (
                    <span key={tag} className="text-[11px] px-2.5 py-1 rounded-md bg-slate-800 text-slate-300 border border-slate-700">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* Bottom Actions Bar */}
            <div className="pt-6 border-t border-slate-800 space-y-3 mt-6">
              
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <Eye className="w-3.5 h-3.5 text-slate-500" />
                  {photo.views.toLocaleString()} {language === 'id' ? 'dilihat' : 'views'}
                </span>
                <span className="flex items-center gap-1 font-bold text-slate-200">
                  <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                  {(photo.likes + (isLiked ? 1 : 0)).toLocaleString()} {language === 'id' ? 'suka' : 'likes'}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => onLikePhoto(photo.id)}
                  className={`py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer ${
                    isLiked
                      ? 'bg-rose-500 text-white shadow-lg'
                      : 'bg-slate-800 text-slate-200 hover:bg-rose-500/20 hover:text-rose-400'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`} />
                  <span>{isLiked ? (language === 'id' ? 'Disukai' : 'Liked') : (language === 'id' ? 'Suka Foto' : 'Like Photo')}</span>
                </button>

                <button
                  onClick={handleShare}
                  className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
                  <span>{copied ? (language === 'id' ? 'Tersalin' : 'Copied') : (language === 'id' ? 'Bagikan' : 'Share')}</span>
                </button>
              </div>

              <a
                href={photo.imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>{language === 'id' ? 'Unduh Foto HD' : 'Download HD Photo'}</span>
              </a>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
