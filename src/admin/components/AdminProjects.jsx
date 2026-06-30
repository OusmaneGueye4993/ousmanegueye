import React, { useState, useEffect } from 'react';
import { adminService } from '../adminService';
import { FaPlus, FaTrash, FaSpinner, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';

export default function AdminProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [projectForm, setProjectForm] = useState({
    title: '',
    short_description: '',
    long_description: '',
    technologies: '',
    github_url: '',
    demo_url: '',
    is_featured: false
  });

  // Chargement des projets depuis Django
  const loadProjectsData = async () => {
    try {
      setLoading(true);
      const resProj = await adminService.getProjects();
      setProjects(resProj.data.results || resProj.data);
    } catch (err) {
      console.error("Erreur de récupération des projets :", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjectsData();
  }, []);

  // Soumission du formulaire (Création d'un projet)
  const handleCreateProject = async (e) => {
    e.preventDefault();
    try {
      await adminService.createProject(projectForm);
      // Réinitialisation du formulaire
      setProjectForm({
        title: '',
        short_description: '',
        long_description: '',
        technologies: '',
        github_url: '',
        demo_url: '',
        is_featured: false
      });
      loadProjectsData(); // Rechargement immédiat
    } catch (err) {
      console.error(err);
      alert("Échec de la création du projet.");
    }
  };

  // Suppression d'un projet
  const handleDeleteProject = async (id) => {
    if (window.confirm("Voulez-vous supprimer définitivement ce projet ?")) {
      try {
        await adminService.deleteProject(id);
        loadProjectsData(); // Rechargement immédiat
      } catch (err) {
        console.error(err);
        alert("Impossible de supprimer ce projet.");
      }
    }
  };

  if (loading && projects.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-accentCyan gap-2">
        <FaSpinner className="animate-spin text-xl" />
        <span className="font-mono text-sm">Chargement du catalogue des projets...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* En-tête */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Gestion des Projets (CRUD)</h1>
        <p className="text-sm text-slate-400 mt-1">Gère le catalogue de tes réalisations techniques visibles sur la vitrine publique.</p>
      </div>

      {/* Formulaire de création */}
      <form onSubmit={handleCreateProject} className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 rounded-2xl space-y-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Titre du Projet</label>
            <input 
              type="text" required value={projectForm.title}
              onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
              placeholder="Ex: Plateforme E-commerce, Script Automation..." 
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Technologies (séparées par des virgules)</label>
            <input 
              type="text" required value={projectForm.technologies}
              onChange={(e) => setProjectForm({ ...projectForm, technologies: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
              placeholder="Ex: React, Django, Docker, Tailwind" 
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Description Courte (Carte de présentation)</label>
          <input 
            type="text" required value={projectForm.short_description}
            onChange={(e) => setProjectForm({ ...projectForm, short_description: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
            placeholder="Ex: Une API REST robuste pour la gestion logistique..." 
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Description Détaillée (Page de détails)</label>
          <textarea 
            rows="4" required value={projectForm.long_description}
            onChange={(e) => setProjectForm({ ...projectForm, long_description: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 p-4 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200 resize-none leading-relaxed" 
            placeholder="Détaille l'architecture du projet, les défis relevés, ton rôle..." 
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Lien Dépôt GitHub (Optionnel)</label>
            <input 
              type="url" value={projectForm.github_url}
              onChange={(e) => setProjectForm({ ...projectForm, github_url: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
              placeholder="https://github.com/..." 
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Lien Démo Live / Site (Optionnel)</label>
            <input 
              type="url" value={projectForm.demo_url}
              onChange={(e) => setProjectForm({ ...projectForm, demo_url: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
              placeholder="https://mon-projet.com" 
            />
          </div>
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input 
            type="checkbox" id="is_featured" checked={projectForm.is_featured}
            onChange={(e) => setProjectForm({ ...projectForm, is_featured: e.target.checked })}
            className="w-4 h-4 rounded bg-slate-950 border border-slate-800 text-accentCyan focus:ring-0 cursor-pointer"
          />
          <label htmlFor="is_featured" className="text-xs font-mono text-slate-300 uppercase tracking-wider cursor-pointer selection:bg-transparent">
            Mettre en avant sur la page d'accueil (Projet Vedette)
          </label>
        </div>

        <button type="submit" className="bg-accentCyan text-slate-950 px-6 py-3 rounded-xl text-sm font-semibold hover:bg-accentCyan/90 transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-cyan-950/20">
          <FaPlus size={12} />
          <span>Publier le Projet</span>
        </button>
      </form>

      {/* Liste des projets existants */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest font-mono">// Projets actuellement en ligne</h3>
        
        {projects.length === 0 ? (
          <p className="text-xs text-slate-500 italic font-mono">[Aucun projet enregistré en base de données]</p>
        ) : (
          <div className="grid sm:grid-cols-2 gap-4">
            {projects.map((project) => (
              <div key={project.id} className="bg-slate-900/40 border border-slate-800 p-5 rounded-2xl flex flex-col justify-between group hover:border-slate-700 transition-all">
                <div className="space-y-2">
                  <div className="flex justify-between items-start gap-2">
                    <h4 className="font-bold text-slate-200 text-base">{project.title}</h4>
                    {project.is_featured && (
                      <span className="text-[10px] bg-accentCyan/10 border border-accentCyan/30 text-accentCyan font-mono px-2 py-0.5 rounded-full uppercase">Vedette</span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 line-clamp-2 font-light">{project.short_description}</p>
                  <span className="inline-block text-[10px] font-mono bg-slate-950 px-2 py-1 rounded-md border border-slate-800 text-slate-400">
                    {project.technologies}
                  </span>
                </div>

                <div className="flex justify-between items-center border-t border-slate-800/60 mt-4 pt-3">
                  <div className="flex gap-3 text-slate-400 text-sm">
                    {project.github_url && <a href={project.github_url} target="_blank" rel="noreferrer" className="hover:text-accentCyan"><FaGithub /></a>}
                    {project.demo_url && <a href={project.demo_url} target="_blank" rel="noreferrer" className="hover:text-accentGreen"><FaExternalLinkAlt /></a>}
                  </div>
                  <button 
                    type="button"
                    onClick={() => handleDeleteProject(project.id)}
                    className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-950/20 transition-all cursor-pointer"
                    title="Supprimer le projet"
                  >
                    <FaTrash size={12} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}