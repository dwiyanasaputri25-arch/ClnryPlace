import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Compass, 
  MapPin, 
  Sparkles, 
  UtensilsCrossed, 
  Star, 
  HelpCircle, 
  Layers, 
  Heart, 
  Waves, 
  Bookmark, 
  ChevronRight, 
  AlertTriangle 
} from 'lucide-react';

import { CulinaryItem, FilterState, Review } from './types';
import { CULINARY_ITEMS, INITIAL_REVIEWS } from './data';
import Navbar from './components/Navbar';
import FoodSearchAndFilters from './components/FoodSearchAndFilters';
import FoodCard from './components/FoodCard';
import FoodDetailsModal from './components/FoodDetailsModal';
import { Language, TRANSLATIONS } from './utils/translations';

export default function App() {
  // State for language
  const [lang, setLang] = useState<Language>(() => {
    const saved = localStorage.getItem('clnryplace_language');
    return (saved === 'en' || saved === 'id') ? (saved as Language) : 'id';
  });

  const t = TRANSLATIONS[lang];

  // State for reviews (hydrated from localStorage or static INITIAL_REVIEWS)
  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('clnryplace_user_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // State for all culinary items
  const [items, setItems] = useState<CulinaryItem[]>(CULINARY_ITEMS);

  // Filter state
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    flavor: '',
    price: '',
    district: '',
    halalOnly: false
  });

  // Selected item state (for showing bottom drawer map focus & details modal)
  const [selectedItem, setSelectedItem] = useState<CulinaryItem | null>(null);

  // Sync language state to localStorage
  useEffect(() => {
    localStorage.setItem('clnryplace_language', lang);
  }, [lang]);

  // Sync reviews to local storage for persistence
  useEffect(() => {
    localStorage.setItem('clnryplace_user_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // Extract all distinct unique flavors and districts for filters dropdown
  const availableFlavors = Array.from(new Set(items.flatMap(item => item.flavorProfile))).sort();
  const availableDistricts = Array.from(new Set(items.flatMap(item => item.locations.map(loc => loc.district)))).sort() as string[];

  // Submit Review implementation
  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'date'>) => {
    const newId = `rev-${Date.now()}`;
    const today = new Date();
    const formattedDate = today.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-US', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });

    // Translate user written review back, but keep it in Comment structure natively
    const newReview: Review = {
      ...newReviewData,
      id: newId,
      date: formattedDate
    };

    setReviews(prev => [newReview, ...prev]);
  };

  // Helper: compute review counts and dynamically computed average rating
  const getFoodStats = (foodId: string, initialRating: number) => {
    const foodReviews = reviews.filter(rev => rev.foodId === foodId);
    if (foodReviews.length === 0) {
      return { rating: initialRating, count: 0 };
    }
    const sum = foodReviews.reduce((acc, r) => acc + r.rating, 0);
    return {
      rating: sum / foodReviews.length,
      count: foodReviews.length
    };
  };

  // Filter evaluation logic with intelligent multi-language search
  const filteredItems = items.filter(item => {
    // Search textbox (matches ID and EN content)
    if (filters.search.trim()) {
      const q = filters.search.toLowerCase();
      
      const matchName = item.name.toLowerCase().includes(q) || (item.en?.name && item.en.name.toLowerCase().includes(q));
      const matchLocal = item.localName.toLowerCase().includes(q) || (item.en?.localName && item.en.localName.toLowerCase().includes(q));
      const matchDesc = item.description.toLowerCase().includes(q) || (item.en?.description && item.en.description.toLowerCase().includes(q));
      const matchIngredient = item.ingredients.some(ing => ing.toLowerCase().includes(q)) || (item.en?.ingredients && item.en.ingredients.some(ing => ing.toLowerCase().includes(q)));
      
      if (!matchName && !matchLocal && !matchDesc && !matchIngredient) {
        return false;
      }
    }

    // Category
    if (filters.category && item.category !== filters.category) {
      return false;
    }

    // Flavor profile
    if (filters.flavor && !item.flavorProfile.includes(filters.flavor)) {
      return false;
    }

    // Price range
    if (filters.price && item.priceRange !== filters.price) {
      return false;
    }

    // Halal
    if (filters.halalOnly && item.halal !== true) {
      return false;
    }

    // Districts (must cover at least one branch outlet in target district)
    if (filters.district) {
      const matchDistrict = item.locations.some(loc => loc.district === filters.district);
      if (!matchDistrict) {
        return false;
      }
    }

    return true;
  });

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 selection:bg-blue-600 selection:text-white">
      
      {/* Dynamic Navbar with Language selection callbacks */}
      <Navbar 
        totalItems={items.length} 
        featuredCount={6} 
        lang={lang} 
        onLanguageChange={setLang} 
      />

      {/* Main Container */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-10">
        
        {/* HERO SECTION / PROMOTION WITH OCEAN BLUE VANE */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-900 via-sky-800 to-slate-900 p-8 md:p-12 text-white shadow-xl border border-sky-900/50">
          
          {/* Wave backgrounds decor */}
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-15 pointer-events-none hidden md:block select-none">
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full text-sky-400">
              <path d="M 0,50 Q 25,35 50,55 T 100,50 L 100,100 L 0,100 Z" fill="currentColor" />
              <path d="M 0,65 Q 35,45 70,75 T 100,60 L 100,100 L 0,100 Z" fill="currentColor" opacity="0.5" />
            </svg>
          </div>

          <div className="relative max-w-2xl space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-500/25 px-3.5 py-1 text-xs font-bold text-sky-300 border border-sky-400/25">
              <Sparkles className="h-4 w-4 text-amber-400 fill-amber-400/20" />
              {t.heroBadge}
            </span>

            <h1 className="font-sans text-3xl md:text-5xl font-black tracking-tight leading-tight">
              {t.heroTitle} <span className="bg-gradient-to-r from-blue-400 to-emerald-300 bg-clip-text text-transparent">Pangkalpinang</span>
            </h1>

            <p className="text-sm md:text-base text-slate-200 font-medium leading-relaxed">
              {t.heroDescription}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-1 text-xs font-medium text-slate-300">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400"></span>
                <span>{lang === 'id' ? 'Legendaris' : 'Legendary'}</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-300">
                <span className="inline-block h-2 w-2 rounded-full bg-sky-400"></span>
                <span>{lang === 'id' ? 'Nyamen Khas' : 'Tasty & Local'}</span>
              </div>
              <div className="flex items-center gap-1 text-xs font-medium text-slate-300">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-400"></span>
                <span>{lang === 'id' ? 'Terverifikasi' : 'Verified'}</span>
              </div>
            </div>
          </div>

        </div>

        {/* SEARCH AND SEARCH FILTER DASHBOARD ROW */}
        <FoodSearchAndFilters
          filters={filters}
          setFilters={setFilters}
          availableFlavors={availableFlavors}
          availableDistricts={availableDistricts}
          lang={lang}
        />

        {/* EXPLORE FOOD LIST SECTION */}
        <section className="space-y-5">
          <div className="flex items-baseline justify-between border-b border-slate-200 pb-3">
            <div>
              <h2 className="text-xl font-black text-slate-900 font-sans tracking-tight">
                {t.mainHeading} ({filteredItems.length})
              </h2>
              <p className="text-xs text-slate-500">{t.mainSub}</p>
            </div>
            
            {/* Showing active filter counts indicator badge */}
            <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-700">
              {filteredItems.length === items.length ? t.allDishesBadge : t.activeFiltersBadge}
            </span>
          </div>

          {/* Grid Layout of Cards */}
          {filteredItems.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {filteredItems.map(item => {
                  const stats = getFoodStats(item.id, item.rating);
                  return (
                    <FoodCard
                      key={item.id}
                      item={item}
                      onSelect={(food) => setSelectedItem(food)}
                      averageRating={stats.rating}
                      reviewCount={stats.count}
                      lang={lang}
                    />
                  );
                })}
              </AnimatePresence>
            </div>
          ) : (
            <div className="text-center py-16 rounded-3xl bg-white border border-slate-100 p-8 flex flex-col items-center justify-center">
              <AlertTriangle className="h-12 w-12 text-amber-500 animate-pulse mb-3" />
              <h3 className="font-sans text-base font-bold text-slate-800">{t.notFoundTitle}</h3>
              <p className="text-xs text-slate-500 max-w-sm mt-1 mb-5 leading-relaxed">
                {t.notFoundSub}
              </p>
              <button
                type="button"
                onClick={() => setFilters({
                  search: '',
                  category: '',
                  flavor: '',
                  price: '',
                  district: '',
                  halalOnly: false
                })}
                className="rounded-xl bg-blue-600 hover:bg-blue-700 font-bold text-white px-4 py-2 text-xs transition-colors cursor-pointer"
              >
                {t.notFoundBtn}
              </button>
            </div>
          )}
        </section>

        {/* EXCELLENT KNOWLEDGE ACCENT ON CULINARY ETIQUETTE IN BANGKA */}
        <section className="bg-white border border-sky-100 rounded-2xl p-6 md:p-8">
          <div className="max-w-3xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 bg-gradient-to-r from-blue-900 to-sky-700 bg-clip-text text-transparent flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-blue-600" />
              {t.guideTitle}
            </h3>
            
            <div className="grid gap-6 sm:grid-cols-2 text-xs text-slate-600 leading-relaxed font-semibold">
              <div className="space-y-2">
                <span className="block text-slate-800 font-extrabold text-sm">{t.guide1Title}</span>
                <p className="font-medium text-slate-600">
                  {t.guide1Body}
                </p>
              </div>

              <div className="space-y-2">
                <span className="block text-slate-800 font-extrabold text-sm">{t.guide2Title}</span>
                <p className="font-medium text-slate-600">
                  {t.guide2Body}
                </p>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-10 mt-20 border-t border-slate-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <p className="text-sm font-bold text-white font-sans tracking-wide">
            ClnryPlace — {lang === 'id' ? 'Jelajah Kuliner Nyamen Pangkalpinang' : 'Pangkalpinang Culinary directory'}
          </p>
          <p className="text-xs max-w-xl mx-auto text-slate-400 leading-relaxed">
            {t.footerDesc}
          </p>
          <div className="h-[1px] w-12 bg-blue-500/30 mx-auto"></div>
          <p className="text-[10px] text-slate-500">
            {t.footerRights}
          </p>
        </div>
      </footer>

      {/* FLOATING DETAILED FOOD VIEWER MODAL */}
      {selectedItem && (
        <FoodDetailsModal
          item={selectedItem}
          reviews={reviews}
          onClose={() => setSelectedItem(null)}
          onAddReview={handleAddReview}
          lang={lang}
        />
      )}

    </div>
  );
}
