import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './layouts/Navbar';
import Hero from './components/Hero';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Education from './components/Education';
import Login from './pages/Login';
import ScrollToTop from './utils/ScrollToTop';
import ProjectDetails from './components/ProjectDetails';
import Footer from './layouts/Footer';

// ✅ Nouveaux Imports pour l'administration
import AdminDashboard from './admin/AdminDashboard';
import ProtectedRoute from './admin/ProtectedRoute';

function Home() {
  return (
    <>
      <Hero />
      <Skills />
      <Education />
      <Projects />
      <Contact />
    </>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-darkBg text-slate-100 flex flex-col justify-between selection:bg-accentCyan selection:text-darkBg">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />

            {/* ✅ Route d'administration sécurisée par le ProtectedRoute */}
            <Route 
              path="/admin/dashboard" 
              element={
                <ProtectedRoute>
                  <AdminDashboard />
                </ProtectedRoute>
              } 
            />

            {/* /project/:id sans 's' — correspond au Link dans Projects.jsx */}
            <Route path="/project/:id" element={<ProjectDetails />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}