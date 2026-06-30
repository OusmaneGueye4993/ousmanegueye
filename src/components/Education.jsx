import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { portfolioService } from '../services/api';

export default function Education() {
  const [educations, setEducations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Récupération des données d'éducation depuis l'API Django
    portfolioService.getEducations()
      .then(res => {
        const rawData = res.data.results || res.data;
        // Tri chronologique inverse (du plus récent au plus ancien)
        const sortedData = Array.isArray(rawData) 
          ? rawData.sort((a, b) => b.start_year - a.start_year)
          : [];
        setEducations(sortedData);
        setLoading(false);
      })
      .catch(err => {
        console.warn("API indisponible (Education) : utilisation des données de secours du CV.", err);
        setLoading(false);
      });
  }, []);

  // --- Données d'éducation par défaut (Fallback) issues de votre CV ---
  const defaultEducations = [
    {
      id: 'edu-1',
      institution: "École Supérieure Polytechnique de Nouakchott (ESP)",
      degree: "Cycle Ingénieur en Informatique, Réseaux et Télécommunications",
      start_year: 2025,
      end_year: null, // Présent
      description: "Formation d'élite axée sur l'ingénierie des réseaux complexes, la cybersécurité, le cloud computing, l'administration système avancée et le calcul distribué."
    },
    {
      id: 'edu-2',
      institution: "Institut Supérieur de Comptabilité et d'Administration des Entreprises (ISCAE)",
      degree: "Licence en Réseaux Informatiques et Télécommunications",
      start_year: 2022,
      end_year: 2025,
      description: "Apprentissage approfondi des architectures réseaux, protocoles de communication, bases de données relationnelles et développement d'applications web. Obtenu avec Mention Bien."
    },
    {
      id: 'edu-3',
      institution: "Lycée 2 de Nouadhibou",
      degree: "Baccalauréat Série Mathématiques",
      start_year: 2019,
      end_year: 2022,
      description: "Formation scientifique rigoureuse axée sur les mathématiques pures et la physique. Obtenu avec Mention Passable."
    }
  ];

  const displayEducations = educations.length > 0 ? educations : defaultEducations;

  if (loading) return null;

  return (
    <section id="education" className="py-24 px-6 max-w-5xl mx-auto relative overflow-hidden">
      {/* Effet lumineux décoratif */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-accentGreen/5 rounded-full filter blur-[120px] pointer-events-none -z-10" />

      {/* En-tête de section */}
      <div className="text-center mb-20">
        <span className="text-xs font-bold uppercase tracking-widest text-accentCyan block mb-3 font-mono">
           PARCOURS ACADÉMIQUE
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight">Diplômes & Études</h2>
        <div className="w-16 h-1 bg-gradient-to-r from-accentCyan to-accentGreen rounded-full mx-auto mt-4" />
      </div>

      {/* Arbre chronologique (Timeline) */}
      <div className="relative border-l-2 border-slate-800/80 ml-4 md:ml-32 space-y-12">
        {displayEducations.map((edu, index) => (
          <motion.div 
            key={edu.id || index}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative pl-8 md:pl-12 group"
          >
            {/* Puce chronologique lumineuse */}
            <span className="absolute -left-[11px] top-1.5 w-5 h-5 rounded-full bg-[#0b0f19] border-2 border-accentCyan flex items-center justify-center group-hover:border-accentGreen transition-colors duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-accentCyan group-hover:bg-accentGreen transition-colors duration-300 animate-pulse" />
            </span>

            {/* Positionnement de la date sur les grands écrans à gauche du fil */}
            <div className="hidden md:block absolute -left-32 top-1.5 w-24 text-right">
              <span className="text-xs font-mono font-bold text-accentCyan group-hover:text-accentGreen transition-colors duration-300">
                {edu.start_year} — {edu.end_year || "Présent"}
              </span>
            </div>

            {/* Conteneur de carte style verre dépoly */}
            <div className="glass-effect p-6 md:p-8 rounded-2xl border border-slate-800/80 shadow-xl group-hover:border-slate-700/60 transition-all duration-300">
              
              {/* Badge Date pour affichage mobile */}
              <div className="inline-flex md:hidden items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 mb-4 text-[10px] font-mono text-accentCyan">
                <FaCalendarAlt className="text-xs" />
                {edu.start_year} — {edu.end_year || "Présent"}
              </div>

              {/* Titre & Établissement */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg md:text-xl font-bold text-slate-100 group-hover:text-accentCyan transition-colors duration-300">
                    {edu.degree}
                  </h3>
                  <p className="text-sm font-medium text-slate-300 mt-1 flex items-center gap-2">
                    <FaGraduationCap className="text-accentGreen text-base" />
                    {edu.institution}
                  </p>
                </div>
              </div>

              {/* Description descriptive du diplôme */}
              {edu.description && (
                <p className="text-slate-400 text-sm font-light leading-relaxed">
                  {edu.description}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}