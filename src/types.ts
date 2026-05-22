/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type ProductCategory = "Snacks" | "Desserts" | "Boissons" | "Entrées";

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number; // in FCFA (or Euro for admin view)
  description: string;
  imageUrl: string;
  inStock: boolean;
}

export type OrderStatus = "Pending" | "Preparing" | "Out for Delivery" | "Delivered";

export interface OrderItem {
  productName: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string; // e.g., "#7801" or "#4589"
  customerName: string;
  status: OrderStatus;
  amount: number; // total in FCFA
  date: string;
  items: OrderItem[];
  estimatedTime?: string; // e.g. "20-30 minutes"
  phone?: string;
  address?: string;
  paymentMethod?: string;
}

export type DriverStatus = "En livraison" | "Disponible" | "Hors ligne";
export type DriverVehicle = "moto" | "fourgon";

export interface Driver {
  id: string;
  name: string;
  status: DriverStatus;
  vehicle: DriverVehicle;
  phone: string;
  email: string;
  rating: number;
  totalDeliveries: number;
  imageUrl: string;
  // coordinate positions for tracking map
  x: number; // 0 to 100 percentage layout position
  y: number; // 0 to 100 percentage layout position
}

export interface Review {
  id: string;
  author: string;
  stars: number;
  comment: string;
  date: string;
  category?: string;
  sentiment: "Positif" | "Neutre" | "Négatif";
  replies?: string[];
  isFeatured?: boolean;
  isHidden?: boolean;
  avatarUrl?: string;
}

export interface Message {
  id: string;
  sender: "client" | "admin" | "driver" | "support";
  senderName: string;
  text: string;
  timestamp: string;
  hasMap?: boolean; // If message shows driver map location link
}
