import React from 'react';
import { Destination, Language } from '../types';
import { X, Trash2, Heart, ArrowRight, Phone, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface WishlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  wishlist: Destination[];
  language: Language;
  onRemoveItem: (dest: Destination) => void;
  onSelectDestination: (dest: Destination) => void;
  onOpenBooking: () => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({
  isOpen,
  onClose,
  wishlist,
  language,
  onRemoveItem,
  onSelectDestination,
  onOpenBooking,
}) => {
  if (!isOpen) return null;

  const totalEstimated = wishlist.reduce((sum, item) => sum + item.pricePerPerson, 0);

  const formattedTotal = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(totalEstimated);

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm"
        />

        <div className="fixed inset-y-0 right-0 pl-10 max-w-full flex">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col justify-between"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400">
                  <Heart className="w-5 h-5 fill-rose-400" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {language === 'id' ? 'Destinasi Impian Tersimpan' : 'Saved Destinations'}
                  </h2>
                  <p className="text-xs text-slate-400">
                    {wishlist.length} {language === 'id' ? 'destinasi terpilih' : 'items saved'}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List Body */}
            <div className="p-6 overflow-y-auto space-y-4 flex-grow">
              {wishlist.length > 0 ? (
                wishlist.map((dest) => (
                  <div
                    key={dest.id}
                    className="p-3 bg-slate-800/60 border border-slate-700/60 rounded-2xl flex gap-3 group relative hover:border-emerald-500/40 transition-colors"
                  >
                    <img
                      src={dest.heroImage}
                      alt={dest.title}
                      referrerPolicy="no-referrer"
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />

                    <div className="flex-grow min-w-0 pr-8">
                      <div className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold mb-0.5">
                        <MapPin className="w-3 h-3" />
                        <span>{dest.region}</span>
                      </div>
                      <h4
                        onClick={() => {
                          onClose();
                          onSelectDestination(dest);
                        }}
                        className="text-sm font-bold text-white truncate cursor-pointer hover:text-emerald-400 transition-colors"
                      >
                        {language === 'id' ? dest.title : dest.titleEn}
                      </h4>
                      <div className="text-xs font-extrabold text-emerald-400 mt-2">
                        Rp {dest.pricePerPerson.toLocaleString('id-ID')}
                        <span className="text-[10px] text-slate-400 font-normal"> / {language === 'id' ? 'pax' : 'person'}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(dest)}
                      className="absolute top-3 right-3 p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors cursor-pointer"
                      title="Hapus"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              ) : (
                <div className="py-20 text-center space-y-3">
                  <Heart className="w-12 h-12 text-slate-700 mx-auto" />
                  <p className="text-slate-400 text-sm">
                    {language === 'id' 
                      ? 'Belum ada destinasi yang disimpan.' 
                      : 'No saved destinations yet.'}
                  </p>
                </div>
              )}
            </div>

            {/* Footer Total & CTA */}
            {wishlist.length > 0 && (
              <div className="p-6 border-t border-slate-800 bg-slate-950 space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-400">{language === 'id' ? 'Total Anggaran Impian' : 'Total Wishlist Cost'}</span>
                  <span className="text-lg font-black text-emerald-400">{formattedTotal}</span>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>{language === 'id' ? 'Konsultasi Semua Paket Ini' : 'Consult These Tours'}</span>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
