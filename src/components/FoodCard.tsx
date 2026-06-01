import React from 'react';
import { motion } from 'motion/react';
import { Star, MapPin, Tag, Coins, Flame, ShieldAlert, ShieldCheck } from 'lucide-react';
import { CulinaryItem } from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';

interface FoodCardProps {
  item: CulinaryItem;
  onSelect: (item: CulinaryItem) => void;
  averageRating: number;
  reviewCount: number;
  lang: Language;
}

export default function FoodCard({ item, onSelect, averageRating, reviewCount, lang }: FoodCardProps) {
  const t = TRANSLATIONS[lang];
  
  // Custom theme colors for Halal vs Non-Halal
  const isHalal = item.halal === true;

  // Pricing badge color mapping
  const getPriceBadge = (range: string) => {
    switch (range) {
      case 'Murah':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Sedang':
        return 'bg-sky-50 text-sky-700 border-sky-100';
      case 'Premium':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      default:
        return 'bg-slate-50 text-slate-700 border-slate-100';
    }
  };

  const getLocalizedPriceRange = (range: string) => {
    if (lang === 'id') return range;
    if (range === 'Murah') return 'Budget';
    if (range === 'Sedang') return 'Moderate';
    if (range === 'Premium') return 'Premium';
    return range;
  };

  const getLocalizedCategory = (cat: string) => {
    if (lang === 'id') return cat;
    if (cat === 'Makanan Berat') return 'Heavy Meal';
    if (cat === 'Makanan Ringan') return 'Snack';
    if (cat === 'Minuman') return 'Drink';
    if (cat === 'Oleh-oleh') return 'Souvenir';
    return cat;
  };

  const getLocalizedFlavor = (flavor: string) => {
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

  const displayName = lang === 'en' && item.en?.name ? item.en.name : item.name;
  const displayLocalName = lang === 'en' && item.en?.localName ? item.en.localName : item.localName;
  const displayDescription = lang === 'en' && item.en?.description ? item.en.description : item.description;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
    >
      
      {/* Food Image and Badges */}
      <div className="relative aspect-video w-full overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={displayName}
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent"></div>
        
        {/* Category tag Top-Left */}
        <span className="absolute top-3 left-3 flex items-center gap-1 rounded-lg bg-white/95 backdrop-blur-xs px-2.5 py-1 text-[11px] font-bold text-slate-800 shadow-sm border border-slate-150">
          <Tag className="h-3 w-3 text-blue-600" />
          {getLocalizedCategory(item.category)}
        </span>

        {/* Halal tag Top-Right */}
        <span className={`absolute top-3 right-3 flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold shadow-md ${
          isHalal 
            ? 'bg-emerald-500 text-white' 
            : 'bg-rose-500 text-white'
        }`}>
          {isHalal ? (
            <>
              <ShieldCheck className="h-3.5 w-3.5 fill-white/20" />
              <span>HALAL</span>
            </>
          ) : (
            <>
              <ShieldAlert className="h-3.5 w-3.5 fill-white/20" />
              <span>NON-HALAL</span>
            </>
          )}
        </span>

        {/* Local Name Overlay */}
        <div className="absolute bottom-3 left-3 right-3">
          <p className="text-[10px] font-bold tracking-wider uppercase text-sky-200">{displayLocalName}</p>
          <h3 className="font-sans text-lg font-extrabold text-white leading-tight mt-0.5">{displayName}</h3>
        </div>
      </div>

      {/* Card Content body */}
      <div className="flex flex-1 flex-col p-4">
        
        {/* Rating and Info Line */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-1">
            <div className="flex items-center gap-0.5 text-amber-400">
              <Star className="h-4 w-4 fill-amber-400" />
            </div>
            <span className="text-xs font-bold text-slate-800">{averageRating.toFixed(1)}</span>
            <span className="text-[10px] text-slate-400">
              ({reviewCount} {t.reviews})
            </span>
          </div>

          <span className={`inline-flex items-center gap-0.5 rounded-md border px-2 py-0.5 text-[10px] font-bold ${getPriceBadge(item.priceRange)}`}>
            <Coins className="h-3 w-3" />
            {getLocalizedPriceRange(item.priceRange)}
          </span>
        </div>

        {/* Description Snippet */}
        <p className="text-xs text-slate-600 leading-relaxed line-clamp-2 mb-4 flex-1">
          {displayDescription}
        </p>

        {/* Flavor Profile tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {item.flavorProfile.map(flavor => (
            <span 
              key={flavor} 
              className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-slate-500 bg-slate-100 rounded-md px-2 py-0.5"
            >
              <Flame className="h-2.5 w-2.5 text-orange-500" />
              {getLocalizedFlavor(flavor)}
            </span>
          ))}
        </div>

        {/* Locations summary */}
        <div className="border-t border-slate-50 pt-3 flex items-center justify-between">
          <div className="flex items-center gap-1 text-slate-500">
            <MapPin className="h-3.5 w-3.5 text-blue-500" />
            <span className="text-[11px] font-semibold text-slate-600 truncate max-w-[150px]">
              {item.locations.length} {lang === 'id' ? 'Lokasi' : 'Locations'} ({item.locations.map(l => l.district).join(', ')})
            </span>
          </div>

          <button
            onClick={() => onSelect(item)}
            className="rounded-lg bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white px-3 py-1.5 text-xs font-bold transition-all duration-200 border border-blue-100 shrink-0 select-none cursor-pointer"
          >
            {lang === 'id' ? 'Detail' : 'Details'}
          </button>
        </div>

      </div>

    </motion.div>
  );
}
