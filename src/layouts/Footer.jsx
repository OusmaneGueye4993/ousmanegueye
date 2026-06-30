import React from 'react';
import { FaLinkedin, FaGithub, FaWhatsapp } from 'react-icons/fa';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  // 🛠️ Remplace simplement les chaînes ci-dessous par tes vrais liens :
  const socialLinks = {
    linkedin: "https://www.linkedin.com/in/ousmane-gueye-2940b4278/", // Ton lien LinkedIn
    github: "https://github.com/OusmaneGueye4993",         // Ton lien GitHub
    whatsapp: "https://wa.me/22249937212"                 // Ton numéro avec l'indicatif pays (ex: 221 pour le Sénégal) sans le "+"
  };

  return (
    <footer className="border-t border-slate-800 bg-[#070a12] py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <p className="text-sm text-slate-400">
            &copy; {currentYear} <span className="text-slate-200 font-semibold\">Ousmane Gueye</span>. Tous droits réservés.
          </p>
          <p className="text-xs text-slate-500 mt-1\">Élève Ingénieur en Informatique, Réseaux & Télécoms</p>
        </div>

        {/* Réseaux Sociaux rapides */}
        <div className="flex gap-5 text-xl text-slate-400\">
          <a 
            href={socialLinks.linkedin} 
            target="_blank\" 
            rel="noopener noreferrer\" 
            className="hover:text-accentCyan transition-colors\"
            title="Mon profil LinkedIn\"
          >
            <FaLinkedin />
          </a>
          
          <a 
            href={socialLinks.github} 
            target="_blank\" 
            rel="noopener noreferrer\" 
            className="hover:text-accentCyan transition-colors\"
            title="Mon espace GitHub\"
          >
            <FaGithub />
          </a>
          
          <a 
            href={socialLinks.whatsapp} 
            target="_blank\" 
            rel="noopener noreferrer\" 
            className="hover:text-accentGreen transition-colors\"
            title="Me contacter sur WhatsApp\"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>
    </footer>
  );
}