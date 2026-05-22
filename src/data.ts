/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Order, Driver, Review, Message } from "./types";

// High-quality photos matching African street food & drinks
export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Nems Croustillants",
    category: "Snacks",
    price: 2500,
    description: "Feuilles de riz farcies, servis avec sauce aigre-douce",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80",
    inStock: true
  },
  {
    id: "p2",
    name: "Beignets Soufflés",
    category: "Desserts",
    price: 1500,
    description: "Petits beignets sucrés et légers, parfumés à la vanille (Puff Puff)",
    imageUrl: "https://images.unsplash.com/photo-1530631673369-bc20fdb3228d?auto=format&fit=crop&w=500&q=80",
    inStock: true
  },
  {
    id: "p3",
    name: "Fataya à la Viande",
    category: "Snacks",
    price: 2000,
    description: "Chausson frit farci à la viande de bœuf hachée avec légumes et épices locales",
    imageUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=500&q=80",
    inStock: true
  },
  {
    id: "p4",
    name: "Thiakry Onctueux",
    category: "Desserts",
    price: 3000,
    description: "Dessert traditionnel ouest-africain de couscous de mil avec yaourt onctueux et lait caillé",
    imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=500&q=80",
    inStock: true
  },
  {
    id: "p5",
    name: "Sandwich Poulet Braisé",
    category: "Snacks",
    price: 4500,
    description: "Baguette croustillante garnie de poulet mariné grillé au feu de bois, crudités et sauce secrète",
    imageUrl: "https://images.unsplash.com/photo-1509722747041-616f39b57569?auto=format&fit=crop&w=500&q=80",
    inStock: true
  },
  {
    id: "p6",
    name: "Nems au Poulet",
    category: "Entrées",
    price: 3250, // 5.00€ translated
    description: "Délicieux nems dorés farcis au poulet tendre et champignons noirs",
    imageUrl: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?auto=format&fit=crop&w=500&q=80",
    inStock: true
  },
  {
    id: "p7",
    name: "Pastels à la Viande",
    category: "Entrées",
    price: 2900, // 4.50€ translated
    description: "Délicieux chaussons farcis à la viande hachée, oignons caramélisés et épices",
    imageUrl: "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=500&q=80",
    inStock: false // Rupture de stock as in Screen 3
  },
  {
    id: "p8",
    name: "Jus de Bissap (50cl)",
    category: "Boissons",
    price: 1950, // 3.00€ translated
    description: "Infusion rafraîchissante de fleurs de bissap (hibiscus) séchées, parfumée à la menthe et fleur d'oranger",
    imageUrl: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=500&q=80",
    inStock: true
  }
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: "#7801",
    customerName: "Amina Diallo",
    status: "Pending",
    amount: 25000,
    date: "Aujourd'hui, 11:30",
    items: [
      { productName: "Sandwich Poulet Braisé", quantity: 3, price: 4500 },
      { productName: "Thiakry Onctueux", quantity: 3, price: 3000 },
      { productName: "Nems Croustillants", quantity: 1, price: 2500 }
    ],
    phone: "+221 77 564 33 22",
    address: "Plateau, Rue Carnot, Dakar",
    paymentMethod: "Wave"
  },
  {
    id: "#7802",
    customerName: "Kwame Mensah",
    status: "Preparing",
    amount: 18500,
    date: "Aujourd'hui, 11:05",
    items: [
      { productName: "Fataya à la Viande", quantity: 4, price: 2000 },
      { productName: "Beignets Soufflés", quantity: 5, price: 1500 },
      { productName: "Jus de Bissap (50cl)", quantity: 2, price: 1500 }
    ],
    phone: "+221 78 123 45 67",
    address: "Almadies, Lot 14, Dakar",
    paymentMethod: "Orange Money"
  },
  {
    id: "#7803",
    customerName: "Fatou Diop",
    status: "Out for Delivery",
    amount: 32000,
    date: "Aujourd'hui, 10:45",
    items: [
      { productName: "Poulet Yassa", quantity: 4, price: 5000 },
      { productName: "Riz Jollof", quantity: 2, price: 6000 }
    ],
    phone: "+221 70 888 99 77",
    address: "Mermoz, Villa 452, Dakar",
    paymentMethod: "Carte bancaire"
  },
  {
    id: "#4589",
    customerName: "Omar Sy",
    status: "Preparing",
    amount: 13500,
    date: "Aujourd'hui, 12:40",
    items: [
      { productName: "Nems Croustillants", quantity: 2, price: 2500 },
      { productName: "Sandwich Poulet Braisé", quantity: 2, price: 4500 }
    ],
    phone: "+221 77 452 89 11",
    address: "Fann Résidence, Villa 21",
    paymentMethod: "Paiement à la livraison"
  }
];

