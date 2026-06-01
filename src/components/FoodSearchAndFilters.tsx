import React from 'react';
import { Search, SlidersHorizontal, EyeOff, RotateCcw, AlertCircle, Sparkles } from 'lucide-react';
import { FilterState } from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';

interface FoodSearchAndFiltersProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  availableFlavors: string[];
  availableDistricts: string[];
  lang: Language;
}

export default function FoodSearchAndFilters({
  filters,
  setFilters,
  availableFlavors,
  availableDistricts,
  lang
}: FoodSearchAndFiltersProps) {
  const t = TRANSLATIONS[lang];
  
  const handleReset = () => {
    setFilters({
      search: '',
      category: '',
      flavor: '',
      price: '',
      district: '',
      halalOnly: false
    });
  };

  const updateFilter = (key: keyof FilterState, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const getCategoryLabel = (cat: string) => {
    if (!cat) return lang === 'id' ? 'Semua' : 'All';
    if (cat === 'Makanan Berat') return lang === 'id' ? 'Makanan Berat' : 'Heavy Meal';
    if (cat === 'Makanan Ringan') return lang === 'id' ? 'Makanan Ringan' : 'Bites/Snack';
    if (cat === 'Minuman') return lang === 'id' ? 'Minuman' : 'Drink';
    return cat;
  };

  const getFlavorLabel = (flavor: string) => {
    const map: Record<string, string> = {
      'Pedas': lang === 'id' ? 'Pedas' : 'Spicy',
      'Asam': lang === 'id' ? 'Asam' : 'Sour',
      'Gurih': lang === 'id' ? 'Gurih' : 'Savory',
      'Manis': lang === 'id' ? 'Manis' : 'Sweet',
      'Asin': lang === 'id' ? 'Asin' : 'Salty',
      'Berempah': lang === 'id' ? 'Berempah' : 'Spiced',
      'Sedikit Pedas': lang === 'id' ? 'Sedikit Pedas' : 'Mildly Spicy'
    };
    return map[flavor] || flavor;
  };

  return (
    <div className="rounded-2xl border border-sky-100 bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
      
      {/* Top action row */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-5">
        <div>
          <h2 className="font-sans text-lg font-bold text-slate-800 flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-blue-600" />
            {lang === 'id' ? 'Cari & Saring Kuliner' : 'Search & Filter Delights'}
          </h2>
          <p className="text-xs text-slate-500">
            {lang === 'id' 
              ? 'Temukan cita rasa khas Kota Pangkalpinang berdasarkan keinginan Anda' 
              : 'Discover local Pangkalpinang tastes customized to your exact cravings'}
          </p>
        </div>
        
        {/* Reset filters button */}
        {(filters.search || filters.category || filters.flavor || filters.price || filters.district || filters.halalOnly) && (
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 self-start rounded-lg bg-sky-50 px-3 py-1.5 text-xs font-semibold text-blue-700 border border-sky-100 transition-all hover:bg-blue-100/70 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            {t.filterReset}
          </button>
        )}
      </div>

      {/* Main Search Bar */}
      <div className="relative mb-6">
        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          value={filters.search}
          onChange={(e) => updateFilter('search', e.target.value)}
          placeholder={t.filterPlaceholder}
          className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 pl-10 pr-4 text-sm text-slate-800 placeholder-slate-400 transition-colors focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100 outline-hidden font-medium"
        />
      </div>

      {/* Grid of Filters */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Category selector */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            {lang === 'id' ? 'Kategori Hidangan' : 'Food Category'}
          </label>
          <div className="flex flex-wrap gap-1.5">
            {['', 'Makanan Berat', 'Makanan Ringan', 'Minuman'].map((cat) => (
              <button
                key={cat || 'semua'}
                onClick={() => updateFilter('category', cat)}
                className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                  filters.category === cat
                    ? 'bg-blue-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                }`}
              >
                {getCategoryLabel(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Flavor profiles selector */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            {t.filterFlavor}
          </label>
          <select
            value={filters.flavor}
            onChange={(e) => updateFilter('flavor', e.target.value)}
            className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-xs focus:border-blue-500 outline-hidden focus:ring-2 focus:ring-blue-100"
          >
            <option value="">{lang === 'id' ? 'Semua Profil Rasa' : 'All Taste Profiles'}</option>
            {availableFlavors.map(flavor => (
              <option key={flavor} value={flavor}>
                {getFlavorLabel(flavor)}
              </option>
            ))}
          </select>
        </div>

        {/* Pricing tier */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            {t.filterPrice}
          </label>
          <div className="grid grid-cols-4 gap-1.5">
            {[
              { id: '', label: lang === 'id' ? 'Semua' : 'All' },
              { id: 'Murah', label: lang === 'id' ? 'Murah' : 'Budget' },
              { id: 'Sedang', label: lang === 'id' ? 'Sedang' : 'Moderate' },
              { id: 'Premium', label: lang === 'id' ? 'Mewah' : 'Premium' }
            ].map((tier) => (
              <button
                key={tier.id}
                onClick={() => updateFilter('price', tier.id)}
                className={`rounded-lg py-1.5 px-0.5 text-center text-[10.5px] font-semibold transition-all cursor-pointer ${
                  filters.price === tier.id
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-100'
                }`}
              >
                {tier.label}
              </button>
            ))}
          </div>
        </div>

        {/* District selection */}
        <div>
          <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-500">
            {lang === 'id' ? 'Kecamatan (Lokasi)' : 'District (Location)'}
          </label>
          <select
            value={filters.district}
            onChange={(e) => updateFilter('district', e.target.value)}
            className="block w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 shadow-xs focus:border-blue-500 outline-hidden focus:ring-2 focus:ring-blue-100"
          >
            <option value="">{lang === 'id' ? 'Semua Kecamatan' : 'All Districts'}</option>
            {availableDistricts.map(dist => (
              <option key={dist} value={dist}>{dist}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Safety Toggle bar */}
      <div className="mt-5 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
        
        {/* Halal switch and Non-halal notice */}
        <div className="flex items-center gap-5">
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={filters.halalOnly}
              onChange={(e) => updateFilter('halalOnly', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-200 rounded-full peer peer-focus:ring-2 peer-focus:ring-sky-200 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-emerald-500"></div>
            <span className="ml-2 text-xs font-semibold text-slate-700 select-none">
              {lang === 'id' ? 'Hanya menu Halal Murni' : 'Pure Halal Menu Only'}
            </span>
          </label>

          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-100">
            <AlertCircle className="h-3 w-3 shrink-0" />
            {lang === 'id' 
              ? 'Eksplorasi menyertakan masakan multi-kultural Bangka' 
              : 'Exploration includes multi-cultural Bangka dishes'}
          </span>
        </div>

        <div className="text-[11px] text-slate-400 font-sans font-medium">
          {lang === 'id' 
            ? 'Dibuat secara teliti untuk pecinta wisata rasa Pangkalpinang.' 
            : 'Meticulously crafted for Pangkalpinang taste travelers.'}
        </div>

      </div>

    </div>
  );
}
