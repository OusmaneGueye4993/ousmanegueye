import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { portfolioService } from '../services/api';

export default function Skills() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    portfolioService.getSkills()
      .then(res => {
        const rawData = res.data.results || res.data;
        setCategories(Array.isArray(rawData) ? rawData : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur de liaison avec la base de données :", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="text-center py-24 font-mono text-xs text-slate-500 dark:text-slate-400 bg-darkBg dark:bg-slate-50">
        Chargement des compétences...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-24 font-mono text-xs text-rose-400 bg-darkBg dark:bg-slate-50">
        Erreur de liaison avec la base de données : {error}
      </div>
    );
  }

  if (categories.length === 0) {
    return (
      <div className="text-center py-24 font-mono text-xs text-amber-400 bg-darkBg dark:bg-slate-50">
        Aucune catégorie de compétence trouvée dans Django.<br />
        <span className="text-slate-500 dark:text-slate-400 text-[11px]">
          Ajoutez des données dans l'admin Django (Skill Categories).
        </span>
      </div>
    );
  }

  return (
    <section id="skills" className="py-4 px-6 max-w-6xl mx-auto">
      {/* En-tête */}
      <div className="text-center mb-20">
        <span className="text-xs font-bold uppercase tracking-widest text-accentCyan block mb-3 font-mono">
           EXPERTISES
        </span>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-100 dark:text-slate-900">
          Compétences Techniques
        </h2>
        <div className="w-16 h-1 bg-gradient-to-r from-accentCyan to-accentGreen rounded-full mx-auto mt-4" />
      </div>

      {/* Grille de catégories */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {categories.map((category) => {
          const targetSkills = category.skills || category.skill_set || [];

          return (
            <div
              key={category.id}
              className="p-6 rounded-2xl border backdrop-blur-md
                         bg-slate-950/20 border-slate-800/80
                         dark:bg-white dark:border-slate-200 dark:shadow-md
                         transition-colors duration-300"
            >
              {/* Titre catégorie */}
              <h3 className="text-xl font-semibold font-mono mb-6 tracking-wide pb-3 border-b
                             text-accentCyan border-slate-900
                             dark:text-blue-600 dark:border-slate-200">
                {category.name}
              </h3>

              {targetSkills.length === 0 ? (
                <p className="text-xs font-mono italic text-slate-500 dark:text-slate-400">
                  Aucune compétence dans cette catégorie.
                </p>
              ) : (
                <div className="space-y-5">
                  {targetSkills.map((skill) => (
                    <div key={skill.id}>
                      {/* Nom + niveau */}
                      <div className="flex justify-between mb-2">
                        <span className="font-medium text-sm text-slate-300 dark:text-slate-700">
                          {skill.name}
                        </span>
                        <span className="text-xs font-mono text-slate-400 dark:text-slate-500">
                          {skill.level}%
                        </span>
                      </div>

                      {/* Barre de progression */}
                      <div className="w-full h-2 rounded-full overflow-hidden border
                                      bg-slate-900 border-slate-800/50
                                      dark:bg-slate-200 dark:border-slate-300">
                        <motion.div
                          className="bg-gradient-to-r from-accentCyan to-blue-600 h-full rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1.2, ease: "easeOut" }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}