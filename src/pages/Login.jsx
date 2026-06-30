import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { FaShieldAlt, FaLock, FaUser } from 'react-icons/fa'; // Remplacement de FaEnvelope par FaUser
import axios from 'axios'; // ✅ Ajout de l'import axios manquant
import { TOKEN_API_URL } from '../services/api'; // ✅ Ajout de l'import de l'URL d'authentification

export default function Login() {
  const [username, setUsername] = useState(''); // ✅ Changement d'email à username
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      // Connexion sur l'URL dynamique de ton routeur Django Token
      const response = await axios.post(TOKEN_API_URL, { 
        username: username, // ✅ Envoie proprement le username requis par Django
        password: password 
      });
      
      // Stockage sécurisé du jeton d'accès
      localStorage.setItem('adminToken', response.data.access);
      localStorage.setItem('isAdminAuthenticated', 'true');
      
      navigate('/admin/dashboard');
    } catch (err) {
      setError("Nom d'utilisateur ou mot de passe incorrect.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 selection:bg-accentCyan">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-slate-800 p-8 rounded-2xl shadow-2xl"
      >
        <div className="flex justify-center mb-4">
          <div className="w-12 h-12 rounded-xl bg-accentCyan/10 border border-accentCyan/30 flex items-center justify-center text-accentCyan text-xl">
            <FaShieldAlt />
          </div>
        </div>

        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-slate-100 tracking-wide">Console d'Administration</h2>
          <p className="text-slate-400 text-sm mt-1">Connectez-vous pour configurer vos données.</p>
        </div>

        {error && (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="mb-5 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs text-center font-medium">
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            {/* ✅ Libellé modifié pour correspondre à ton superuser Django */}
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Nom d'utilisateur Admin</label>
            <div className="relative">
              <FaUser className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
              {/* ✅ Input modifié : type="text", placeholder mis à jour et lié à l'état username */}
              <input 
                type="text" 
                required 
                value={username} 
                onChange={(e) => setUsername(e.target.value)} 
                className="w-full bg-slate-950 border border-slate-800 focus:border-accentCyan rounded-xl py-3 pl-11 pr-4 text-slate-200 text-sm outline-none transition-all" 
                placeholder="Ex: admin" 
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Mot de passe</label>
            <div className="relative">
              <FaLock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm" />
              <input 
                type="password" 
                required 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                className="w-full bg-slate-950 border border-slate-800 focus:border-accentCyan rounded-xl py-3 pl-11 pr-4 text-slate-200 text-sm outline-none transition-all" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }} type="submit" className="w-full py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg mt-4 cursor-pointer bg-gradient-to-r from-accentCyan to-accentGreen text-slate-950 shadow-cyan-950/20">
            Accéder à la gestion
          </motion.button>
        </form>
      </motion.div>
    </div>
  );
}