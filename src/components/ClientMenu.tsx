/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, ShoppingBag, Plus, Sparkles, Filter } from "lucide-react";
import { Product, ProductCategory } from "../types";

interface ClientMenuProps {
  products: Product[];
  cart: { [productId: string]: number };
  onAddToCart: (productId: string) => void;
  onRemoveFromCart: (productId: string) => void;
  onViewCart: () => void;
  initialSearchQuery?: string;
}

export default function ClientMenu({
  products,
  cart,
  onAddToCart,
  onRemoveFromCart,
  onViewCart,
  initialSearchQuery = ""
}: ClientMenuProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | "Tous">("Tous");
  const [searchVal, setSearchVal] = useState(initialSearchQuery);

  const categories: (ProductCategory | "Tous")[] = ["Tous", "Entrées", "Snacks", "Desserts", "Boissons"];

  const filteredProducts = products.filter((product) => {
    const matchesCategory = selectedCategory === "Tous" || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchVal.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchVal.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotalItems = Object.values(cart).reduce((a, b) => a + b, 0);

  // Helper format price
  const formatPrice = (price: number) => {
    return price.toLocaleString() + " FCFA";
  };

  return (
    <div className="bg-[#121214] text-gray-200 min-h-screen pb-24">
      {/* Dark Gold Header matching Screen 11 */}
      <div className="bg-[#1A1A1E] border-b border-[#2D2D35] sticky top-0 z-40 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* African tribal mask icon represented as styled emoji */}
          <span className="text-2xl" role="img" aria-label="African mask">👺</span>
          <h2 className="font-bold text-xl text-[#F9A825] tracking-wide" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Dian_Dolima
          </h2>
        </div>

        {/* Floating Cart Indicator */}
        <button 
          onClick={onViewCart}
          className="relative bg-[#EB8A2F] text-white p-2.5 rounded-full hover:bg-orange-600 transition-all shadow-md flex items-center justify-center cursor-pointer active:scale-90"
        >
          <ShoppingBag size={20} />
          {cartTotalItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-[#F9A825] border-2 border-[#1A1A1E] text-[#121214] text-[10px] font-extrabold w-5.5 h-5.5 rounded-full flex items-center justify-center">
              {cartTotalItems}
            </span>
          )}
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        
        {/* Search Input Bar */}
        <div className="relative mb-6">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-[#9E9E9E]">
            <Search size={18} />
          </span>
          <input 
            type="text" 
            placeholder="Rechercher un plat..."
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            className="w-full pl-10 pr-10 py-3 bg-[#1A1A1E] text-white border border-[#2D2D35] rounded-xl text-sm focus:outline-none focus:border-[#EB8A2F] focus:ring-1 focus:ring-[#EB8A2F]"
          />
          <button className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white">
            <Filter size={16} />
          </button>
        </div>

        {/* Horizontal Category Chips from Screen 11 */}
        <div className="flex items-center space-x-2.5 overflow-x-auto pb-4 mb-6 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 cursor-pointer ${
                (selectedCategory === cat) 
                  ? "bg-[#EB8A2F] text-[#121214] font-bold shadow-lg shadow-[#EB8A2F]/20 scale-105" 
                  : "bg-[#1A1A1E] text-[#9E9E9E] border border-[#2D2D35] hover:bg-[#25252b] hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Special welcome promo note */}
        <div className="bg-gradient-to-r from-[#2a1a10] to-[#1a1c1a] border border-[#EB8A2F]/30 p-4 rounded-xl mb-6 flex items-center space-x-3">
          <div className="w-10 h-10 rounded-lg bg-[#EB8A2F]/15 flex items-center justify-center text-[#EB8A2F]">
            <Sparkles size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-[#F9A825] uppercase tracking-wider">Offre de bienvenue</h4>
            <p className="text-gray-400 text-xs mt-0.5">Livraison gratuite sur Dakar à partir de 10 000 FCFA de commande !</p>
          </div>
        </div>

        {/* Menu Grid matching screen 11 cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {filteredProducts.map((p) => {
            const hasStock = p.inStock;
            const quantityInCart = cart[p.id] || 0;

            return (
              <div 
                key={p.id}
                className={`bg-[#1A1A1E] rounded-xl overflow-hidden border border-[#2D2D35] shadow-md flex flex-col justify-between transition-all duration-300 relative ${
                  !hasStock ? "opacity-60" : "hover:border-[#3E3E48]"
                }`}
              >
                {/* Product Image top half */}
                <div className="h-44 overflow-hidden relative">
                  <img 
                    src={p.imageUrl} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Pill Tag */}
                  <span className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-[10px] font-bold tracking-wider uppercase py-0.5 px-2 text-[#F9A825] rounded-md">
                    {p.category}
                  </span>
                  
                  {p.id.startsWith("p-custom-") && (
                    <span className="absolute top-2.5 right-2.5 bg-[#EB8A2F] text-[#121214] text-[9px] font-black tracking-widest uppercase py-1 px-2.5 rounded shadow-md animate-pulse">
                      Nouveau 🔥
                    </span>
                  )}
                  
                  {!hasStock && (
                    <div className="absolute inset-0 bg-black/75 flex items-center justify-center">
                      <span className="text-xs font-bold bg-[#E15A17] text-white px-3 py-1 rounded-full uppercase tracking-wider">
                        En rupture
                      </span>
                    </div>
                  )}
                </div>

                {/* Content bottom half */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-1.5">
                      <h3 className="font-bold text-white text-base leading-snug">{p.name}</h3>
                      <span className="font-bold text-[#F9A825] text-sm shrink-0 whitespace-nowrap">
                        {formatPrice(p.price)}
                      </span>
                    </div>
                    <p className="text-[#9E9E9E] text-xs leading-normal mb-4 line-clamp-2">
                      {p.description}
                    </p>
                  </div>

                  {/* Add action row */}
                  <div className="pt-2 border-t border-[#2D2D35]/50 flex items-center justify-between">
                    <span className="text-[#9E9E9E] text-[11px]">
                      {p.category === "Boissons" ? "Format 50cl" : "Portion individuelle"}
                    </span>

                    {hasStock ? (
                      quantityInCart > 0 ? (
                        <div className="flex items-center space-x-2.5 bg-[#EB8A2F]/10 border border-[#EB8A2F]/30 px-1 rounded-full">
                          <button 
                            onClick={() => onRemoveFromCart(p.id)}
                            className="bg-transparent hover:bg-white/10 text-white w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs"
                          >
                            -
                          </button>
                          <span className="text-white font-bold text-xs px-1">
                            {quantityInCart}
                          </span>
                          <button 
                            onClick={() => onAddToCart(p.id)}
                            className="bg-[#EB8A2F] text-[#121214] w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs"
                          >
                            +
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => onAddToCart(p.id)}
                          className="bg-transparent text-[#F9A825] border border-[#F9A825]/30 px-3 py-1.5 rounded-full text-xs font-semibold hover:bg-[#F9A825] hover:text-[#121214] transition-all cursor-pointer flex items-center space-x-1"
                        >
                          <Plus size={14} />
                          <span>Ajouter au panier</span>
                        </button>
                      )
                    ) : (
                      <span className="text-gray-500 text-xs italic">
                        Non disponible
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12 bg-[#1A1A1E] rounded-xl border border-[#2D2D35]">
            <p className="text-gray-400 text-sm">Aucun produit trouvé pour votre recherche.</p>
          </div>
        )}
      </div>

      {/* Persistent floating action bar if item selected */}
      {cartTotalItems > 0 && (
        <div className="fixed bottom-16 inset-x-2 max-w-md mx-auto z-45 bg-[#EB8A2F] text-[#121214] p-3 rounded-xl flex items-center justify-between shadow-xl animate-in slide-in-from-bottom duration-300">
          <div className="flex items-center space-x-3">
            <div className="bg-[#121214] text-[#EB8A2F] w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm">
              {cartTotalItems}
            </div>
            <div>
              <p className="text-xs font-medium text-[#121214]/80">Votre commande en cours</p>
              <p className="text-sm font-bold text-white">Prêt à régaler vos papilles ?</p>
            </div>
          </div>
          <button 
            onClick={onViewCart}
            className="bg-[#121214] text-white px-4 py-2 rounded-lg font-bold text-xs tracking-wider uppercase hover:bg-black transition-all shadow-md flex items-center space-x-1"
          >
            <span>Voir panier</span>
          </button>
        </div>
      )}
    </div>
  );
}
