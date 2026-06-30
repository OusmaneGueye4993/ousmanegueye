import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPaperPlane, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaSpinner } from 'react-icons/fa';
import { portfolioService } from '../services/api';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      // Envoie les données vers le endpoint Django (/api/contact/)
      await portfolioService.sendMessage(formData);
      setStatus({ type: 'success', text: '📨 Système : Message transmis avec succès ! Initialisation de la file d\'attente de réponse.' });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error(error);
      setStatus({ type: 'error', text: '⚠️ Erreur : Échec de la liaison réseau. Veuillez vérifier votre connexion et réessayer.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  // Variantes d'animation pour l'apparition des éléments
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section id="contact" className="py-28 px-6 bg-slate-950/40 relative overflow-hidden selection:bg-accentCyan selection:text-slate-950">
      
      {/* Effet lumineux d'arrière-plan */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accentCyan/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-accentCyan block mb-3 font-mono"> DISPONIBILITÉ</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-slate-100">Entrer en Contact</h2>
          <div className="h-1 w-12 bg-accentCyan mx-auto mt-4 rounded-full" />
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid lg:grid-cols-5 gap-12 items-start"
        >
          {/* COLONNE INFOS DE CONTACT (2/5) */}
          <div className="lg:col-span-2 space-y-8">
            <motion.div variants={itemVariants} className="space-y-3">
              <h3 className="text-xl font-bold text-slate-200">Discutons de vos projets</h3>
              <p className="text-slate-400 text-sm font-light leading-relaxed tracking-wide">
                Qu'il s'agisse d'une opportunité d'alternance, d'un projet de développement d'infrastructure ou d'une simple question technique, ma boîte de réception vous est grande ouverte.
              </p>
            </motion.div>

            <div className="space-y-5">
              {/* Email — Mis à jour avec ton adresse officielle */}
              <motion.div variants={itemVariants} whileHover={{ x: 5 }} className="flex items-center gap-4 text-slate-300 group/item">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-accentCyan border border-slate-800 group-hover/item:border-accentCyan/50 transition-all duration-300">
                  <FaEnvelope />
                </div>
                {/* 🎯 Ton adresse email mise à jour ici : */}
                <span className="text-sm font-light tracking-wide">ousmaneg104@gmail.com</span>
              </motion.div>

              {/* Localisation */}
              <motion.div variants={itemVariants} whileHover={{ x: 5 }} className="flex items-center gap-4 text-slate-300 group/item">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-accentCyan border border-slate-800 group-hover/item:border-accentCyan/50 transition-all duration-300">
                  <FaMapMarkerAlt />
                </div>
                <span className="text-sm font-light tracking-wide">Mauritania / Nouakchott</span>
              </motion.div>

              {/* LinkedIn */}
              <motion.div variants={itemVariants} whileHover={{ x: 5 }} className="flex items-center gap-4 text-slate-300 group/item">
                <div className="w-10 h-10 rounded-xl bg-slate-900 flex items-center justify-center text-accentCyan border border-slate-800 group-hover/item:border-accentCyan/50 transition-all duration-300">
                  <FaLinkedin />
                </div>
                <a 
                  href="https://www.linkedin.com/in/ousmane-gueye-2940b4278/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-sm font-light tracking-wide hover:text-accentCyan transition-colors"
                >
                  linkedin
                </a>
              </motion.div>
            </div>
          </div>

          {/* COLONNE FORMULAIRE DE CONTACT (3/5) */}
          <motion.div variants={itemVariants} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5 bg-slate-900/40 backdrop-blur-md p-8 rounded-2xl border border-slate-800/80">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Identité</label>
                  <input 
                    type="text" 
                    name="name" 
                    required 
                    value={formData.name} 
                    onChange={handleChange} 
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-accentCyan/60 rounded-xl py-3 px-4 text-slate-200 text-sm outline-none transition-all duration-300" 
                    placeholder="Nom complet" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Adresse Électronique</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    value={formData.email} 
                    onChange={handleChange} 
                    className="w-full bg-slate-950/60 border border-slate-800 focus:border-accentCyan/60 rounded-xl py-3 px-4 text-slate-200 text-sm outline-none transition-all duration-300" 
                    placeholder="adresse@domaine.com" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Sujet du Message</label>
                <input 
                  type="text" 
                  name="subject" 
                  required 
                  value={formData.subject} 
                  onChange={handleChange} 
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-accentCyan/60 rounded-xl py-3 px-4 text-slate-200 text-sm outline-none transition-all duration-300" 
                  placeholder="Ex: Demande de partenariat, Recrutement..." 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-slate-400 uppercase tracking-wider">Corps du Message</label>
                <textarea 
                  name="message" 
                  required 
                  rows="5" 
                  value={formData.message} 
                  onChange={handleChange} 
                  className="w-full bg-slate-950/60 border border-slate-800 focus:border-accentCyan/60 rounded-xl py-4 px-4 text-slate-200 text-sm outline-none transition-all duration-300 resize-none leading-relaxed" 
                  placeholder="Rédigez votre demande de transmission ici..." 
                />
              </div>

              {/* Système de retour d'état avec AnimatePresence */}
              <AnimatePresence mode="wait">
                {status.text && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0, y: -10 }}
                    animate={{ opacity: 1, height: "auto", y: 0 }}
                    exit={{ opacity: 0, height: 0, y: -10 }}
                    className={`p-4 rounded-xl border text-xs font-medium ${
                      status.type === 'success' 
                        ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
                        : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
                    }`}
                  >
                    {status.text}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Bouton de soumission interactif */}
              <motion.button 
                type="submit" 
                disabled={isSubmitting}
                whileHover={{ scale: 1.01, boxShadow: "0 10px 25px -5px rgba(6, 182, 212, 0.2)" }}
                whileTap={{ scale: 0.99 }}
                className="w-full py-4 rounded-xl bg-gradient-to-r from-accentCyan to-blue-600 text-darkBg font-bold text-sm transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer shadow-lg shadow-cyan-950/10"
              >
                {isSubmitting ? (
                  <>
                    <FaSpinner className="animate-spin text-lg" />
                    <span>Chiffrement & Transfert...</span>
                  </>
                ) : (
                  <>
                    <motion.div
                      animate={isSubmitting ? { x: [0, 5, 0], y: [0, -5, 0] } : {}}
                      transition={{ repeat: Infinity, duration: 1 }}
                    >
                      <FaPaperPlane />
                    </motion.div>
                    <span>Exécuter la transmission</span>
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}