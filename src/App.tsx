import React, { useState } from 'react';
import { ActiveTab, Reminder, SavedReport } from './types';
import { initialReminders, initialSavedReports } from './data';
import Navbar from './components/Navbar';
import LandingPage from './components/LandingPage';
import DashboardView from './components/DashboardView';
import SymptomChecker from './components/SymptomChecker';
import MedicineAssistant from './components/MedicineAssistant';
import HealthLocker from './components/HealthLocker';
import HospitalFinder from './components/HospitalFinder';
import EmergencyProtocols from './components/EmergencyProtocols';
import CostEstimator from './components/CostEstimator';
import PricingPlans from './components/PricingPlans';
import { 
  AboutView, 
  ContactView, 
  ProfileView, 
  SettingsView, 
  LoginRegisterView 
} from './components/AuxiliaryViews';
import { Activity, ShieldAlert, Heart, Info, Mail, Compass, HelpCircle } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('landing');
  
  // Global States
  const [user, setUser] = useState({
    name: 'Kavarakshar',
    email: 'kavarakshar007@gmail.com',
    healthScore: 82
  });

  const [reminders, setReminders] = useState<Reminder[]>(initialReminders);
  const [savedReports, setSavedReports] = useState<SavedReport[]>(initialSavedReports);
  const [hospitalFilter, setHospitalFilter] = useState<string>('');

  const [recentConsults, setRecentConsults] = useState<Array<{ date: string; symptoms: string; specialist: string; urgency: string }>>([
    {
      date: "July 12, 2026",
      symptoms: "Mild clicking in right ear when chewing food",
      specialist: "ENT Otolaryngologist",
      urgency: "Low"
    },
    {
      date: "June 28, 2026",
      symptoms: "Dull ache around lower right knee ligament",
      specialist: "Orthopedic Specialist",
      urgency: "Moderate"
    }
  ]);

  // Action Helpers
  const toggleReminder = (id: string) => {
    setReminders(prev => prev.map(rem => {
      if (rem.id === id) {
        const nextState = !rem.taken;
        // Dynamically adjust user healthScore to reward compliance!
        setUser(u => ({
          ...u,
          healthScore: Math.min(100, Math.max(0, u.healthScore + (nextState ? 2 : -2)))
        }));
        return { ...rem, taken: nextState };
      }
      return rem;
    }));
  };

  const handleSyncReminders = (newReminders: Reminder[]) => {
    setReminders(prev => {
      // Avoid duplicates
      const filteredPrev = prev.filter(p => !newReminders.some(n => n.medicineName === p.medicineName));
      return [...newReminders, ...filteredPrev];
    });
    // Reward compliance score for active prescription syncing!
    setUser(u => ({ ...u, healthScore: Math.min(100, u.healthScore + 5) }));
  };

  const handleAddReport = (newReport: SavedReport) => {
    setSavedReports(prev => [newReport, ...prev]);
    // Reward compliance score for compiling official medical documents!
    setUser(u => ({ ...u, healthScore: Math.min(100, u.healthScore + 4) }));
  };

  const handleDeleteReport = (id: string) => {
    setSavedReports(prev => prev.filter(r => r.id !== id));
  };

  const handleAddConsult = (consult: { symptoms: string; specialist: string; urgency: string }) => {
    setRecentConsults(prev => [
      {
        date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
        symptoms: consult.symptoms,
        specialist: consult.specialist,
        urgency: consult.urgency
      },
      ...prev
    ]);
  };

  const handleUpdateUser = (updated: { name: string; email: string }) => {
    setUser(prev => ({ ...prev, ...updated }));
  };

  // Views Router router
  const renderTabContent = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage setActiveTab={setActiveTab} />;
      case 'dashboard':
        return (
          <DashboardView 
            setActiveTab={setActiveTab} 
            user={user}
            reminders={reminders}
            toggleReminder={toggleReminder}
            savedReports={savedReports}
            recentConsults={recentConsults}
          />
        );
      case 'symptoms':
        return (
          <SymptomChecker 
            onAddConsult={handleAddConsult}
            setActiveTab={setActiveTab}
            setHospitalFilter={setHospitalFilter}
          />
        );
      case 'medicine':
        return (
          <MedicineAssistant 
            onSyncReminders={handleSyncReminders}
            setActiveTab={setActiveTab}
          />
        );
      case 'locker':
        return (
          <HealthLocker 
            savedReports={savedReports}
            onAddReport={handleAddReport}
            onDeleteReport={handleDeleteReport}
            setActiveTab={setActiveTab}
          />
        );
      case 'hospitals':
        return (
          <HospitalFinder 
            initialFilterKeyword={hospitalFilter}
            setHospitalFilter={setHospitalFilter}
          />
        );
      case 'cost':
        return <CostEstimator setActiveTab={setActiveTab} />;
      case 'emergency':
        return <EmergencyProtocols />;
      case 'pricing':
        return <PricingPlans />;
      case 'profile':
        return <ProfileView user={user} onUpdateUser={handleUpdateUser} setActiveTab={setActiveTab} />;
      case 'settings':
        return <SettingsView />;
      default:
        return <LandingPage setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/50 text-slate-800 font-sans antialiased selection:bg-sky-500/10 selection:text-sky-950">
      
      {/* Sticky Premium Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        user={user} 
      />

      {/* Main Page Area */}
      <main className="flex-grow">
        {renderTabContent()}
      </main>

      {/* Premium Editorial Footer */}
      <footer className="bg-slate-900 text-white py-16 border-t border-slate-800" id="editorial-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 text-left">
            
            {/* Column 1 - Brand description */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 bg-slate-800 rounded-xl">
                  <Activity className="h-5.5 w-5.5 text-sky-400" />
                </div>
                <span className="font-extrabold text-lg tracking-tight">
                  HealthMate <span className="text-sky-400 font-medium">AI</span>
                </span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed font-sans">
                Next-generation medical triage, prescription adherence tracking, and financial transparency guides for middle-class households.
              </p>
              <div className="text-[10px] text-slate-500 font-sans">
                🔒 HIPAA Compliant & Secure
              </div>
            </div>

            {/* Column 2 - Core Operations Links */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-sky-400">Core Services</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><button onClick={() => setActiveTab('symptoms')} className="hover:text-white transition-colors cursor-pointer">Symptom Checker</button></li>
                <li><button onClick={() => setActiveTab('medicine')} className="hover:text-white transition-colors cursor-pointer">Medication Assistant</button></li>
                <li><button onClick={() => setActiveTab('locker')} className="hover:text-white transition-colors cursor-pointer">Family Health Locker</button></li>
                <li><button onClick={() => setActiveTab('hospitals')} className="hover:text-white transition-colors cursor-pointer">Hospital Directory</button></li>
                <li><button onClick={() => setActiveTab('cost')} className="hover:text-white transition-colors cursor-pointer">Procedure Estimator</button></li>
              </ul>
            </div>

            {/* Column 3 - Critical Triage & pricing */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-rose-400">Critical Care</h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                <li><button onClick={() => setActiveTab('emergency')} className="text-rose-400 hover:text-rose-300 font-semibold transition-colors cursor-pointer flex items-center space-x-1"><span>Emergency Protocols</span></button></li>
                <li><button onClick={() => setActiveTab('pricing')} className="hover:text-white transition-colors cursor-pointer">Household Pricing</button></li>
                <li><button onClick={() => { setActiveTab('profile') }} className="hover:text-white transition-colors cursor-pointer">Family Dossier</button></li>
                <li><button onClick={() => { setActiveTab('settings') }} className="hover:text-white transition-colors cursor-pointer">Platform Settings</button></li>
              </ul>
            </div>

            {/* Column 4 - Research Accreditations */}
            <div className="space-y-4 text-xs">
              <h4 className="text-xs font-bold font-mono tracking-widest uppercase text-slate-400">Governance</h4>
              <p className="text-slate-400 leading-relaxed">
                HealthMate AI is an educational technology portal. Our algorithms match symptoms to standardized doctor classifications. We do not provide prescription medicine, diagnose pathology, or substitute physical physician checkups.
              </p>
              <div className="flex gap-4 pt-1.5">
                <button onClick={() => setActiveTab('landing')} className="text-[10px] text-sky-400 hover:underline">About Research</button>
                <button onClick={() => alert("HIPAA Encryption: AES-256 local keys activated.")} className="text-[10px] text-slate-500 hover:underline">Privacy Charter</button>
              </div>
            </div>

          </div>

          <div className="mt-12 border-t border-slate-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-[11px] text-slate-500">
            <p>© 2026 HealthMate AI Inc. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 sm:mt-0 font-mono">
              <span>Build: 4.14-PRO</span>
              <span>Host: Container-Cloud</span>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
