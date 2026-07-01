import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { FaTerminal } from 'react-icons/fa';
import { HiSun, HiMoon } from 'react-icons/hi';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Accueil',     href: '#home' },
    { name: 'Formation',   href: '#education' },
    { name: 'Projets',     href: '#projects' },
    { name: 'Compétences', href: '#skills' },
    { name: 'Contact',     href: '#contact' },
  ];

  const handleNavClick = (e, href) => {
    e.preventDefault();
    const sectionId = href.replace('#', '');
    setIsOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(sectionId);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  // ✅ Fonction pour rediriger vers la page de connexion
  const handleLoginClick = () => {
    setIsOpen(false); // Ferme le menu mobile si ouvert
    navigate('/login'); // Remplace '/login' par la route de ton formulaire
  };

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-effect py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <motion.a
          href="/"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-accentCyan to-accentGreen"
          whileHover={{ scale: 1.05 }}
        >
          <FaTerminal className="text-accentCyan" />
          <span>OG.ING</span>
        </motion.a>

        {/* Liens Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="text-sm font-medium text-slate-300 hover:text-accentCyan transition-colors duration-200 relative group cursor-pointer dark:text-slate-300"
            >
              {link.name}
              <span className="absolute bottom-[-4px] left-0 w-0 h-[2px] bg-accentCyan transition-all duration-300 group-hover:w-full" />
            </a>
          ))}

          {/* Bouton Dark/Light */}
          {/* <motion.button
            onClick={toggle}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-full border border-slate-700 bg-slate-900/50 flex items-center justify-center text-slate-300 hover:text-accentCyan hover:border-accentCyan transition-all duration-300"
            title={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
          >
            {isDark ? <HiSun className="text-lg" /> : <HiMoon className="text-lg" />}
          </motion.button> */}

          {/* ✅ Bouton Se connecter modifié (Desktop) */}
          <button
            onClick={handleLoginClick}
            className="px-5 py-2 rounded-full border border-accentCyan text-accentCyan hover:bg-accentCyan hover:text-darkBg transition-all duration-300 text-sm font-semibold cursor-pointer"
          >
            Se connecter
          </button>
        </div>

        {/* Boutons Mobile */}
        <div className="md:hidden flex items-center gap-3">
          <motion.button
            onClick={toggle}
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full border border-slate-700 bg-slate-900/50 flex items-center justify-center text-slate-300"
          >
            {isDark ? <HiSun /> : <HiMoon />}
          </motion.button>
          <button className="text-2xl text-slate-100" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <HiX /> : <HiMenuAlt3 />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full glass-effect py-6 flex flex-col items-center gap-6 md:hidden"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-lg font-medium text-slate-200 hover:text-accentCyan transition-colors"
              >
                {link.name}
              </a>
            ))}
            
            {/* ✅ Bouton Se connecter ajouté pour le Menu Mobile */}
            <button
              onClick={handleLoginClick}
              className="mt-2 px-6 py-2 rounded-full border border-accentCyan text-accentCyan hover:bg-accentCyan hover:text-darkBg transition-all duration-300 text-base font-semibold w-4/5 max-w-[250px]"
            >
              Se connecter
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}