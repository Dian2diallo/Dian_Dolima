/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Plus, Search, HelpCircle, Edit2, Check, RefreshCw, X, Image as ImageIcon } from "lucide-react";
import { Product, ProductCategory } from "../types";

interface AdminProductsProps {
  products: Product[];
  onToggleStock: (id: string) => void;
  onUpdateProduct: (updated: Product) => void;
  onAddProduct: (created: Product) => void;
}

export default function AdminProducts({
  products,
  onToggleStock,
  onUpdateProduct,
  onAddProduct
}: AdminProductsProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // New product form states
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newCategory, setNewCategory] = useState<ProductCategory>("Snacks");
  const [newPrice, setNewPrice] = useState(2500);
  const [newImg, setNewImg] = useState("");

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEditClick = (p: Product) => {
    setEditingProduct({ ...p });
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      onUpdateProduct(editingProduct);
      setEditingProduct(null);
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName) return;

    const created: Product = {
      id: "p-custom-" + Date.now(),
      name: newName,
      description: newDesc || "Délicieux produit préparé avec amour.",
      category: newCategory,
      price: Number(newPrice) || 1500,
      imageUrl: newImg || "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80",
      inStock: true
    };

    onAddProduct(created);
    setShowAddModal(false);
    
    // reset form
    setNewName("");
    setNewDesc("");
    setNewPrice(2500);
    setNewImg("");
  };

  return (
    <div className="bg-slate-50 min-h-screen py-6 px-4 max-w-5xl mx-auto space-y-6">
      
      {/* Upper bar with buttons matching Screen 3 */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b pb-4 border-gray-100">
        <div>
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight flex items-center space-x-2">
            <span>Gestion des Produits</span>
          </h2>
          <p className="text-xs text-gray-500 mt-1">Activer ou suspendre des spécialités culinaires du menu</p>
        </div>

        <button 
          onClick={() => setShowAddModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-5 py-2.5 rounded-full text-xs shadow-sm inline-flex items-center space-x-1.5 transition-all self-start sm:self-auto cursor-pointer active:scale-95"
        >
          <Plus size={15} />
          <span>Ajouter un produit</span>
        </button>
      </div>

      {/* Product Search matching Screen 3 styling */}
      <div className="relative">
        <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400">
          <Search size={18} />
        </span>
        <input 
          type="text" 
          placeholder="Rechercher un produit..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3.5 bg-white border border-gray-250 rounded-xl text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 shadow-2xs"
        />
      </div>

      {/* Main product list details as in Screen 3 */}
      <div className="bg-white rounded-xl border border-gray-150 shadow-sm overflow-hidden divide-y divide-gray-100">
        {filteredProducts.map((p) => {
          // Format price to display nicely in euro equivalent or FCFA according to wireframe screen 3
          // In Screen 3: "Prix: 4,50€" or custom currency. Let's make it look authentic and configurable!
          const displayPrice = p.price >= 1000 ? `${p.price.toLocaleString()} FCFA` : `${p.price.toFixed(2).replace('.', ',')}€`;
          
          return (
            <div 
              key={p.id}
              className="p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors"
            >
              {/* Product Info columns */}
              <div 
                className="flex items-center space-x-4 flex-1 cursor-pointer"
                onClick={() => handleEditClick(p)}
              >
                <img 
                  src={p.imageUrl} 
                  alt={p.name} 
                  className="w-14 h-14 rounded-lg object-cover bg-gray-100 shadow-2xs shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div className="space-y-1">
                  <h4 className="font-bold text-gray-900 text-sm leading-snug">{p.name}</h4>
                  <p className="text-xs text-gray-500 font-medium">Catégorie: <span className="text-gray-700">{p.category}</span></p>
                  <p className="text-xs font-semibold text-gray-500">Prix: <span className="text-blue-600 font-bold">{displayPrice}</span></p>
                </div>
              </div>

              {/* Toggle Stock Switch and Edit tools */}
              <div className="flex items-center space-x-4">
                
                {/* Visual Custom Toggle Slider matching exact format of Screen 3 */}
                <div className="flex items-center space-x-2">
                  <span className={`text-[11px] font-bold tracking-tight uppercase ${p.inStock ? "text-green-600" : "text-rose-500"}`}>
                    {p.inStock ? "En stock" : "Rupture de stock"}
                  </span>
                  
                  {/* Real Toggle Component */}
                  <button
                    type="button"
                    onClick={() => onToggleStock(p.id)}
                    className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      p.inStock ? "bg-green-500" : "bg-red-500"
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        p.inStock ? "translate-x-5" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>

                {/* Edit Button icon */}
                <button 
                  onClick={() => handleEditClick(p)}
                  className="p-1 px-2.5 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 hover:text-gray-900 rounded-lg text-xs font-semibold transition-all"
                  title="Modifier les détails"
                >
                  <Edit2 size={13} className="inline mr-1" />
                  <span>Détails</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* PRODUCT EDIT MODAL DRAWER match Screen 3 on right bottom */}
      {editingProduct && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-3xs z-50 flex justify-end items-end sm:items-center sm:justify-center p-4">
          <div className="bg-white rounded-t-2xl sm:rounded-2xl w-full max-w-sm p-6 shadow-2xl relative border border-gray-100 animate-in slide-in-from-right duration-250">
            
            {/* Close */}
            <button 
              onClick={() => setEditingProduct(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1"
            >
              <X size={18} />
            </button>

            <h3 className="font-bold text-gray-900 text-[15px] mb-1">Modifier le produit</h3>
            <p className="text-[10px] text-gray-400 mb-4 uppercase tracking-wider">Édition de l'offre Dian_Dolima</p>

            <form onSubmit={handleSaveEdit} className="space-y-4">
              
              {/* Product Details Section */}
              <div className="space-y-3.5 bg-gray-50/50 p-3 rounded-xl border border-gray-150">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Détails du produit</span>
                
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Nom</label>
                  <input 
                    type="text" 
                    required
                    value={editingProduct.name}
                    onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Description</label>
                  <textarea 
                    rows={2}
                    required
                    value={editingProduct.description}
                    onChange={(e) => setEditingProduct({ ...editingProduct, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Catégorie</label>
                    <select
                      value={editingProduct.category}
                      onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value as ProductCategory })}
                      className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none"
                    >
                      <option value="Snacks">Snacks</option>
                      <option value="Desserts">Desserts</option>
                      <option value="Boissons">Boissons</option>
                      <option value="Entrées">Entrées</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Prix (€ ou FCFA)</label>
                    <input 
                      type="number" 
                      required
                      value={editingProduct.price}
                      onChange={(e) => setEditingProduct({ ...editingProduct, price: Number(e.target.value) })}
                      className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>

              {/* Product image block matching Screen 3 */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-gray-500 uppercase block">Image du produit</span>
                <div className="flex items-center space-x-3 bg-gray-50 p-2.5 rounded-lg border border-gray-150">
                  <img 
                    src={editingProduct.imageUrl} 
                    alt="Preview" 
                    className="w-12 h-12 rounded-lg object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="flex-1">
                    <p className="text-[10px] text-gray-400 truncate">{editingProduct.imageUrl.split("photo-")[1]?.slice(0, 20) || "Image par défaut"}</p>
                    <button 
                      type="button"
                      onClick={() => {
                        const urls = [
                          "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
                          "https://images.unsplash.com/photo-1530631673369-bc20fdb3228d?auto=format&fit=crop&w=500&q=80",
                          "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80",
                          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80"
                        ];
                        const next = urls[Math.floor(Math.random() * urls.length)];
                        setEditingProduct({ ...editingProduct, imageUrl: next });
                      }}
                      className="text-xs font-bold text-blue-600 hover:underline mt-0.5"
                    >
                      Changer l'image
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors shadow-md uppercase tracking-wider"
              >
                Enregistrer les modifications
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD NEW PRODUCT DIALOG MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-3xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl relative border border-gray-100 animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setShowAddModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1"
            >
              <X size={18} />
            </button>

            <h3 className="font-bold text-gray-900 text-base mb-1">Nouveau produit</h3>
            <p className="text-[10px] text-gray-400 mb-4 uppercase tracking-wider">Création dans le catalogue Dian_Dolima</p>

            <form onSubmit={handleCreateProduct} className="space-y-4">
              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Nom du plat</label>
                <input 
                  type="text" 
                  required
                  placeholder="Ex: Pastel de poisson"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Description culinaire</label>
                <textarea 
                  rows={2}
                  placeholder="Croquant feuilleté farci au thon épicé..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Catégorie</label>
                  <select
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ProductCategory)}
                    className="w-full px-2 py-2 border border-gray-200 rounded-lg text-xs bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Snacks">Snacks</option>
                    <option value="Desserts">Desserts</option>
                    <option value="Boissons">Boissons</option>
                    <option value="Entrées">Entrées</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Prix (FCFA)</label>
                  <input 
                    type="number" 
                    required
                    value={newPrice}
                    onChange={(e) => setNewPrice(Number(e.target.value))}
                    className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">URL Photo (Optionnelle)</label>
                <input 
                  type="url" 
                  placeholder="https://..."
                  value={newImg}
                  onChange={(e) => setNewImg(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="text-[10px] font-bold text-gray-500 uppercase block mb-1">Ou choisir de délicieux visuels prédéfinis :</label>
                <div className="grid grid-cols-4 gap-2 mt-1.5 bg-gray-55 p-2 rounded-xl border border-gray-200">
                  {[
                    { name: "Pastels", url: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80" },
                    { name: "Fataya", url: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80" },
                    { name: "Thieb / Riz", url: "https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=500&q=80" },
                    { name: "Nems", url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80" },
                    { name: "Bissap", url: "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=500&q=80" },
                    { name: "Thiakry", url: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80" },
                    { name: "Beignets", url: "https://images.unsplash.com/photo-1530631673369-bc20fdb3228d?auto=format&fit=crop&w=500&q=80" },
                    { name: "Chawarma", url: "https://images.unsplash.com/photo-1604152135912-04a022e23696?auto=format&fit=crop&w=500&q=80" }
                  ].map((preset) => (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => setNewImg(preset.url)}
                      className={`relative rounded-lg overflow-hidden h-10 border-2 transition-all cursor-pointer ${
                        newImg === preset.url ? "border-blue-600 scale-105 shadow-sm" : "border-transparent opacity-75 hover:opacity-100"
                      }`}
                      title={preset.name}
                    >
                      <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" />
                      <span className="absolute inset-x-0 bottom-0 bg-black/75 text-[8px] text-white font-bold py-0.5 text-center truncate px-0.5">
                        {preset.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors shadow-md uppercase tracking-wide"
              >
                Ajouter au catalogue
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
