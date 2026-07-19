import React, { useState } from 'react';
import { Shield, Sparkles, User, Check, Send, Phone, Lock, Heart, FileText, CheckCircle2 } from 'lucide-react';

interface AuxiliaryProps {
  user: { name: string; email: string; healthScore: number };
  onUpdateUser: (updated: { name: string; email: string }) => void;
  setActiveTab: (tab: any) => void;
}

// ----------------------------------------------------
// ABOUT VIEW
// ----------------------------------------------------
export function AboutView() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left font-sans animate-in fade-in duration-200">
      <div className="space-y-2 text-center max-w-2xl mx-auto">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Our Founding Thesis</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          Democratizing Medical Context
        </h1>
        <p className="text-sm text-slate-400">
          Why we built HealthMate AI, how we respect medical licensing boundaries, and our clinical design system principles.
        </p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-5 leading-relaxed">
        <h2 className="text-base font-bold text-slate-800">1. Why We Do Not Diagnose</h2>
        <p className="text-xs text-slate-500">
          Diagnostic procedures are complex clinical assessments involving physical palpation, physical auscultation, cell cultures, and specialist visual analysis. Search engines often simplify this into catastrophic worst-case scenarios, generating intense psychological panic.
        </p>
        <p className="text-xs text-slate-500">
          HealthMate AI operates purely on <strong>educational triage logic</strong>. We analyze user descriptions, age groups, and duration metrics to estimate the medical specialties best equipped to assist them. This prevents wrong visits, maximizes consult time, and stops anxiety.
        </p>

        <h2 className="text-base font-bold text-slate-800">2. Our Core Principles</h2>
        <div className="grid sm:grid-cols-2 gap-5 pt-1">
          <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl space-y-1.5">
            <h4 className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
              <Shield className="h-4 w-4 text-sky-600" />
              <span>Calm & Reassuring Triage</span>
            </h4>
            <p className="text-[11px] text-slate-500 leading-normal">
              No catastrophizing alerts. We explain physiological possibilities cleanly, prioritizing standard, non-invasive home care options before specialists.
            </p>
          </div>
          <div className="p-4 bg-slate-50/50 border border-slate-100 rounded-2xl space-y-1.5">
            <h4 className="text-xs font-bold text-slate-700 flex items-center space-x-1.5">
              <User className="h-4 w-4 text-emerald-600" />
              <span>Absolute Household Privacy</span>
            </h4>
            <p className="text-[11px] text-slate-500 leading-normal">
              Your record inputs are securely parsed on HIPAA-aligned pipelines. No clinical data is ever rented or shared with insurance brokers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// CONTACT VIEW