export const INITIAL_DRIVERS: Driver[] = [
  {
    id: "d1",
    name: "Karim Benali",
    status: "En livraison",
    vehicle: "moto",
    phone: "+221 77 123 45 67",
    email: "karim.benali@dian-dolima.com",
    rating: 4.8,
    totalDeliveries: 1240,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    x: 45,
    y: 48
  },
  {
    id: "d2",
    name: "Youssef Tine",
    status: "Disponible",
    vehicle: "fourgon",
    phone: "+221 77 456 78 90",
    email: "youssef.tine@dian-dolima.com",
    rating: 4.9,
    totalDeliveries: 3410,
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    x: 70,
    y: 35
  },
  {
    id: "d3",
    name: "Lewan Gomis",
    status: "Hors ligne",
    vehicle: "moto",
    phone: "+221 78 321 65 43",
    email: "lewan.gomis@dian-dolima.com",
    rating: 4.5,
    totalDeliveries: 890,
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    x: 35,
    y: 65
  },
  {
    id: "d4",
    name: "Uonkel Adebayo",
    status: "Disponible",
    vehicle: "fourgon",
    phone: "+221 76 987 65 43",
    email: "uonkel.adebayo@dian-dolima.com",
    rating: 4.7,
    totalDeliveries: 1210,
    imageUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=300&q=80",
    x: 55,
    y: 25
  },
  {
    id: "d5",
    name: "Kofi Mensah",
    status: "Hors ligne",
    vehicle: "moto",
    phone: "+221 77 222 33 44",
    email: "kofi@dian-dolima.com",
    rating: 4.6,
    totalDeliveries: 450,
    imageUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80",
    x: 20,
    y: 80
  },
  {
    id: "d6",
    name: "Moussa Diop",
    status: "En livraison",
    vehicle: "moto",
    phone: "+221 77 123 45 67",
    email: "moussa.diop@dian-dolima.com",
    rating: 4.9,
    totalDeliveries: 4521,
    imageUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
    x: 60,
    y: 52
  },
  {
    id: "d7",
    name: "Lava Sow",
    status: "Disponible",
    vehicle: "moto",
    phone: "+221 78 555 44 22",
    email: "lava.sow@dian-dolima.com",
    rating: 4.8,
    totalDeliveries: 1530,
    imageUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80",
    x: 80,
    y: 40
  },
  {
    id: "d8",
    name: "Matu Sene",
    status: "Hors ligne",
    vehicle: "moto",
    phone: "+221 76 444 33 11",
    email: "matu.sene@dian-dolima.com",
    rating: 4.2,
    totalDeliveries: 310,
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
    x: 15,
    y: 45
  },
  {
    id: "d9",
    name: "Omar Benali", // Screen 7 details
    status: "Disponible",
    vehicle: "moto",
    phone: "+212 612-345678",
    email: "omar.benali@dian-dolima.com",
    rating: 4.9,
    totalDeliveries: 4521,
    imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
    x: 48,
    y: 50
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: "r1",
    author: "Jean D.",
    stars: 5,
    comment: "Les pastels étaient incroyables! Très bonne expérience.",
    date: "Il y a 2h",
    sentiment: "Positif",
    replies: ["Merci beaucoup Jean ! Un plaisir de vous régaler !"],
    isFeatured: true,
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "r2",
    author: "Marie L.",
    stars: 4,
    comment: "Livraison rapide, mais un peu froid. Sinon délicieux.",
    date: "Hier",
    sentiment: "Positif",
    replies: [],
    avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "r3",
    author: "Paul G.",
    stars: 3,
    comment: "Correct, mais je m'attendais à mieux. Manque d'épices sur les nems.",
    date: "Il y a 2 jours",
    sentiment: "Neutre",
    replies: ["Nous prenons note de votre avis pour améliorer notre assaisonnement."],
    avatarUrl: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "r4",
    author: "Sophie M.", // From slider home screen
    stars: 5,
    comment: "Absolument délicieux ! La livraison a été incroyablement rapide et les plats étaient encore chauds. Je recommande vivement !",
    date: "Il y a 3 jours",
    sentiment: "Positif",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: "r5",
    author: "Thomas L.", // From slider home screen
    stars: 5,
    comment: "Une expérience fantastique. Les saveurs sont authentiques. Service client au top !",
    date: "Il y a 4 jours",
    sentiment: "Positif",
    avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
  }
];

export const INITIAL_CHAT_MESSAGES: Message[] = [
  {
    id: "m1",
    sender: "support",
    senderName: "Support Admin",
    text: "Bonjour, comment puis-je vous aider aujourd'hui ?",
    timestamp: "14:30"
  },
  {
    id: "m2",
    sender: "client",
    senderName: "Client",
    text: "Je viens d'arriver au restaurant pour la commande #4589.",
    timestamp: "14:32"
  },
  {
    id: "m3",
    sender: "support",
    senderName: "Support Admin",
    text: "Parfait. Le temps d'attente estimé est de 5 minutes.",
    timestamp: "14:33"
  },
  {
    id: "m4",
    sender: "client",
    senderName: "Client",
    text: "D'accord, merci. Je patiente.",
    timestamp: "14:34"
  }
];

export const DRIVER_CHAT_MESSAGES: Message[] = [
  {
    id: "dm1",
    sender: "admin",
    senderName: "Dian_Dolima Admin",
    text: "Bonjour Moussa. Où en est la commande #456?",
    timestamp: "10:25"
  },
  {
    id: "dm2",
    sender: "driver",
    senderName: "Moussa Diop",
    text: "Bonjour Chef. Je suis en route, arrivée prévue dans 10 min. Voici ma position.",
    timestamp: "10:28",
    hasMap: true
  }
];
