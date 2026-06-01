import React from 'react';
import { Compass, Sparkles, Utensils, Heart, HelpCircle } from 'lucide-react';
import { Language, TRANSLATIONS } from '../utils/translations';

interface NavbarProps {
  totalItems: number;
  featuredCount: number;
  lang: Language;
  onLanguageChange: (lang: Language) => void;
}

export default function Navbar({ totalItems, featuredCount, lang, onLanguageChange }: NavbarProps) {
  const t = TRANSLATIONS[lang];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-sky-100 bg-white/90 backdrop-blur-md shadow-xs transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="relative flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-md shadow-blue-500/10 hover:scale-105 transition-transform duration-200">
              <Compass className="h-6 w-6 animate-spin-slow" />
              {/* Little wave design accent */}
              <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-sky-950 shadow-xs">
                PKP
              </span>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-sans text-2xl font-extrabold tracking-tight text-slate-905 bg-gradient-to-r from-blue-900 to-sky-700 bg-clip-text text-transparent">
                  ClnryPlace
                </span>
                <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700 border border-sky-200/50">
                  Pangkalpinang
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 font-sans tracking-wide">
                {t.tagline}
              </p>
            </div>
          </div>

          {/* Quick Stats Banner / Info Details - Desktop Only */}
          <div className="hidden md:flex items-center gap-6">
            <div className="flex items-center gap-2 rounded-lg bg-sky-500/5 border border-sky-500/10 px-3 py-1.5 text-xs text-sky-900 font-medium">
              <Utensils className="h-4 w-4 text-blue-600" />
              <span>
                <strong>{totalItems}</strong> {t.totalDishes}
              </span>
            </div>
            
            <div className="flex items-center gap-2 rounded-lg bg-amber-500/5 border border-amber-500/10 px-3 py-1.5 text-xs text-amber-900 font-medium">
              <Sparkles className="h-4 w-4 text-amber-500 fill-amber-500/20" />
              <span>
                <strong>{featuredCount}</strong> {t.legendarySpots}
              </span>
            </div>
          </div>

          {/* UI Language Accent Toggle Switch */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-xl bg-slate-100 border border-slate-200 p-1">
              <button
                type="button"
                onClick={() => onLanguageChange('id')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                  lang === 'id'
                    ? 'bg-white text-blue-700 shadow-xs ring-1 ring-black/5'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span className="inline-block h-2 w-3.5 bg-gradient-to-b from-[#FF0000] to-[#FFFFFF] border border-gray-300 rounded-2xs"></span>
                ID
              </button>
              <button
                type="button"
                onClick={() => onLanguageChange('en')}
                className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-bold transition-all cursor-pointer ${
                  lang === 'en'
                    ? 'bg-white text-blue-700 shadow-xs ring-1 ring-black/5'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <span className="inline-block h-2 w-3.5 bg-gradient-to-b from-blue-700 to-blue-900 rounded-2xs relative overflow-hidden">
                  <span className="absolute inset-x-0 top-1/2 h-[1px] bg-red-600 -translate-y-1/2"></span>
                  <span className="absolute inset-y-0 left-1/2 w-[1px] bg-red-600 -translate-x-1/2"></span>
                </span>
                EN
              </button>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
