import React, { useState } from 'react';
import { Destination, Language } from '../types';
import { DESTINATIONS } from '../data/destinations';
import { 
  Calculator, 
  Users, 
  Calendar, 
  Hotel, 
  Sparkles, 
  Check, 
  Phone, 
  MapPin, 
  Copy, 
  DollarSign,
  Compass
} from 'lucide-react';
import { motion } from 'motion/react';

interface ItineraryPlannerProps {
  language: Language;
  onProceedBooking: (dest: Destination, details: { days: number; travelers: number; hotel: string; addons: string[] }) => void;
}

export const ItineraryPlanner: React.FC<ItineraryPlannerProps> = ({ language, onProceedBooking }) => {
  const [selectedDestId, setSelectedDestId] = useState<string>(DESTINATIONS[0].id);
  const [daysCount, setDaysCount] = useState<number>(3);
  const [travelersCount, setTravelersCount] = useState<number>(2);
  const [hotelClass, setHotelClass] = useState<'3star' | '4star' | '5star'>('4star');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['photo']);
  const [copied, setCopied] = useState(false);

  const currentDestination = DESTINATIONS.find((d) => d.id === selectedDestId) || DESTINATIONS[0];

  const addonsList = [
    {
      id: 'photo',
      name: language === 'id' ? 'Fotografer & Drone Profesional' : 'Pro Photographer & Drone',
      price: 1200000
    },
    {
      id: 'diving',
      name: language === 'id' ? 'Sesi Scuba Diving / Snorkeling Kit' : 'Scuba Diving / Snorkeling Gear',
      price: 850000
    },
    {
      id: 'culinary',
      name: language === 'id' ? 'Sesi Tur Kuliner & Private Chef' : 'Private Culinary & Chef Session',
      price: 650000
    }
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Price multiplier calculation
  const basePricePerPerson = currentDestination.pricePerPerson;
  const hotelMultiplier = hotelClass === '5star' ? 1.5 : hotelClass === '4star' ? 1.2 : 1.0;
  const daysFactor = daysCount / currentDestination.durationDays;
  
  const addonsTotal = selectedAddons.reduce((sum, id) => {
    const found = addonsList.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const pricePerPersonCalculated = Math.round(basePricePerPerson * hotelMultiplier * daysFactor);
  const grandTotal = (pricePerPersonCalculated * travelersCount) + addonsTotal;

  const formattedTotal = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(grandTotal);

  const formattedUsd = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0
  }).format(grandTotal / 15800);

  const handleCopyEstimate = () => {
    const summaryText = `
Rencana Perjalanan Wisata Nusantara
Destinasi: ${currentDestination.title}
Durasi: ${daysCount} Hari
Jumlah Peserta: ${travelersCount} Orang
Kelas Hotel: ${hotelClass}
Total Estimasi Biaya: ${formattedTotal} (${formattedUsd})
    `.trim();

    navigator.clipboard.writeText(summaryText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="py-16 bg-slate-950 min-h-[85vh]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Banner */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-4">
            <Calculator className="w-4 h-4 text-emerald-400" />
            <span>{language === 'id' ? 'Kalkulator & Perencana Trip' : 'Interactive Trip Estimator'}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            {language === 'id' ? (
              <>
                Rancang & Hitung Estimasi <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Anggaran Wisata</span>
              </>
            ) : (
              <>
                Calculate Your <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Custom Tour Budget</span>
              </>
            )}
          </h1>

          <p className="mt-4 text-slate-400 text-sm sm:text-base leading-relaxed">
            {language === 'id'
              ? 'Sesuaikan jumlah hari, peserta, tipe penginapan, dan kegiatan tambahan untuk mendapatkan estimasi transparan secara langsung.'
              : 'Customize tour duration, group size, resort tiers, and extra activities for transparent real-time cost estimate.'}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Form */}
          <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
            
            {/* Choose Destination */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                1. {language === 'id' ? 'Pilih Destinasi' : 'Select Destination'}
              </label>
              <select
                value={selectedDestId}
                onChange={(e) => setSelectedDestId(e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-xl p-3.5 text-sm text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {language === 'id' ? d.title : d.titleEn} ({d.region})
                  </option>
                ))}
              </select>
            </div>

            {/* Days & Travelers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider flex justify-between">
                  <span>2. {language === 'id' ? 'Durasi Perjalanan' : 'Tour Duration'}</span>
                  <span className="text-emerald-400 font-bold">{daysCount} {language === 'id' ? 'Hari' : 'Days'}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={daysCount}
                  onChange={(e) => setDaysCount(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider flex justify-between">
                  <span>3. {language === 'id' ? 'Jumlah Peserta' : 'Number of Travelers'}</span>
                  <span className="text-emerald-400 font-bold">{travelersCount} {language === 'id' ? 'Orang' : 'Pax'}</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="20"
                  value={travelersCount}
                  onChange={(e) => setTravelersCount(Number(e.target.value))}
                  className="w-full accent-emerald-500 h-2 bg-slate-800 rounded-lg cursor-pointer"
                />
              </div>

            </div>

            {/* Hotel Class Tier */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                4. {language === 'id' ? 'Kelas Akomodasi / Hotel' : 'Hotel Accommodation Tier'}
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { id: '3star', label: 'Bintang 3', sub: 'Comfortable' },
                  { id: '4star', label: 'Bintang 4', sub: 'Premium' },
                  { id: '5star', label: 'Bintang 5', sub: 'Luxury Resort' }
                ].map((tier) => (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => setHotelClass(tier.id as any)}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      hotelClass === tier.id
                        ? 'bg-emerald-500/10 border-emerald-500 text-white'
                        : 'bg-slate-800 border-slate-700/80 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <div className="text-xs font-bold">{tier.label}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{tier.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Optional Add-ons */}
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider">
                5. {language === 'id' ? 'Layanan Tambahan (Opsional)' : 'Optional Extra Experiences'}
              </label>
              <div className="space-y-2">
                {addonsList.map((addon) => {
                  const checked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition-colors ${
                        checked
                          ? 'bg-emerald-500/10 border-emerald-500/80 text-white'
                          : 'bg-slate-800/60 border-slate-700/60 text-slate-400 hover:text-slate-200'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                          checked ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'border-slate-600'
                        }`}>
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className="text-xs font-medium">{addon.name}</span>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">
                        +Rp {(addon.price / 1000).toLocaleString()}rb
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Cost Summary Sidebar */}
          <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl sticky top-28">
            
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">
                  {currentDestination.region}
                </span>
                <h3 className="text-xl font-bold text-white mt-0.5">
                  {language === 'id' ? currentDestination.title : currentDestination.titleEn}
                </h3>
              </div>
              <img
                src={currentDestination.heroImage}
                alt={currentDestination.title}
                referrerPolicy="no-referrer"
                className="w-14 h-14 rounded-xl object-cover border border-slate-700"
              />
            </div>

            {/* Breakdown List */}
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span>{language === 'id' ? 'Biaya per Orang' : 'Cost per Pax'}</span>
                <span className="font-semibold text-white">
                  Rp {pricePerPersonCalculated.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span>{language === 'id' ? 'Total Peserta' : 'Travelers Count'}</span>
                <span className="font-semibold text-white">{travelersCount} {language === 'id' ? 'Orang' : 'Pax'}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800/60">
                <span>{language === 'id' ? 'Layanan Tambahan' : 'Add-on Extras'}</span>
                <span className="font-semibold text-white">
                  Rp {addonsTotal.toLocaleString('id-ID')}
                </span>
              </div>
            </div>

            {/* Total Display */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/30 text-center space-y-1">
              <span className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                {language === 'id' ? 'Estimasi Total Anggaran' : 'Estimated Total Cost'}
              </span>
              <div className="text-2xl sm:text-3xl font-black text-emerald-400">
                {formattedTotal}
              </div>
              <div className="text-xs text-slate-500 font-medium">
                Approx. {formattedUsd}
              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3">
              <button
                onClick={() => onProceedBooking(currentDestination, {
                  days: daysCount,
                  travelers: travelersCount,
                  hotel: hotelClass,
                  addons: selectedAddons
                })}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all cursor-pointer"
              >
                <Phone className="w-4 h-4" />
                <span>{language === 'id' ? 'Pesan Rencana Perjalanan Ini' : 'Book This Custom Trip'}</span>
              </button>

              <button
                onClick={handleCopyEstimate}
                className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>{copied ? (language === 'id' ? 'Rincian Tersalin!' : 'Copied to Clipboard!') : (language === 'id' ? 'Salin Rincian Estimasi' : 'Copy Estimate Summary')}</span>
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
