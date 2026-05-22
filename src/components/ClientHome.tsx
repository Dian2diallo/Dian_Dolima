import React, { useState } from "react";
import { 
  Search, 
  Star, 
  MessageSquare, 
  Plus, 
  Check, 
  ArrowRight, 
  Menu as MenuIcon, 
  X, 
  Clock, 
  MapPin, 
  Phone, 
  Mail, 
  Send, 
  Heart, 
  Compass, 
  Truck, 
  Utensils, 
  Sparkles 
} from "lucide-react";
import { Review, Product } from "../types";

interface ClientHomeProps {
  products: Product[];
  onSearch: (query: string) => void;
  onNavigateToMenu: () => void;
  onNavigateToAbout: () => void;
  onNavigateToServices: () => void;
  onNavigateToContact: () => void;
  reviews: Review[];
  onAddReview: (review: Review) => void;
  onAdminLogin: () => void;
  isAdminAuthenticated: boolean;
}

export default function ClientHome({ 
  products = [],
  onSearch, 
  onNavigateToMenu, 
  onNavigateToAbout,
  onNavigateToServices,
  onNavigateToContact,
  reviews, 
  onAddReview,
  onAdminLogin,
  isAdminAuthenticated
}: ClientHomeProps) {
  const [searchVal, setSearchVal] = useState("");
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showAddReview, setShowAddReview] = useState(false);
  
  // Responsive mobile menu state
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // New review form state
  const [formName, setFormName] = useState("");
  const [formStars, setFormStars] = useState(5);
  const [formComment, setFormComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchVal);
    onNavigateToMenu();
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % reviews.length);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formComment) return;

    const newRev: Review = {
      id: "r-" + Date.now(),
      author: formName,
      stars: formStars,
      comment: formComment,
      date: "À l'instant",
      sentiment: formStars >= 4 ? "Positif" : formStars === 3 ? "Neutre" : "Négatif",
      avatarUrl: `https://images.unsplash.com/photo-${formStars >= 4 ? "1534528741775-53994a69daeb" : "1507003211169-0a1dd7228f2d"}?auto=format&fit=crop&w=150&q=80`
    };

    onAddReview(newRev);
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowAddReview(false);
      setFormName("");
      setFormComment("");
      setFormStars(5);
    }, 1500);
  };

  return (
    <div id="client-home-root" className="relative bg-[#FAFAFA] min-h-screen flex flex-col justify-between">
      
      {/* Dynamic Header with Premium Navigation */}
      <nav id="client-home-nav" className="bg-white border-b border-gray-100 sticky top-0 z-40 px-4 py-3 shadow-xs">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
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
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-sm font-semibold text-[#E06A22] cursor-pointer hover:text-[#c95919]"
            >
              Accueil
            </button>
            <button 
              onClick={onNavigateToMenu}
              className="text-sm font-medium text-gray-600 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              La Carte (Menu)
            </button>
            <button 
              onClick={onNavigateToAbout}
              className="text-sm font-medium text-gray-600 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              À Propos
            </button>
            <button 
              onClick={onNavigateToServices}
              className="text-sm font-medium text-gray-600 hover:text-[#E06A22] transition-colors cursor-pointer"
            >
              Nos Services
            </button>
            <button 
              onClick={onNavigateToContact}
              className="text-sm font-medium text-gray-600 hover:text-[#E06A22] transition-colors cursor-pointer"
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
              onClick={() => {
                setIsMobileMenuOpen(false);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-semibold text-[#E06A22] bg-orange-50/50 flex items-center space-x-2"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#E06A22]"></span>
              <span>Accueil</span>
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToMenu();
               }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>La Carte (Menu)</span>
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToAbout();
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>À Propos</span>
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToServices();
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>Nos Services</span>
            </button>
            <button 
              onClick={() => {
                setIsMobileMenuOpen(false);
                onNavigateToContact();
              }}
              className="w-full text-left px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 flex items-center space-x-2"
            >
              <span>Contact</span>
            </button>
            
            <div className="pt-2 px-4 sm:hidden">
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onNavigateToMenu();
                }}
                className="w-full bg-[#E06A22] text-white text-center py-2.5 rounded-full text-xs font-bold shadow-sm"
              >
                Commander maintenant
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Banner Area */}
      <div className="px-4 py-4 md:py-8 max-w-5xl mx-auto w-full">
        <div className="relative rounded-2xl md:rounded-3xl overflow-hidden h-[420px] md:h-[500px] shadow-lg">
          {/* Background image matching Screen 10 */}
          <img 
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=80" 
            alt="Street Food Africaine" 
            className="w-full h-full object-cover brightness-[0.45]"
            referrerPolicy="no-referrer"
          />
          
          {/* Hero Content */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 text-white">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight mb-4 max-w-xl leading-tight">
              Le vrai goût de la street food africaine
            </h1>
            
            {/* Search Box on image as in Screen 10 */}
            <form onSubmit={handleSearchSubmit} className="relative w-full max-w-md bg-white rounded-xl shadow-lg p-1 flex items-center">
              <div className="pl-3 text-gray-400">
                <Search size={20} />
              </div>
              <input 
                type="text" 
                placeholder="Rechercher des plats, saveurs..."
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full pl-2 pr-4 py-3 bg-transparent text-gray-800 placeholder-gray-400 text-sm focus:outline-none"
              />
              <button 
                type="submit"
                className="bg-[#E06A22] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#c95919] transition-colors shrink-0 cursor-pointer"
              >
                Rechercher
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Categories preview quick section */}
      <section className="px-4 py-6 max-w-5xl mx-auto w-full">
        <h3 className="font-bold text-gray-905 text-lg mb-4">Nos spécialités incontournables</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center space-x-4 cursor-pointer hover:border-[#E06A22] hover:shadow-md transition-all animate-in fade-in duration-300" onClick={onNavigateToMenu}>
            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1589187151053-5ec8818e661b?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Snacks" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">Snacks Premium</h4>
              <p className="text-xs text-gray-500">Fataya, Nems, Pastels croustillants...</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center space-x-4 cursor-pointer hover:border-[#E06A22] hover:shadow-md transition-all animate-in fade-in duration-300 [animation-delay:100ms]" onClick={onNavigateToMenu}>
            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Desserts" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">Desserts Uniques</h4>
              <p className="text-xs text-gray-500">Thiakry traditionnel, Beignets chauds...</p>
            </div>
          </div>
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm flex items-center space-x-4 cursor-pointer hover:border-[#E06A22] hover:shadow-md transition-all animate-in fade-in duration-300 [animation-delay:200ms]" onClick={onNavigateToMenu}>
            <div className="w-14 h-14 rounded-lg overflow-hidden shrink-0 border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=150&h=150&q=80" 
                alt="Boissons" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 text-sm">Jus Locaux</h4>
              <p className="text-xs text-gray-500">Bissap parfumé, Bouye maison...</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newly Published Dishes Section */}
      {products.filter(p => p.id.startsWith("p-custom-")).length > 0 && (
        <section className="px-4 py-6 max-w-5xl mx-auto w-full animate-in fade-in duration-500">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-extrabold text-gray-900 text-lg flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Nouvelles créations publiées</span>
              </h3>
              <p className="text-xs text-gray-550">Derniers délices ajoutés récemment par l'administrateur</p>
            </div>
            <button 
              onClick={onNavigateToMenu} 
              className="text-xs font-bold text-[#E06A22] hover:underline flex items-center space-x-1"
            >
              <span>Tout voir à la carte</span>
              <ArrowRight size={13} />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {products.filter(p => p.id.startsWith("p-custom-")).slice(-3).reverse().map((p) => (
              <div 
                key={p.id} 
                onClick={onNavigateToMenu}
                className="bg-white rounded-2xl overflow-hidden border border-gray-150 shadow-xs hover:shadow-md transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between"
              >
                <div className="h-40 overflow-hidden relative bg-gray-100">
                  <img 
                    src={p.imageUrl} 
                    alt={p.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <span className="absolute top-2.5 left-2.5 bg-black/60 backdrop-blur-xs text-[10px] font-bold text-[#F9A825] py-0.5 px-2.5 rounded uppercase tracking-wider">
                    {p.category}
                  </span>
                  <span className="absolute top-2.5 right-2.5 bg-emerald-500 text-white text-[9px] font-black py-0.5 px-2 rounded-md uppercase tracking-wider shadow-sm animate-pulse">
                    Nouveau
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm line-clamp-1">{p.name}</h4>
                    <p className="text-xs text-gray-500 line-clamp-2 mt-0.5">{p.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                    <span className="text-xs font-bold text-[#E06A22] bg-orange-50 px-2.5 py-1 rounded-md">
                      {p.price.toLocaleString()} FCFA
                    </span>
                    <span className="text-[10px] text-emerald-605 font-bold flex items-center space-x-1">
                      <span>✓ Commandable</span>
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Promoted Split Banner for separate pages */}
      <section className="px-4 py-8 max-w-5xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* About teaser block */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 opacity-15 rotate-12">
            <Heart size={90} className="text-[#E06A22] fill-current" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-[#E06A22] uppercase tracking-wider block">Artisanat Sénégalais</span>
            <h4 className="font-extrabold text-[#111] text-lg">Découvrez l'Histoire Dian_Dolima</h4>
            <p className="text-xs text-gray-500 leading-relaxed max-w-md">
              Mélange audacieux d'épices, secret de pâtes feuilletées et amour immense de la cuisine de rue dakaroise. Lisez notre histoire.
            </p>
          </div>
          <button 
            onClick={onNavigateToAbout}
            className="text-xs font-bold text-[#E06A22] hover:text-[#b04a0e] inline-flex items-center space-x-1 cursor-pointer w-fit self-start"
          >
            <span>Lire notre propos</span>
            <ArrowRight size={13} />
          </button>
        </div>

        {/* Services teaser block */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 shadow-xs flex flex-col justify-between space-y-4 hover:shadow-md transition-all relative overflow-hidden">
          <div className="absolute right-0 top-0 w-24 h-24 opacity-15 rotate-12">
            <Sparkles size={90} className="text-blue-500" />
          </div>
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider block">Prestations Premium</span>
            <h4 className="font-extrabold text-[#111] text-lg">Buffets, Événements & Traiteur</h4>
            <p className="text-xs text-gray-500 leading-relaxed max-w-md">
              Des formules de nems croustillants et de jus de bissap pour vos mariages, anniversaires ou déjeuners de bureau d'entreprise.
            </p>
          </div>
          <button 
            onClick={onNavigateToServices}
            className="text-xs font-bold text-blue-600 hover:text-blue-800 inline-flex items-center space-x-1 cursor-pointer w-fit self-start"
          >
            <span>Nos prestations</span>
            <ArrowRight size={13} />
          </button>
        </div>
      </section>

      {/* Customer Reviews Section matching Screen 11 */}
      <section className="px-4 py-8 max-w-5xl mx-auto w-full">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-950">Ce que nos clients disent</h2>
          <p className="text-sm text-gray-500 mt-1">Vos retours enchantent nos marmites quotidiennes</p>
        </div>

        {/* Carousel Slide */}
        <div className="relative px-2 max-w-xl mx-auto">
          {reviews.length > 0 && (
            <div className="bg-white border border-gray-100 rounded-2xl p-6 md:p-8 shadow-sm relative transition-all duration-300">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={reviews[currentSlide].avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"} 
                  alt={reviews[currentSlide].author} 
                  className="w-12 h-12 rounded-full object-cover border border-purple-50"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-gray-900 text-base">{reviews[currentSlide].author}</h4>
                  <div className="flex items-center text-amber-400 mt-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star 
                        key={i} 
                        size={14} 
                        fill={i < reviews[currentSlide].stars ? "currentColor" : "none"} 
                        className={i < reviews[currentSlide].stars ? "text-amber-400" : "text-gray-250"}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-660 text-sm leading-relaxed italic">
                "{reviews[currentSlide].comment}"
              </p>
              <span className="text-xs text-gray-400 block mt-3 text-right">
                {reviews[currentSlide].date}
              </span>
            </div>
          )}

          {/* Dots Navigation */}
          <div className="flex justify-center space-x-1.5 mt-4">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-200 cursor-pointer ${
                  idx === currentSlide ? "bg-[#E06A22] w-5" : "bg-gray-300 hover:bg-gray-400"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Leave a review button matching Screen 11 button */}
        <div className="flex justify-center mt-8">
          <button 
            onClick={() => setShowAddReview(true)}
            className="bg-[#D37F5D] text-white px-8 py-3.5 rounded-full font-medium shadow-md hover:bg-[#bc6f50] transition-all flex items-center space-x-2 text-sm active:scale-95 cursor-pointer"
            id="leave-review-btn"
          >
            <MessageSquare size={16} />
            <span>Laisser un avis</span>
          </button>
        </div>
      </section>

      {/* Floating Whatsapp Button matching Screen 10 */}
      <a 
        href="https://wa.me/221776927651" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] hover:bg-[#20ba56] text-white rounded-full flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 duration-200 cursor-pointer"
        title="Contacter sur Whatsapp"
        id="whatsapp-float-btn"
      >
        <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
          <path d="M12.012 2C6.48 2 2 6.48 2 12.012c0 1.737.443 3.426 1.296 4.93L2 22l5.124-1.296c1.47.784 3.12 1.208 4.887 1.208 5.534 0 10.013-4.48 10.013-10.013C22.024 6.48 17.545 2 12.012 2zm5.795 13.916c-.23.636-1.116 1.206-1.554 1.26-.39.052-.9.083-2.613-.618-2.18-.895-3.582-3.111-3.69-3.257-.107-.145-.882-1.157-.882-2.207 0-1.05.548-1.564.743-1.77.195-.205.424-.256.565-.256.142 0 .284.004.407.01.127.007.294-.047.464.354.17.412.593 1.455.644 1.559.052.103.086.223.018.358-.068.136-.103.222-.205.342-.103.119-.217.26-.31.353-.105.101-.214.21-.09.423.123.21.547.904 1.173 1.464.806.721 1.485.945 1.696 1.05.21.103.334.086.46-.059.124-.146.547-.637.694-.855.148-.217.294-.182.493-.108.2.073 1.272.602 1.492.712.22.112.368.167.42.257.054.09.054.522-.176 1.159z" />
        </svg>
      </a>

      {/* Review Dialog Drawer overlay */}
      {showAddReview && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-end sm:items-center justify-center p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-md p-6 shadow-2xl relative animate-in slide-in-from-bottom duration-300">
            <button 
              onClick={() => setShowAddReview(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 cursor-pointer"
            >
              ✕
            </button>
            
            <h3 className="font-bold text-gray-900 text-lg mb-3">Laisser un avis sur Dian_Dolima</h3>
            <p className="text-xs text-gray-500 mb-5">Votre avis nous aide à perfectionner notre service de street food.</p>
            
            {submitted ? (
              <div className="py-8 text-center flex flex-col items-center">
                <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-3">
                  <Check size={24} />
                </div>
                <h4 className="font-semibold text-gray-900 text-base">Merci pour votre avis !</h4>
                <p className="text-xs text-gray-500 mt-1">Votre publication est en cours de validation...</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Votre nom complet</label>
                  <input 
                    type="text" 
                    required
                    placeholder="Ex: Sophie M."
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22]"
                  />
                </div>
                
                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Note globale ({formStars} étoiles)</label>
                  <div className="flex items-center space-x-2">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setFormStars(i + 1)}
                        className="text-amber-400 hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                      >
                        <Star 
                          size={28} 
                          fill={i < formStars ? "currentColor" : "none"} 
                          className={i < formStars ? "text-amber-400" : "text-gray-300"}
                        />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-gray-700 block mb-1">Votre commentaire</label>
                  <textarea 
                    required
                    rows={3}
                    placeholder="Les nems et fatayas étaient délicieux, je recommande..."
                    value={formComment}
                    onChange={(e) => setFormComment(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm bg-gray-50 focus:bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full bg-[#E06A22] hover:bg-[#c95919] text-white py-3 rounded-lg text-sm font-semibold shadow-md inline-flex items-center justify-center space-x-1.5 transition-colors active:scale-99"
                  >
                    <span>Publier mon avis</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      {/* Elegant Footer with Admin Switcher Option */}
      <footer id="client-home-footer" className="bg-slate-900 border-t border-slate-800 text-xs text-gray-500 py-10 px-6 mt-16 w-full">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1.5">
            <div className="flex items-center justify-center md:justify-start space-x-2">
              <span className="font-extrabold text-white text-base">Dian_Dolima</span>
              <span className="text-[10px] uppercase font-mono bg-orange-600/10 text-[#E06A22] border border-orange-600/20 px-2 py-0.5 rounded">Client Space</span>
            </div>
            <p className="text-[11px] text-gray-400">© 2026 Dian_Dolima. Tous droits réservés.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-xs font-semibold text-gray-400">
            <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="hover:text-white transition-colors cursor-pointer">Accueil</button>
            <button onClick={onNavigateToMenu} className="hover:text-white transition-colors cursor-pointer">La Carte</button>
            <button onClick={onNavigateToAbout} className="hover:text-white transition-colors cursor-pointer">À Propos</button>
            <button onClick={onNavigateToServices} className="hover:text-white transition-colors cursor-pointer">Services</button>
            <button onClick={onNavigateToContact} className="hover:text-white transition-colors cursor-pointer">Contact</button>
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
