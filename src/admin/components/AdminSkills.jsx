import React, { useState, useEffect } from 'react';
import { adminService } from '../adminService';
import { FaPlus, FaTrash, FaSpinner, FaFolderPlus } from 'react-icons/fa';

export default function AdminSkills() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [skillForm, setSkillForm] = useState({ name: '', level: 50, category: '' });
  const [newCategoryName, setNewCategoryName] = useState(''); // Pour créer une catégorie depuis React

  const loadSkillsData = async () => {
    try {
      setLoading(true);
      const resCat = await adminService.getSkillCategories();
      const fetchedCategories = resCat.data.results || resCat.data;
      setCategories(fetchedCategories);

      if (fetchedCategories.length > 0 && !skillForm.category) {
        setSkillForm(prev => ({ ...prev, category: fetchedCategories[0].id }));
      }
    } catch (err) {
      console.error("Erreur récupération compétences :", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSkillsData();
  }, []);

  // 🎯 NOUVELLE ACTION : Créer une catégorie directement depuis React
 // 🎯 ACTION CORRIGÉE : Envoi du nom ET de la valeur par défaut pour 'order'
const handleCreateCategory = async (e) => {
  e.preventDefault();
  if (!newCategoryName.trim()) return;
  try {
    // On passe l'objet complet attendu par le SkillCategorySerializer de Django
    await adminService.createSkillCategory({ 
      name: newCategoryName,
      order: categories.length + 1 // Calcule automatiquement l'ordre (1, 2, 3...)
    });
    setNewCategoryName('');
    alert("Catégorie technique ajoutée avec succès !");
    loadSkillsData(); // Recharge la liste
  } catch (err) {
    console.error("Détails de l'erreur reçue :", err.response?.data);
    alert("Échec de la création. Vérifie la console de ton navigateur.");
  }
};


  const handleCreateSkill = async (e) => {
    e.preventDefault();
    if (!skillForm.category) {
      alert("Veuillez sélectionner ou créer une catégorie technique d'abord.");
      return;
    }
    try {
      await adminService.createSkill(skillForm);
      setSkillForm({ name: '', level: 50, category: skillForm.category });
      loadSkillsData();
    } catch (err) {
      console.error(err);
      alert("Échec de la création de la compétence.");
    }
  };

  const handleDeleteSkill = async (id) => {
    if (window.confirm("Voulez-vous supprimer définitivement cette compétence ?")) {
      try {
        await adminService.deleteSkill(id);
        loadSkillsData();
      } catch (err) {
        console.error(err);
        alert("Impossible de supprimer la compétence.");
      }
    }
  };

  if (loading && categories.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-accentCyan gap-2">
        <FaSpinner className="animate-spin text-xl" />
        <span className="font-mono text-sm">Chargement de la matrice...</span>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-fadeIn">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-100">Matrice des Compétences</h1>
        <p className="text-sm text-slate-400 mt-1">Supervise, injecte ou révoque tes savoir-faire techniques.</p>
      </div>

      {/* 🎯 BLOC AJOUTÉ : Formulaire rapide pour créer une catégorie */}
      <form onSubmit={handleCreateCategory} className="bg-slate-900/40 border border-slate-800 p-4 rounded-2xl flex gap-4 items-end">
        <div className="flex-grow">
          <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Créer une nouvelle catégorie technique</label>
          <input 
            type="text" required value={newCategoryName}
            onChange={(e) => setNewCategoryName(e.target.value)}
            className="w-full bg-slate-950 border border-slate-800 px-4 py-2 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
            placeholder="Ex: Cloud & DevOps, Cybersécurité..." 
          />
        </div>
        <button type="submit" className="bg-slate-800 text-accentCyan border border-slate-700 hover:bg-slate-700/50 px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 h-[38px] cursor-pointer">
          <FaFolderPlus size={14} />
          <span>Ajouter le pôle</span>
        </button>
      </form>

      {/* Formulaire de création CRUD de Skill */}
      <form onSubmit={handleCreateSkill} className="bg-slate-900/60 backdrop-blur-md border border-slate-800 p-6 rounded-2xl grid md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Libellé</label>
          <input 
            type="text" required value={skillForm.name}
            onChange={(e) => setSkillForm({ ...skillForm, name: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-200" 
            placeholder="Ex: Python, React, OSPF..." 
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Maîtrise ({skillForm.level}%)</label>
          <input 
            type="range" min="10" max="100" step="5" value={skillForm.level}
            onChange={(e) => setSkillForm({ ...skillForm, level: parseInt(e.target.value) })}
            className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-accentCyan mt-4"
          />
        </div>

        <div>
          <label className="block text-xs font-mono text-slate-400 uppercase tracking-wider mb-2">Catégorie Cible</label>
          <select 
            value={skillForm.category} required
            onChange={(e) => setSkillForm({ ...skillForm, category: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 px-4 py-2.5 rounded-xl text-sm outline-none focus:border-accentCyan text-slate-300"
          >
            <option value="">-- Choisir un pôle --</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>
        </div>

        <button type="submit" className="bg-accentCyan text-slate-950 px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-accentCyan/90 transition-all flex items-center justify-center gap-2 h-[42px] cursor-pointer shadow-lg shadow-cyan-950/20">
          <FaPlus size={12} />
          <span>Injecter le Skill</span>
        </button>
      </form>

      {/* Section d'affichage structurée par Catégorie */}
      <div className="space-y-6">
        {categories.length === 0 && (
          <p className="text-xs text-slate-500 italic font-mono">[Aucune catégorie configurée]</p>
        )}
        
        {categories.map((cat) => (
          <div key={cat.id} className="bg-slate-900/30 border border-slate-800/60 p-6 rounded-2xl space-y-4">
            <h3 className="text-sm font-bold text-accentCyan uppercase tracking-widest font-mono">// {cat.name}</h3>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {(!cat.skills || cat.skills.length === 0) ? (
                <p className="text-xs text-slate-600 italic">Aucune compétence liée à ce pôle d'expertise.</p>
              ) : (
                cat.skills.map((sk) => (
                  <div key={sk.id} className="flex justify-between items-center bg-slate-950/60 border border-slate-800 px-4 py-3 rounded-xl group hover:border-slate-700/80 transition-all">
                    <div className="space-y-1">
                      <span className="text-sm font-medium text-slate-200 block">{sk.name}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-slate-900 h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-accentCyan to-blue-500 h-full" style={{ width: `${sk.level}%` }} />
                        </div>
                        <span className="text-[10px] font-mono text-slate-500">{sk.level}%</span>
                      </div>
                    </div>
                    <button 
                      type="button"
                      onClick={() => handleDeleteSkill(sk.id)}
                      className="text-slate-500 hover:text-red-400 p-2 rounded-lg hover:bg-red-950/20 transition-all lg:opacity-0 group-hover:opacity-100 cursor-pointer"
                    >
                      <FaTrash size={12} />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}