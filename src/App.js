import React, { useState, useEffect } from 'react';
import './App.css';
import MedForm from './Components/MedForm';
import Dashboard from './Components/Dashboard';
import AdherenceState from './Components/AdherenceState';
import { Sun, Moon } from 'lucide-react';

function App() {
  // 1. Data States Setup
  const [medications, setMedications] = useState(() => {
    const saved = localStorage.getItem('smart_meds');
    return saved ? JSON.parse(saved) : [];
  });

  const [streak, setStreak] = useState(() => {
    const savedStreak = localStorage.getItem('smart_streak');
    return savedStreak ? parseInt(savedStreak, 10) : 3; // Starts at 3 for nice demo visuals!
  });

  // 2. Creative Feature: Dark Mode State Hook Engine
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('smart_theme');
    return savedTheme ? savedTheme : 'light';
  });

  // Keep LocalStorage Synced
  useEffect(() => {
    localStorage.setItem('smart_meds', JSON.stringify(medications));
    localStorage.setItem('smart_streak', streak.toString());
  }, [medications, streak]);

  // Apply Dark Theme property string variables straight into the document DOM tag
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('smart_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const addMedication = (newMed) => {
    setMedications([...medications, newMed]);
  };

  const updateMedicationStatus = (id, newStatus) => {
    setMedications(
      medications.map((med) => (med.id === id ? { ...med, status: newStatus } : med))
    );
    
    // Gamification Logic: Increment day streak counts if they click "Taken"
    if (newStatus === 'taken') {
      setStreak(prev => prev + 1);
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-title">
          <h1>Smart Med Tracker</h1>
          <p>Next-gen health care utility profile</p>
        </div>
        
        {/* Modern Interactive Toggle Button */}
        <button className="theme-btn" onClick={toggleTheme} title="Switch view theme modes">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
      </header>

      <div className="grid-layout">
        <AdherenceState medications={medications} streak={streak} />
        <MedForm onAddMedication={addMedication} />
        <Dashboard medications={medications} onStatusChange={updateMedicationStatus} />
      </div>
    </div>
  );
}

export default App;