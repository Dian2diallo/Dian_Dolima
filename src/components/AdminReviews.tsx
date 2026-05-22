/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Star, Search, Filter, Trash, ThumbsUp, EyeOff, MessageCircle, X } from "lucide-react";
import { Review } from "../types";

interface AdminReviewsProps {
  reviews: Review[];
  onReplyToReview: (id: string, reply: string) => void;
  onToggleHighlight: (id: string) => void;
  onToggleHide: (id: string) => void;
}

export default function AdminReviews({
  reviews,
  onReplyToReview,
  onToggleHighlight,
  onToggleHide
}: AdminReviewsProps) {
  const [searchVal, setSearchVal] = useState("");
  const [selectedStarsFilter, setSelectedStarsFilter] = useState<number | "Tous">("Tous");
  const [replyInputId, setReplyInputId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");

  const filteredReviews = reviews.filter((r) => {
    const matchesSearch = r.author.toLowerCase().includes(searchVal.toLowerCase()) || 
                          r.comment.toLowerCase().includes(searchVal.toLowerCase());
    const matchesStars = selectedStarsFilter === "Tous" || r.stars === selectedStarsFilter;
    return matchesSearch && matchesStars;
  });

  const handleReplySubmit = (e: React.FormEvent, reviewId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    onReplyToReview(reviewId, replyText);
    setReplyText("");
    setReplyInputId(null);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 max-w-5xl mx-auto space-y-6">
      
      {/* Upper header */}
      <div className="border-b pb-4 border-gray-150">
        <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Avis Clients</h2>
        <p className="text-xs text-gray-500 mt-1">Modérer et répondre aux retours d'expérience de l'offre Dian_Dolima</p>
      </div>

      {/* Note Moyenne stats block matching Screen 6 layout perfectly */}
      <div className="bg-white rounded-2xl p-5 md:p-6 border border-gray-150 shadow-2xs grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        
        {/* Left column average stats */}
        <div className="md:col-span-4 text-center md:border-r border-gray-100 pr-4 space-y-1.5 py-2">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest block">Note Moyenne</span>
          <span className="text-4xl font-black text-gray-950 block tracking-tight">4.8/5</span>
          
          <div className="flex items-center justify-center text-amber-400 py-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={15} fill="currentColor" />
            ))}
          </div>

          <span className="text-xs font-semibold text-gray-500 block">875 Avis enregistrés</span>
        </div>

        {/* Right column percentage bars from Screen 6 */}
        <div className="md:col-span-8 space-y-3">
          {/* Positifs row */}
          <div className="flex items-center text-xs">
            <span className="w-16 font-bold text-gray-600 block">Positifs</span>
            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden mx-3">
              <div className="h-full bg-[#E06A22] rounded-full" style={{ width: "78%" }}></div>
            </div>
            <span className="w-10 text-right font-semibold text-gray-500">78%</span>
          </div>

          {/* Neutres row */}
          <div className="flex items-center text-xs">
            <span className="w-16 font-bold text-gray-605 block">Neutres</span>
            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden mx-3">
              <div className="h-full bg-amber-500 rounded-full" style={{ width: "12%" }}></div>
            </div>
            <span className="w-10 text-right font-semibold text-gray-500">12%</span>
          </div>

          {/* Négatifs row */}
          <div className="flex items-center text-xs">
            <span className="w-16 font-bold text-gray-600 block">Négatifs</span>
            <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden mx-3">
              <div className="h-full bg-red-400 rounded-full" style={{ width: "10%" }}></div>
            </div>
            <span className="w-10 text-right font-semibold text-gray-500">10%</span>
          </div>
        </div>

      </div>

      {/* Filters form layout matches Screen 6 */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
          <Search size={18} />
        </span>
        <input 
          type="text" 
          placeholder="Rechercher un avis..."
          value={searchVal}
          onChange={(e) => setSearchVal(e.target.value)}
          className="w-full pl-10 pr-10 py-3.5 bg-white border border-gray-250 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none"
        />
      </div>

      {/* Filters chip row matching Screen 6 */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none select-none">
        <button
          onClick={() => setSelectedStarsFilter("Tous")}
          className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer transition-all ${
            selectedStarsFilter === "Tous" 
              ? "bg-[#D15525] text-white border-transparent" 
              : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
          }`}
        >
          Tous
        </button>
        {[5, 4, 3, 2, 1].map((stars) => (
          <button
            key={stars}
            onClick={() => setSelectedStarsFilter(stars)}
            className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border cursor-pointer transition-all flex items-center space-x-1 ${
              selectedStarsFilter === stars 
                ? "bg-[#D15525] text-white border-transparent" 
                : "bg-white text-gray-600 border-gray-200 hover:bg-gray-100"
            }`}
          >
            <span>{stars} Étoiles</span>
            <Star size={11} fill={selectedStarsFilter === stars ? "currentColor" : "none"} className={selectedStarsFilter === stars ? "text-amber-300" : "text-gray-400"} />
          </button>
        ))}
      </div>

      {/* Reviews list matching layout and buttons of Card in Screen 6 */}
      <div className="space-y-4">
        {filteredReviews.map((r) => {
          const isHighlighted = r.isFeatured;
          const isHidden = r.isHidden;

          return (
            <div 
              key={r.id}
              className={`bg-white rounded-2xl p-5 border shadow-2xs transition-all relative ${
                isHidden ? "opacity-45 border-red-200" : isHighlighted ? "border-[#E06A22] ring-1 ring-[#E06A22]/20" : "border-gray-150"
              }`}
            >
              <div className="flex items-start justify-between">
                
                <div className="flex items-center space-x-3.5">
                  <img 
                    src={r.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"} 
                    alt={r.author} 
                    className="w-10 h-10 rounded-full object-cover border"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h4 className="font-extrabold text-gray-900 text-sm">{r.author}</h4>
                    <div className="flex items-center text-amber-400 mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} size={12} fill={i < r.stars ? "currentColor" : "none"} className="mr-0.5" />
                      ))}
                    </div>
                  </div>
                </div>

                <span className="text-[11px] font-semibold text-gray-400 block self-start">
                  {r.date}
                </span>
                
              </div>

              {/* Review Text comment */}
              <p className="text-gray-700 text-xs sm:text-sm mt-3 leading-normal font-medium">
                {r.comment}
              </p>

              {/* Render Admin Replies if available */}
              {r.replies && r.replies.length > 0 && (
                <div className="mt-3.5 bg-slate-50 p-3 rounded-xl border border-gray-200 border-l-3 border-[#E06A22] text-xs">
                  <span className="font-extrabold text-[#E06A22] block mb-1">Dian_Dolima Admin :</span>
                  <p className="text-gray-650 italic">"{r.replies[0]}"</p>
                </div>
              )}

              {/* REPLY INPUT DIALOG FORM ON SCREEN */}
              {replyInputId === r.id && (
                <form onSubmit={(e) => handleReplySubmit(e, r.id)} className="mt-4 flex items-center space-x-2.5 animate-in slide-in-from-top-1">
                  <input 
                    type="text" 
                    required
                    placeholder="Tapez votre réponse de remerciement ou de support..."
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    className="flex-1 border px-3 py-2 rounded-xl text-xs bg-slate-50 focus:outline-none focus:bg-white focus:border-orange-500"
                  />
                  <button 
                    type="submit"
                    className="bg-[#E06A22] text-white font-bold px-4 py-2 rounded-xl text-xs hover:bg-orange-600 active:scale-95 transition-all"
                  >
                    Envoyer
                  </button>
                  <button 
                    type="button"
                    onClick={() => setReplyInputId(null)}
                    className="p-2 border rounded-full text-gray-400 hover:text-gray-700"
                  >
                    <X size={13} />
                  </button>
                </form>
              )}

              {/* Mod actions bar from Screen 6: "Répondre", "Masquer", "Mettre en avant" */}
              <div className="mt-4.5 pt-3 border-t border-gray-100 flex items-center flex-wrap gap-2 text-xs">
                
                {/* Répondre */}
                <button
                  type="button"
                  onClick={() => setReplyInputId(replyInputId === r.id ? null : r.id)}
                  className="bg-[#FFE0B2]/40 hover:bg-[#FFE0B2]/70 text-[#C05E19] border border-[#FFE0B2] font-extrabold px-5 py-2 rounded-xl transition-all active:scale-95 flex items-center space-x-1 cursor-pointer"
                >
                  <MessageCircle size={13} />
                  <span>Répondre</span>
                </button>

                {/* Masquer */}
                <button
                  type="button"
                  onClick={() => onToggleHide(r.id)}
                  className={`px-5 py-2 rounded-xl font-bold border transition-all active:scale-95 flex items-center space-x-1 cursor-pointer ${
                    isHidden 
                      ? "bg-red-100 text-red-700 border-red-200" 
                      : "bg-gray-100/75 hover:bg-gray-200 text-gray-600 border-gray-200"
                  }`}
                >
                  <EyeOff size={13} />
                  <span>{isHidden ? "Afficher" : "Masquer"}</span>
                </button>

                {/* Mettre en avant */}
                <button
                  type="button"
                  onClick={() => onToggleHighlight(r.id)}
                  className={`px-5 py-2 rounded-xl font-bold border transition-all active:scale-95 flex items-center space-x-1 cursor-pointer ${
                    isHighlighted 
                      ? "bg-[#E06A22] text-white border-transparent" 
                      : "bg-gray-100/75 hover:bg-gray-200 text-gray-650 border-gray-200"
                  }`}
                >
                  <ThumbsUp size={13} />
                  <span>{isHighlighted ? "Mis en avant ✓" : "Mettre en avant"}</span>
                </button>

              </div>

            </div>
          );
        })}

        {filteredReviews.length === 0 && (
          <div className="text-center py-10 bg-white rounded-2xl border text-gray-400">
            Aucun avis ne correspond aux filtres.
          </div>
        )}
      </div>

    </div>
  );
}
