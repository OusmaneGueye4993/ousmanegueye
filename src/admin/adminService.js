import axios from 'axios';
import { API_BASE_URL } from '../services/api';

// On extrait l'URL de base propre du serveur (ex: http://10.9.164.64:8000)
const getServerRootURL = () => {
  if (!API_BASE_URL) return 'http://10.9.164.64:8000';
  return API_BASE_URL.replace(/\/api\/?$/, '').replace(/\/$/, '');
};

const adminApi = axios.create({
  baseURL: getServerRootURL(), 
});

// 🔒 Intercepteur automatique ultra-robuste pour injecter le Token JWT
adminApi.interceptors.request.use((config) => {
  // 1. Récupération brute depuis toutes les clés de stockage possibles
  let rawToken = localStorage.getItem('adminToken') || 
                 localStorage.getItem('token') || 
                 localStorage.getItem('access_token');
  
  if (rawToken) {
    let token = rawToken;

    // 2. Sécurité : Si le jeton est stocké sous forme d'un objet JSON (ex: SimpleJWT)
    if (typeof rawToken === 'string' && rawToken.trim().startsWith('{')) {
      try {
        const parsed = JSON.parse(rawToken);
        token = parsed.access || parsed.token || rawToken;
      } catch (e) {
        console.error("Erreur lors du parsing du token JSON :", e);
      }
    }

    // 3. Nettoyage : Supprime les guillemets doubles résiduels
    if (typeof token === 'string') {
      token = token.replace(/^"(.*)"$/, '$1').trim();
      
      // 4. Injection finale propre dans les en-têtes (Uniquement si le token est valide)
      if (token && token !== 'undefined' && token !== 'null') {
        config.headers.Authorization = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
      }
    }
  }
  
  return config;
}, (error) => {
  return Promise.reject(error);
});

export const adminService = {
  // ==========================================
  // 1. CONFIGURATION DU PROFIL UTILISATEUR
  // ==========================================
  getProfile: () => adminApi.get('/api/dashboard-api/profile/'),
  updateProfile: (id, data) => adminApi.put(`/api/dashboard-api/profile/${id}/`, data),

  // ==========================================
  // 2. MATRICE DES COMPÉTENCES (SKILLS)
  // ==========================================
  getSkillCategories: () => adminApi.get('/api/dashboard-api/skill-categories/'),
  createSkillCategory: (data) => adminApi.post('/api/dashboard-api/skill-categories/', data),
  deleteSkillCategory: (id) => adminApi.delete(`/api/dashboard-api/skill-categories/${id}/`),
  
  getSkills: () => adminApi.get('/api/dashboard-api/skills/'),
  createSkill: (data) => adminApi.post('/api/dashboard-api/skills/', data),
  updateSkill: (id, data) => adminApi.put(`/api/dashboard-api/skills/${id}/`, data),
  deleteSkill: (id) => adminApi.delete(`/api/dashboard-api/skills/${id}/`),

  // ==========================================
  // 3. PARCOURS (EXPÉRIENCES & FORMATIONS)
  // ==========================================
  getExperiences: () => adminApi.get('/api/dashboard-api/experiences/'),
  createExperience: (data) => adminApi.post('/api/dashboard-api/experiences/', data),
  updateExperience: (id, data) => adminApi.put(`/api/dashboard-api/experiences/${id}/`, data),
  deleteExperience: (id) => adminApi.delete(`/api/dashboard-api/experiences/${id}/`),

  getEducations: () => adminApi.get('/api/dashboard-api/educations/'),
  createEducation: (data) => adminApi.post('/api/dashboard-api/educations/', data),
  updateEducation: (id, data) => adminApi.put(`/api/dashboard-api/educations/${id}/`, data),
  deleteEducation: (id) => adminApi.delete(`/api/dashboard-api/educations/${id}/`),

  // ==========================================
  // 4. CATALOGUE DES PROJETS
  // ==========================================
  getProjectCategories: () => adminApi.get('/api/dashboard-api/project-categories/'),
  createProjectCategory: (data) => adminApi.post('/api/dashboard-api/project-categories/', data),
  
  getProjects: () => adminApi.get('/api/dashboard-api/projects/'),
  createProject: (data) => adminApi.post('/api/dashboard-api/projects/', data),
  updateProject: (id, data) => adminApi.put(`/api/dashboard-api/projects/${id}/`, data),
  deleteProject: (id) => adminApi.delete(`/api/dashboard-api/projects/${id}/`),

  // ==========================================
  // 5. CERTIFICATIONS & PUBLICATIONS (BLOG)
  // ==========================================
  getCertifications: () => adminApi.get('/api/dashboard-api/certifications/'),
  createCertification: (data) => adminApi.post('/api/dashboard-api/certifications/', data),
  deleteCertification: (id) => adminApi.delete(`/api/dashboard-api/certifications/${id}/`),

  getPublications: () => adminApi.get('/api/dashboard-api/publications/'),
  createPublication: (data) => adminApi.post('/api/dashboard-api/publications/', data),
  updatePublication: (id, data) => adminApi.put(`/api/dashboard-api/publications/${id}/`, data),
  deletePublication: (id) => adminApi.delete(`/api/dashboard-api/publications/${id}/`),

  // ==========================================
  // 6. MESSAGES DE CONTACT & RECOMMANDATIONS
  // ==========================================
  getMessages: () => adminApi.get('/api/dashboard-api/messages/'),
  deleteMessage: (id) => adminApi.delete(`/api/dashboard-api/messages/${id}/`),

  getTestimonials: () => adminApi.get('/api/dashboard-api/testimonials/'),
  updateTestimonial: (id, data) => adminApi.put(`/api/dashboard-api/testimonials/${id}/`, data),
  deleteTestimonial: (id) => adminApi.delete(`/api/dashboard-api/testimonials/${id}/`),
};