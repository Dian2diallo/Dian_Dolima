import React, { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle, Menu as MenuIcon, X } from "lucide-react";

interface ClientContactProps {
  onNavigateToHome: () => void;
  onNavigateToMenu: () => void;
  onNavigateToAbout: () => void;
  onNavigateToServices: () => void;
  onNavigateToContact: () => void;
  onAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export default function ClientContact({
  onNavigateToHome,
  onNavigateToMenu,
  onNavigateToAbout,
  onNavigateToServices,
  onNavigateToContact,
  onAdminLogin,
  isAdminAuthenticated,
}: ClientContactProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // Interactive form states
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Demande générale");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;

    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setName("");
        setEmail("");
        setSubject("Demande générale");
        setMessage("");
      }, 3500);
    }, 1200);
  };

  return (
    <div id="contact-page-root" className="bg-[#FAFAFA] min-h-screen flex flex-col justify-between">
      {/* Dynamic Header with Premium Navigation */}
      <nav id="contact-nav" className="bg-white border-b border-gray-100 sticky top-0 z-40 px-4 py-3 shadow-xs">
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
              className="text-sm font-medium text-gray-650 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              Nos Services
            </button>
            <button 
              onClick={onNavigateToContact}
              className="text-sm font-semibold text-gray-900 hover:text-[#E06A22] transition-colors cursor-pointer border-b-2 border-[#E06A22] pb-1"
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
              onClick={onNavigateToServices}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>Nos Services</span>
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToContact();
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-semibold text-gray-900 bg-gray-50 flex items-center space-x-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E06A22]"></span>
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

      {/* Hero Header specialized for Contact Page */}
      <div id="contact-hero" className="relative bg-slate-900 h-64 md:h-80 overflow-hidden flex items-center justify-center">
        <img 
          src="https://images.unsplash.com/photo-1534536281715-e28d76689b4d?auto=format&fit=crop&w=1200&q=80" 
          alt="Contact Dian_Dolima" 
          className="absolute inset-0 w-full h-full object-cover brightness-[0.3]"
          referrerPolicy="no-referrer"
        />
        <div className="relative text-center text-white px-4 space-y-3 z-10">
          <span className="bg-[#E06A22] text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full">
            À VOTRE DISPOSITION
          </span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight font-sans">Contactez Dian_Dolima</h2>
          <p className="text-gray-300 text-xs md:text-sm max-w-lg mx-auto">
            Une remarque sur nos spécialités ? Écrivez-nous pour toute information relative à nos points de retrait et partenariats de livraison.
          </p>
        </div>
      </div>

      {/* Main Form + Coordinates grid */}
      <div id="contact-grid" className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Coordinates Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="space-y-2">
              <h3 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight">Nos Informations</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Notre central Dian_Dolima orchestre vos livraisons 7j/7 depuis notre cuisine laboratoire certifiée.
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-white border border-gray-150 p-4 rounded-2xl shadow-xs flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#E06A22] flex items-center justify-center shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-[#E06A22] uppercase tracking-wider">Cuisine Centrale</h4>
                  <p className="text-xs font-semibold text-gray-800 leading-tight">Avenue Cheikh Anta Diop, Fann, Dakar, Sénégal</p>
                </div>
              </div>

              <div className="bg-white border border-gray-150 p-4 rounded-2xl shadow-xs flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#E06A22] flex items-center justify-center shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-[#E06A22] uppercase tracking-wider">Assistance Directe</h4>
                  <p className="text-xs font-semibold text-gray-800 leading-tight">+221 77 692 76 51</p>
                </div>
              </div>

              <div className="bg-white border border-gray-150 p-4 rounded-2xl shadow-xs flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#E06A22] flex items-center justify-center shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-[#E06A22] uppercase tracking-wider">Support E-mail</h4>
                  <p className="text-xs font-semibold text-gray-800 leading-tight">diallodian2448@gmail.com</p>
                </div>
              </div>

              <div className="bg-white border border-gray-150 p-4 rounded-2xl shadow-xs flex items-center space-x-4">
                <div className="w-10 h-10 rounded-xl bg-orange-50 text-[#E06A22] flex items-center justify-center shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-[10px] font-bold text-[#E06A22] uppercase tracking-wider">Créneaux de Service</h4>
                  <p className="text-xs font-semibold text-gray-800 leading-tight">Lun - Dim : 11h00 - 23h30</p>
                </div>
              </div>
            </div>

            {/* Embedded maps illustration */}
            <div className="relative rounded-2xl overflow-hidden shadow-sm h-48 border border-gray-150">
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=600&q=80" 
                alt="Situation géographique Dakar" 
                className="w-full h-full object-cover grayscale opacity-80"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-x-4 bottom-4 bg-[#E06A22] text-white p-3 rounded-xl shadow-md text-center">
                <p className="text-[11px] font-bold uppercase tracking-wider">Zone principale de livraison : Dakar métropole</p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className="md:col-span-7 bg-white border border-gray-150 rounded-2xl p-6 md:p-8 shadow-xs relative overflow-hidden">
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E06A22]" />

            {submitted ? (
              <div className="py-12 text-center space-y-4 animate-in zoom-in-95 duration-200">
                <div className="w-16 h-16 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto shadow-xs border border-green-100">
                  <CheckCircle size={32} />
                </div>
                <h3 className="text-lg font-black text-gray-900">Message Envoyé !</h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto leading-relaxed">
                  Merci, {name}. Votre demande d'assistance ou devis a bien été transmise à notre central. Un chargé de clientèle Dian_Dolima vous répondra sous 24h.
                </p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <h3 className="font-extrabold text-gray-950 text-base leading-tight">Formulaire d'assistance en ligne</h3>
                <p className="text-xs text-gray-500">
                  Remplissez ce formulaire et notre équipe se chargera de vous recontacter.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[11px] font-bold text-gray-750 uppercase block mb-1">Votre Nom & Prénom</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Babacar Diop"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium focus:bg-white focus:outline-none focus:border-[#E06A22]"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-gray-750 uppercase block mb-1">Adresse E-mail</label>
                    <input 
                      type="email" 
                      required
                      placeholder="Ex: babacar@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium focus:bg-white focus:outline-none focus:border-[#E06A22]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-750 uppercase block mb-1">Objet de votre demande</label>
                  <select 
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium focus:bg-white focus:outline-none focus:border-[#E06A22]"
                  >
                    <option value="Demande générale">Demande d'information générale</option>
                    <option value="Devis Buffet & Traiteur">Demande de Devis Traiteur / Événement</option>
                    <option value="Devenir coursier livreur">Postuler comme livreur partenaire</option>
                    <option value="Réclamation / Suggestions">Réclamation ou Suggestion d'amélioration</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-gray-750 uppercase block mb-1">Message détaillé</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="Détaillez votre message ici. S'il s'agit d'un événement, indiquez la date, le lieu et le nombre d'invités estimé."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-3 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs font-medium focus:bg-white focus:outline-none focus:border-[#E06A22]"
                  />
                </div>

                <div className="pt-2">
                  <button 
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-[#E06A22] hover:bg-[#c95919] disabled:bg-orange-300 text-white font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center space-x-2 transition-all cursor-pointer active:scale-98"
                  >
                    {isLoading ? (
                      <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <span>Envoyer le message d'assistance</span>
                        <Send size={12} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Aesthetic Footer with Admin Connection */}
      <footer id="contact-footer" className="bg-slate-900 border-t border-slate-800 text-xs text-gray-500 py-10 px-6 mt-16">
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
            <button onClick={onNavigateToServices} className="hover:text-white transition-colors">Services</button>
            <button onClick={onNavigateToContact} className="text-[#E06A22] hover:text-white transition-colors">Contact</button>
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
