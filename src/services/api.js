import axios from 'axios';
import { API_BASE_URL } from '../config'; 

// 1. Ré-exportation de la constante de base pour les autres modules (comme Projects.jsx)
export { API_BASE_URL };

// 2. 🎯 AJOUT DES EXPORTS REQUIS POUR L'ADMINISTRATION (Sans localhost en dur)
export const ADMIN_API_URL = `${API_BASE_URL}/api/admin/`;
export const TOKEN_API_URL = `${API_BASE_URL}/api/token/`;

// 3. Instance Axios principale pour les requêtes publiques du Portfolio
const api = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 4. Service d'affichage public (Lecture seule pour les visiteurs)
export const portfolioService = {
  // Accès au profil
  getProfile: () => api.get('/profile/'),
  
  // Accès aux compétences
  getSkills: () => api.get('/skills/'),
  
  // Accès aux parcours de formations
  getEducations: () => api.get('/educations/'),
  
  // Accès aux réalisations et détails d'un projet
  getProjects: () => api.get('/projects/'),
  getProject: (id) => api.get(`/projects/${id}/`),
  
  // Envoi public du formulaire de contact
  sendMessage: (formData) => api.post('/contact/', formData),
};

export default api;