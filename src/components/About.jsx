import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioService } from '../services/api';

export default function About() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    portfolioService.getProfile()
      .then((res) => {
        const rawData = res.data.results || res.data;
        const data = Array.isArray(rawData) ? rawData[0] : rawData;
        if (data) setProfile(data);
      })
      .catch((err) => console.log("Mode déconnecté sur la section About."));
  }, []);

  const bioLong = profile?.bio || "Actuellement étudiant en cycle d'ingénieur spécialisé en Informatique, Réseaux et Télécommunications, je me positionne au carrefour du développement logiciel et de l'ingénierie des infrastructures matérielles.";
  const location = profile?.social_links?.location || "Sénégal / Mauritanie";

  return (
    <section id="about" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-5">
          <span className="text-xs font-bold uppercase tracking-widest text-accentCyan block mb-3 font-mono">01 // À PROPOS DE MOI</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Concevoir l'interconnexion de demain.</h2>
          <div className="w-16 h-1 bg-gradient-to-r from-accentCyan to-accentGreen rounded-full" />
        </div>

        <div className="md:col-span-7">
          <motion.div 
            whileInView={{ opacity: [0, 1], x: [40, 0] }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass-effect p-8 rounded-2xl relative border border-slate-800"
          >
            <div className="absolute top-4 right-4 text-xs font-mono text-slate-600 select-none">&lt;engineer_profile&gt;</div>
            <p className="text-slate-300 leading-relaxed mb-6 font-light">{bioLong}</p>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800/60">
              <div>
                <h4 className="text-2xl font-bold text-accentCyan">Spécialité</h4>
                <p className="text-xs text-slate-400">{profile?.title || "Ingénieur IRT"}</p>
              </div>
              <div>
                <h4 className="text-2xl font-bold text-accentGreen">Localisation</h4>
                <p className="text-xs text-slate-400">{location}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}