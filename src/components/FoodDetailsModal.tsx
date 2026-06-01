import React, { useState } from 'react';
import { X, Star, Calendar, User, MessageSquare, PlusCircle, Check, Info, Sparkles, Clock } from 'lucide-react';
import { CulinaryItem, Review } from '../types';
import { Language, TRANSLATIONS } from '../utils/translations';

interface FoodDetailsModalProps {
  item: CulinaryItem;
  reviews: Review[];
  onClose: () => void;
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
  lang: Language;
}

export default function FoodDetailsModal({ item, reviews, onClose, onAddReview, lang }: FoodDetailsModalProps) {
  const t = TRANSLATIONS[lang];
  const [newName, setNewName] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Filter reviews for this specific food
  const filteredReviews = reviews.filter(rev => rev.foodId === item.id);

  // Recalculate average rating of state
  const currentAvgRating = filteredReviews.length > 0 
    ? filteredReviews.reduce((sum, r) => sum + r.rating, 0) / filteredReviews.length 
    : item.rating;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) {
      alert(lang === 'id' ? 'Mohon lengkapi nama dan komentar ulasan Anda.' : 'Please complete both your name and review text.');
      return;
    }

    onAddReview({
      foodId: item.id,
      name: newName,
      rating: newRating,
      comment: newComment
    });

    // Reset Form
    setNewName('');
    setNewRating(5);
    setNewComment('');
    setShowForm(false);
    setSuccessMsg(true);

    setTimeout(() => {
      setSuccessMsg(false);
    }, 4500);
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

  const getRatingFeedback = (star: number) => {
    if (lang === 'id') {
      return star === 5 ? 'Istimewa' : star === 4 ? 'Sangat Baik' : star === 3 ? 'Cukup Baik' : star === 2 ? 'Kurang Amat' : 'Kecewa';
    } else {
      return star === 5 ? 'Excellent' : star === 4 ? 'Very Good' : star === 3 ? 'Good' : star === 2 ? 'Fair' : 'Disappointed';
    }
  };

  const displayName = lang === 'en' && item.en?.name ? item.en.name : item.name;
  const displayLocalName = lang === 'en' && item.en?.localName ? item.en.localName : item.localName;
  const displayDescription = lang === 'en' && item.en?.description ? item.en.description : item.description;
  const displayHistory = lang === 'en' && item.en?.history ? item.en.history : item.history;
  const displayIngredients = lang === 'en' && item.en?.ingredients ? item.en.ingredients : item.ingredients;
  const displayEstimatedPrice = lang === 'en' && item.en?.estimatedPrice ? item.en.estimatedPrice : item.estimatedPrice;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-[905]/65 backdrop-blur-md transition-opacity cursor-pointer"
        style={{ backgroundColor: 'rgba(15, 23, 42, 0.7)' }}
        onClick={onClose}
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-sky-100 z-10 transition-all focus:outline-hidden">
        
        {/* Sticky Header Close trigger */}
        <div className="sticky top-0 right-0 z-20 flex justify-between items-center bg-white/90 backdrop-blur-sm px-6 py-4 border-b border-slate-100">
          <div>
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-blue-600 bg-sky-50 px-2.5 py-1 rounded-md border border-sky-100">
              {getLocalizedCategory(item.category)}
            </span>
            <h3 className="text-xl md:text-2xl font-extrabold text-slate-900 mt-1">{displayName}</h3>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="rounded-full bg-slate-100 hover:bg-rose-50 hover:text-rose-600 text-slate-500 p-2.5 transition-colors focus:ring-2 focus:ring-slate-200 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 md:p-8 space-y-8">
          
          {/* Main Hero & Raw Specifications side-by-side */}
          <div className="grid gap-6 md:grid-cols-2">
            
            {/* Left Column: Image with badges */}
            <div className="relative aspect-video md:aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 group">
              <img 
                src={item.image} 
                alt={displayName} 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 to-transparent"></div>
              
              {/* Dynamic Overlay indicator */}
              <div className="absolute bottom-4 left-4 flex gap-2">
                <span className={`px-3 py-1 font-extrabold rounded-lg text-xs tracking-wider shadow-sm ${
                  item.halal === true ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'
                }`}>
                  {item.halal === true ? 'HALAL 100%' : 'NON-HALAL'}
                </span>
                
                <span className="bg-sky-600 text-white px-3 py-1 font-extrabold rounded-lg text-xs leading-none">
                  {displayEstimatedPrice}
                </span>
              </div>
            </div>

            {/* Right Column: Detailed parameters */}
            <div className="flex flex-col justify-between space-y-4">
              
              <div className="space-y-3">
                <p className="text-xs font-bold text-slate-400 tracking-widest uppercase">
                  {lang === 'id' ? 'Nama Lokal Terkenal' : 'Popular Local Name'}
                </p>
                <p className="text-base font-extrabold text-slate-800 bg-slate-50 px-3.5 py-1.5 rounded-xl border border-slate-100">
                  {displayLocalName}
                </p>

                <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mt-4">
                  {lang === 'id' ? 'Karakter Rasa Khas' : 'Signature Taste Characteristics'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.flavorProfile.map(flavor => (
                    <span 
                      key={flavor} 
                      className="px-3 py-1 rounded-lg text-xs font-bold bg-blue-50 text-blue-700 border border-blue-100"
                    >
                      🔥 {getLocalizedFlavor(flavor)}
                    </span>
                  ))}
                </div>

                <p className="text-xs font-bold text-slate-400 tracking-widest uppercase mt-4">
                  {lang === 'id' ? 'Estimasi Rentang Harga' : 'Estimated Price Range'}
                </p>
                <p className="text-sm font-bold text-slate-700">
                  {displayEstimatedPrice} <span className="text-xs font-normal text-slate-405">( {lang === 'id' ? 'Tergantung porsi & pelengkap' : 'Depending on portion size'} )</span>
                </p>
              </div>

              {/* Dynamic stats rating */}
              <div className="rounded-2xl bg-sky-500/5 border border-sky-500/10 p-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold text-blue-800 uppercase tracking-wider">
                    {lang === 'id' ? 'Skor Penilaian Komunitas' : 'Community Score Rating'}
                  </p>
                  <p className="text-3xl font-black text-slate-900 mt-1 flex items-baseline gap-1">
                    {currentAvgRating.toFixed(2)}
                    <span className="text-xs text-slate-500 font-normal">/ 5.0</span>
                  </p>
                </div>
                <div className="flex flex-col items-end">
                  <div className="flex text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star 
                        key={s} 
                        className={`h-4.5 w-4.5 ${s <= Math.round(currentAvgRating) ? 'fill-amber-400 text-amber-400' : 'text-slate-300'}`} 
                      />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-slate-500 mt-1">
                    {filteredReviews.length} {t.reviews}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Cooking ingredients & Cultural History in tabs/sections */}
          <div className="grid gap-6 md:grid-cols-2">
            
            {/* Ingredients block */}
            <div className="rounded-2xl border border-slate-100 bg-slate-50/50 p-5">
              <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider border-b border-slate-200/60 pb-2 mb-3.5 flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
                {t.modalIngredients}
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-medium text-slate-600">
                {displayIngredients.map((ing, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                    <span>{ing}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Cultural origin & Philosophy/History */}
            <div className="rounded-2xl border border-blue-100/55 bg-white p-5 shadow-xs">
              <h4 className="text-sm font-extrabold text-slate-800 uppercase tracking-wider border-b border-slate-200/60 pb-2 mb-3 flex items-center gap-2">
                <Info className="h-4 w-4 text-blue-600" />
                {t.modalHistory}
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed font-medium">
                {displayHistory}
              </p>
            </div>

          </div>

          {/* Branch Restaurants mapped outlets inside this Modal */}
          <div className="border-t border-slate-100 pt-6">
            <h4 className="text-sm font-extrabold text-slate-800 mb-4 uppercase tracking-wider">
              📍 {t.modalLocations} ({item.locations.length} {lang === 'id' ? 'Cabang Terkenal' : 'Famed Branches'})
            </h4>
            <div className="grid gap-4 sm:grid-cols-2">
              {item.locations.map((loc, index) => (
                <div key={index} className="rounded-xl border border-slate-200 p-4 transition-all hover:border-blue-300">
                  <div className="flex justify-between items-start">
                    <div>
                      <h5 className="font-extrabold text-slate-800 text-sm leading-tight">{loc.name}</h5>
                      <span className="rounded-md bg-blue-50 text-blue-800 px-2 py-0.5 text-[10px] font-bold border border-blue-100 inline-block mt-1">
                        {t.modalLocationDistrict}: {loc.district}
                      </span>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-2 leading-relaxed">{loc.address}</p>
                  
                  <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3 text-slate-400" />
                      {loc.hours === 'Jam Buka Tidak Menentu' && lang === 'en' ? 'Flexible Opening Hours' : loc.hours}
                    </span>
                    {loc.phone && (
                      <span className="flex items-center gap-1 font-mono font-medium">
                        {t.modalLocationPhone}: {loc.phone === 'tdk ditemukan' && lang === 'en' ? 'not available' : loc.phone}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* User Reviews and Comment writing section */}
          <div className="border-t border-slate-100 pt-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
              <div>
                <h4 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <MessageSquare className="h-5 w-5 text-blue-600" />
                  {lang === 'id' ? 'Ulasan Pengunjung ClnryPlace' : 'Visitor Reviews on ClnryPlace'} ({filteredReviews.length})
                </h4>
                <p className="text-xs text-slate-500">
                  {lang === 'id' 
                    ? 'Komentar jujur dari para pecinta jajanan kuliner Bangka di Pangkalpinang' 
                    : 'Genuine comments left by food lovers visiting Pangkalpinang'}
                </p>
              </div>

              {!showForm && (
                <button
                  type="button"
                  onClick={() => setShowForm(true)}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold px-4 py-2 hover:shadow-md cursor-pointer transition-all"
                >
                  <PlusCircle className="h-4 w-4" />
                  {t.modalAddReviewTab}
                </button>
              )}
            </div>

            {/* Submit Reviews dialog box form */}
            {showForm && (
              <form onSubmit={handleSubmit} className="mb-8 rounded-2xl border border-sky-100 bg-sky-500/5 p-5 space-y-4">
                <div className="flex justify-between items-center border-b border-sky-100 pb-2 mb-2">
                  <h5 className="text-xs font-extrabold tracking-wider uppercase text-blue-900">{t.modalWriteReview}</h5>
                  <button 
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="text-xs font-bold text-rose-600 hover:underline cursor-pointer"
                  >
                    {lang === 'id' ? 'Batalkan' : 'Cancel'}
                  </button>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{t.modalReviewName}</label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder={lang === 'id' ? 'Contoh: Rian Saputra, Amel' : 'e.g. John Doe, Anna'}
                      className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-hidden focus:border-blue-500 font-medium"
                    />
                  </div>

                  {/* Rating Selector */}
                  <div>
                    <label className="block text-xs font-bold text-slate-600 mb-1">{t.modalReviewRating}</label>
                    <div className="flex h-9 items-center gap-1.5">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          onMouseEnter={() => setHoverRating(star)}
                          onMouseLeave={() => setHoverRating(null)}
                          className="text-amber-400 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star 
                            className={`h-6 w-6 ${
                              star <= (hoverRating ?? newRating) 
                                ? 'fill-amber-400 text-amber-400' 
                                : 'text-slate-300'
                            }`} 
                          />
                        </button>
                      ))}
                      <span className="text-xs font-bold text-slate-600 ml-2">
                        {getRatingFeedback(newRating)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Comment area */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1">{lang === 'id' ? 'Komentar Ulasan' : 'Review Comment'}</label>
                  <textarea
                    required
                    rows={3}
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    placeholder={lang === 'id' ? 'Ceritakan rasa kuah, tekstur mie, bumbu saos, layanan kedai, atau harga porsinya...' : 'Describe the delicious broth flavor, noodle texture, dipping sauce quality...'}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 outline-hidden focus:border-blue-500 font-medium leading-relaxed"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2 text-xs font-bold transition-shadow hover:shadow-md cursor-pointer"
                >
                  {t.modalReviewSubmit}
                </button>
              </form>
            )}

            {/* Success banner notifications */}
            {successMsg && (
              <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-100 p-4 text-xs font-medium text-emerald-800 flex items-center gap-2">
                <Check className="h-4.5 w-4.5 text-emerald-600 shrink-0" />
                <span>
                  {lang === 'id' 
                    ? `Terima kasih! Ulasan kuliner Anda berhasil ditambahkan langsung ke profil ${item.name}!` 
                    : `Thank you! Your dining review was successfully added to ${displayName}!`
                  }
                </span>
              </div>
            )}

            {/* Review Listings cards container */}
            <div className="space-y-4">
              {filteredReviews.length === 0 ? (
                <div className="text-center py-8 rounded-2xl bg-slate-50 border border-dashed border-slate-200">
                  <p className="text-xs text-slate-400 font-medium font-sans">{t.modalNoReviewYet}</p>
                </div>
              ) : (
                filteredReviews.map((rev) => {
                  const displayComment = lang === 'en' && rev.enComment ? rev.enComment : rev.comment;
                  return (
                    <div key={rev.id} className="rounded-xl border border-slate-100 bg-white p-4 space-y-2 hover:border-blue-150 transition-colors">
                      
                      {/* Header info user and rating stars */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-700 font-semibold text-xs border border-blue-100">
                            {rev.name.slice(0, 2).toUpperCase()}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-800 leading-tight">{rev.name}</p>
                            <span className="text-[9px] text-slate-400 flex items-center gap-1">
                              <Calendar className="h-2.5 w-2.5" />
                              {rev.date}
                            </span>
                          </div>
                        </div>

                        <div className="flex text-amber-400">
                          {[1, 2, 3, 4, 5].map((s) => (
                            <Star 
                              key={s} 
                              className={`h-3 w-3 ${s <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-200'}`} 
                            />
                          ))}
                        </div>
                      </div>

                      {/* comment Content */}
                      <p className="text-xs text-slate-600 leading-relaxed font-sans font-medium pl-10.5">
                        "{displayComment}"
                      </p>

                    </div>
                  );
                })
              )}
            </div>

          </div>

        </div>

        {/* Modal Footer warning */}
        <div className="sticky bottom-0 bg-slate-50 border-t border-slate-100 px-6 py-3 text-[10px] text-slate-400 flex justify-between items-center rounded-b-3xl">
          <span>ClnryPlace © 2026 Pangkalpinang Culinary Directory. {lang === 'id' ? 'Semua data terdaftar secara resmi.' : 'All registered information corresponds to local public listings.'}</span>
          <button 
            type="button"
            onClick={onClose}
            className="text-blue-600 font-bold hover:underline cursor-pointer"
          >
            {lang === 'id' ? 'Tutup Dialog' : 'Close'}
          </button>
        </div>

      </div>
    </div>
  );
}
