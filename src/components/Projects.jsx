import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { portfolioService, API_BASE_URL } from '../services/api';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    portfolioService.getProjects()
      .then(res => {
        const rawData = res.data.results || res.data;
        setProjects(Array.isArray(rawData) ? rawData : []);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur lors du chargement des projets", err);
        setLoading(false);
      });
  }, []);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    return `${API_BASE_URL}${imagePath}`;
  };

  if (loading || projects.length === 0) return null;

  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">

      {/* En-tête centré */}
      <div className="mb-12 text-center">
        <div className="flex items-center justify-center gap-3 mb-4">
          <span className="w-1 h-1 rounded-full bg-accentCyan inline-block"></span>
          <span className="text-[11px] font-mono text-accentCyan/30 tracking-widest uppercase">Réalisations</span>
          <span className="w-1 h-1 rounded-full bg-accentCyan inline-block"></span>
        </div>
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight leading-none">
          Projets récents
        </h2>
        <div className="mt-6 border-b border-slate-800/60" />
      </div>

      {/* Grille avec gap horizontal et vertical */}
      <div className="grid md:grid-cols-2 gap-x-6 gap-y-6">
        {projects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.07, duration: 0.4 }}
            whileHover={{
              boxShadow: '0 0 0 1px rgba(59,130,246,0.6), 0 0 24px 4px rgba(59,130,246,0.15)',
            }}
            className="flex flex-col bg-darkBg border border-blue-900/40 rounded-2xl overflow-hidden group transition-colors duration-300 hover:border-blue-500/60"
          >
            {/* Zone image */}
            <div className="h-64 overflow-hidden relative bg-slate-950 flex-shrink-0">
              {getImageUrl(project.main_image) ? (
                <img
                  src={getImageUrl(project.main_image)}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
                  onError={(e) => { e.currentTarget.style.display = 'none'; }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="text-5xl font-bold font-mono text-slate-800 select-none">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-darkBg to-transparent opacity-70 pointer-events-none" />
              <div className="absolute top-3 left-3">
                <span className="text-[10px] font-mono text-accentCyan/80 bg-slate-950/70 border border-accentCyan/20 px-2 py-0.5 rounded backdrop-blur-sm">
                  {project.category_name || "Développement"}
                </span>
              </div>
            </div>

            {/* Contenu */}
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-base font-bold text-slate-100 mb-2 group-hover:text-accentCyan transition-colors duration-200 leading-snug">
                {project.title}
              </h3>
              <p className="text-slate-500 text-[13px] leading-relaxed mb-5 flex-grow">
                {project.short_description}
              </p>

              {/* Stack */}
              {project.technologies && (
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.technologies.split(/[,·•]/).slice(0, 4).map((t, i) => (
                    <span key={i} className="text-[10px] font-mono text-slate-500 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded">
                      {t.trim()}
                    </span>
                  ))}
                </div>
              )}

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-blue-900/30 mt-auto">
                <Link
                  to={`/project/${project.id}`}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-[11px] font-mono text-white font-medium rounded-md shadow-sm transition-all duration-200 group/link"
                >
                  <span>Voir les détails</span>
                  <span className="group-hover/link:translate-x-0.5 transition-transform duration-200 inline-block">→</span>
                </Link>

                <div className="flex items-center gap-3">
                  {project.github_url && (
                    <a
                      href={project.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-accentCyan transition-colors duration-150"
                    >
                      <FaGithub className="text-sm" />
                    </a>
                  )}
                  {project.demo_url && (
                    <a
                      href={project.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-600 hover:text-accentGreen transition-colors duration-150"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}