/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShieldAlert, ShieldCheck, Shield, MapPin, Compass, AlertCircle, Loader2, ArrowRight, Languages, Hotel, Star, Map as MapIcon } from 'lucide-react';
import { getSafetyReport, type SafetyReport } from './lib/gemini';
import { cn } from './lib/utils';
import ReactMarkdown from 'react-markdown';

const LANGUAGES = [
  { code: 'French', label: 'Français' },
  { code: 'English', label: 'English' },
  { code: 'Lingala', label: 'Lingala' },
  { code: 'Swahili', label: 'Swahili' },
  { code: 'Kikongo', label: 'Kikongo' },
  { code: 'Tshiluba', label: 'Tshiluba' },
];

export default function App() {
  const [query, setQuery] = useState('');
  const [language, setLanguage] = useState('French');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<SafetyReport | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getSafetyReport(query, language);
      setReport(data);
    } catch (err) {
      console.error(err);
      setError("Erreur lors de l'analyse du lieu. Veuillez réessayer.");
    } finally {
      setLoading(false);
    }
  };

  const getSafetyColor = (level: string) => {
    switch (level) {
      case 'Safe': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'Caution': return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'Restricted': return 'text-red-600 bg-red-50 border-red-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  const getSafetyIcon = (level: string) => {
    switch (level) {
      case 'Safe': return <ShieldCheck className="w-6 h-6" />;
      case 'Caution': return <Shield className="w-6 h-6" />;
      case 'Restricted': return <ShieldAlert className="w-6 h-6" />;
      default: return <Shield className="w-6 h-6" />;
    }
  };

  const UI_TEXT = {
    HeroTitle: language === 'English' ? 'Explore Congo safely.' : language === 'Lingala' ? 'Tambola na Congo na kimia.' : 'Explorez le Congo en toute sérénité.',
    HeroSub: language === 'English' ? 'AI-powered safety analytics for travelers in DRC.' : 'L\'IA analyse les risques et les opportunités pour votre voyage en RDC.',
    SearchPlaceholder: language === 'English' ? 'Enter a city or place...' : 'Entrez une ville ou un lieu...',
    SafetyStatus: language === 'English' ? 'Safety Status' : 'Statut de Sécurité',
    About: language === 'English' ? 'About' : 'À propos',
    Sentiment: language === 'English' ? 'General Sentiment' : 'Sentiment Général',
    TrustScore: language === 'English' ? 'Trust Score' : 'Score de confiance',
    SafetyAdvice: language === 'English' ? 'Critical Safety Advice' : 'Conseils de Sécurité Critiques',
    FamousHotel: language === 'English' ? 'Recommended Stay' : 'Séjour Recommandé',
    PopularPlaces: language === 'English' ? 'Popular Nearby' : 'Lieux Populaires',
    MainAttractions: language === 'English' ? 'Main Attractions' : 'Sites Touristiques Majeurs',
    Booking: language === 'English' ? 'Contact Local Guide' : 'Contacter un Guide Local'
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-drc-blue selection:text-white">
      {/* Navigation / Header */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-10 h-10 bg-drc-blue rounded-xl flex items-center justify-center text-white shadow-lg shadow-drc-blue/20">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight leading-none">Guide RDC</h1>
              <p className="text-[10px] uppercase tracking-widest font-semibold text-slate-400 mt-1">AI Safety Guide</p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Languages className="w-4 h-4 text-slate-400" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="text-sm font-medium bg-slate-50 border-none rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-drc-blue/20 cursor-pointer"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code}>{lang.label}</option>
              ))}
            </select>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-6 pt-12">
        {/* Hero Section */}
        {!report && !loading && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="font-display text-5xl md:text-7xl font-bold tracking-tighter mb-6 leading-[0.9]">
              {UI_TEXT.HeroTitle}
            </h2>
            <p className="text-slate-500 text-lg mb-10 leading-relaxed">
              {UI_TEXT.HeroSub}
            </p>
          </motion.div>
        )}

        {/* Search Bar */}
        <div className={cn(
          "transition-all duration-500 ease-in-out sticky top-24 z-40",
          report || loading ? "max-w-xl mx-auto mb-12" : "max-w-2xl mx-auto mb-20"
        )}>
          <form onSubmit={handleSearch} className="relative group">
            <input 
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={UI_TEXT.SearchPlaceholder}
              className="w-full bg-white border-2 border-slate-100 rounded-2xl py-5 px-6 pl-14 text-lg shadow-xl shadow-slate-200/50 focus:outline-none focus:border-drc-blue/30 focus:ring-4 focus:ring-drc-blue/5 transition-all outline-none"
            />
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-drc-blue transition-colors" />
            <button 
              type="submit" 
              disabled={loading}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-drc-blue hover:bg-blue-600 disabled:opacity-50 text-white p-3 rounded-xl transition-all shadow-lg active:scale-95"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <ArrowRight className="w-5 h-5" />}
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-3 px-2 flex items-center gap-1"><AlertCircle className="w-4 h-4" /> {error}</p>}
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {loading ? (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="relative w-20 h-20 mb-8">
                <div className="absolute inset-0 rounded-full border-4 border-drc-blue/10 border-t-drc-blue animate-spin"></div>
              </div>
              <h3 className="font-display text-xl font-bold text-slate-800">
                {language === 'English' ? 'Analyzing security data...' : 'Analyse des données de sécurité...'}
              </h3>
            </motion.div>
          ) : report ? (
            <motion.div 
              key="report"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              {/* Left Column */}
              <div className="lg:col-span-8 flex flex-col gap-8">
                <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-8">
                    <div>
                      <div className="flex items-center gap-2 text-slate-400 mb-1">
                        <MapPin className="w-4 h-4" />
                        <span className="text-xs font-bold uppercase tracking-widest leading-none">Location</span>
                      </div>
                      <h2 className="font-display text-4xl font-bold leading-tight">{report.location}</h2>
                    </div>
                    <div className={cn("px-5 py-3 rounded-2xl border flex items-center gap-3", getSafetyColor(report.safetyLevel))}>
                      {getSafetyIcon(report.safetyLevel)}
                      <div className="leading-tight">
                        <div className="text-[10px] font-bold uppercase opacity-60">{UI_TEXT.SafetyStatus}</div>
                        <div className="font-bold">{report.safetyLevel}</div>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">{UI_TEXT.About}</h4>
                      <p className="text-slate-600 leading-relaxed text-sm">{report.summary}</p>
                    </div>
                    <div>
                      <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3">{UI_TEXT.Sentiment}</h4>
                      <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 italic text-slate-500 text-sm">
                        "{report.sourceSentiment}"
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="text-slate-400 text-xs font-bold uppercase tracking-widest">{UI_TEXT.TrustScore}</h4>
                    <div className="h-4 bg-slate-100 rounded-full overflow-hidden flex">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${report.safetyScore}%` }}
                        transition={{ duration: 1.5 }}
                        className={cn(
                          "h-full rounded-full transition-colors",
                          report.safetyScore > 70 ? "bg-emerald-500" : report.safetyScore > 40 ? "bg-amber-500" : "bg-red-500"
                        )}
                      />
                    </div>
                  </div>
                </div>

                {/* Hotel & Popular Places Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 flex flex-col">
                    <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                       <Hotel className="w-5 h-5 text-drc-blue" />
                       {UI_TEXT.FamousHotel}
                    </h3>
                    <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex-1">
                      <div className="flex items-center gap-1 text-drc-yellow mb-2">
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                        <Star className="w-3 h-3 fill-current" />
                      </div>
                      <h4 className="font-bold text-slate-800 mb-2">{report.recommendedHotel.name}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{report.recommendedHotel.description}</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
                    <h3 className="font-display text-xl font-bold mb-6 flex items-center gap-2">
                       <MapIcon className="w-5 h-5 text-drc-yellow" />
                       {UI_TEXT.PopularPlaces}
                    </h3>
                    <ul className="space-y-3">
                      {report.popularPlaces.map((place, i) => (
                        <li key={i} className="flex items-center gap-3 text-sm text-slate-600">
                          <div className="w-1.5 h-1.5 bg-drc-yellow rounded-full" />
                          {place}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100">
                  <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-2 text-red-600">
                    <ShieldAlert className="w-6 h-6" />
                    {UI_TEXT.SafetyAdvice}
                  </h3>
                  <div className="prose prose-slate max-w-none prose-sm text-slate-600 bg-red-50/50 p-6 rounded-2xl border border-red-100">
                    <ReactMarkdown>{report.safetyAdvice}</ReactMarkdown>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-4 flex flex-col gap-8">
                <div className="bg-white rounded-[32px] p-8 shadow-sm border border-slate-100 lg:sticky lg:top-32">
                  <h3 className="font-display text-2xl font-bold mb-6">{UI_TEXT.MainAttractions}</h3>
                  <ul className="space-y-4">
                    {report.attractions.map((attraction, idx) => (
                      <li key={idx} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-transparent hover:border-slate-200 transition-all group cursor-default">
                        <div className="w-6 h-6 rounded-lg bg-drc-blue/10 text-drc-blue flex items-center justify-center text-[10px] font-bold shrink-0">
                          {idx + 1}
                        </div>
                        <span className="text-sm font-semibold text-slate-700 leading-tight">{attraction}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full mt-8 py-4 bg-drc-blue hover:bg-blue-600 text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-drc-blue/20 flex items-center justify-center gap-2">
                    {UI_TEXT.Booking} <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </main>

      {/* Decorative */}
      <div className="fixed inset-0 -z-50 pointer-events-none opacity-[0.03]">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-drc-blue rounded-full blur-[150px] -translate-y-1/2 translate-x-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-drc-yellow rounded-full blur-[120px] translate-y-1/3 -translate-x-1/4"></div>
      </div>
    </div>
  );
}

