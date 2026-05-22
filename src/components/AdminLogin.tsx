import React, { useState } from "react";
import { Shield, KeyRound, User, AlertCircle, ArrowLeft, Eye, EyeOff } from "lucide-react";

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export default function AdminLogin({ onLoginSuccess, onCancel }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!username || !password) {
      setError("Veuillez remplir tous les champs.");
      return;
    }

    setIsLoading(true);

    // Simulate database lookup/verification
    setTimeout(() => {
      if (username === "DianDolima" && password === "Dolima@8546") {
        onLoginSuccess();
      } else {
        setError("Identifiant ou mot de passe incorrect.");
        setIsLoading(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12 bg-slate-50 animate-in fade-in duration-300">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-gray-150 overflow-hidden relative">
        {/* Subtle orange accent bar */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#E06A22]" />

        <div className="p-6 sm:p-8">
          <button
            onClick={onCancel}
            className="group inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-[#E06A22] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform" />
            <span>Retour à l'accueil</span>
          </button>

          <div className="text-center space-y-2 mb-8">
            <div className="w-12 h-12 bg-orange-50 text-[#E06A22] rounded-2xl flex items-center justify-center mx-auto shadow-xs border border-orange-100">
              <Shield size={24} className="stroke-[2.5]" />
            </div>
            <h2 className="text-xl font-extrabold text-gray-900 tracking-tight">Espace Administration</h2>
            <p className="text-xs text-gray-400">
              Veuillez saisir vos identifiants sécurisés pour accéder au panneau Dian_Dolima.
            </p>
          </div>

          {error && (
            <div className="mb-6 p-3.5 bg-red-50 border border-red-150 rounded-xl text-red-700 text-xs font-medium flex items-start space-x-2.5 animate-in shake-in duration-150">
              <AlertCircle size={16} className="text-red-500 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider block mb-1">
                Nom d'utilisateur
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <User size={15} />
                </div>
                <input
                  type="text"
                  required
                  placeholder="Ex: DianDolima"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22] transition-all"
                />
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold text-gray-700 uppercase tracking-wider block mb-1">
                Mot de passe
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                  <KeyRound size={15} />
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-medium focus:bg-white focus:outline-none focus:border-[#E06A22] focus:ring-1 focus:ring-[#E06A22] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[#E06A22] hover:bg-[#c95919] disabled:bg-orange-300 text-white py-3 rounded-xl text-xs font-bold shadow-xs hover:shadow-md transition-all cursor-pointer inline-flex items-center justify-center space-x-2 active:scale-98 mt-2"
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Se connecter</span>
                  <Shield size={14} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-100 text-center">
            <p className="text-[10px] text-gray-400 leading-normal">
              Cet espace est strictement confidentiel. <br />
              Toute tentative d'accès non autorisée est enregistrée.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
