import React, { useState } from 'react';
import { Language } from '../types';
import { MessageCircle, Instagram, PhoneCall, X, ExternalLink, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingWidgetProps {
  language: Language;
  onOpenBooking?: () => void;
}

export const FloatingWidget: React.FC<FloatingWidgetProps> = ({
  language,
  onOpenBooking
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const whatsappNumber = '6281234567890';
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    language === 'id' 
      ? 'Halo Wisata Nusantara, saya ingin konsultasi paket trip & reservasi.' 
      : 'Hello Wisata Nusantara, I would like to inquire about tour packages.'
  )}`;

  const instagramUrl = 'https://instagram.com/wisatanusantara.official';

  return (
    <>
      {/* Top Floating Announcement Header Bar - Cleaned without top right social links */}
      <div className="bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border-b border-emerald-500/20 text-xs py-2 px-4 text-slate-300 w-full max-w-full overflow-hidden">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
          
          <div className="flex items-center gap-2.5 sm:gap-3 mx-auto sm:mx-0 text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/30 text-[11px] sm:text-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>{language === 'id' ? 'Layanan Wisata 24/7' : '24/7 Tour Support'}</span>
            </span>
            <span className="text-slate-300 text-[11px] sm:text-xs font-medium">
              {language === 'id' ? 'Konsultasi Gratis Rencana Liburan Nusantara' : 'Free Customized Trip Planning Support'}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-2 text-emerald-400/90 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
            <span>{language === 'id' ? 'Pemandu Lokal Berlisensi Resmi' : 'Certified Native Tour Guides'}</span>
          </div>

        </div>
      </div>

      {/* Stacked Floating Widgets Corner - WhatsApp at bottom, Instagram floating directly ABOVE WhatsApp */}
      <div className="fixed bottom-5 right-3 sm:right-6 z-50 flex flex-col items-end gap-2.5 pointer-events-auto max-w-[calc(100vw-1.5rem)]">
        
        {/* Expanded Quick Contact Panel Modal/Flyout */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              className="bg-slate-900/95 border border-slate-700/80 rounded-2xl p-4 shadow-2xl w-72 max-w-[calc(100vw-2rem)] space-y-3 backdrop-blur-xl mb-1"
            >
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>{language === 'id' ? 'Layanan Bantuan Tour' : 'Instant Tour Support'}</span>
                </div>
                <button
                  onClick={() => setIsExpanded(false)}
                  className="text-slate-400 hover:text-white p-1 rounded-lg cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* WhatsApp Quick Chat */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 font-semibold text-xs transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold shrink-0">
                    <MessageCircle className="w-4 h-4 fill-slate-950" />
                  </div>
                  <div>
                    <div className="text-white font-bold">WhatsApp Admin Tour</div>
                    <div className="text-[10px] text-emerald-400/80">{language === 'id' ? 'Respons cepat ~2 menit' : 'Fast response ~2 mins'}</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Instagram Official Page */}
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-xl bg-pink-500/10 hover:bg-pink-500/20 border border-pink-500/30 text-pink-300 font-semibold text-xs transition-all group"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 text-white flex items-center justify-center font-bold shrink-0">
                    <Instagram className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-white font-bold">Instagram Official</div>
                    <div className="text-[10px] text-pink-400/80">@wisatanusantara.id</div>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>

              {/* Reservation Modal Trigger */}
              {onOpenBooking && (
                <button
                  onClick={() => {
                    setIsExpanded(false);
                    onOpenBooking();
                  }}
                  className="w-full text-center py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold border border-slate-700 transition-colors cursor-pointer"
                >
                  {language === 'id' ? 'Formulir Booking Trip' : 'Official Booking Form'}
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* TOP FLOATING BUTTON: INSTAGRAM LOGO ONLY */}
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 p-0.5 shadow-xl hover:scale-110 transition-transform cursor-pointer relative flex items-center justify-center shrink-0 mb-1"
          title="Instagram Official"
        >
          <div className="w-full h-full bg-slate-950/90 rounded-full flex items-center justify-center text-white hover:bg-slate-900 transition-colors">
            <Instagram className="w-5 h-5 text-pink-400" />
          </div>
          <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-pink-500 border-2 border-slate-950" />
        </a>

        {/* BOTTOM FLOATING BUTTON: WHATSAPP LOGO */}
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-xl shadow-emerald-500/30 hover:scale-110 transition-all cursor-pointer relative flex items-center justify-center shrink-0"
          title="Chat WhatsApp Admin 24/7"
        >
          <MessageCircle className="w-6 h-6 fill-slate-950 text-slate-950" />
          <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-300 border-2 border-slate-950 animate-pulse" />
        </a>

      </div>
    </>
  );
};
