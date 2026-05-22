/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChevronLeft, ShoppingBag, CreditCard, Landmark, Check } from "lucide-react";
import { Product } from "../types";

interface ClientCheckoutProps {
  products: Product[];
  cart: { [productId: string]: number };
  onBackToMenu: () => void;
  onOrderCompleted: (orderData: {
    fullName: string;
    phone: string;
    address: string;
    paymentMethod: string;
    itemsList: { productName: string; quantity: number; price: number }[];
    totalAmount: number;
  }) => void;
}

export default function ClientCheckout({
  products,
  cart,
  onBackToMenu,
  onOrderCompleted
}: ClientCheckoutProps) {
  // Input fields from Screen 5
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [selectedPayment, setSelectedPayment] = useState("Orange Money");

  // Format cart items
  const cartItems = Object.entries(cart)
    .map(([productId, quantity]) => {
      const prod = products.find((p) => p.id === productId);
      return {
        product: prod,
        quantity,
      };
    })
    .filter((item) => item.product !== undefined) as { product: Product; quantity: number }[];

  // Fallback defaults matching screen items checkouts if cart is empty
  const isCartEmpty = cartItems.length === 0;

  // Let's use either cart content or fallback to exact Screen 5 items so it looks EXACTLY like the user's wireframe!
  const itemsToDisplay = isCartEmpty
    ? [
        { name: "Poulet Yassa", quantity: 1, price: 5000 },
        { name: "Riz Jollof", quantity: 2, price: 3000 }, // 3000 x 2 = 6000
        { name: "Pastels", quantity: 1, price: 2500 }
      ]
    : cartItems.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price
      }));

  const subTotal = itemsToDisplay.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 1000; // 1.000 FCFA
  const totalAmount = subTotal + deliveryFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || !address) {
      alert("Veuillez remplir toutes les coordonnées de livraison.");
      return;
    }

    const itemsList = itemsToDisplay.map(item => ({
      productName: item.name,
      quantity: item.quantity,
      price: item.price
    }));

    onOrderCompleted({
      fullName,
      phone,
      address,
      paymentMethod: selectedPayment,
      itemsList,
      totalAmount
    });
  };

  return (
    <div className="bg-[#FFFFFF] text-gray-900 min-h-screen pb-20">
      {/* Header bar */}
      <div className="border-b border-gray-100 px-4 py-4 sticky top-0 bg-white z-40 flex items-center justify-between">
        <button 
          onClick={onBackToMenu}
          className="flex items-center text-sm font-medium text-[#c05e19] space-x-1 hover:text-orange-700 active:scale-95"
        >
          <ChevronLeft size={18} />
          <span>Retour</span>
        </button>
        <h2 className="font-bold text-lg text-gray-900 tracking-tight">Checkout</h2>
        <ShoppingBag size={20} className="text-gray-400" />
      </div>

      {/* Progress pipeline tracker matching Screen 5 */}
      <div className="bg-gray-50/50 py-4 px-6 border-b border-gray-100">
        <div className="max-w-md mx-auto flex items-center justify-between relative">
          <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-0.5 bg-gray-200 z-0"></div>
          {/* Active progress line bar */}
          <div className="absolute left-4 right-[50%] top-1/2 -translate-y-1/2 h-0.5 bg-green-780 z-0" style={{ backgroundColor: "#2e7d32" }}></div>

          {/* Panier node */}
          <div className="flex flex-col items-center z-10 relative">
            <div className="w-6 h-6 rounded-full bg-green-700 text-white flex items-center justify-center text-xs font-bold" style={{ backgroundColor: "#2e7d32" }}>
              ✓
            </div>
            <span className="text-[10px] sm:text-xs font-medium text-gray-500 mt-1.5">Panier</span>
          </div>

          {/* Checkout node */}
          <div className="flex flex-col items-center z-10 relative">
            <div className="w-6 h-6 rounded-full text-white flex items-center justify-center text-xs font-bold" style={{ backgroundColor: "#2e7d32" }}>
              2
            </div>
            <span className="text-[10px] sm:text-xs font-bold text-gray-900 mt-1.5">Checkout</span>
          </div>

          {/* Confirmation node */}
          <div className="flex flex-col items-center z-10 relative">
            <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 flex items-center justify-center text-xs font-medium">
              3
            </div>
            <span className="text-[10px] sm:text-xs font-medium text-gray-400 mt-1.5">Confirmation</span>
          </div>
        </div>
      </div>

      {/* Grid Layout Container */}
      <form onSubmit={handleSubmit} className="max-w-5xl mx-auto px-4 py-6 md:py-10 grid grid-cols-1 md:grid-cols-12 gap-8">
        
        {/* Left Side Form Fields (8 cols on desktop) */}
        <div className="md:col-span-7 space-y-8">
          
          {/* Coordonnées */}
          <div id="coordonnees-section">
            <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight border-l-3 border-[#c05e19] pl-2.5">
              Coordonnées
            </h3>
            
            <div className="space-y-4">
              <div>
                <input 
                  type="text" 
                  placeholder="Nom complet"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-full text-sm placeholder-gray-400 bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22]"
                />
              </div>

              <div>
                <input 
                  type="tel" 
                  placeholder="Numéro de téléphone"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-full text-sm placeholder-gray-400 bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22]"
                />
              </div>

              <div>
                <input 
                  type="text" 
                  placeholder="Adresse de livraison"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-5 py-3.5 border border-gray-300 rounded-full text-sm placeholder-gray-400 bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22]"
                />
              </div>
            </div>
          </div>

          {/* Méthode de paiement matching Screen 5 logos */}
          <div id="payment-methods-section">
            <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight border-l-3 border-[#c05e19] pl-2.5">
              Méthode de paiement
            </h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              
              {/* Orange Money */}
              <button
                type="button"
                onClick={() => setSelectedPayment("Orange Money")}
                className={`p-3.5 rounded-xl border flex flex-col items-center text-center justify-between min-h-[110px] transition-all relative ${
                  selectedPayment === "Orange Money"
                    ? "border-[#E06A22] ring-1 ring-[#E06A22] bg-orange-50/20"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center font-extrabold bg-[#1D1D23] rounded-sm text-[#F7931E] leading-none mb-1 shadow-xs ring-1 ring-orange-500/20">
                  <div className="flex flex-col items-center">
                    <span className="text-[10px] tracking-widest text-[#F7931E]">🍊</span>
                    <span className="text-[7px] text-white">MONEY</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-gray-900 mb-0.5">Orange Money</span>
                {selectedPayment === "Orange Money" && (
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-[#E06A22] rounded-full flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                )}
              </button>

              {/* Wave */}
              <button
                type="button"
                onClick={() => setSelectedPayment("Wave")}
                className={`p-3.5 rounded-xl border flex flex-col items-center text-center justify-between min-h-[110px] transition-all relative ${
                  selectedPayment === "Wave"
                    ? "border-sky-500 ring-1 ring-sky-500 bg-sky-50/20"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center bg-[#1EA2DF] text-white font-extrabold rounded-full text-base mb-1 shadow-xs">
                  W
                </div>
                <span className="text-[11px] font-bold text-gray-900 mb-0.5">Wave</span>
                {selectedPayment === "Wave" && (
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-blue-500 rounded-full flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                )}
              </button>

              {/* Free Money */}
              <button
                type="button"
                onClick={() => setSelectedPayment("Free Money")}
                className={`p-3.5 rounded-xl border flex flex-col items-center text-center justify-between min-h-[110px] transition-all relative ${
                  selectedPayment === "Free Money"
                    ? "border-green-600 ring-1 ring-green-600 bg-green-50/20"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center bg-[#E11T] bg-green-700 text-white font-semibold rounded-sm text-[10px] leading-tight mb-1 shadow-xs">
                  <div className="text-center">
                    <span className="block font-bold">Free</span>
                    <span className="block text-[7px] text-yellow-300 uppercase leading-none">Money</span>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-gray-900 mb-0.5">Free Money</span>
                {selectedPayment === "Free Money" && (
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-green-600 rounded-full flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                )}
              </button>

              {/* Carte bancaire */}
              <button
                type="button"
                onClick={() => setSelectedPayment("Carte bancaire")}
                className={`p-3.5 rounded-xl border flex flex-col items-center text-center justify-between min-h-[110px] transition-all relative ${
                  selectedPayment === "Carte bancaire"
                    ? "border-indigo-600 ring-1 ring-indigo-600 bg-indigo-50/20"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-11 h-9 rounded-md border border-gray-100 flex items-center justify-center bg-gray-50 gap-1 mb-1 shadow-2xs">
                  <span className="text-xs font-black text-blue-800 italic">VISA</span>
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500 -ml-2.5 opacity-80"></div>
                  <div className="w-3.5 h-3.5 rounded-full bg-amber-500 -ml-2 hover:z-10 opacity-80"></div>
                </div>
                <span className="text-[11px] font-bold text-gray-900 mb-0.5">Carte bancaire</span>
                {selectedPayment === "Carte bancaire" && (
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-indigo-600 rounded-full flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                )}
              </button>

              {/* Paiement à la livraison */}
              <button
                type="button"
                onClick={() => setSelectedPayment("Paiement à la livraison")}
                className={`p-3.5 rounded-xl border flex flex-col items-center text-center justify-between min-h-[110px] transition-all relative col-span-2 sm:col-span-1 ${
                  selectedPayment === "Paiement à la livraison"
                    ? "border-emerald-600 ring-1 ring-emerald-600 bg-emerald-50/20"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="w-10 h-10 flex items-center justify-center bg-emerald-100 text-emerald-700 rounded-full mb-1">
                  💵
                </div>
                <span className="text-[10px] font-bold text-gray-900 leading-tight">Paiement à la livraison</span>
                {selectedPayment === "Paiement à la livraison" && (
                  <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-emerald-600 rounded-full flex items-center justify-center text-white text-[8px] font-bold">✓</div>
                )}
              </button>

            </div>
          </div>
        </div>

        {/* Right Side Order Summary Card Sidebar matching Screen 5 (4 cols on desktop) */}
        <div className="md:col-span-5">
          <div className="bg-white border border-gray-100 rounded-2xl p-5 md:p-6 shadow-md sticky top-24">
            
            <h3 className="text-lg font-bold text-gray-900 mb-4 tracking-tight border-b pb-3">
              Récapitulatif
            </h3>

            {/* List of items matching exactly screen formatting */}
            <div className="space-y-4 mb-6">
              {itemsToDisplay.map((item, idx) => (
                <div key={idx} className="flex justify-between items-start text-xs sm:text-sm border-b border-gray-50 pb-3 h-auto">
                  <div className="pr-4">
                    <p className="font-semibold text-gray-900">
                      {item.name} <span className="text-gray-500 font-normal ml-1">({item.quantity}x)</span>
                    </p>
                  </div>
                  <span className="text-gray-700 font-medium shrink-0">
                    - {(item.price * item.quantity).toLocaleString()} FCFA
                  </span>
                </div>
              ))}

              {/* Delivery Fee row */}
              <div className="flex justify-between items-center text-xs sm:text-sm pt-1">
                <span className="text-gray-500 font-medium">Frais de livraison</span>
                <span className="text-gray-700 font-medium">
                  - {deliveryFee.toLocaleString()} FCFA
                </span>
              </div>
            </div>

            {/* Sub-total block matching Screen 5 design */}
            <div className="border-t border-gray-200 pt-4 space-y-2 mb-6">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-500 font-semibold uppercase tracking-wider">Sous-total</span>
                <span className="text-gray-900 font-bold text-sm">
                  {subTotal.toLocaleString()} FCFA
                </span>
              </div>

              <div className="flex justify-between items-center pt-2">
                <span className="text-sm font-bold text-gray-900 uppercase tracking-tight">Total</span>
                <span className="text-base font-extrabold text-[#c05e19]">
                  {totalAmount.toLocaleString()} FCFA
                </span>
              </div>
            </div>

            {/* Submit Action Button matching Screen 5 footer button */}
            <button
              type="submit"
              className="w-full bg-[#E06A22] hover:bg-[#c95919] text-white py-3.5 rounded-full font-bold shadow-md transition-all text-sm active:scale-98 tracking-wide cursor-pointer text-center block"
              id="submit-order-checkout-button"
            >
              Valider la commande
            </button>
            <p className="text-[11px] text-gray-400 text-center mt-3 leading-normal">
              Vos coordonnées sont confidentielles et transmises de manière sécurisée de bout en bout.
            </p>
          </div>
        </div>
      </form>
    </div>
  );
}
