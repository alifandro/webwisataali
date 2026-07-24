import React, { useState } from 'react';
import { Article, Language } from '../types';
import { ARTICLES } from '../data/articles';
import { 
  BookOpen, 
  Search, 
  Clock, 
  Calendar, 
  User, 
  Tag, 
  Share2, 
  Bookmark, 
  ArrowRight, 
  X, 
  Sparkles, 
  Check, 
  Flame 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogSectionProps {
  language: Language;
}

export const BlogSection: React.FC<BlogSectionProps> = ({ language }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeArticle, setActiveArticle] = useState<Article | null>(null);
  const [savedArticles, setSavedArticles] = useState<string[]>([]);
  const [copiedShare, setCopiedShare] = useState(false);

  const categories = [
    { id: 'semua', label: 'Semua Artikel', labelEn: 'All Articles' },
    { id: 'panduan', label: 'Panduan Wisata', labelEn: 'Travel Guides' },
    { id: 'tips', label: 'Tips Perjalanan', labelEn: 'Travel Tips' },
    { id: 'kuliner', label: 'Kuliner Khas', labelEn: 'Culinary' },
    { id: 'budaya', label: 'Budaya & Tradisi', labelEn: 'Culture & Heritage' },
    { id: 'rekomendasi', label: 'Rekomendasi Destinasi', labelEn: 'Recommendations' },
  ];

  const handleToggleBookmark = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setSavedArticles((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyShare = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  // Filtered Articles
  const filteredArticles = ARTICLES.filter((art) => {
    const matchesCategory = selectedCategory === 'semua' || art.category === selectedCategory;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      art.title.toLowerCase().includes(query) ||
      art.titleEn.toLowerCase().includes(query) ||
      art.excerpt.toLowerCase().includes(query) ||
      art.tags.some((t) => t.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];

  return (
    <div className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 min-h-[85vh]">
      
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>{language === 'id' ? 'Jurnal & Inspirasi Wisata' : 'Travel Blog & Articles'}</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
          {language === 'id' ? (
            <>
              Blog Artikel & <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Tips Wisata Nusantara</span>
            </>
          ) : (
            <>
              Travel <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent">Guides & Articles</span>
            </>
          )}
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed">
          {language === 'id'
            ? 'Temukan panduan perjalanan mendalam, rahasia kuliner lokal, hingga tips menghemat anggaran liburan langsung dari para ahli perjalanan Nusantara.'
            : 'Explore in-depth travel guides, local culinary secrets, and trip tips curated by native travel experts.'}
        </p>
      </div>

      {/* Featured Headline Article Banner */}
      {featuredArticle && (
        <div 
          onClick={() => setActiveArticle(featuredArticle)}
          className="relative bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-0 hover:border-emerald-500/40 transition-all"
        >
          <div className="lg:col-span-7 h-64 sm:h-96 lg:h-auto relative overflow-hidden">
            <img
              src={featuredArticle.coverImage}
              alt={featuredArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent lg:hidden" />
            <div className="absolute top-4 left-4">
              <span className="px-3 py-1.5 rounded-xl bg-emerald-500 text-slate-950 text-xs font-black uppercase tracking-wider flex items-center gap-1 shadow-lg">
                <Flame className="w-3.5 h-3.5 fill-slate-950" />
                <span>{language === 'id' ? 'Artikel Utama' : 'Featured Article'}</span>
              </span>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span className="text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/20">
                  {language === 'id' ? featuredArticle.categoryLabel : featuredArticle.categoryLabelEn}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {featuredArticle.readTimeMinutes} {language === 'id' ? 'menit baca' : 'min read'}
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-black text-white group-hover:text-emerald-400 transition-colors leading-tight">
                {language === 'id' ? featuredArticle.title : featuredArticle.titleEn}
              </h2>

              <p className="text-slate-300 text-sm line-clamp-3 leading-relaxed">
                {language === 'id' ? featuredArticle.excerpt : featuredArticle.excerptEn}
              </p>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-800">
              <div className="flex items-center gap-3">
                <img
                  src={featuredArticle.author.avatar}
                  alt={featuredArticle.author.name}
                  referrerPolicy="no-referrer"
                  className="w-9 h-9 rounded-full object-cover border border-slate-700"
                />
                <div>
                  <div className="text-xs font-bold text-white">{featuredArticle.author.name}</div>
                  <div className="text-[11px] text-slate-400">{featuredArticle.publishedDate}</div>
                </div>
              </div>

              <span className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold group-hover:translate-x-1 transition-transform">
                <span>{language === 'id' ? 'Baca Selengkapnya' : 'Read Article'}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Filter & Search Controls */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-4 shadow-xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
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

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={language === 'id' ? 'Cari judul artikel / topik...' : 'Search article title or topic...'}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
          </div>

        </div>
      </div>

      {/* Articles Cards Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => {
            const isSaved = savedArticles.includes(art.id);
            return (
              <div
                key={art.id}
                onClick={() => setActiveArticle(art)}
                className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl hover:border-emerald-500/40 transition-all flex flex-col group cursor-pointer"
              >
                {/* Cover Image */}
                <div className="relative h-52 w-full bg-slate-950 overflow-hidden">
                  <img
                    src={art.coverImage}
                    alt={art.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md border border-slate-700 px-2.5 py-1 rounded-md text-[11px] font-bold text-emerald-400">
                    {language === 'id' ? art.categoryLabel : art.categoryLabelEn}
                  </div>

                  <button
                    onClick={(e) => handleToggleBookmark(art.id, e)}
                    className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-colors cursor-pointer ${
                      isSaved ? 'bg-emerald-500 text-slate-950' : 'bg-slate-950/80 text-slate-300 hover:text-white'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-slate-950' : ''}`} />
                  </button>
                </div>

                {/* Body Content */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 text-[11px] text-slate-400">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-emerald-400" />
                        {art.publishedDate}
                      </span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-emerald-400" />
                        {art.readTimeMinutes} {language === 'id' ? 'menit' : 'mins'}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors line-clamp-2">
                      {language === 'id' ? art.title : art.titleEn}
                    </h3>

                    <p className="text-slate-400 text-xs line-clamp-3 leading-relaxed">
                      {language === 'id' ? art.excerpt : art.excerptEn}
                    </p>
                  </div>

                  {/* Footer Author & Action */}
                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={art.author.avatar}
                        alt={art.author.name}
                        referrerPolicy="no-referrer"
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <span className="text-xs font-medium text-slate-300">{art.author.name}</span>
                    </div>

                    <span className="text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>{language === 'id' ? 'Baca' : 'Read'}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center bg-slate-900/50 rounded-3xl border border-slate-800">
          <p className="text-slate-400 text-sm">
            {language === 'id'
              ? 'Tidak ada artikel yang cocok dengan pencarian Anda.'
              : 'No articles match your criteria.'}
          </p>
        </div>
      )}

      {/* Article Full Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveArticle(null)}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[90vh] flex flex-col"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveArticle(null)}
                className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-slate-950/80 backdrop-blur-md text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Cover Banner */}
              <div className="relative h-64 sm:h-80 w-full bg-slate-950 shrink-0">
                <img
                  src={activeArticle.coverImage}
                  alt={activeArticle.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="px-3 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30 mb-2 inline-block">
                    {language === 'id' ? activeArticle.categoryLabel : activeArticle.categoryLabelEn}
                  </span>
                  <h2 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                    {language === 'id' ? activeArticle.title : activeArticle.titleEn}
                  </h2>
                </div>
              </div>

              {/* Reader Body (Scrollable) */}
              <div className="p-6 sm:p-10 overflow-y-auto space-y-8 flex-grow text-slate-200">
                {/* Author Info Bar */}
                <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <img
                      src={activeArticle.author.avatar}
                      alt={activeArticle.author.name}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-full object-cover border border-slate-700"
                    />
                    <div>
                      <div className="text-sm font-bold text-white">{activeArticle.author.name}</div>
                      <div className="text-xs text-slate-400">{activeArticle.author.role}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-400">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-emerald-400" />
                      {activeArticle.publishedDate}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4 text-emerald-400" />
                      {activeArticle.readTimeMinutes} {language === 'id' ? 'menit membaca' : 'min read'}
                    </span>
                  </div>
                </div>

                {/* Article Content */}
                <div className="prose prose-invert max-w-none space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                  {language === 'id' ? activeArticle.content : activeArticle.contentEn}
                </div>

                {/* Tags */}
                <div className="pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2">
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Tag className="w-3.5 h-3.5 text-emerald-400" />
                    Tags:
                  </span>
                  {activeArticle.tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-slate-800 text-slate-300 text-xs font-semibold">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Reader Footer Actions */}
              <div className="p-4 sm:p-6 bg-slate-950 border-t border-slate-800 flex items-center justify-between shrink-0">
                <button
                  onClick={() => handleToggleBookmark(activeArticle.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                    savedArticles.includes(activeArticle.id)
                      ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-400'
                      : 'bg-slate-900 border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Bookmark className="w-4 h-4" />
                  <span>
                    {savedArticles.includes(activeArticle.id)
                      ? (language === 'id' ? 'Tersimpan' : 'Saved')
                      : (language === 'id' ? 'Simpan Artikel' : 'Save Article')}
                  </span>
                </button>

                <button
                  onClick={handleCopyShare}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold cursor-pointer hover:from-emerald-400 hover:to-teal-400 transition-all"
                >
                  {copiedShare ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                  <span>{copiedShare ? (language === 'id' ? 'Tautan Disalin!' : 'Link Copied!') : (language === 'id' ? 'Bagikan Artikel' : 'Share Article')}</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
