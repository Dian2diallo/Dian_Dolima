/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import { ChevronLeft, Camera, Send, Image, MapPin, AlertCircle, CheckCircle } from "lucide-react";
import { Message } from "../types";

interface ClientChatProps {
  initialMessages: Message[];
  onBackToTracking: () => void;
}

export default function ClientChat({ initialMessages, onBackToTracking }: ClientChatProps) {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const newMsg: Message = {
      id: "m-" + Date.now(),
      sender: "client",
      senderName: "Client",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputText("");

    // Simulate smart support replies
    setIsTyping(true);
    setTimeout(() => {
      let replyText = "Nous transmettons immédiatement cette information au livreur. Merci de votre retour !";
      
      if (textToSend.includes("récupérée") || textToSend.includes("#4589")) {
        replyText = "Génial ! Bonne route pour la livraison. N'oubliez pas de rouler prudemment !";
      } else if (textToSend.includes("Arrivé")) {
        replyText = "Parfait, le client est informé de votre arrivée imminente !";
      } else if (textToSend.includes("circulation") || textToSend.includes("bouchon")) {
        replyText = "C'est noté Chef. Pas de problème, nous prévenons le client du retard estimé.";
      }

      const replyMsg: Message = {
        id: "m-reply-" + Date.now(),
        sender: "support",
        senderName: "Support Admin",
        text: replyText,
        timestamp: new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })
      };

      setMessages((prev) => [...prev, replyMsg]);
      setIsTyping(false);
    }, 1500);
  };

  // Quick Action Buttons matching Screen 1 perfectly
  const triggerQuickAction = (actionText: string) => {
    handleSendMessage(actionText);
  };

  // Virtual Keyboard click-to-type supporting Screen 1 look!
  const keyboardKeys = [
    ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
    ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
    ["Z", "X", "C", "V", "B", "N", "M", "⌫"],
    ["123", "😊", "space", "envoyer"]
  ];

  const handleVirtualKeyPress = (key: string) => {
    if (key === "⌫") {
      setInputText((prev) => prev.slice(0, -1));
    } else if (key === "space") {
      setInputText((prev) => prev + " ");
    } else if (key === "envoyer") {
      if (inputText.trim()) {
        handleSendMessage(inputText);
      }
    } else if (key === "123" || key === "😊") {
      setInputText((prev) => prev + " ");
    } else {
      setInputText((prev) => prev + key);
    }
  };

  return (
    <div className="bg-[#EDF1F6] min-h-screen flex flex-col max-w-sm mx-auto shadow-2xl relative border-x border-gray-200">
      
      {/* Header bar matching Screen 1 style */}
      <div className="bg-white border-b border-gray-100 px-4 py-4 sticky top-0 z-40 flex items-center">
        <button 
          onClick={onBackToTracking}
          className="text-gray-800 p-1 hover:text-orange-600 transition-colors mr-2 active:scale-95"
        >
          <ChevronLeft size={24} />
        </button>
        <div className="flex-1 text-center pr-6">
          <h2 className="font-bold text-gray-950 text-[17px] leading-tight">Support Admin</h2>
          <div className="flex items-center justify-center space-x-1.5 mt-0.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
            <span className="text-[11px] font-semibold text-green-600">En ligne</span>
          </div>
        </div>
      </div>

      {/* Chat Messages Body */}
      <div className="flex-1 overflow-y-auto px-4 py-5 space-y-4 max-h-[calc(100vh-420px)] sm:max-h-[calc(100vh-460px)]">
        {messages.map((m) => {
          const isMe = m.sender === "client";
          return (
            <div 
              key={m.id} 
              className={`flex flex-col max-w-[85%] ${
                isMe ? "ml-auto items-end animate-in fade-in slide-in-from-right-3 duration-250" : "mr-auto items-start animate-in fade-in slide-in-from-left-3 duration-250"
              }`}
            >
              {/* Message box bubble with exact gradient / coloring in Screen 1 */}
              <div 
                className={`rounded-2xl px-4 py-3 shadow-2xs text-sm leading-relaxed relative ${
                  isMe 
                    ? "bg-gradient-to-r from-[#EB8A2F] to-[#E06A22] text-white rounded-br-2xs" 
                    : "bg-white text-gray-850 rounded-bl-2xs border border-[#DFE5EA]"
                }`}
              >
                <p className="font-normal">{m.text}</p>
                <span className={`text-[10px] block mt-1.5 text-right font-medium ${
                  isMe ? "text-white/70" : "text-gray-400"
                }`}>
                  {m.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-center space-x-1 bg-white border border-gray-100 rounded-xl px-4 py-3 mr-auto text-xs text-gray-400">
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
            <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Interactive Quick Action Buttons matching Screen 1 Orange icons */}
      <div className="px-3 py-2 bg-transparent flex items-center space-x-1.5 overflow-x-auto select-none scrollbar-none">
        <button
          type="button"
          onClick={() => triggerQuickAction("Commande récupérée")}
          className="bg-[#D15525] text-white hover:bg-[#b04217] transition-all px-3 py-2 rounded-xl text-[11px] font-bold flex items-center space-x-1 shrink-0 active:scale-95"
        >
          <CheckCircle size={14} className="text-white" />
          <span>Commande récupérée</span>
        </button>

        <button
          type="button"
          onClick={() => triggerQuickAction("Arrivé à destination")}
          className="bg-[#D15525] text-white hover:bg-[#b04217] transition-all px-3 py-2 rounded-xl text-[11px] font-bold flex items-center space-x-1 shrink-0 active:scale-95"
        >
          <MapPin size={14} className="text-white" />
          <span>Arrivé à destination</span>
        </button>

        <button
          type="button"
          onClick={() => triggerQuickAction("Problème de circulation")}
          className="bg-[#D15525] text-white hover:bg-[#b04217] transition-all px-3 py-2 rounded-xl text-[11px] font-bold flex items-center space-x-1 shrink-0 active:scale-95"
        >
          <AlertCircle size={14} className="text-white" />
          <span>Problème de circulation</span>
        </button>
      </div>

      {/* Input Message box matching Screen 1 */}
      <div className="bg-white px-3 py-2.5 border-t border-gray-100 flex items-center space-x-2">
        <div className="flex-1 bg-gray-50 rounded-full border border-gray-200 px-4 py-1.5 flex items-center space-x-2">
          <input 
            type="text" 
            placeholder="Écrivez votre message..."
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full bg-transparent text-sm text-gray-800 placeholder-gray-400 focus:outline-none py-1"
          />
          <button className="text-gray-400 p-1 hover:text-gray-650">
            <Camera size={18} />
          </button>
        </div>
        <button 
          onClick={() => handleSendMessage(inputText)}
          className="bg-gradient-to-r from-[#EB8A2F] to-[#E06A22] text-white p-2.5 rounded-full hover:shadow-md active:scale-90 transition-all flex items-center justify-center"
        >
          <Send size={15} className="fill-current -mr-0.5" />
        </button>
      </div>

      {/* Interactive Simulated iOS Keyboard matching Screen 1 exactly */}
      <div className="bg-[#D3D7DD] p-1.5 select-none space-y-1.5">
        {keyboardKeys.map((row, rIdx) => (
          <div key={rIdx} className="flex justify-center space-x-1">
            {row.map((key) => {
              const isSpecial = ["123", "😊", "space", "envoyer", "⌫"].includes(key);
              let btnWidthClass = "flex-1 max-w-[32px]";
              if (key === "space") btnWidthClass = "w-[160px] flex-none";
              if (key === "envoyer") btnWidthClass = "px-4 font-semibold text-indigo-700 font-bold flex-1";
              if (key === "⌫") btnWidthClass = "w-10 flex-none";
              if (key === "123" || key === "😊") btnWidthClass = "w-10 flex-none text-xs";

              return (
                <button
                  type="button"
                  key={key}
                  onClick={() => handleVirtualKeyPress(key)}
                  className={`h-9 rounded-md flex items-center justify-center text-xs font-semibold select-none shadow-2xs active:bg-gray-400 active:scale-95 transition-all text-gray-900 ${
                    isSpecial 
                      ? "bg-[#B5BAC3] text-gray-905" 
                      : "bg-[#FFFFFF]"
                  } ${btnWidthClass}`}
                >
                  {key}
                </button>
              );
            })}
          </div>
        ))}
        {/* iOS bar indicator line */}
        <div className="w-32 h-1 bg-[#000000] rounded-full mx-auto mt-2 mb-1 opacity-80"></div>
      </div>

    </div>
  );
}
