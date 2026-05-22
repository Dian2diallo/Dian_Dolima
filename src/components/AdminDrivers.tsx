/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Navigation, Settings, MapPin, Phone, Mail, Award, CheckCircle, 
  Minus, Plus, Star, Fuel, RefreshCw, X, Eye, ShieldAlert, Sliders
} from "lucide-react";
import { Driver } from "../types";

interface AdminDriversProps {
  drivers: Driver[];
  onToggleStatus: (id: string, nextStatus: any) => void;
}

export default function AdminDrivers({ drivers, onToggleStatus }: AdminDriversProps) {
  const [selectedDriver, setSelectedDriver] = useState<Driver | null>(null);
  const [zoomLevel, setZoomLevel] = useState(12);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [assignedDriverId, setAssignedDriverId] = useState("");
  const [assignedOrderId, setAssignedOrderId] = useState("#7801");

  // Mock locations trigger to notify user
  const handleAssignSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const dr = drivers.find(d => d.id === assignedDriverId);
    alert(`La commande ${assignedOrderId} a bien été assignée avec succès au livreur ${dr ? dr.name : "sélectionné"}.`);
    setShowAssignModal(false);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 max-w-6xl mx-auto space-y-6">
      
      {/* Header bar matching Screen 4 and 7 */}
      <div className="flex items-center justify-between border-b pb-4 border-gray-250">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Suivi des Livreurs</h2>
          <p className="text-xs text-gray-500 mt-1">Positions géo-localisées en temps réel et affectations</p>
        </div>

        <div className="flex items-center space-x-2">
          {/* Avatar simulation client admin */}
          <div className="w-10 h-10 rounded-full border border-gray-250 bg-white overflow-hidden flex items-center justify-center p-0.5">
            <img 
              className="w-full h-full rounded-full object-cover" 
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80" 
              alt="Admin"
              referrerPolicy="no-referrer"
            />
          </div>
          <button className="p-2 border border-blue-50 bg-white text-gray-700 rounded-lg hover:text-[#E06A22]">
            <Settings size={18} />
          </button>
        </div>
      </div>

      {/* Screen 4 Grid Map + Right Sidebar layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
        
        {/* Map view on the left: 8 columns */}
        <div className="lg:col-span-8 h-[400px] lg:h-full bg-[#E3F2FD] border border-gray-200 rounded-2xl relative shadow-md overflow-hidden flex flex-col justify-between">
          
          {/* SVG Simulated interactive vector map matching Dakar / African street layouts in Screen 4 */}
          <div className="absolute inset-0 z-0 bg-[#F4F3F0]">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
              {/* Green parks */}
              <rect x="50" y="40" width="120" height="90" fill="#E8F5E9" rx="12" />
              <rect x="340" y="80" width="160" height="130" fill="#E8F5E9" rx="16" />
              <rect x="120" y="290" width="220" height="140" fill="#E8F5E9" rx="16" />
              <rect x="450" y="380" width="190" height="150" fill="#E8F5E9" rx="16" />

              {/* Water coast for Dakar feel */}
              <path d="M 0,380 Q 110,480 0,600 L 0,600 Z" fill="#BBDEFB" opacity="0.6" />
              <path d="M 600,0 Q 480,120 600,280 z" fill="#BBDEFB" opacity="0.6" />

              {/* Grid Roads */}
              <line x1="0" y1="120" x2="800" y2="120" stroke="#FFFFFF" strokeWidth="22" />
              <line x1="0" y1="120" x2="800" y2="120" stroke="#FFF59D" strokeWidth="4" strokeDasharray="8 4" />

              <line x1="0" y1="360" x2="800" y2="360" stroke="#FFFFFF" strokeWidth="24" />
              <line x1="0" y1="360" x2="800" y2="360" stroke="#FFF59D" strokeWidth="4" strokeDasharray="8 4" />

              <line x1="180" y1="0" x2="180" y2="600" stroke="#FFFFFF" strokeWidth="20" />
              <line x1="420" y1="0" x2="420" y2="600" stroke="#FFFFFF" strokeWidth="20" />

              <path d="M 120,0 Q 280,180 500,600" stroke="#FFFFFF" strokeWidth="18" fill="none" />
              
              {/* Highlight Active Delivery route line */}
              <path d="M 180,120 Q 320,290 420,360" stroke="#4CAF50" strokeWidth="5" fill="none" strokeDasharray="5" />
            </svg>

            {/* Render all drivers pins dynamically based on their X, Y percentage positions */}
            {drivers.map((d) => {
              const isSelected = selectedDriver?.id === d.id;
              const hasStatusColor = d.status === "En livraison" ? "bg-[#E06A22]" : d.status === "Disponible" ? "bg-green-600" : "bg-gray-500";
              
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedDriver(d)}
                  className={`absolute p-1 py-0.5 rounded-lg flex items-center space-x-1.5 transition-all shadow-md z-10 ${hasStatusColor} text-white hover:scale-115 active:scale-95`}
                  style={{ left: `${d.x}%`, top: `${d.y}%` }}
                >
                  <span className="text-xs">
                    {d.vehicle === "moto" ? "🏍️" : "🚚"}
                  </span>
                  <span className="text-[9px] font-bold uppercase tracking-wider max-w-[50px] truncate">{d.name.split(" ")[0]}</span>
                </button>
              );
            })}
          </div>

          {/* Map Controls overlaid on visual map */}
          <div className="absolute top-4 right-4 z-20 flex flex-col space-y-1.5 bg-white border border-gray-200 p-1.5 rounded-lg shadow-sm">
            <button 
              onClick={() => setZoomLevel(prev => Math.min(prev + 1, 18))}
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 flex items-center justify-center font-bold text-gray-800"
            >
              <Plus size={16} />
            </button>
            <button 
              onClick={() => setZoomLevel(prev => Math.max(prev - 1, 8))}
              className="w-8 h-8 rounded bg-gray-50 hover:bg-gray-100 flex items-center justify-center font-bold text-gray-800"
            >
              <Minus size={16} />
            </button>
          </div>

          <div className="absolute top-4 left-4 z-20 bg-black/80 backdrop-blur-xs text-white px-3 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-widest shadow-xs">
            Live Gps Tracker • Zoom {zoomLevel}x
          </div>

          {/* Screen 4 Bottom Assignment trigger row */}
          <div className="z-10 p-4 bg-transparent mt-auto relative">
            <button 
              onClick={() => setShowAssignModal(true)}
              className="w-full bg-[#E06A22] hover:bg-orange-600 text-white font-bold py-3 px-5 rounded-xl text-center text-xs tracking-wider uppercase shadow-lg inline-flex items-center justify-center space-x-2 active:scale-98"
            >
              <span>Assigner un livreur</span>
              <span>➔</span>
            </button>
          </div>

        </div>

        {/* Live Sidebar Right Panel: 4 columns matching Screen 4 "Livreurs Actifs" card */}
        <div className="lg:col-span-4 h-[450px] lg:h-full bg-white border border-gray-100 rounded-2xl p-4 shadow-md flex flex-col justify-between overflow-y-auto">
          
          <div>
            <div className="flex items-center justify-between border-b pb-3.5 mb-3">
              <h3 className="font-bold text-gray-900 text-sm uppercase tracking-wide">Livreurs Actifs</h3>
              <span className="bg-orange-100 text-[#E06A22] text-[10px] font-bold px-2 py-0.5 rounded">
                {drivers.filter(d => d.status !== "Hors ligne").length} En service
              </span>
            </div>

            {/* List of active riders scrolling */}
            <div className="space-y-3.5 max-h-[360px] overflow-y-auto pr-1">
              {drivers.map((d) => {
                const getStatusPill = (status: string) => {
                  switch (status) {
                    case "En livraison":
                      return "bg-orange-100 text-orange-600";
                    case "Disponible":
                      return "bg-green-100 text-green-600";
                    default:
                      return "bg-gray-100 text-gray-500";
                  }
                };

                return (
                  <div 
                    key={d.id}
                    onClick={() => setSelectedDriver(d)}
                    className={`flex items-center justify-between p-2.5 rounded-xl border border-gray-50 cursor-pointer transition-all hover:bg-slate-50/50 ${
                      selectedDriver?.id === d.id ? "bg-blue-50/40 border-blue-200" : ""
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <img 
                        src={d.imageUrl} 
                        alt={d.name} 
                        className="w-10 h-10 rounded-full object-cover shadow-2xs border border-gray-100" 
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <p className="font-bold text-gray-900 text-xs">{d.name}</p>
                        <div className="flex items-center space-x-1.5 mt-0.5">
                          <span className="text-[10px] font-semibold">{d.vehicle === "moto" ? "🏍️ Moto" : "🚚 Fourgon"}</span>
                          <span className="text-gray-300">•</span>
                          <span className={`text-[8.5px] font-bold px-1.5 py-0.2 rounded-sm ${getStatusPill(d.status)}`}>
                            {d.status}
                          </span>
                        </div>
                      </div>
                    </div>

                    <button className="text-blue-600 text-xs font-semibold select-none flex items-center space-x-0.5">
                      <Eye size={13} />
                      <span>Fiche</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick stats box and totals below */}
          <div className="mt-4 pt-4 border-t border-gray-100 grid grid-cols-2 gap-2">
            <div className="bg-orange-50/50 rounded-xl p-3 border border-orange-100 text-center">
              <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider block">Livreurs actifs</span>
              <span className="text-xl font-extrabold text-[#E06A22] block mt-1">12</span>
            </div>
            <div className="bg-amber-50/50 rounded-xl p-3 border border-amber-100 text-center">
              <span className="text-[9px] font-bold text-gray-500 uppercase tracking-wider block">Attentes</span>
              <span className="text-xl font-extrabold text-[#E06A22] block mt-1">5</span>
            </div>
          </div>

        </div>
      </div>

      {/* Screen 7 OMAR BENALI/SELECTED PROFILE DETAIL VIEW OVERLAY DRAWER */}
      {selectedDriver && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-3xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md p-6 shadow-2xl border border-gray-100 relative max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200">
            
            <button 
              onClick={() => setSelectedDriver(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 bg-gray-50 rounded-full"
            >
              <X size={18} />
            </button>

            {/* Screen 7 Profile Layout structure */}
            <div className="text-center space-y-4 pb-4 border-b">
              {/* Photo */}
              <div className="relative w-20 h-20 rounded-full mx-auto shadow-md border-2 border-[#E06A22] p-0.5 bg-white">
                <img 
                  src={selectedDriver.imageUrl} 
                  alt={selectedDriver.name} 
                  className="w-full h-full rounded-full object-cover" 
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-0 right-0 w-5.5 h-5.5 bg-green-500 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white select-none">✓</span>
              </div>

              <div>
                <h3 className="font-extrabold text-gray-900 text-base leading-tight">{selectedDriver.name}</h3>
                <p className="text-xs text-[#E06A22] font-semibold mt-1 uppercase tracking-wide">Livreur Certifié Dian_Dolima</p>
              </div>

              {/* Stats Columns from Screen 7 */}
              <div className="grid grid-cols-2 gap-4 max-w-xs mx-auto pt-2">
                <div className="bg-gray-50 rounded-xl p-3 text-center border">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Total Deliveries</span>
                  <span className="text-base font-extrabold text-gray-800 block mt-1">🚛 {selectedDriver.totalDeliveries.toLocaleString()}</span>
                </div>
                <div className="bg-gray-50 rounded-xl p-3 text-center border">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Average Rating</span>
                  <span className="text-base font-extrabold text-gray-800 block mt-1">⭐ {selectedDriver.rating} / 5</span>
                </div>
              </div>
            </div>

            {/* Contact details */}
            <div className="py-4 space-y-2.5 text-xs text-gray-650 border-b">
              <div className="flex items-center space-x-2">
                <Phone size={14} className="text-gray-400" />
                <span className="font-semibold text-gray-800">{selectedDriver.phone}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail size={14} className="text-gray-400" />
                <span className="font-semibold text-gray-800 hover:underline">{selectedDriver.email}</span>
              </div>
            </div>

            {/* Active / Suspended toggle matching Screen 7 */}
            <div className="py-4 space-y-3 border-b">
              <label className="text-[10px] font-bold text-gray-400 uppercase block tracking-wider">Statut professionnel</label>
              
              <div className="grid grid-cols-2 gap-2 bg-gray-100 p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => onToggleStatus(selectedDriver.id, "Disponible")}
                  className={`py-2 rounded-lg text-xs font-bold text-center transition-all ${
                    selectedDriver.status !== "Hors ligne" 
                      ? "bg-blue-600 text-white shadow-sm" 
                      : "text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  Actif
                </button>
                <button
                  type="button"
                  onClick={() => onToggleStatus(selectedDriver.id, "Hors ligne")}
                  className={`py-2 rounded-lg text-xs font-bold text-center transition-all ${
                    selectedDriver.status === "Hors ligne" 
                      ? "bg-rose-600 text-white shadow-sm" 
                      : "text-gray-500 hover:bg-gray-200"
                  }`}
                >
                  Suspendu
                </button>
              </div>

              {/* View route history button */}
              <button 
                onClick={() => alert(`L'itinéraire de livraison active pour ${selectedDriver.name} s'affiche sur la carte GPS principale.`)}
                className="w-full py-2.5 bg-gray-50 hover:bg-gray-100 border text-blue-600 font-bold rounded-xl text-center text-xs tracking-wide active:scale-99 transition-all cursor-pointer"
              >
                View Route History
              </button>
            </div>

            {/* Courses récentes list matching Screen 7 bottom listing */}
            <div className="pt-4 space-y-3">
              <h4 className="text-[11px] font-bold text-gray-950 uppercase tracking-widest block">Courses récentes</h4>
              
              <div className="space-y-2 text-xs">
                {/* Delivery 1 */}
                <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">📦</span>
                    <div>
                      <p className="font-bold text-gray-900">Order #7890 - Delivered</p>
                      <p className="text-[10px] text-gray-500">il y a 25 min • 10:45 AM</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-emerald-600">8 250 FCFA</span>
                </div>

                {/* Delivery 2 */}
                <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">📦</span>
                    <div>
                      <p className="font-bold text-gray-900">Order #7889 - Delivered</p>
                      <p className="text-[10px] text-gray-500">il y a 1h • 09:30 AM</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-emerald-600">11 800 FCFA</span>
                </div>

                {/* Delivery 3 */}
                <div className="bg-gray-50 p-3 rounded-lg flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">📦</span>
                    <div>
                      <p className="font-bold text-gray-900">Order #7888 - Delivered</p>
                      <p className="text-[10px] text-gray-500">hier  • 04:15 PM</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-emerald-600">6 450 FCFA</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ASSIGN DRIVER MANUAL POPUP */}
      {showAssignModal && (
        <div className="fixed inset-0 bg-black/45 backdrop-blur-3xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl relative border animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowAssignModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 bg-gray-50 rounded-full p-1"
            >
              <X size={18} />
            </button>

            <h3 className="font-bold text-gray-900 text-base mb-1">Affecter une course</h3>
            <p className="text-[10px] text-gray-400 uppercase mb-4 tracking-wider">Désigner un livreur actif pour une livraison</p>

            <form onSubmit={handleAssignSubmit} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Sélectionner la commande</label>
                <select
                  value={assignedOrderId}
                  onChange={(e) => setAssignedOrderId(e.target.value)}
                  className="w-full px-2 py-2 border rounded-lg text-xs bg-white focus:outline-none"
                >
                  <option value="#7801">#7801 - Amina Diallo (25 000 FCFA)</option>
                  <option value="#7802">#7802 - Kwame Mensah (18 500 FCFA)</option>
                  <option value="#7803">#7803 - Fatou Diop (32 000 FCFA)</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Sélectionner le coursier</label>
                <select
                  value={assignedDriverId}
                  onChange={(e) => setAssignedDriverId(e.target.value)}
                  className="w-full px-2 py-2 border rounded-lg text-xs bg-white focus:outline-none"
                  required
                >
                  <option value="">-- Choisir un coursier disponible --</option>
                  {drivers.filter(d => d.status === "Disponible").map(d => (
                    <option key={d.id} value={d.id}>{d.name} ({d.vehicle === "moto" ? "Moto" : "Fourgon"})</option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={!assignedDriverId}
                className="w-full bg-[#E06A22] disabled:bg-gray-300 disabled:cursor-not-allowed hover:bg-orange-600 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors shadow-md uppercase tracking-wider"
              >
                Confirmer l'affectation
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
