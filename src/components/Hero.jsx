import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaDownload } from 'react-icons/fa';
import { portfolioService } from '../services/api';
import { getImageUrl } from '../config'; // ✅ Import centralisé

export default function Hero() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    portfolioService.getProfile()
      .then((res) => {
        const rawData = res.data.results || res.data;
        const data = Array.isArray(rawData) ? rawData[0] : rawData;
        if (data) setProfile(data);
      })
      .catch(() => console.log("Mode déconnecté ou erreur de connexion API."));
  }, []);

  // ✅ Utilise getImageUrl centralisé pour le CV
  const getCvUrl = () => getImageUrl(profile?.cv_file) || "#";
  
  // ✅ Utilise getImageUrl pour l'avatar/photo de profil
  const avatarUrl = profile?.avatar ? getImageUrl(profile.avatar) : null;

  const firstName = profile?.first_name || "Ousmane";
  const lastName  = profile?.last_name  || "Gueye";
  const title     = profile?.title      || "Élève Ingénieur en Informatique, Réseaux & Télécoms";
  const bio       = profile?.bio        || "Passionné par le déploiement d'infrastructures sécurisées, l'architecture des réseaux télécoms et le développement d'applications robustes.";

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative px-6 overflow-hidden pt-16">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accentCyan/10 rounded-full filter blur-[100px] -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accentGreen/10 rounded-full filter blur-[100px] -z-10" />

      <div className="max-w-5xl mx-auto text-center z-10">
        
        {/* --- 1. PHOTO DE PROFIL COMPLÈTEMENT CIRCULAIRE --- */}
        {avatarUrl && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-6 flex justify-center"
          >
            <div className="relative w-24 h-24 md:w-36 md:h-36 rounded-full p-1 bg-gradient-to-r from-accentCyan to-accentGreen shadow-2xl shadow-accentCyan/20 flex items-center justify-center">
              <img
                src={avatarUrl}
                alt={`${firstName} ${lastName}`}
                className="w-full h-full object-cover aspect-square rounded-full bg-slate-800"
              />
            </div>
          </motion.div>
        )}

        {/* --- 2. BADGE DE DISPONIBILITÉ --- */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-700 mb-4 text-xs font-semibold text-slate-300 tracking-wide"
        >
          <span className="w-2 h-2 rounded-full bg-accentGreen animate-pulse" />
          Disponible pour un Stage & travail Freelance 
        </motion.div>

        {/* --- 3. NOM & PRÉNOM --- */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl md:text-5xl font-extrabold tracking-tight mb-6 leading-none"
        >
          {firstName} <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentCyan to-accentGreen">{lastName}</span>
        </motion.h1>

        {/* --- 4. TITRE PROFESSIONNEL EN COULEUR --- */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-xl md:text-2xl font-bold mb-4 tracking-wide"
        >
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentCyan to-accentGreen">
            {title}
          </span>
        </motion.h2>

        {/* --- 5. BIOGRAPHIE --- */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-base md:text-lg text-slate-400 max-w-3xl mx-auto mb-10 font-light leading-relaxed"
        >
          {bio}
        </motion.p>

        {/* --- 6. ACTIONS (BOUTONS) --- */}
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center items-center gap-4"
        >
          <a href="#projects" className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-accentCyan to-blue-600 text-darkBg font-bold text-sm shadow-lg shadow-accentCyan/20 hover:scale-[1.02] transition-all duration-300">
            Voir mes projets
          </a>
          <a
            href={getCvUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass-effect text-slate-200 font-semibold text-sm hover:bg-slate-800/60 transition-all duration-300 flex items-center justify-center gap-2 border border-slate-700"
          >
            <FaDownload className="text-accentGreen" /> Télécharger mon CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}