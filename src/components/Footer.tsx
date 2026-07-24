import React, { useState } from 'react';
import { Language, TabType } from '../types';
import { 
  Compass, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Check, 
  Instagram, 
  Facebook, 
  Youtube, 
  Globe 
} from 'lucide-react';

interface FooterProps {
  language: Language;
  setActiveTab: (tab: TabType) => void;
  onOpenBooking: () => void;
}

export const Footer: React.FC<FooterProps> = ({ language, setActiveTab, onOpenBooking }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 text-slate-300 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <Compass className="w-5 h-5 text-emerald-400" />
                </div>
              </div>
              <span className="text-xl font-bold text-white tracking-tight">
                Wisata Nusantara
              </span>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {language === 'id'
                ? 'Portal penjelajahan destinasi wisata Indonesia terpercaya dengan paket tur lengkap, pemandu lokal terverifikasi, dan komitmen keberlanjutan lingkungan.'
                : 'Indonesia premier travel discovery platform with verified local guides and sustainable eco-tourism experiences.'}
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-emerald-400 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'id' ? 'Navigasi Wisata' : 'Tour Navigation'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  {language === 'id' ? 'Beranda Utama' : 'Home Page'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('destinations')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  {language === 'id' ? 'Destinasi Populer' : 'Popular Destinations'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('gallery')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  {language === 'id' ? 'Galeri Foto Wisata' : 'Photo Gallery'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('blog')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  {language === 'id' ? 'Blog & Artikel Wisata' : 'Blog & Articles'}
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('about')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  {language === 'id' ? 'Tentang Kami' : 'About Us'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'id' ? 'Kantor & Layanan' : 'Office & Contact'}
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Jl. Sudirman No. 108, Jakarta & Seminyak, Bali</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>+62 812 3456 7890</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>info@wisatanusantara.co.id</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Form */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
              {language === 'id' ? 'Buletin Promo & Diskon' : 'Promo Newsletter'}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              {language === 'id' 
                ? 'Dapatkan penawaran promo perjalanan & info destinasi baru.' 
                : 'Get exclusive promo deals & new destination alerts.'}
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Anda..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-emerald-500 text-slate-950 font-bold text-xs flex items-center justify-center hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  {subscribed ? <Check className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-emerald-400 block font-semibold">
                  {language === 'id' ? 'Terima kasih telah berlangganan!' : 'Thanks for subscribing!'}
                </span>
              )}
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © 2026 Wisata Nusantara. Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-slate-400">Privasi</a>
            <a href="#" className="hover:text-slate-400">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-slate-400">Panduan Wisatawan</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
