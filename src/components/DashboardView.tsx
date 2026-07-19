import React from 'react';
import { ActiveTab, Reminder, SavedReport } from '../types';
import { motion } from 'motion/react';
import { 
  Heart, 
  Calendar, 
  Shield, 
  ChevronRight, 
  Activity, 
  FileText, 
  CheckCircle, 
  Clock, 
  Plus, 
  ArrowUpRight,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface DashboardViewProps {
  setActiveTab: (tab: ActiveTab) => void;
  user: { name: string; healthScore: number };
  reminders: Reminder[];
  toggleReminder: (id: string) => void;
  savedReports: SavedReport[];
  recentConsults: Array<{ date: string; symptoms: string; specialist: string; urgency: string }>;
}

export default function DashboardView({ 
  setActiveTab, 
  user, 
  reminders, 
  toggleReminder, 
  savedReports,
  recentConsults
}: DashboardViewProps) {
  
  // Calculate compliance progress rate
  const completedCount = reminders.filter(r => r.taken).length;
  const totalCount = reminders.length;
  const complianceRate = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 100;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-left font-sans" id="dashboard-root">
      
      {/* Top Welcome Panel */}
      <div className="flex flex-col md:flex-row md:justify-between md:items-center bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-sky-50 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-1 z-10">
          <span className="text-xs font-semibold text-sky-600 uppercase font-mono">Family Medicine Command Center</span>
          <h1 className="text-2xl sm:text-3xl font-light text-slate-900 tracking-tight">
            Welcome back, <span className="font-serif italic text-sky-600 font-normal">{user.name.split(' ')[0]}</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Monitor and coordinate family wellness compliance. Current Local Time: {new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
          </p>
        </div>

        {/* Action Widgets Grid */}
        <div className="flex flex-wrap gap-3 mt-4 md:mt-0 z-10">
          <button
            onClick={() => setActiveTab('symptoms')}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-xl text-xs font-bold shadow-md shadow-sky-600/10 flex items-center space-x-2 transition-all cursor-pointer"
          >
            <Heart className="h-4 w-4" />
            <span>Check Symptoms</span>
          </button>
          <button
            onClick={() => setActiveTab('locker')}
            className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold flex items-center space-x-2 transition-all cursor-pointer"
          >
            <FileText className="h-4 w-4 text-slate-500" />
            <span>Upload Reports</span>
          </button>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid lg:grid-cols-3 gap-8">
        
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Health Metrics & score indicator */}
          <div className="grid sm:grid-cols-2 gap-6">
            
            {/* Score circle component */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center space-x-5">
              <div className="relative flex items-center justify-center shrink-0">
                {/* SVG Circular Ring */}
                <svg className="w-20 h-20">
                  <circle 
                    className="text-slate-100" 
                    strokeWidth="7" 
                    stroke="currentColor" 
                    fill="transparent" 
                    r="32" 
                    cx="40" 
                    cy="40" 
                  />
                  <circle 
                    className="text-sky-500 transition-all duration-500" 
                    strokeWidth="7" 
                    strokeDasharray={200}
                    strokeDashoffset={200 - (200 * user.healthScore) / 100}
                    strokeLinecap="round" 
                    stroke="currentColor" 
                    fill="transparent" 
                    r="32" 
                    cx="40" 
                    cy="40" 
                  />
                </svg>
                <div className="absolute text-sm font-extrabold text-slate-800">
                  {user.healthScore}
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Family Health Score</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Based on current vaccination statuses, active prescription schedules, and latest baseline blood profiles.
                </p>
                <span className="inline-flex items-center space-x-1 text-[10px] bg-emerald-50 text-emerald-600 rounded-lg px-2 py-0.5 mt-2 font-bold font-mono">
                  <TrendingUp className="h-3 w-3" />
                  <span>Optimal</span>
                </span>
              </div>
            </div>

            {/* Pill compliance rate card */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm flex items-center space-x-5">
              <div className="relative flex items-center justify-center shrink-0">
                <svg className="w-20 h-20">
                  <circle className="text-slate-100" strokeWidth="7" stroke="currentColor" fill="transparent" r="32" cx="40" cy="40" />
                  <circle 
                    className="text-emerald-500 transition-all duration-500" 
                    strokeWidth="7" 
                    strokeDasharray={200}
                    strokeDashoffset={200 - (200 * complianceRate) / 100}
                    strokeLinecap="round" 
                    stroke="currentColor" 
                    fill="transparent" 
                    r="32" 
                    cx="40" 
                    cy="40" 
                  />
                </svg>
                <div className="absolute text-sm font-extrabold text-slate-800">
                  {complianceRate}%
                </div>
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-800">Prescription Adherence</h4>
                <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                  Percentage of scheduled family medication doses administered and verified for today.
                </p>
                <span className="inline-flex items-center space-x-1 text-[10px] bg-slate-50 text-slate-500 rounded-lg px-2 py-0.5 mt-2 font-mono">
                  <span>Doses: {completedCount}/{totalCount} taken</span>
                </span>
              </div>
            </div>

          </div>

          {/* Active Medication Timeline Tracker */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-sans font-bold text-lg text-slate-800">Daily Medicine Checklist</h3>
                <p className="text-xs text-slate-400">Complete daily compliance by checking off each medication administered.</p>
              </div>
              <button 
                onClick={() => setActiveTab('medicine')}
                className="text-xs text-sky-600 hover:text-sky-500 font-bold inline-flex items-center space-x-1"
              >
                <span>Manage</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-3" id="medication-checklist">
              {reminders.map((rem) => (
                <div 
                  key={rem.id}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                    rem.taken 
                      ? 'bg-slate-50/50 border-slate-100 opacity-70' 
                      : 'bg-white border-slate-100 hover:border-slate-200'
                  }`}
                >
                  <div className="flex items-center space-x-3.5">
                    <button
                      id={`check-rem-${rem.id}`}
                      onClick={() => toggleReminder(rem.id)}
                      className={`h-5 w-5 rounded-lg border flex items-center justify-center transition-all ${
                        rem.taken
                          ? 'bg-emerald-500 border-emerald-500 text-white'
                          : 'border-slate-300 hover:border-sky-500 hover:bg-sky-50/30'
                      }`}
                    >
                      {rem.taken && <CheckCircle className="h-4 w-4" />}
                    </button>
                    <div>
                      <h4 className={`text-xs font-bold ${rem.taken ? 'line-through text-slate-400' : 'text-slate-800'}`}>
                        {rem.medicineName}
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5 font-sans">
                        Dosage: {rem.dosage} • Slot: <span className="font-semibold text-slate-500">{rem.timeSlot}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Clock className="h-3.5 w-3.5 text-slate-400" />
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-50 border border-slate-100 rounded-md py-0.5 px-1.5">
                      {rem.timeString}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick clinical consult history */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
            <h3 className="font-sans font-bold text-lg text-slate-800 mb-1">Recent AI Symptom Consultations</h3>
            <p className="text-xs text-slate-400 mb-4">Educational triage guidance provided for family members.</p>
            
            {recentConsults.length === 0 ? (
              <div className="text-center py-6 text-xs text-slate-400 border border-dashed border-slate-200 rounded-2xl">
                No recent evaluations logged. Click "Check Symptoms" above to begin.
              </div>
            ) : (
              <div className="space-y-3" id="recent-consults-list">
                {recentConsults.map((consult, idx) => (
                  <div key={idx} className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          consult.urgency === 'Critical' ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                          consult.urgency === 'Moderate' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                          'bg-emerald-50 text-emerald-600 border border-emerald-100'
                        }`}>
                          {consult.urgency}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">{consult.date}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-700 mt-1.5">Symptoms: "{consult.symptoms}"</p>
                    </div>
                    <div className="text-left sm:text-right">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Recommended Care</p>
                      <p className="text-xs font-bold text-sky-600 mt-0.5">{consult.specialist}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right Sidebar Column (Health Locker & Active Notifications) */}
        <div className="space-y-8">
          
          {/* Fast Emergency Triage Trigger */}
          <div className="p-6 bg-gradient-to-br from-rose-50 to-red-50/50 border border-rose-100 rounded-3xl shadow-sm text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-rose-100/50 rounded-full blur-xl pointer-events-none" />
            <h3 className="text-base font-extrabold text-rose-800 flex items-center space-x-2">
              <AlertCircle className="h-5 w-5 text-rose-600 animate-pulse" />
              <span>Emergency First Aid Triage</span>
            </h3>
            <p className="text-xs text-rose-600/80 mt-2 leading-relaxed">
              Immediate access to action-protocols for critical chest pains, sudden slurred speech, heavy bleedings, or acute respiratory distress.
            </p>
            <button
              id="dash-emergency-btn"
              onClick={() => setActiveTab('emergency')}
              className="mt-4 w-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs py-2.5 px-4 rounded-xl transition-all shadow-md shadow-rose-600/15 cursor-pointer flex items-center justify-center space-x-1.5"
            >
              <span>Emergency Action Protocols</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Quick Health Locker Section */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-sans font-bold text-base text-slate-800">Locker Timeline</h3>
                <p className="text-[11px] text-slate-400">Chronological repository reports.</p>
              </div>
              <button 
                onClick={() => setActiveTab('locker')}
                className="text-xs text-sky-600 hover:text-sky-500 font-bold inline-flex items-center space-x-0.5"
              >
                <span>Locker</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>

            <div className="space-y-3" id="locker-quick-timeline">
              {savedReports.slice(0, 3).map((rep) => (
                <div 
                  key={rep.id}
                  onClick={() => setActiveTab('locker')}
                  className="p-3 bg-slate-50/50 border border-slate-100 hover:border-slate-200 rounded-2xl cursor-pointer transition-all flex items-start space-x-3 text-left"
                >
                  <div className="p-2 bg-white rounded-lg border border-slate-100 shrink-0 mt-0.5">
                    <FileText className="h-4 w-4 text-sky-500" />
                  </div>
                  <div className="overflow-hidden">
                    <h4 className="text-xs font-bold text-slate-800 truncate">{rep.fileName}</h4>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-0.5 font-mono">
                      <span>{rep.category}</span>
                      <span>•</span>
                      <span>{rep.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Educational Daily Tip Card */}
          <div className="p-5.5 bg-sky-50/50 border border-sky-100/60 rounded-3xl shadow-sm text-left">
            <span className="text-[10px] font-bold bg-sky-100 text-sky-700 font-mono py-1 px-2.5 rounded-lg uppercase">
              Daily Wellness Tip
            </span>
            <p className="text-xs font-bold text-slate-800 mt-3">Prevent Cold Stress in Monsoon Seasons</p>
            <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">
              Ensure children and older family members receive warm footbaths in the evening. This supports respiratory blood circulation and prevents early respiratory mucosal constriction.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
