import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Vote, MapPin, MessageSquare, User, LogOut, Globe, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import Auth from './pages/Auth';
import ElectionGuide from './pages/ElectionGuide';
import PollingBooths from './pages/PollingBooths';
import AIChat from './components/AIChat';
import './i18n';

const Navbar = ({ user, onLogout }) => {
  const { t, i18n } = useTranslation();
  
  const toggleLanguage = () => {
    const nextLng = i18n.language === 'en' ? 'hi' : 'en';
    i18n.changeLanguage(nextLng);
  };

  return (
    <nav className="glass-card" style={{ margin: '1rem', padding: '1rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'sticky', top: '1rem', zIndex: 1000 }}>
      <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' }}>
        <Vote size={32} color="var(--secondary)" />
        <h1 className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 800 }}>VotePath</h1>
      </Link>
      
      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <button onClick={toggleLanguage} className="premium-btn" style={{ padding: '8px 16px', background: 'rgba(255,255,255,0.1)' }}>
          <Languages size={18} />
          {i18n.language.toUpperCase()}
        </button>
        
        {user ? (
          <>
            <Link to="/guide" style={{ textDecoration: 'none', color: 'inherit' }}>{t('guide')}</Link>
            <Link to="/map" style={{ textDecoration: 'none', color: 'inherit' }}>{t('map')}</Link>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <User size={20} />
              <span>{user.name}</span>
              <button onClick={onLogout} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <LogOut size={20} />
              </button>
            </div>
          </>
        ) : (
          <Link to="/auth" className="premium-btn">{t('login')}</Link>
        )}
      </div>
    </nav>
  );
};

const Dashboard = () => {
  const { t } = useTranslation();
  return (
    <div className="animate-fade-in" style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', marginBottom: '2rem' }}>
        <h2 style={{ fontSize: '3.5rem', marginBottom: '1rem' }} className="gradient-text">{t('welcome')}</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Your comprehensive companion for the election process. Secure, transparent, and guided by AI.
        </p>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem' }}>
          <Link to="/guide" className="premium-btn" style={{ padding: '1rem 2rem' }}>Get Started</Link>
          <Link to="/map" className="premium-btn secondary" style={{ padding: '1rem 2rem' }}>Find Booths</Link>
        </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <Vote size={48} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
          <h3>Step-by-Step Guide</h3>
          <p style={{ color: 'var(--text-muted)' }}>Learn every detail of the voting process from registration to the ballot box.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <MapPin size={48} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
          <h3>Interactive Maps</h3>
          <p style={{ color: 'var(--text-muted)' }}>Locate your assigned polling booth and get real-time directions using Google Maps.</p>
        </div>
        <div className="glass-card" style={{ padding: '2rem' }}>
          <MessageSquare size={48} color="var(--secondary)" style={{ marginBottom: '1rem' }} />
          <h3>AI Assistant</h3>
          <p style={{ color: 'var(--text-muted)' }}>Have questions? Our Gemini-powered AI is here to help you in multiple languages with voice support.</p>
        </div>
      </div>
    </div>
  );
};

const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('votePathUser');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('votePathUser', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('votePathUser');
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/auth" element={<Auth onLogin={handleLogin} />} />
        <Route path="/guide" element={user ? <ElectionGuide /> : <Navigate to="/auth" />} />
        <Route path="/map" element={user ? <PollingBooths /> : <Navigate to="/auth" />} />
      </Routes>
      <AIChat />
    </Router>
  );
};

export default App;
