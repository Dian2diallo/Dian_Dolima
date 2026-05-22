/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  INITIAL_PRODUCTS, INITIAL_ORDERS, INITIAL_DRIVERS, 
  INITIAL_REVIEWS, INITIAL_CHAT_MESSAGES, DRIVER_CHAT_MESSAGES 
} from "./data";
import { Product, Order, Driver, Review, Message } from "./types";

// Import visual components
import ClientHome from "./components/ClientHome";
import ClientMenu from "./components/ClientMenu";
import ClientCheckout from "./components/ClientCheckout";
import ClientTracking from "./components/ClientTracking";
import ClientChat from "./components/ClientChat";
import ClientAbout from "./components/ClientAbout";
import ClientServices from "./components/ClientServices";
import ClientContact from "./components/ClientContact";

import AdminDashboard from "./components/AdminDashboard";
import AdminProducts from "./components/AdminProducts";
import AdminDrivers from "./components/AdminDrivers";
import AdminDriverChat from "./components/AdminDriverChat";
import AdminReviews from "./components/AdminReviews";

import { 
  Users, User, Shield, Compass, BookOpen, ShoppingBag, 
  Activity, Star, MessageSquare, Database, ArrowRightLeft, Info,
  Lock
} from "lucide-react";

import AdminLogin from "./components/AdminLogin";