// ----------------------------------------------------
export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState('');
  const [sent, setSent] = useState(false);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMsg('');
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8 space-y-8 text-left font-sans animate-in fade-in duration-200">
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Household Support Gateway</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">Contact Family Care</h1>
        <p className="text-sm text-slate-400">Have questions about clinical safety boundaries or need corporate HSA/FSA integration support? Reach out directly.</p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-5">
        {sent ? (
          <div className="p-6 text-center space-y-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
            <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
            <h3 className="text-sm font-bold text-emerald-800">Message Dispatched Successfully</h3>
            <p className="text-xs text-emerald-600">Our family health coordination team will reply within 2 hours.</p>
            <button onClick={() => setSent(false)} className="text-xs text-slate-500 underline mt-2 font-mono">Send another</button>
          </div>
        ) : (
          <form onSubmit={handleSend} className="space-y-4" id="contact-form">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Your Full Name</label>
              <input 
                type="text" 
                value={name} 
                onChange={(e) => setName(e.target.value)}
                placeholder="Kavarakshar" 
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500" 
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Your Contact Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                placeholder="kavarakshar007@gmail.com" 
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500" 
                required 
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Explain Your Query</label>
              <textarea 
                value={msg} 
                onChange={(e) => setMsg(e.target.value)}
                placeholder="How can our clinical support team assist your household?" 
                rows={4} 
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500" 
                required 
              />
            </div>
            <button
              type="submit"
              className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center space-x-1.5 cursor-pointer text-xs"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Submit Message</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

// ----------------------------------------------------
// PROFILE VIEW
// ----------------------------------------------------
export function ProfileView({ user, onUpdateUser, setActiveTab }: AuxiliaryProps) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const handleUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({ name, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-8 text-left font-sans animate-in fade-in duration-200">
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Personal Clinical Dossier</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">Family Profile</h1>
        <p className="text-sm text-slate-400">Manage names, emails, and pre-existing medical triggers for automated triage parsing.</p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-6">
        <form onSubmit={handleUpdate} className="space-y-4" id="profile-form">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600">Full Name</label>
            <input 
              type="text" 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none" 
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-600">Contact Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none" 
            />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl text-left">
              <span className="text-[9px] text-slate-400 font-mono font-bold uppercase block">Family Health Score</span>
              <p className="text-sm font-extrabold text-slate-800 mt-0.5">{user.healthScore}/100</p>
            </div>
            <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-xl text-left">
              <span className="text-[9px] text-slate-400 font-mono font-bold uppercase block">Profile Tier</span>
              <p className="text-sm font-extrabold text-sky-600 mt-0.5">Family Basic (Free)</p>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl shadow-md transition-all flex items-center justify-center space-x-1 cursor-pointer text-xs"
          >
            {saved ? 'Changes Logged Successfully' : 'Save Profile Changes'}
          </button>
        </form>
      </div>
    </div>
  );
}

// ----------------------------------------------------
// SETTINGS VIEW
// ----------------------------------------------------
export function SettingsView() {
  const [notifs, setNotifs] = useState(true);
  const [anon, setAnon] = useState(false);

  return (
    <div className="max-w-xl mx-auto px-4 py-8 space-y-8 text-left font-sans animate-in fade-in duration-200">
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Platform parameters</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">System Settings</h1>
        <p className="text-sm text-slate-400">Configure HIPAA compliance factors, notification intervals, and triage parameters.</p>
      </div>

      <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-6">
        
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Preferences</h3>
          
          <label className="flex items-center justify-between p-3 bg-slate-50/40 border border-slate-100 rounded-xl cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-700">Push Dosing Reminders</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Receive browser cues 30 minutes before prescriptions fall due.</p>
            </div>
            <input 
              type="checkbox" 
              checked={notifs} 
              onChange={(e) => setNotifs(e.target.checked)} 
              className="rounded text-sky-600 h-4 w-4" 
            />
          </label>

          <label className="flex items-center justify-between p-3 bg-slate-50/40 border border-slate-100 rounded-xl cursor-pointer">
            <div>
              <p className="text-xs font-bold text-slate-700">Anonymize Health Logs</p>
              <p className="text-[10px] text-slate-400 mt-0.5">Encrypt symptoms lists before posting to LLM processors.</p>
            </div>
            <input 
              type="checkbox" 
              checked={anon} 
              onChange={(e) => setAnon(e.target.checked)} 
              className="rounded text-sky-600 h-4 w-4" 
            />
          </label>
        </div>

        <div className="space-y-3 pt-4 border-t border-slate-50">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Compliance & Standards</h3>
          <div className="p-3 bg-sky-50/30 border border-sky-100/50 rounded-2xl flex items-start space-x-2.5">
            <Lock className="h-4.5 w-4.5 text-sky-600 shrink-0 mt-0.5" />
            <p className="text-[10px] text-sky-800 leading-relaxed">
              <strong>HealthMate AI Security Assurance:</strong> All database queries, health locker documents, and symptom profiles are stored under industry-standard AES-256 local client encryption. No diagnostic telemetry passes to third-party marketing companies.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

// ----------------------------------------------------
// LOGIN / REGISTER VIEW
// ----------------------------------------------------
export function LoginRegisterView({ setActiveTab }: { setActiveTab: (tab: any) => void }) {
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveTab('dashboard');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16 text-left font-sans animate-in fade-in duration-200" id="login-root">
      <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Family Access Portal</span>
          <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">Sign In to HealthMate</h2>
          <p className="text-xs text-slate-400">Access your daily prescription adherence checklists and locker timelines.</p>
        </div>

        <form onSubmit={handleLoginSubmit} className="space-y-4" id="login-form">
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600">Account Email</label>
            <input 
              type="email" 
              placeholder="kavarakshar007@gmail.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500" 
              required 
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-600">Account Password</label>
            <input 
              type="password" 
              placeholder="••••••••" 
              value={pw}
              onChange={(e) => setPw(e.target.value)}
              className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500" 
              required 
            />
          </div>

          <button
            type="submit"
            className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-3 rounded-xl shadow-lg transition-all text-xs cursor-pointer text-center"
          >
            Authenticate & Enter Portal
          </button>
        </form>

        <div className="text-center pt-2">
          <p className="text-[10px] text-slate-400">
            Secure, encrypted family vault protocols apply.
          </p>
        </div>
      </div>
    </div>
  );
}
