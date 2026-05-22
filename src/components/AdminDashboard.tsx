/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, ShoppingBag, Users, Award, Coffee, RefreshCw, Layers } from "lucide-react";
import { Order } from "../types";

// Chart data mimicking Screen 9 Sales Overview Weekly Revenue
const WEEKLY_REVENUE_DATA = [
  { day: "Mon", revenue: 80000 },
  { day: "Tue", revenue: 110000 },
  { day: "Wed", revenue: 95000 },
  { day: "Thu", revenue: 140000 },
  { day: "Fri", revenue: 180000 },
  { day: "Sat", revenue: 120000 },
  { day: "Sun", revenue: 160000 }
];

interface AdminDashboardProps {
  orders: Order[];
  onUpdateStatus: (id: string, newStatus: any) => void;
  onNavigateToView: (view: string) => void;
}

export default function AdminDashboard({ orders, onUpdateStatus, onNavigateToView }: AdminDashboardProps) {
  
  // Stats from Screen 9
  const stats = [
    {
      title: "Total Sales (FCFA)",
      value: "1,520,000 FCFA",
      trend: "↑ 12.4%",
      color: "text-emerald-600 bg-emerald-50",
      icon: TrendingUp
    },
    {
      title: "Number of Orders",
      value: "324",
      trend: "+18 this week",
      color: "text-[#E06A22] bg-orange-50",
      icon: ShoppingBag
    },
    {
      title: "New Customers",
      value: "45",
      trend: "+8 today",
      color: "text-blue-600 bg-blue-50",
      icon: Users
    },
    {
      title: "Top Selling Product",
      value: "Fataya à la Viande",
      trend: "62 orders",
      color: "text-amber-600 bg-amber-50",
      icon: Coffee
    }
  ];

  // Map state badge style according to screenshot 9
  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
        return "bg-orange-50 text-orange-600 border border-orange-100";
      case "Preparing":
        return "bg-yellow-50 text-yellow-600 border border-yellow-105";
      case "Out for Delivery":
        return "bg-emerald-50 text-emerald-650 border border-emerald-100";
      case "Delivered":
        return "bg-gray-100 text-gray-600 border border-gray-200";
      default:
        return "bg-gray-100 text-gray-550";
    }
  };

  const getStatusLabelText = (status: string) => {
    switch (status) {
      case "Pending": return "En attente";
      case "Preparing": return "Préparation";
      case "Out for Delivery": return "En livraison";
      case "Delivered": return "Livrée";
      default: return status;
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-12">
      {/* Top Welcome Title */}
      <div className="bg-white border-b border-gray-200 px-6 py-5 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 tracking-tight">Dian_Dolima Admin</h1>
          <p className="text-xs text-gray-500 mt-0.5">Tableau de bord de gestion et d'analyse financière</p>
        </div>
        <button 
          onClick={() => window.location.reload()}
          className="bg-gray-50 border border-gray-200 p-2 rounded-lg text-gray-500 hover:text-[#E06A22] transition-colors"
          title="Rafraîchir les données"
        >
          <RefreshCw size={16} />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
        
        {/* Statistics Grid Matrix matching layout of screen 9 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((st, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-2xs flex items-center justify-between">
              <div>
                <span className="text-xs text-gray-500 font-medium block">{st.title}</span>
                <span className="text-xl font-black text-gray-950 block mt-1.5 leading-none">{st.value}</span>
                <span className="text-[10px] font-semibold text-emerald-600 mt-1 block">{st.trend}</span>
              </div>
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${st.color}`}>
                <st.icon size={22} className="stroke-[2.5]" />
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic Area Chart Block mimicking Screen 9 Graph */}
        <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-2xs">
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-gray-50">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-tight">Sales Overview</h3>
              <p className="text-xs text-gray-500">Weekly Revenue - Total this week: <strong className="text-[#E06A22]">885K FCFA</strong></p>
            </div>
            
            <div className="flex items-center space-x-2">
              <span className="w-3 h-3 bg-[#E06A22] rounded-xs inline-block"></span>
              <span className="text-[11px] font-medium text-gray-500">Revenu global</span>
            </div>
          </div>

          <div className="h-[230px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={WEEKLY_REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#E06A22" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#E06A22" stopOpacity={0.01}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#ECEFF1" />
                <XAxis dataKey="day" stroke="#90A4AE" fontSize={11} tickLine={false} />
                <YAxis stroke="#90A4AE" fontSize={10} tickLine={false} tickFormatter={(val) => `${val/1000}k`} />
                <Tooltip 
                  formatter={(val: number) => [`${val.toLocaleString()} FCFA`, "Revenu"]}
                  contentStyle={{ backgroundColor: "#1e293b", color: "#fff", borderRadius: "8px", fontSize: "11px" }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#E06A22" 
                  strokeWidth={3} 
                  fillOpacity={0.8} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders Listing Table matching layout in Screen 9 perfectly */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-2xs overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-150 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider">Recent Orders</h3>
              <p className="text-[11px] text-gray-500">Mettre à jour le statut de préparation ou livraison</p>
            </div>
            
            <button 
              onClick={() => onNavigateToView("Gestion des produits")}
              className="bg-[#E06A22]/10 hover:bg-[#E06A22]/20 text-[#E06A22] text-xs font-bold px-3.5 py-1.5 rounded-lg transition-colors"
            >
              Gérer les produits
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-500 text-[10px] uppercase font-bold tracking-wider border-b border-gray-100">
                  <th className="py-3 px-5">Order ID</th>
                  <th className="py-3 px-5">Customer Name</th>
                  <th className="py-3 px-5">Status</th>
                  <th className="py-3 px-5 text-right">Amount</th>
                  <th className="py-3 px-5 text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50 text-xs text-gray-700">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-gray-50/55 transition-colors">
                    <td className="py-3.5 px-5 font-bold text-gray-900">{ord.id}</td>
                    <td className="py-3.5 px-5 font-semibold text-gray-800">{ord.customerName}</td>
                    <td className="py-3.5 px-5">
                      <span className={`px-2.5 py-0.8 rounded-full text-[10px] font-bold ${getStatusBadge(ord.status)}`}>
                        {getStatusLabelText(ord.status)}
                      </span>
                    </td>
                    <td className="py-3.5 px-5 text-right font-bold text-gray-950">
                      {ord.amount.toLocaleString()} FCFA
                    </td>
                    <td className="py-3.5 px-5 text-center">
                      <div className="flex items-center justify-center space-x-1">
                        <select
                          value={ord.status}
                          onChange={(e) => onUpdateStatus(ord.id, e.target.value as any)}
                          className="bg-gray-50 hover:bg-gray-100 border border-gray-200 text-[11px] font-bold rounded-md px-2 py-1 text-gray-700 focus:outline-none"
                        >
                          <option value="Pending">En attente</option>
                          <option value="Preparing">Préparation</option>
                          <option value="Out for Delivery">En livraison</option>
                          <option value="Delivered">Livrée</option>
                        </select>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}
