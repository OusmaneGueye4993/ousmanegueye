import React, { useState, useEffect } from 'react';
import { adminService } from './adminService';
import AdminProjects from './components/AdminProjects';
import { 
  FaUser, FaCode, FaBriefcase, FaGraduationCap, 
  FaFolderOpen, FaCertificate, FaBookOpen, FaComments, 
  FaEnvelope, FaTrash, FaSignOutAlt 
} from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

import AdminSkills from './components/AdminSkills';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('skills');
  
  // États restants requis pour les autres vues (à migrer au fur et à mesure)
  const [projects, setProjects] = useState([]);
  const [messages, setMessages] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  // États des autres formulaires (skills retiré !)
  const [projectForm, setProjectForm] = useState({ 
    title: '', short_description: '', long_description: '', 
    technologies: '', github_url: '', demo_url: '', is_featured: false 
  });

  useEffect(() => {
    loadTabBackgroundData();
  }, [activeTab]);

  const loadTabBackgroundData = async () => {
    try {
      // Logique skills gérée en interne par AdminSkills désormais
      if (activeTab === 'projects') {
        const resProj = await adminService.getProjects();
        setProjects(resProj.data.results || resProj.data);
      } else if (activeTab === 'messages') {
        const resMsg = await adminService.getMessages();
        setMessages(resMsg.data.results || resMsg.data);
      } else if (activeTab === 'testimonials') {
        const resTest = await adminService.getTestimonials();
        setTestimonials(resTest.data.results || resTest.data);
      }
    } catch (err) {
      console.error("Erreur récupération données dashboard :", err);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  const handleDeleteMessage = async (id) => {
    if (window.confirm("Supprimer ce message ?")) {
      try {
        await adminService.deleteMessage(id);
        loadTabBackgroundData();
      } catch (err) { console.error(err); }
    }
  };

  // Liste de configuration de la barre latérale (Sidebar)
  const menuItems = [
    { id: 'profile', label: 'Profil Configuration', icon: <FaUser /> },
    { id: 'skills', label: 'Compétences', icon: <FaCode /> },
    { id: 'experiences', label: 'Expériences Pro', icon: <FaBriefcase /> },
    { id: 'educations', label: 'Formations', icon: <FaGraduationCap /> },
    { id: 'projects', label: 'Projets CRUD', icon: <FaFolderOpen /> },
    { id: 'certifications', label: 'Certifications', icon: <FaCertificate /> },
    { id: 'publications', label: 'Publications / Blog', icon: <FaBookOpen /> },
    { id: 'testimonials', label: 'Modération Témoignages', icon: <FaComments /> },
    { id: 'messages', label: 'Messages Reçus', icon: <FaEnvelope /> },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex selection:bg-accentCyan selection:text-slate-950">
      
      {/* SIDEBAR NAVIGATION */}
      <aside className="w-72 bg-slate-900 border-r border-slate-800 p-6 flex flex-col justify-between fixed h-screen">
        <div className="space-y-8">
          <div>
            <h2 className="text-lg font-bold tracking-wide text-slate-200">Console Admin</h2>
            <p className="text-xs text-accentCyan font-mono mt-0.5">Connected // Security Level 1</p>
          </div>
          
          <nav className="space-y-1.5">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium tracking-wide transition-all cursor-pointer ${
                  activeTab === item.id 
                    ? 'bg-gradient-to-r from-accentCyan/15 to-transparent border-l-2 border-accentCyan text-accentCyan px-5' 
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-950/40'
                }`}
              >
                <span className={activeTab === item.id ? 'text-accentCyan' : 'text-slate-500'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
        </div>

        <button onClick={handleLogout} className="flex items-center gap-3 text-sm font-semibold text-rose-400 hover:text-rose-300 transition-colors p-3 rounded-xl hover:bg-rose-950/10 cursor-pointer">
          <FaSignOutAlt />
          <span>Déconnexion</span>
        </button>
      </aside>

      {/* CONTENEUR PRINCIPAL DES VUES */}
      <main className="flex-grow ml-72 p-12 max-w-5xl">
        
        {/* 🎯 APPEL DU COMPOSANT SKILLS TOTALEMENT ISOLÉ */}
        {activeTab === 'skills' && <AdminSkills />}

        {/* VIEW // MESSAGES DE CONTACT */}
        {activeTab === 'messages' && (
          <div className="space-y-6 animate-fadeIn">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Messages du Hub</h1>
              <p className="text-sm text-slate-400 mt-1">Flux des requêtes formulées sur la zone publique de ton infrastructure.</p>
            </div>
            <div className="space-y-4">
              {messages.length === 0 && <p className="text-xs text-slate-500 italic font-mono">[File d'attente vide]</p>}
              {messages.map((msg) => (
                <div key={msg.id} className="bg-slate-900 border border-slate-800 p-5 rounded-2xl space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="font-bold text-slate-200 text-sm">{msg.subject}</h4>
                      <p className="text-xs text-slate-400 mt-0.5">De : <span className="text-accentCyan font-medium">{msg.name}</span> ({msg.email})</p>
                    </div>
                    <button onClick={() => handleDeleteMessage(msg.id)} className="text-slate-500 hover:text-red-400 transition-colors cursor-pointer">
                      <FaTrash size={12} />
                    </button>
                  </div>
                  <p className="text-sm text-slate-300 bg-slate-950/40 p-3 rounded-xl border border-slate-800/40 whitespace-pre-line leading-relaxed">
                    {msg.message}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AUTRES SECTIONS VIDES */}
        {['profile', 'projects', 'testimonials', 'experiences', 'educations', 'certifications', 'publications'].includes(activeTab) && (
          <div className="py-12 text-center bg-slate-900 border border-slate-800 rounded-3xl p-8">
            <p className="text-sm text-slate-400 font-mono mb-2">[Section CRUD : {activeTab.toUpperCase()}]</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Prêt pour l'intégration modulaire.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}