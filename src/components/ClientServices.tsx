import React, { useState } from "react";
import { Truck, Utensils, Sparkles, Clock, Calendar, CheckCircle, Menu as MenuIcon, X } from "lucide-react";

interface ClientServicesProps {
  onNavigateToHome: () => void;
  onNavigateToMenu: () => void;
  onNavigateToAbout: () => void;
  onNavigateToServices: () => void;
  onNavigateToContact: () => void;
  onAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export default function ClientServices({
  onNavigateToHome,
  onNavigateToMenu,
  onNavigateToAbout,
  onNavigateToServices,
  onNavigateToContact,
  onAdminLogin,
  isAdminAuthenticated,
}: ClientServicesProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>("livraison");

  return (
    <div id="services-page-root" className="bg-[#FAFAFA] min-h-screen flex flex-col justify-between">
      {/* Dynamic Header with Premium Navigation */}
      <nav id="services-nav" className="bg-white border-b border-gray-100 sticky top-0 z-40 px-4 py-3 shadow-xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={onNavigateToHome}>
            <div className="w-9 h-9 rounded-full bg-[#E06A22] flex items-center justify-center text-white font-black text-sm shadow-sm transition-transform hover:scale-105">
              DD
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg text-gray-900 tracking-tight leading-none">Dian_Dolima</span>
              <span className="text-[10px] text-gray-400 font-medium tracking-wider uppercase mt-0.5">Street Food Africaine</span>
            </div>
          </div>
          
          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={onNavigateToHome}
              className="text-sm font-medium text-gray-650 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              Accueil
            </button>
            <button 
              onClick={onNavigateToMenu}
              className="text-sm font-medium text-gray-650 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              La Carte (Menu)
            </button>
            <button 
              onClick={onNavigateToAbout}
              className="text-sm font-medium text-gray-650 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              À Propos
            </button>
            <button 
              onClick={onNavigateToServices}
              className="text-sm font-semibold text-gray-900 hover:text-[#E06A22] transition-colors cursor-pointer border-b-2 border-[#E06A22] pb-1"
            >
              Nos Services
            </button>
            <button 
              onClick={onNavigateToContact}
              className="text-sm font-medium text-gray-650 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>
          
          <div className="flex items-center space-x-2">
            <button 
              onClick={onNavigateToMenu}
              className="hidden sm:inline-block bg-[#E06A22] text-white text-xs font-bold px-5 py-2.5 rounded-full hover:bg-[#c95919] transition-all shadow-xs active:scale-95 cursor-pointer"
            >
              Commander maintenant
            </button>
            
            {/* Mobile Hamburger Toggle */}
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-gray-600 hover:text-gray-900 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMobileMenuOpen && (
          <div className="relative md:hidden mt-3 bg-white border-t border-gray-100 py-4 px-2 space-y-2.5 animate-in slide-in-from-top duration-200">
            <button 
              onClick={onNavigateToHome}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>Accueil</span>
            </button>
            <button 
              onClick={onNavigateToMenu}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>La Carte (Menu)</span>
            </button>
            <button 
              onClick={onNavigateToAbout}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>À Propos</span>
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToServices();
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-semibold text-gray-900 bg-gray-50 flex items-center space-x-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E06A22]"></span>
              <span>Nos Services</span>
            </button>
            <button 
              onClick={onNavigateToContact}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>Contact</span>
            </button>
            
            <div className="pt-2 px-4 sm:hidden">
              <button 
                onClick={onNavigateToMenu}
                className="w-full bg-[#E06A22] text-white text-center py-2.5 rounded-full text-xs font-bold shadow-sm"
              >
                Commander maintenant
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Header specific to Services Page */}
      <div id="services-hero" className="relative bg-slate-900 h-64 md:h-80 overflow-hidden flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=80" 
          alt="Nos Services Dian_Dolima" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
          referrerPolicy="no-referrer"
        />
        <div className="relative text-center text-white px-4 space-y-3 z-10">
          <span className="bg-[#E06A22] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            PRESTATIONS SUR MESURE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight font-sans">Nos Services Exclusifs</h2>
          <p className="text-gray-300 text-xs md:text-sm max-w-lg mx-auto">
            De la livraison ultra-rapide à domicile aux buffets majestueux de mariages ou événements d'entreprises.
          </p>
        </div>
      </div>

      {/* Services Tabs and Dynamic Details Section */}
      <div id="services-container" className="max-w-5xl mx-auto px-4 py-12 space-y-12">
        <div className="flex flex-wrap justify-center gap-3">
          <button
            onClick={() => setSelectedService("livraison")}
            className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
              selectedService === "livraison"
                ? "bg-[#E06A22] text-white shadow-md scale-102"
                : "bg-white border border-gray-150 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Truck size={16} />
            <span>Livraison à Domicile</span>
          </button>
          
          <button
            onClick={() => setSelectedService("buffet")}
            className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
              selectedService === "buffet"
                ? "bg-[#E06A22] text-white shadow-md scale-102"
                : "bg-white border border-gray-150 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Utensils size={16} />
            <span>Traiteur & Buffets</span>
          </button>

          <button
            onClick={() => setSelectedService("b2b")}
            className={`px-5 py-3 rounded-2xl text-xs font-bold transition-all flex items-center space-x-2 cursor-pointer ${
              selectedService === "b2b"
                ? "bg-[#E06A22] text-white shadow-md scale-102"
                : "bg-white border border-gray-150 text-gray-700 hover:bg-gray-50"
            }`}
          >
            <Sparkles size={16} />
            <span>Entreprises & Groupes</span>
          </button>
        </div>

        {/* Dynamic Display based on selected tab */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-10 shadow-sm transition-all duration-300">
          {selectedService === "livraison" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-300">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-1 bg-orange-50 text-[#E06A22] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  <Clock size={12} />
                  <span>Chaud & Croustillant</span>
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold text-[#111] tracking-tight">
                  Livraison Express en Moins de 30 Minutes
                </h3>
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                  Grâce à notre hub logistique centralisé et nos livreurs connectés par GPS en temps réel, nous garantissons une livraison optimale dans tout Dakar (Plateau, Fann, Mermoz, Almadies, Liberté...).
                </p>
                <ul className="space-y-2.5 pt-2">
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Boîtes thermiques hermétiques pour garder les pastels brûlants.</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Suivi SMS interactif avec carte géolocalisée (Écran 8).</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Paiement flexible : Orange Money, Wave ou Cash à la livraison.</span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-md h-64 md:h-80">
                <img 
                  src="https://images.unsplash.com/photo-1526367790999-015078648c7e?auto=format&fit=crop&w=800&q=80" 
                  alt="Service de livraison express à vélo ou moto" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}

          {selectedService === "buffet" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-300">
              <div className="relative rounded-xl overflow-hidden shadow-md h-64 md:h-80 order-2 md:order-1">
                <img 
                  src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=800&q=80" 
                  alt="Buffet traiteur festif" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="space-y-4 order-1 md:order-2">
                <div className="inline-flex items-center space-x-1 bg-orange-50 text-[#E06A22] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  <Calendar size={12} />
                  <span>Traiteur Événementiel</span>
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold text-[#111] tracking-tight">
                  Buffets et Boîtes Amuse-Gueules de Prestige
                </h3>
                <p className="text-xs md:text-sm text-gray-500 leading-relaxed">
                  Transformez vos célébrations (Baptêmes, Anniversaires, Fêtes, Réunions de Famille) avec un bar à street-food africaine haut de gamme. Vos convives adoreront composer leurs coupelles !
                </p>
                <ul className="space-y-2.5 pt-2">
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Présentation élégante en paniers tressés traditionnels du Sénégal.</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Carafes stylisées de jus artisanaux glacés (Bissap, Bouye, Corossol).</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Maîtres d’hôtel et serveurs professionnels en option.</span>
                  </li>
                </ul>
                <button
                  onClick={onNavigateToContact}
                  className="bg-[#E06A22] hover:bg-[#c95919] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all"
                >
                  Demander un devis buffet
                </button>
              </div>
            </div>
          )}

          {selectedService === "b2b" && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center animate-in fade-in duration-300">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-1 bg-orange-50 text-[#E06A22] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md">
                  <Sparkles size={12} />
                  <span>Lunch boxes entreprises</span>
                </div>
                <h3 className="text-xl md:text-2xl font-extrabold text-[#111] tracking-tight">
                  Repas de Bureau & Cocktails d'Inauguration
                </h3>
                <p className="text-xs md:text-sm text-gray-550 leading-relaxed">
                  Offrez à vos collaborateurs des pauses déjeuners dépaysantes et de délicieuses lunchboxes individuelles. Simplifiez vos séminaires à Dakar grâce à nos abonnements hebdomadaires de bureau.
                </p>
                <ul className="space-y-2.5 pt-2">
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Facturation mensuelle claire et simplifiée pour votre comptabilité.</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Box individuelles isolées avec couverts écologiques en bambou.</span>
                  </li>
                  <li className="flex items-center space-x-2 text-xs text-gray-700 font-medium">
                    <CheckCircle size={15} className="text-emerald-500 shrink-0" />
                    <span>Options végétariennes créatives (Fatayas aux légumes & herbes locales).</span>
                  </li>
                </ul>
              </div>
              <div className="relative rounded-xl overflow-hidden shadow-md h-64 md:h-80">
                <img 
                  src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80" 
                  alt="Repas d'affaires et plateaux de bureau" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          )}
        </div>

        {/* Highlight Banner with quick call to action */}
        <div id="service-cta" className="relative rounded-2xl overflow-hidden py-10 px-8 bg-slate-900 text-center text-white space-y-4">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-blue-600/20 mix-blend-multiply" />
          <h4 className="text-lg md:text-xl font-bold relative z-10 leading-tight">
            Vous planifiez un événement ou avez des exigences diététiques particulières ?
          </h4>
          <p className="text-xs text-gray-300 max-w-lg mx-auto relative z-10">
            Notre chef traiteur conçoit des compositions personnalisées selon vos gouts, votre budget et votre nombre de convives.
          </p>
          <div className="pt-2 relative z-10">
            <button
              onClick={onNavigateToContact}
              className="bg-[#E06A22] hover:bg-[#c95919] text-white text-xs font-bold px-6 py-3 rounded-full shadow-md transition-all active:scale-95"
            >
              Contactez Notre Service Clients
            </button>
          </div>
        </div>
      </div>

      {/* Aesthetic Footer with Admin Connection */}
      <footer id="services-footer" className="bg-slate-900 border-t border-slate-800 text-xs text-gray-500 py-10 px-6 mt-16">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <span className="font-extrabold text-white text-base">Dian_Dolima</span>
              <span className="text-[10px] uppercase font-mono bg-orange-600/10 text-[#E06A22] border border-orange-600/20 px-2 py-0.5 rounded">Client Space</span>
            </div>
            <p className="text-[11px] text-gray-400">© 2026 Dian_Dolima. Tous droits réservés.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-gray-400">
            <button onClick={onNavigateToHome} className="hover:text-white transition-colors">Accueil</button>
            <button onClick={onNavigateToMenu} className="hover:text-white transition-colors">La Carte</button>
            <button onClick={onNavigateToAbout} className="hover:text-white transition-colors">À Propos</button>
            <button onClick={onNavigateToServices} className="text-[#E06A22] hover:text-white transition-colors">Services</button>
            <button onClick={onNavigateToContact} className="hover:text-white transition-colors">Contact</button>
          </div>

          <div className="shrink-0">
            {isAdminAuthenticated ? (
              <span className="text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20 text-[11px] font-bold">
                ● Connecté en Administrateur
              </span>
            ) : (
              <button 
                onClick={onAdminLogin}
                className="bg-slate-800 hover:bg-slate-700 text-gray-300 hover:text-white border border-slate-700 font-bold px-4 py-2 rounded-xl text-[11px] inline-flex items-center space-x-1.5 transition-all active:scale-97 cursor-pointer"
              >
                <span>🔒 Connexion Administrateur</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
