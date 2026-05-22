/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Check, Clock, MessageSquare, ChevronLeft, Navigation, MapPin } from "lucide-react";

interface ClientTrackingProps {
  orderId: string;
  customerName: string;
  totalAmount: number;
  onNavigateToSupportChat: () => void;
  onBackToMenu: () => void;
}

export default function ClientTracking({
  orderId,
  customerName,
  totalAmount,
  onNavigateToSupportChat,
  onBackToMenu
}: ClientTrackingProps) {
  // Let's model a mock delivery step index (0 = Received, 1 = Preparing, 2 = Out for delivery, 3 = Delivered)
  const [currentStep, setCurrentStep] = useState(2); // Start at "En livraison" matching Screen 8
  const [riderProgress, setRiderProgress] = useState(15); // Rider coordinate percentage movement relative to route

  // Animate the rider movement along the route on the simple vector map!
  useEffect(() => {
    const timer = setInterval(() => {
      setRiderProgress((prev) => {
        if (prev >= 80) return 15; // Loop back
        return prev + 1;
      });
    }, 400);
    return () => clearInterval(timer);
  }, []);

  const steps = [
    { label: "Commande reçue", desc: "Votre commande est transmise aux cuisines" },
    { label: "En préparation", desc: "Nos cuisiniers s'affairent sur vos plats" },
    { label: "En livraison", desc: "Livreur en route vers votre destination" },
    { label: "Livrée", desc: "Bon appétit et ralez-vous !" }
  ];

  return (
    <div className="bg-[#FFFFFF] text-gray-900 min-h-screen pb-16 flex flex-col">
      {/* Upper header */}
      <div className="border-b border-gray-100 bg-white sticky top-0 z-40 px-4 py-3.5 flex items-center justify-between">
        <button 
          onClick={onBackToMenu}
          className="flex items-center text-sm font-medium text-gray-600 hover:text-orange-600 space-x-1"
        >
          <ChevronLeft size={18} />
          <span>Accueil</span>
        </button>
        <h2 className="font-bold text-base text-gray-900">Suivi de commande ({orderId})</h2>
        <div className="w-5"></div>
      </div>

      <div className="flex-1 max-w-sm mx-auto w-full px-4 py-6 flex flex-col justify-between">
        
        {/* Core Tracker Message Block */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
            <Check size={32} className="stroke-[3]" />
          </div>
          <h1 className="text-xl font-extrabold tracking-tight text-gray-900 mb-1 leading-tight">
            Votre commande a été confirmée avec succès.
          </h1>
          <p className="text-xs text-gray-500 font-medium">Merci pour votre confiance, {customerName} !</p>
        </div>

        {/* Estimated Time Indicator Frame matching Screen 8 orange banner */}
        <div className="bg-[#FAF2E8] border border-[#f3e1cb] rounded-xl p-3.5 flex items-center space-x-3 mb-6">
          <Clock size={18} className="text-[#c05e19]" />
          <div>
            <span className="text-xs font-bold text-gray-800">Temps estimé: </span>
            <span className="text-xs font-extrabold text-[#c05e19]">15-25 minutes</span>
          </div>
        </div>

        {/* Timeline step list container matching Screen 8 */}
        <div className="bg-white border border-gray-100 rounded-xl p-4 shadow-sm space-y-6 mb-6">
          
          {/* Step 1: reçu */}
          <div className="flex items-start space-x-3.5 relative">
            <div className="absolute left-3.5 top-7 bottom-0 w-0.5 bg-green-600 -translate-x-1/2"></div>
            <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-extrabold z-10 shrink-0">
              ✓
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">Commande reçue</p>
              <p className="text-[11px] text-gray-500">Payé via Orange Money</p>
            </div>
          </div>

          {/* Step 2: preparation */}
          <div className="flex items-start space-x-3.5 relative">
            <div className="absolute left-3.5 top-7 bottom-0 w-0.5 bg-green-600 -translate-x-1/2"></div>
            <div className="w-7 h-7 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-extrabold z-10 shrink-0">
              ✓
            </div>
            <div>
              <p className="text-sm font-bold text-gray-900">En préparation</p>
              <p className="text-[11px] text-gray-500">Cuisson & emballage éco-responsable</p>
            </div>
          </div>

          {/* Step 3: en livraison and Interactive Map container inside Screen 8 format */}
          <div className="flex items-start space-x-3.5 relative">
            <div className="absolute left-3.5 top-7 bottom-0 w-0.5 bg-gray-200 -translate-x-1/2"></div>
            
            {/* Delivery bike custom icon indicator green */}
            <div className="w-7 h-7 rounded-full bg-green-100 border border-green-600 text-green-700 flex items-center justify-center text-xs font-extrabold z-10 shrink-0 shadow-xs">
              🏍️
            </div>
            
            <div className="w-full">
              <p className="text-sm font-bold text-gray-900">En livraison</p>
              <p className="text-[11px] text-[#c05e19] font-bold">Livreur en route</p>

              {/* Map embed container on step list directly matching Screen 8 */}
              <div className="mt-3 rounded-xl border border-gray-250 bg-gray-50 overflow-hidden relative h-[140px] shadow-2xs">
                
                {/* SVG vector roadmap background matching Screen 8 stylings */}
                <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                  {/* Subtle map blocks */}
                  <rect x="10" y="10" width="70" height="50" fill="#E8F5E9" rx="4" />
                  <rect x="90" y="10" width="120" height="40" fill="#E8F5E9" rx="4" />
                  <rect x="230" y="10" width="130" height="60" fill="#E8F5E9" rx="4" />
                  <rect x="10" y="80" width="150" height="50" fill="#E8F5E9" rx="4" />
                  <rect x="180" y="85" width="180" height="45" fill="#E8F5E9" rx="4" />
                  
                  {/* Paths/Road lines */}
                  <line x1="0" y1="70" x2="380" y2="70" stroke="#FFFFFF" strokeWidth="18" />
                  <line x1="0" y1="70" x2="380" y2="70" stroke="#FFF59D" strokeWidth="4" strokeDasharray="6 4" />
                  
                  <line x1="80" y1="0" x2="80" y2="150" stroke="#FFFFFF" strokeWidth="16" />
                  <line x1="220" y1="0" x2="220" y2="150" stroke="#FFFFFF" strokeWidth="16" />

                  {/* Route line track: From kitchen to customer home */}
                  <path d="M 40,70 L 320,70" stroke="#4CAF50" strokeWidth="4" strokeLinecap="round" />
                </svg>

                {/* Home Customer Pin fixed marker point */}
                <div 
                  className="absolute z-10 text-rose-600 transition-all"
                  style={{ left: "320px", top: "54px" }}
                >
                  <MapPin size={22} fill="currentColor" className="text-red-600" />
                  <span className="absolute -top-6 -left-3 bg-red-600 text-white text-[8px] font-bold px-1 py-0.2 rounded-sm shadow-sm whitespace-nowrap">Dakar</span>
                </div>

                {/* Rider Motorcycle Moving Animation Marker */}
                <div 
                  className="absolute z-20 transition-all duration-300"
                  style={{ left: `${riderProgress * 3.4}px`, top: "54px" }}
                >
                  <div className="w-8 h-8 rounded-full bg-[#E06A22] border-2 border-white flex items-center justify-center text-white text-xs shadow-md">
                    🏍️
                  </div>
                </div>

                {/* Subtext mapping */}
                <span className="absolute bottom-2 left-2 bg-white/70 backdrop-blur-2xs text-[9px] font-bold text-gray-700 px-1.5 py-0.5 rounded-sm">
                  Livreur en route
                </span>
              </div>
            </div>
          </div>

          {/* Step 4: livrée */}
          <div className="flex items-start space-x-3.5 relative pb-1">
            <div className="w-7 h-7 rounded-full bg-gray-250 text-gray-500 flex items-center justify-center text-xs font-bold z-10 shrink-0">
              4
            </div>
            <div>
              <p className="text-sm font-bold text-gray-400">Livrée</p>
              <p className="text-[11px] text-gray-400">Arrivée prévue dans quelques minutes</p>
            </div>
          </div>

        </div>

        {/* Footer Support Button matching Screen 8 perfectly */}
        <button
          onClick={onNavigateToSupportChat}
          className="w-full bg-[#608B62] hover:bg-[#4d704f] text-white py-3.5 rounded-full font-bold shadow-md transition-all text-sm flex items-center justify-center space-x-2 cursor-pointer mt-4"
          id="contact-support-tracking-btn"
        >
          <MessageSquare size={16} />
          <span>Contacter le support</span>
        </button>

      </div>
    </div>
  );
}
