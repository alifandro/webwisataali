import React, { useState } from 'react';
import { Destination, Language } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { X, CheckCircle2, Phone, Calendar, Users, Send, MessageSquare, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  initialDestination?: Destination | null;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  language,
  initialDestination
}) => {
  const [selectedDestId, setSelectedDestId] = useState<string>(
    initialDestination ? initialDestination.id : DESTINATIONS[0].id
  );
  const [fullName, setFullName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [participants, setParticipants] = useState(2);
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const currentDestination = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleWhatsAppRedirect = () => {
    const text = encodeURIComponent(
      `Halo Wisata Nusantara!\n\nSaya ingin berkonsultasi mengenai paket wisata:\n- Destinasi: ${currentDestination.title}\n- Nama: ${fullName}\n- Tanggal: ${travelDate}\n- Peserta: ${participants} orang\n- Catatan: ${notes || '-'}`
    );
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 overflow-hidden"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {!submitted ? (
            <div className="space-y-6">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block mb-1">
                  {language === 'id' ? 'Formulir Pemesanan & Konsultasi' : 'Booking & Consultation Form'}
                </span>
                <h2 className="text-2xl font-black text-white">
                  {language === 'id' ? 'Rencanakan Liburan Impian Anda' : 'Plan Your Dream Vacation'}
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Destination Dropdown */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    {language === 'id' ? 'Destinasi Tujuan' : 'Target Destination'}
                  </label>
                  <select
                    value={selectedDestId}
                    onChange={(e) => setSelectedDestId(e.target.value)}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {language === 'id' ? d.title : d.titleEn} ({d.region})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                      {language === 'id' ? 'Nama Lengkap' : 'Full Name'} *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Budi Santoso"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                      {language === 'id' ? 'Nomor WhatsApp' : 'WhatsApp Number'} *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="081234567890"
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Date & Participants */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                      {language === 'id' ? 'Rencana Tanggal Perjalanan' : 'Travel Date'} *
                    </label>
                    <input
                      type="date"
                      required
                      value={travelDate}
                      onChange={(e) => setTravelDate(e.target.value)}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                      {language === 'id' ? 'Jumlah Peserta (Orang)' : 'Travelers Count'}
                    </label>
                    <input
                      type="number"
                      min="1"
                      max="50"
                      value={participants}
                      onChange={(e) => setParticipants(Number(e.target.value))}
                      className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    {language === 'id' ? 'Catatan Khusus / Permintaan' : 'Special Notes / Requests'}
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={language === 'id' ? 'mis. Minta kamar bersebelahan, vegetarian, dsb.' : 'e.g. Vegetarian meals, honeymoon setup, etc.'}
                    className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm shadow-lg shadow-emerald-500/20 transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>{language === 'id' ? 'Kirim Permintaan Pemesanan' : 'Submit Tour Booking Request'}</span>
                </button>
              </form>
            </div>
          ) : (
            <div className="text-center py-8 space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/40">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-white">
                  {language === 'id' ? 'Permintaan Berhasil Dikirim!' : 'Request Sent Successfully!'}
                </h3>
                <p className="text-xs text-slate-400 mt-2 max-w-md mx-auto leading-relaxed">
                  {language === 'id'
                    ? 'Tim konsultan kami akan segera menghubungi Anda melalui WhatsApp untuk mengonfirmasi detail ketersediaan dan promo perjalanan.'
                    : 'Our tour consultant will contact you on WhatsApp shortly to confirm availability and promo deals.'}
                </p>
              </div>

              <div className="space-y-3 pt-2">
                <button
                  onClick={handleWhatsAppRedirect}
                  className="w-full py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{language === 'id' ? 'Chat Konsultan via WhatsApp Sekarang' : 'Chat Consultant on WhatsApp Now'}</span>
                </button>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    onClose();
                  }}
                  className="w-full py-3 rounded-xl bg-slate-800 text-slate-300 font-semibold text-xs hover:bg-slate-700 transition-colors cursor-pointer"
                >
                  {language === 'id' ? 'Tutup' : 'Close'}
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
