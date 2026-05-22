/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { Search, MapPin, Paperclip, Image, Smile, Send, ChevronLeft, Navigation, MessageSquare } from "lucide-react";
import { Driver, Message } from "../types";

interface AdminDriverChatProps {
  drivers: Driver[];
  initialMessages: Message[];
}

export default function AdminDriverChat({ drivers, initialMessages }: AdminDriverChatProps) {
  const [selectedDriver, setSelectedDriver] = useState<Driver>(drivers[5] || drivers[0]); // Default to Moussa Diop (drivers[5]) as in Screen 2
  const [driverMessages, setDriverMessages] = useState<{ [driverId: string]: Message[] }>({
    "d6": initialMessages, // Moussa Diop initial messages
  });
  const [searchVal, setSearchVal] = useState("");
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Initialize messages for other drivers if empty
  useEffect(() => {
    drivers.forEach(d => {
      if (!driverMessages[d.id]) {
        setDriverMessages(prev => ({
          ...prev,
          [d.id]: [
            {
              id: `init-${d.id}`,
              sender: "driver",
              senderName: d.name,
              text: d.status === "Disponible" ? "Je suis disponible pour une nouvelle course Chef !" : "Service fini pour aujourd'hui, à demain !",
              timestamp: "09:45"
            }
          ]
        }));
      }
    });
  }, [drivers]);

  // Roll scroll
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedDriver, driverMessages, isTyping]);

  const activeMessages = driverMessages[selectedDriver.id] || [];

  const handleSend = () => {
    if (!inputText.trim()) return;

    const newMsg: Message = {
      id: "admin-m-" + Date.now(),
      sender: "admin",
      senderName: "Dian_Dolima Admin",
      text: inputText,
      timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    };

    setDriverMessages(prev => ({
      ...prev,
      [selectedDriver.id]: [...(prev[selectedDriver.id] || []), newMsg]
    }));
    setInputText("");

    // Simulate driver typing and automated reply
    setIsTyping(true);
    setTimeout(() => {
      const responses = [
        "Bien reçu Chef. Je m'en occupe tout de suite !",
        "Je viens de récupérer les colis, j'arrive dans 5 min.",
        "Il y a un peu d'embouteillage sur l'Avenue Bourguiba, j'arrive bientôt !",
        "Le client est ravi, la livraison est validée. Prêt pour la prochaine !"
      ];
      const randomReply = responses[Math.floor(Math.random() * responses.length)];

      const replyMsg: Message = {
        id: "driver-m-" + Date.now(),
        sender: "driver",
        senderName: selectedDriver.name,
        text: randomReply,
        timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
      };

      setDriverMessages(prev => ({
        ...prev,
        [selectedDriver.id]: [...(prev[selectedDriver.id] || []), replyMsg]
      }));
      setIsTyping(false);
    }, 1400);
  };

  const filteredDrivers = drivers.filter(d => 
    d.name.toLowerCase().includes(searchVal.toLowerCase()) || 
    d.status.toLowerCase().includes(searchVal.toLowerCase())
  );

  return (
    <div className="bg-[#FAF9F6] min-h-screen py-4 px-4 max-w-5xl mx-auto">
      
      {/* Title Header bar */}
      <div className="bg-white rounded-xl border border-gray-150 p-4 mb-4 flex items-center justify-between shadow-2xs">
        <div>
          <h2 className="text-base font-extrabold text-gray-900 tracking-tight flex items-center space-x-2">
            <span>'Dian_Dolima' Admin-Driver Chat Center</span>
          </h2>
          <p className="text-[11px] text-gray-400 mt-0.5">Messagerie directe bidirectionnelle avec la flotte de coursiers</p>
        </div>
        <div className="flex items-center space-x-1.5 bg-green-50 text-green-700 px-2.5 py-1 rounded-full text-[10px] font-bold">
          <span className="w-2 h-2 rounded-full bg-green-600 animate-ping"></span>
          <span>Gateway Online</span>
        </div>
      </div>

      {/* Screen 2 Frame grid: Sidebar listing left + Chat on right */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-md min-h-[500px]">
        
        {/* Left list directory column: 4 units */}
        <div className="md:col-span-4 border-r border-gray-200 flex flex-col bg-[#FDFCF7]/50">
          
          {/* Search bar inside list column as in Screen 2 */}
          <div className="p-3 border-b">
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-2.5 flex items-center text-gray-400">
                <Search size={16} />
              </span>
              <input 
                type="text" 
                placeholder="Search"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                className="w-full pl-8 pr-3 py-2 bg-gray-100 rounded-xl text-xs text-gray-850 placeholder-gray-400 focus:outline-none"
              />
            </div>
          </div>

          {/* List scroll of conversations */}
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100 max-h-[420px]">
            {filteredDrivers.map((d) => {
              const isSelected = selectedDriver.id === d.id;
              const hasLightColor = d.status === "En livraison" ? "bg-green-550" : d.status === "Disponible" ? "bg-sky-500" : "bg-gray-400";
              const lastMsg = d.id === "d6" ? "Re: Commande #456..." : d.status === "Disponible" ? "Prête pour la prochaine." : "À demain.";
              
              return (
                <div 
                  key={d.id}
                  onClick={() => setSelectedDriver(d)}
                  className={`p-3 flex items-center justify-between cursor-pointer transition-all hover:bg-slate-50 ${
                    isSelected ? "bg-[#EDE9DF]" : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src={d.imageUrl} 
                        alt={d.name} 
                        className="w-10 h-10 rounded-full object-cover shadow-2xs border border-white"
                        referrerPolicy="no-referrer"
                      />
                      <span className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                        d.status === "En livraison" ? "bg-green-500" : d.status === "Disponible" ? "bg-sky-500" : "bg-gray-400"
                      }`} />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-xs">
                        {d.name.split(" ")[0]} <span className="text-[10px] text-gray-400 font-medium">- {d.status}</span>
                      </p>
                      <p className="text-[11px] text-gray-500 font-medium truncate max-w-[140px]">{lastMsg}</p>
                    </div>
                  </div>

                  <span className="text-[10px] text-gray-400 font-semibold self-start mt-0.5">
                    {d.status === "Hors ligne" ? "Hier" : "10:30"}
                  </span>
                </div>
              );
            })}
          </div>

        </div>

        {/* Right Active Conversation Panel: 8 units */}
        <div className="md:col-span-8 flex flex-col justify-between bg-white h-[500px]">
          
          {/* Active driver contact raw header details */}
          <div className="px-5 py-3.5 border-b border-gray-100 bg-[#FAF9F6]/30 flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-gray-900 text-sm">{selectedDriver.name}</h3>
              <p className="text-[11px] font-semibold text-gray-400 mt-0.5">{selectedDriver.phone}</p>
            </div>

            <span className="bg-orange-100 text-[#E06A22] text-[10px] font-bold px-2 py-0.5 rounded uppercase">
              {selectedDriver.status}
            </span>
          </div>

          {/* Messages Feed View Block */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4 max-h-[340px]">
            {activeMessages.map((m) => {
              const isAdmin = m.sender === "admin";
              return (
                <div key={m.id} className={`flex flex-col max-w-[75%] ${isAdmin ? "ml-auto items-end animate-in fade-in cursor-pointer" : "mr-auto items-start animate-in fade-in"}`}>
                  
                  {/* Bubble content matching orange block color exactly as Screen 2 */}
                  <div className={`p-3 rounded-2xl text-xs leading-normal shadow-2xs relative ${
                    isAdmin 
                      ? "bg-[#EB8A2F] text-white rounded-tr-2xs font-medium" 
                      : "bg-[#F3F2EE] text-gray-800 rounded-tl-2xs border border-[#DFE2E6]"
                  }`}>
                    <p>{m.text}</p>
                    
                    {/* If message specifies has map location (Moussa map link in Screen 2) */}
                    {m.hasMap && (
                      <div className="mt-2.5 rounded-xl border border-gray-250 bg-white shadow-2xs p-0.5 cursor-pointer hover:border-orange-500 overflow-hidden max-w-[180px] sm:max-w-[210px] h-[90px] relative">
                        {/* Apple maps miniature mockup design inside Screen 2 */}
                        <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                          <rect width="250" height="150" fill="#E8F0FE" />
                          <line x1="40" y1="0" x2="40" y2="150" stroke="#FFFFFF" strokeWidth="8" />
                          <line x1="0" y1="50" x2="250" y2="50" stroke="#FFFFFF" strokeWidth="8" />
                          <circle cx="110" cy="50" r="14" fill="#FFE0B2" opacity="0.6" />
                        </svg>
                        
                        {/* Orange delivery pin pinpointed */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                          <div className="w-5.5 h-5.5 bg-[#E06A22] text-white rounded-full flex items-center justify-center text-[10px] font-bold shadow-sm">📍</div>
                        </div>

                        <span className="absolute bottom-1.5 left-1.5 bg-white/80 text-[8px] font-bold text-gray-500 px-1 py-0.2 rounded-xs select-none">
                          🍎 Maps
                        </span>
                      </div>
                    )}

                    <span className={`text-[9px] block mt-1.5 text-right font-medium ${
                      isAdmin ? "text-white/65" : "text-gray-400"
                    }`}>
                      {m.timestamp}
                    </span>
                  </div>

                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center space-x-1 bg-gray-100 border border-gray-150 rounded-xl px-3 py-2 mr-auto text-[10px] text-gray-400 width-auto self-start">
                <span>Le coursier saisit un message...</span>
              </div>
            )}
            
            <div ref={scrollRef} />
          </div>

          {/* Footer attachments and Send trigger panel exactly as Screen 2 layout */}
          <div className="px-4 py-3 bg-[#FAF8F5] border-t border-gray-200 flex items-center space-x-2.5">
            {/* Action attachments buttons */}
            <div className="flex items-center space-x-1.5 text-gray-400">
              <button 
                onClick={() => alert("Ajouter une pièce jointe")}
                className="hover:text-amber-600 p-1 bg-white border rounded-lg transition-transform hover:scale-105"
                title="Pièce jointe"
              >
                <Paperclip size={14} />
              </button>
              <button 
                onClick={() => alert("Envoyer une photo de livraison")}
                className="hover:text-amber-600 p-1 bg-white border rounded-lg transition-transform hover:scale-105"
                title="Photo"
              >
                <Image size={14} />
              </button>
              <button 
                onClick={() => {
                  setInputText("Voici ma position sur l'axe principal.");
                  handleSend();
                }}
                className="hover:text-amber-600 p-1 bg-white border rounded-lg transition-transform hover:scale-105"
                title="Partager Gps"
              >
                <MapPin size={14} />
              </button>
            </div>

            {/* Input box */}
            <input 
              type="text" 
              placeholder="Type a message..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 px-3.5 py-2 border rounded-xl text-xs bg-white text-gray-850 placeholder-gray-400 focus:outline-none focus:border-orange-500"
            />
            
            <button 
              onClick={handleSend}
              className="bg-[#D37F5D] hover:bg-orange-600 text-white font-bold py-2 px-4 rounded-xl text-xs tracking-wider uppercase transition-all shadow-sm active:scale-95 cursor-pointer"
            >
              Send
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
