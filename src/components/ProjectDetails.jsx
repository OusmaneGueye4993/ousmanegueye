import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaGithub, FaExternalLinkAlt, FaArrowLeft, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioService, API_BASE_URL } from '../services/api';

export default function ProjectDetails() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);

  useEffect(() => {
    portfolioService.getProject(id)
      .then(res => {
        console.log("PROJECT DATA:", res.data);
        setProject(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Erreur projet:", err);
        setLoading(false);
      });
  }, [id]);

  const getImageUrl = (imagePath) => {
    if (!imagePath) return null;
    if (imagePath.startsWith("http")) return imagePath;
    const clean = imagePath.startsWith("/") ? imagePath : `/${imagePath}`;
    return `${API_BASE_URL}${clean}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darkBg">
        <div className="flex flex-col items-center gap-4">
          <div className="relative w-8 h-8">
            <div className="absolute inset-0 border border-accentCyan/30 rounded-full"></div>
            <div className="absolute inset-0 border-t border-accentCyan rounded-full animate-spin"></div>
          </div>
          <span className="text-xs font-mono text-slate-500 tracking-widest uppercase">Chargement</span>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-darkBg">
        <div className="text-center space-y-3">
          <div className="text-5xl font-mono font-bold text-slate-800">404</div>
          <p className="text-sm font-mono text-rose-400/80">Projet introuvable ou erreur de transmission réseau.</p>
        </div>
      </div>
    );
  }

  // ✅ Support des deux noms possibles : 'image' ou 'main_image'
  const mainImageUrl = getImageUrl(project.main_image || project.image);

  // ✅ Support des deux noms possibles : 'gallery_items' ou 'gallery'
  const gallery = project.gallery_items || project.gallery || [];

  const techList = project.technologies
    ? project.technologies.split(/[,·•]/).map(t => t.trim()).filter(Boolean)
    : [];

  return (
    <div className="min-h-screen bg-darkBg text-slate-100">

      {/* ── En-tête avec ligne décorative ── */}
      <div className="border-b border-slate-800/60">
        <div className="max-w-5xl mx-auto px-6 py-5 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-accentCyan transition-colors duration-200 group"
          >
            <FaArrowLeft className="text-[9px] group-hover:-translate-x-0.5 transition-transform duration-200" />
            Retour
          </Link>
          <span className="text-[10px] font-mono text-slate-700 tracking-widest uppercase">Portfolio</span>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6">

        {/* ── Hero section : titre + méta ── */}
        <div className="pt-14 pb-12 border-b border-slate-800/40">

          {/* Badge projet */}
          <div className="flex items-center gap-3 mb-6">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-accentCyan/70 tracking-widest uppercase">
              <span className="w-1 h-1 rounded-full bg-accentCyan/60 inline-block"></span>
              Projet
            </span>
          </div>

          {/* Titre principal grand */}
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-none mb-8 text-slate-50">
            {project.title}
          </h1>

          {/* Ligne méta : technologies en badges + liens */}
          <div className="flex flex-wrap items-center gap-4">

            {/* Badges tech */}
            {techList.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {techList.map((tech, i) => (
                  <span
                    key={i}
                    className="text-[11px] font-mono text-slate-400 bg-slate-900 border border-slate-800 px-2.5 py-1 rounded-md hover:border-slate-700 hover:text-slate-300 transition-colors duration-150"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            )}

            {/* Séparateur si les deux existent */}
            {techList.length > 0 && (project.github_url || project.demo_url) && (
              <div className="hidden sm:block w-px h-4 bg-slate-800" />
            )}

            {/* Liens */}
            <div className="flex items-center gap-4">
              {project.github_url && (
                <a
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-accentCyan transition-colors duration-200"
                >
                  <FaGithub />
                  GitHub
                </a>
              )}
              {project.demo_url && (
                <a
                  href={project.demo_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-mono text-slate-500 hover:text-accentGreen transition-colors duration-200"
                >
                  <FaExternalLinkAlt className="text-[10px]" />
                  Live demo
                </a>
              )}
            </div>
          </div>
        </div>

        {/* ── Corps principal : 2 colonnes ── */}
        <div className="flex flex-col lg:flex-row gap-16 py-14">

          {/* Colonne gauche : description */}
          <div className="flex-1 min-w-0">

            {/* Image principale : intégrée discrètement dans le contenu */}
            {mainImageUrl && (
              <div className="mb-10 rounded-xl overflow-hidden border border-slate-800/50 bg-slate-900/30">
                <img
                  src={mainImageUrl}
                  alt={project.title}
                  className="w-full object-cover max-h-72"
                  onError={(e) => { e.currentTarget.parentElement.style.display = 'none'; }}
                />
              </div>
            )}

            {/* Description */}
            <div className="prose prose-invert max-w-none">
              <div className="text-slate-300 leading-[1.85] text-[15px] space-y-5">
                {(project.long_description || project.description)
                  ?.split('\n')
                  .filter(Boolean)
                  .map((para, i) => (
                    <p key={i} className="text-slate-300">{para}</p>
                  ))
                }
              </div>
            </div>
          </div>

          {/* Colonne droite : fiche récap sticky */}
          <aside className="lg:w-56 lg:flex-shrink-0">
            <div className="lg:sticky lg:top-8 space-y-8">

              {/* Stack */}
              {techList.length > 0 && (
                <div>
                  <p className="text-[10px] font-mono text-slate-600 tracking-widest uppercase mb-3">Stack</p>
                  <ul className="space-y-1.5">
                    {techList.map((tech, i) => (
                      <li key={i} className="flex items-center gap-2 text-xs font-mono text-slate-400">
                        <span className="w-1 h-1 rounded-full bg-slate-700 flex-shrink-0"></span>
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Liens */}
              {(project.github_url || project.demo_url) && (
                <div>
                  <p className="text-[10px] font-mono text-slate-600 tracking-widest uppercase mb-3">Liens</p>
                  <div className="space-y-2">
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-xs font-mono text-slate-400 hover:text-accentCyan transition-colors duration-150 group"
                      >
                        <FaGithub className="text-slate-600 group-hover:text-accentCyan transition-colors" />
                        Code source
                      </a>
                    )}
                    {project.demo_url && (
                      <a
                        href={project.demo_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2.5 text-xs font-mono text-slate-400 hover:text-accentGreen transition-colors duration-150 group"
                      >
                        <FaExternalLinkAlt className="text-[9px] text-slate-600 group-hover:text-accentGreen transition-colors" />
                        Démonstration
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>

        {/* ── Galerie ── */}
        {gallery.length > 0 && (
          <div className="pb-24 border-t border-slate-800/40 pt-12">
            <p className="text-[10px] font-mono text-slate-600 tracking-widest uppercase mb-8">
              Captures d'écran — {gallery.length} image{gallery.length > 1 ? 's' : ''}
            </p>
            <div className="grid sm:grid-cols-2 gap-3">
              {gallery.map((item, index) => {
                // ✅ Support des deux noms possibles : 'image' ou 'image_url'
                const imgUrl = getImageUrl(item.image || item.image_url);
                return (
                  <motion.div
                    key={item.id || index}
                    whileHover={{ scale: 1.005 }}
                    transition={{ duration: 0.15 }}
                    onClick={() => imgUrl && setSelectedImage({ ...item, resolvedUrl: imgUrl })}
                    className="group relative rounded-xl overflow-hidden border border-slate-800/50 bg-slate-950 cursor-pointer"
                    style={{ aspectRatio: '16/10' }}
                  >
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={item.caption || `Capture ${index + 1}`}
                        className="w-full h-full object-cover transition-all duration-400 group-hover:brightness-[0.65]"
                        onError={(e) => { e.currentTarget.style.display = 'none'; }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-xs text-slate-700 font-mono">
                        [Image indisponible]
                      </div>
                    )}

                    {/* Overlay infos */}
                    <div className="absolute inset-0 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <div className="flex justify-end">
                        <span className="text-[10px] font-mono text-slate-500">
                          {String(index + 1).padStart(2, '0')} / {String(gallery.length).padStart(2, '0')}
                        </span>
                      </div>
                      <div className="flex items-end justify-between">
                        {item.caption && (
                          <span className="text-xs font-mono text-slate-300 max-w-[80%] leading-snug">
                            {item.caption}
                          </span>
                        )}
                        <span className="text-[10px] font-mono text-accentCyan ml-auto">↗ Agrandir</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* Padding bottom si pas de galerie */}
        {gallery.length === 0 && <div className="pb-24" />}
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-6"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 w-8 h-8 flex items-center justify-center text-slate-500 hover:text-slate-200 border border-slate-800 hover:border-slate-700 rounded-lg transition-all duration-150"
            >
              <FaTimes className="text-xs" />
            </button>

            <motion.div
              initial={{ scale: 0.98, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.98, opacity: 0 }}
              transition={{ duration: 0.15 }}
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center gap-4 max-w-4xl w-full"
            >
              <img
                src={selectedImage.resolvedUrl}
                alt={selectedImage.caption || "Agrandissement"}
                className="max-w-full max-h-[80vh] object-contain rounded-lg border border-slate-800/60"
              />
              {selectedImage.caption && (
                <p className="text-xs font-mono text-slate-500 text-center">
                  {selectedImage.caption}
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}