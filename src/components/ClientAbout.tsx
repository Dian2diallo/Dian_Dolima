import React, { useState } from "react";
import { Heart, Compass, Shield, Users, Award, Menu as MenuIcon, X, Plus } from "lucide-react";

interface ClientAboutProps {
  onNavigateToHome: () => void;
  onNavigateToMenu: () => void;
  onNavigateToAbout: () => void;
  onNavigateToServices: () => void;
  onNavigateToContact: () => void;
  onAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export default function ClientAbout({
  onNavigateToHome,
  onNavigateToMenu,
  onNavigateToAbout,
  onNavigateToServices,
  onNavigateToContact,
  onAdminLogin,
  isAdminAuthenticated,
}: ClientAboutProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div id="about-page-root" className="bg-[#FAFAFA] min-h-screen flex flex-col justify-between">
      {/* Dynamic Header with Premium Navigation */}
      <nav id="about-nav" className="bg-white border-b border-gray-100 sticky top-0 z-40 px-4 py-3 shadow-xs">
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
              className="text-sm font-semibold text-gray-900 hover:text-[#E06A22] transition-colors cursor-pointer border-b-2 border-[#E06A22] pb-1"
            >
              À Propos
            </button>
            <button 
              onClick={onNavigateToServices}
              className="text-sm font-medium text-gray-650 hover:text-[#E06A22] transition-colors cursor-pointer"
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
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToAbout();
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-semibold text-gray-900 bg-gray-50 flex items-center space-x-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E06A22]"></span>
              <span>À Propos</span>
            </button>
            <button 
              onClick={onNavigateToServices}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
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

      {/* Hero Banner specific to About Page */}
      <div id="about-hero" className="relative bg-slate-900 h-64 md:h-80 overflow-hidden flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&w=1200&q=80" 
          alt="À Propos de Dian_Dolima" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
          referrerPolicy="no-referrer"
        />
        <div className="relative text-center text-white px-4 space-y-3 z-10">
          <span className="bg-[#E06A22] text-white text-[10px] font-bold uppercase tracking-wider px-3- py-1 rounded-full px-3 py-1">
            NOTRE SAVOIR-FAIRE
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight font-sans">À Propos de Dian_Dolima</h2>
          <p className="text-gray-300 text-xs md:text-sm max-w-lg mx-auto">
            Découvrez notre histoire culinaire, nos engagements de qualité et les origines magiques de notre street food africaine.
          </p>
        </div>
      </div>

      {/* Main Narrative & Philosophy Grid */}
      <div id="about-content" className="max-w-5xl mx-auto px-4 py-12 space-y-16">
        