export default function App() {
  // Sync state between Client Space and Admin Portal in Real-Time!
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  const [drivers, setDrivers] = useState<Driver[]>(INITIAL_DRIVERS);
  const [reviews, setReviews] = useState<Review[]>(INITIAL_REVIEWS);
  const [supportMessages, setSupportMessages] = useState<Message[]>(INITIAL_CHAT_MESSAGES);
  const [driverMessages, setDriverMessages] = useState<Message[]>(DRIVER_CHAT_MESSAGES);

  // Cart operations
  const [cart, setCart] = useState<{ [productId: string]: number }>({});
  const [searchQuery, setSearchQuery] = useState("");
  
  // Navigation role switcher: "client" | "admin"
  const [currentRole, setCurrentRole] = useState<"client" | "admin">("client");

  // Client views: "home" | "menu" | "checkout" | "tracking" | "support_chat" | "about" | "services" | "contact"
  const [clientView, setClientView] = useState<"home" | "menu" | "checkout" | "tracking" | "support_chat" | "about" | "services" | "contact">("home");

  // Admin views: "dashboard" | "products" | "drivers" | "driver_chat" | "reviews"
  const [adminView, setAdminView] = useState<"dashboard" | "products" | "drivers" | "driver_chat" | "reviews">("dashboard");

  // Secure admin authentication state
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState<boolean>(false);
  const [showAdminLogin, setShowAdminLogin] = useState<boolean>(false);

  // Simulation parameters
  const [activeOrderId, setActiveOrderId] = useState("#4589");
  const [activeClientName, setActiveClientName] = useState("Omar Sy");

  // Cart helper actions
  const handleAddToCart = (productId: string) => {
    setCart((prev) => ({
      ...prev,
      [productId]: (prev[productId] || 0) + 1,
    }));
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => {
      const copy = { ...prev };
      if (copy[productId] <= 1) {
        delete copy[productId];
      } else {
        copy[productId]--;
      }
      return copy;
    });
  };

  // Sync products toggle stock
  const handleToggleStock = (productId: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === productId ? { ...p, inStock: !p.inStock } : p))
    );
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
  };

  const handleAddProduct = (created: Product) => {
    setProducts((prev) => [...prev, created]);
  };

  // Sync update order status from admin
  const handleUpdateOrderStatus = (orderId: string, newStatus: any) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o))
    );
  };

  // Add review from front home screen
  const handleAddReview = (newReview: Review) => {
    setReviews((prev) => [newReview, ...prev]);
  };

  // Review actions from admin
  const handleReplyToReview = (reviewId: string, reply: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId
          ? { ...r, replies: [...(r.replies || []), reply] }
          : r
      )
    );
  };

  const handleToggleHighlightReview = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) =>
        r.id === reviewId ? { ...r, isFeatured: !r.isFeatured } : r
      )
    );
  };

  const handleToggleHideReview = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === reviewId ? { ...r, isHidden: !r.isHidden } : r))
    );
  };

  // Sync drivers toggle status
  const handleToggleDriverStatus = (id: string, nextStatus: any) => {
    setDrivers((prev) =>
      prev.map((d) => (d.id === id ? { ...d, status: nextStatus } : d))
    );
  };

  const activeOrder = orders.find((o) => o.id === activeOrderId) || orders[orders.length - 1];

  return (
    <div className="bg-[#FAF9F5] min-h-screen text-slate-900 font-sans antialiased flex flex-col">
      
      {/* Dynamic Role Switcher Ribbon Header */}
      {isAdminAuthenticated && (
        <>
          <header className="bg-slate-900 text-white z-50 sticky top-0 px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-md border-b border-orange-500/20 animate-in slide-in-from-top duration-350">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#EB8A2F] to-[#E06A22] flex items-center justify-center font-black text-white text-base shadow-sm">
                D
              </div>
              <div>
                <h1 className="font-extrabold text-sm tracking-widest text-[#F9A825] uppercase font-mono">Dian_Dolima Manager</h1>
                <p className="text-[10px] text-gray-400">Street-Food Africaine Premium • Commande & Logistique</p>
              </div>
            </div>

            {/* Workspace Switch Selector Tabs */}
            <div className="flex items-center space-x-1.5 p-1 bg-slate-800 rounded-xl overflow-hidden self-stretch sm:self-auto">
              
              <button
                onClick={() => {
                  setCurrentRole("client");
                  setClientView("home");
                }}
                className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  currentRole === "client"
                    ? "bg-[#E06A22] text-white shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <User size={14} />
                <span>ESPACE CLIENT (USER)</span>
              </button>

              <button
                onClick={() => {
                  setCurrentRole("admin");
                  setAdminView("dashboard");
                }}
                className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1.5 ${
                  currentRole === "admin"
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Shield size={14} />
                <span>ESPACE ADMIN (PORTAL)</span>
              </button>

              <button
                onClick={() => {
                  setIsAdminAuthenticated(false);
                  setCurrentRole("client");
                  setClientView("home");
                }}
                className="flex-1 sm:flex-none px-3.5 py-1.5 bg-red-650 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-all flex items-center justify-center space-x-1"
                title="Quitter la session d'administration"
              >
                <span>Déconnexion</span>
              </button>
            </div>
          </header>

          {/* Screen Selectors Ribbon (Aids easy exploration of all images/mockups) */}
          <div className="bg-slate-100 border-b border-gray-200 px-4 py-2 flex items-center space-x-3 overflow-x-auto whitespace-nowrap scrollbar-none animate-in fade-in duration-300">
            <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider inline-flex items-center space-x-1">
              <ArrowRightLeft size={10} />
              <span>Écrans Démo :</span>
            </span>

            {currentRole === "client" ? (
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setClientView("home")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    clientView === "home" ? "bg-orange-100 text-[#c05e19]" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 10: Acceuil
                </button>
                <button
                  onClick={() => setClientView("menu")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    clientView === "menu" ? "bg-orange-100 text-[#c05e19]" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 11: Carte (Dark/Ocre)
                </button>
                <button
                  onClick={() => setClientView("checkout")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    clientView === "checkout" ? "bg-orange-100 text-[#c05e19]" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 5: Checkout & Paiement
                </button>
                <button
                  onClick={() => setClientView("tracking")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    clientView === "tracking" ? "bg-orange-100 text-[#c05e19]" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 8: Suivi de Commande Map
                </button>
                <button
                  onClick={() => setClientView("support_chat")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    clientView === "support_chat" ? "bg-orange-100 text-[#c05e19]" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 1: Chat Support Admin
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setAdminView("dashboard")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    adminView === "dashboard" ? "bg-blue-100 text-blue-700" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 9: Stats/Dashboard Recharts
                </button>
                <button
                  onClick={() => setAdminView("products")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    adminView === "products" ? "bg-blue-100 text-blue-700" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 3: Gestion des Produits Stock
                </button>
                <button
                  onClick={() => setAdminView("drivers")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    adminView === "drivers" ? "bg-blue-100 text-blue-700" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 4/7: Carte & Profil Livreurs (Omar B.)
                </button>
                <button
                  onClick={() => setAdminView("driver_chat")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    adminView === "driver_chat" ? "bg-blue-100 text-blue-700" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 2: Messagerie Coursiers GPS
                </button>
                <button
                  onClick={() => setAdminView("reviews")}
                  className={`px-3 py-1 rounded-md text-xs font-semibold ${
                    adminView === "reviews" ? "bg-blue-100 text-blue-700" : "bg-white hover:bg-gray-50 border text-gray-600"
                  }`}
                >
                  Écran 6: Modération Avis Clients
                </button>
              </div>
            )}
          </div>
        </>
      )}

      {/* Main app viewport */}
      <main className="flex-1">
        {showAdminLogin ? (
          <AdminLogin
            onLoginSuccess={() => {
              setIsAdminAuthenticated(true);
              setCurrentRole("admin");
              setAdminView("dashboard");
              setShowAdminLogin(false);
            }}
            onCancel={() => {
              setShowAdminLogin(false);
              setCurrentRole("client");
              setClientView("home");
            }}
          />
        ) : currentRole === "client" ? (
          /* CLIENT (USER) VIEWPORT */
          <div>
            {clientView === "home" && (
              <ClientHome
                products={products}
                reviews={reviews.filter(r => !r.isHidden)}
                onSearch={(query) => {
                  setSearchQuery(query);
                  setClientView("menu");
                }}
                onNavigateToMenu={() => setClientView("menu")}
                onNavigateToAbout={() => setClientView("about")}
                onNavigateToServices={() => setClientView("services")}
                onNavigateToContact={() => setClientView("contact")}
                onAddReview={handleAddReview}
                onAdminLogin={() => setShowAdminLogin(true)}
                isAdminAuthenticated={isAdminAuthenticated}
              />
            )}

            {clientView === "about" && (
              <ClientAbout
                onNavigateToHome={() => setClientView("home")}
                onNavigateToMenu={() => setClientView("menu")}
                onNavigateToAbout={() => setClientView("about")}
                onNavigateToServices={() => setClientView("services")}
                onNavigateToContact={() => setClientView("contact")}
                onAdminLogin={() => setShowAdminLogin(true)}
                isAdminAuthenticated={isAdminAuthenticated}
              />
            )}

            {clientView === "services" && (
              <ClientServices
                onNavigateToHome={() => setClientView("home")}
                onNavigateToMenu={() => setClientView("menu")}
                onNavigateToAbout={() => setClientView("about")}
                onNavigateToServices={() => setClientView("services")}
                onNavigateToContact={() => setClientView("contact")}
                onAdminLogin={() => setShowAdminLogin(true)}
                isAdminAuthenticated={isAdminAuthenticated}
              />
            )}

            {clientView === "contact" && (
              <ClientContact
                onNavigateToHome={() => setClientView("home")}
                onNavigateToMenu={() => setClientView("menu")}
                onNavigateToAbout={() => setClientView("about")}
                onNavigateToServices={() => setClientView("services")}
                onNavigateToContact={() => setClientView("contact")}
                onAdminLogin={() => setShowAdminLogin(true)}
                isAdminAuthenticated={isAdminAuthenticated}
              />
            )}

            {clientView === "menu" && (
              <ClientMenu
                products={products}
                cart={cart}
                onAddToCart={handleAddToCart}
                onRemoveFromCart={handleRemoveFromCart}
                onViewCart={() => setClientView("checkout")}
                initialSearchQuery={searchQuery}
              />
            )}

            {clientView === "checkout" && (
              <ClientCheckout
                products={products}
                cart={cart}
                onBackToMenu={() => setClientView("menu")}
                onOrderCompleted={(payload) => {
                  // Post simulated new order to state
                  const newOrdId = "#DD-" + (Math.floor(Math.random() * 9000) + 1000);
                  const createdOrder: Order = {
                    id: newOrdId,
                    customerName: payload.fullName,
                    amount: payload.totalAmount,
                    status: "Pending", // initial
                    date: "À l'instant",
                    items: payload.itemsList,
                    phone: payload.phone,
                    address: payload.address,
                    paymentMethod: payload.paymentMethod
                  };

                  setOrders((prev) => [...prev, createdOrder]);
                  setActiveOrderId(newOrdId);
                  setActiveClientName(payload.fullName);
                  
                  // clear the cart
                  setCart({});
                  
                  // navigate to delivery tracking
                  setClientView("tracking");
                }}
              />
            )}

            {clientView === "tracking" && (
              <ClientTracking
                orderId={activeOrderId}
                customerName={activeClientName}
                totalAmount={activeOrder ? activeOrder.amount : 14500}
                onNavigateToSupportChat={() => setClientView("support_chat")}
                onBackToMenu={() => setClientView("home")}
              />
            )}

            {clientView === "support_chat" && (
              <ClientChat
                initialMessages={supportMessages}
                onBackToTracking={() => setClientView("tracking")}
              />
            )}
          </div>
        ) : (
          /* ADMIN PORTAL VIEWPORT */
          <div className="bg-slate-50 min-h-screen">
            {/* Elegant Responsive Admin Workspace Selector Navbar */}
            <div className="bg-slate-900 text-white sticky top-[62px] z-40 border-b border-slate-750 shadow-md">
              <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-widest font-black text-[#F9A825] flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                    <span>Menu Administration</span>
                  </span>
                  
                  <span className="text-[9px] md:hidden text-gray-400 bg-slate-800 px-2 py-0.5 rounded uppercase font-mono tracking-wider">
                    Dian_Dolima Workspace
                  </span>
                </div>

                {/* Sub-view selection tabs: responsive horizontal list with custom styling */}
                <div className="flex items-center space-x-1 whitespace-nowrap overflow-x-auto pb-1.5 md:pb-0 scrollbar-none self-stretch md:self-auto">
                  {[
                    { key: "dashboard", label: "Dashboard / Stats", icon: <Activity size={13} /> },
                    { key: "products", label: "Gestion des Plats", icon: <ShoppingBag size={13} /> },
                    { key: "drivers", label: "Livreurs GPS", icon: <Users size={13} /> },
                    { key: "driver_chat", label: "Chat Coursiers", icon: <MessageSquare size={13} /> },
                    { key: "reviews", label: "Avis Clients", icon: <Star size={13} /> }
                  ].map((tab) => {
                    const isActive = adminView === tab.key;
                    return (
                      <button
                        key={tab.key}
                        onClick={() => setAdminView(tab.key as any)}
                        className={`flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-bold transition-all active:scale-95 cursor-pointer ${
                          isActive
                            ? "bg-[#E06A22] text-white shadow-md font-extrabold"
                            : "bg-slate-850 hover:bg-slate-800 text-gray-300 hover:text-white border border-slate-750"
                        }`}
                      >
                        {tab.icon}
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {adminView === "dashboard" && (
              <AdminDashboard
                orders={orders}
                onUpdateStatus={handleUpdateOrderStatus}
                onNavigateToView={(view: any) => {
                  if (view === "Gestion des produits") setAdminView("products");
                }}
              />
            )}

            {adminView === "products" && (
              <AdminProducts
                products={products}
                onToggleStock={handleToggleStock}
                onUpdateProduct={handleUpdateProduct}
                onAddProduct={handleAddProduct}
              />
            )}

            {adminView === "drivers" && (
              <AdminDrivers
                drivers={drivers}
                onToggleStatus={handleToggleDriverStatus}
              />
            )}

            {adminView === "driver_chat" && (
              <AdminDriverChat
                drivers={drivers}
                initialMessages={driverMessages}
              />
            )}

            {adminView === "reviews" && (
              <AdminReviews
                reviews={reviews}
                onReplyToReview={handleReplyToReview}
                onToggleHighlight={handleToggleHighlightReview}
                onToggleHide={handleToggleHideReview}
              />
            )}
          </div>
        )}
      </main>

      {/* Synchronized Live Datastore Drawer Footnote block */}
      {isAdminAuthenticated && (
        <footer className="bg-slate-900 border-t border-slate-800 text-xs text-gray-500 py-6 px-4">
          <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center space-x-2.5">
              <Database size={15} className="text-[#E06A22]" />
              <span className="font-semibold text-gray-400">Datastore Dian_Dolima localpersistance : </span>
              <span className="text-[11px] bg-slate-800 text-slate-300 px-2 py-0.6 rounded font-mono">
                {products.length} Produits • {orders.length} Commandes • {reviews.length} Avis
              </span>
            </div>

            <div className="flex items-center space-x-2 text-[11px] text-gray-400">
              <Info size={13} className="text-blue-400 shrink-0" />
              <span>Tous les écrans interactifs ont été reliés à un bus de données réactif.</span>
              <span className="text-slate-700">|</span>
              <button
                onClick={() => {
                  setIsAdminAuthenticated(false);
                  setCurrentRole("client");
                  setClientView("home");
                }}
                className="text-red-400 hover:text-red-300 font-bold flex items-center space-x-1 transition-colors cursor-pointer"
              >
                <Lock size={11} />
                <span>Déconnexion Admin</span>
              </button>
            </div>
          </div>
        </footer>
      )}

    </div>
  );
}