        {/* Row 1: The Founders and History */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="space-y-4">
            <span className="text-[11px] font-bold text-[#E06A22] uppercase tracking-widest block">L'Origine d'une Passion</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#111] tracking-tight">
              Une histoire de Teranga et de saveurs authentiques
            </h3>
            <p className="text-sm text-gray-650 leading-relaxed">
              Fondé à Dakar, <strong className="text-gray-900 font-semibold">Dian_Dolima</strong> est né de l'ambition de moderniser la street-food tout en préservant le secret des recettes familiales. "Dolima" en wolof signifie "Sers-moi encore !", une expression de générosité et d'amour à chaque bouchée.
            </p>
            <p className="text-sm text-gray-650 leading-relaxed">
              Chaque Fataya, chaque pastel, chaque goutte de notre Bissap Royal à la menthe douce est le résultat d'un méticuleux travail d'artisans. Notre cuisine célèbre la vivacité des rues dakaroises : l'odeur des herbes fraîches, le croustillant de la pâte frite et des sauces faites maison piquantes comme de la braise.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80" 
              alt="Cuisine d'Afrique de l'Ouest" 
              className="w-full h-72 md:h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
              <span className="text-white text-xs font-semibold bg-[#E06A22] rounded-lg px-3.5 py-1.5 shadow-sm">
                Secrets de Cuisine Traditionnelle
              </span>
            </div>
          </div>
        </div>

        {/* Row 2: Stats & Key Pillars */}
        <div id="about-pillars" className="bg-[#FAF5F2] border border-orange-100 rounded-3xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="space-y-2">
            <div className="w-12 h-12 bg-white rounded-2xl text-[#E06A22] flex items-center justify-center mx-auto shadow-xs">
              <Heart size={24} className="fill-current" />
            </div>
            <h4 className="font-extrabold text-gray-900 text-base">Faits Mains</h4>
            <p className="text-xs text-gray-500 leading-relaxed px-4">
              Pâtes étirées, farces rissolées et boissons infusées quotidiennement par nos chefs cuiseurs.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-12 h-12 bg-white rounded-2xl text-[#E06A22] flex items-center justify-center mx-auto shadow-xs">
              <Compass size={24} />
            </div>
            <h4 className="font-extrabold text-gray-900 text-base">Circuit Court</h4>
            <p className="text-xs text-gray-500 leading-relaxed px-4">
              Abonnement auprès de producteurs de mil, fleurs d'hibiscus et herbes bio de la presqu’île du Cap-Vert.
            </p>
          </div>
          <div className="space-y-2">
            <div className="w-12 h-12 bg-white rounded-2xl text-[#E06A22] flex items-center justify-center mx-auto shadow-xs">
              <Award size={24} />
            </div>
            <h4 className="font-extrabold text-gray-900 text-base">Standard Premium</h4>
            <p className="text-xs text-gray-500 leading-relaxed px-4">
              Un emballage soigné et hygiénique préservant la fraîcheur thermique jusqu’à votre porte.
            </p>
          </div>
        </div>

        {/* Row 3: Meet the Quality Assurance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="order-2 md:order-1 relative rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <img 
              src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&w=800&q=80" 
              alt="Haut standard d'hygiène alimentaire" 
              className="w-full h-72 md:h-80 object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent flex items-end p-6">
              <span className="text-white text-xs font-semibold bg-blue-600 rounded-lg px-3.5 py-1.5 shadow-xs">
                Contrôle Sanitaire Strict 🌟
              </span>
            </div>
          </div>
          <div className="order-1 md:order-2 space-y-4">
            <span className="text-[11px] font-bold text-[#E06A22] uppercase tracking-widest block">Notre Promesse Clean</span>
            <h3 className="text-2xl md:text-3xl font-extrabold text-[#111] tracking-tight">
              Frais, Croustillant & Totalement Sain
            </h3>
            <p className="text-sm text-gray-655 leading-relaxed">
              Pour Dian_Dolima, la street-food doit allier réconfort et rigueur. Nos cuisines à Dakar subissent des inspections de sécurité quotidiennes. Les huiles de friture sont changées systématiquement et nos produits ne contiennent aucun additif artificiel.
            </p>
            <p className="text-sm text-gray-655 leading-relaxed">
              Notre équipe d'emballage utilise des sacs papier écologiques certifiés contact alimentaire de qualité alimentaire afin de limiter l'humidité et de conserver le précieux croustillant du fataya ou du nem.
            </p>
            
            <button
              onClick={onNavigateToMenu} 
              className="bg-[#E06A22] hover:bg-[#c95919] text-white font-bold text-xs px-6 py-3 rounded-xl shadow-xs hover:shadow-md transition-all inline-flex items-center space-x-2"
            >
              <span>Découvrir Notre Carte</span>
              <Plus size={14} />
            </button>
          </div>
        </div>
      </div>

      {/* Aesthetic Footer with Admin Connection */}
      <footer id="about-footer" className="bg-slate-900 border-t border-slate-800 text-xs text-gray-500 py-10 px-6 mt-16">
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
            <button onClick={onNavigateToAbout} className="text-[#E06A22] hover:text-white transition-colors">À Propos</button>
            <button onClick={onNavigateToServices} className="hover:text-white transition-colors">Services</button>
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
