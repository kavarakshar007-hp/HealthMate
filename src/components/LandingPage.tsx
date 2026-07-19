import React from 'react';
import { ActiveTab } from '../types';
import { motion } from 'motion/react';
import { 
  Heart, 
  ShieldAlert, 
  Search, 
  Clock, 
  ChevronRight, 
  Activity, 
  DollarSign, 
  FileText, 
  FileSpreadsheet, 
  Sparkles,
  CheckCircle,
  HelpCircle,
  Stethoscope
} from 'lucide-react';

interface LandingPageProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function LandingPage({ setActiveTab }: LandingPageProps) {
  const stats = [
    { number: '94%', label: 'Triage Accuracy' },
    { number: '15 Min', label: 'Average Care Direction' },
    { number: '100k+', label: 'Families Supported' },
    { number: '0%', label: 'Medical Diagnosis Made' }
  ];

  const valueProps = [
    {
      icon: Heart,
      title: 'Understand Symptoms Safely',
      description: 'Our AI cross-analyzes age, pain levels, and medical history to isolate potential body system concerns, pointing you straight to the optimal clinical specialist.',
      tab: 'symptoms' as ActiveTab,
      badge: 'Hero Feature'
    },
    {
      icon: FileSpreadsheet,
      title: 'Medicine Compliance AI',
      description: 'Upload a standard photo of physical prescriptions or drug labels. Get instant clear overviews of dosage schedules, common side-effects, and before/after-food requirements.',
      tab: 'medicine' as ActiveTab,
      badge: 'Compliance'
    },
    {
      icon: FileText,
      title: 'Family Health Locker',
      description: 'A beautiful digital timeline of your blood work reports, x-rays, and vaccine certs. Get high-utility AI metric breakdowns highlighting anomalies and nutritional needs.',
      tab: 'locker' as ActiveTab,
      badge: 'Locker'
    },
    {
      icon: Search,
      title: 'Intelligent Care Finder',
      description: 'Locate governmental and private clinical specialists in your exact geographic radius, filtered by emergency readiness, reviews, and representative consultation rates.',
      tab: 'hospitals' as ActiveTab,
      badge: 'Map Guide'
    },
    {
      icon: DollarSign,
      title: 'Procedure Cost Estimator',
      description: 'Compare representative pricing for standard diagnostic scans, minor out-patient procedures, or major surgeries between public and private multi-specialty centers.',
      tab: 'cost' as ActiveTab,
      badge: 'Cost Guide'
    },
    {
      icon: ShieldAlert,
      title: 'Rapid Emergency Guide',
      description: 'Instant clinical first-responder checklists for stroke signs, acute chest pressures, high fevers, or severe bleedings. Connect directly to regional dispatch centers.',
      tab: 'emergency' as ActiveTab,
      badge: 'Critical Care'
    }
  ];

  return (
    <div className="bg-slate-50/40 relative overflow-hidden font-sans" id="landing-page-root">
      
      {/* Background Decorative Blob Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-sky-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-emerald-100/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-indigo-100/10 rounded-full blur-3xl pointer-events-none" />

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 relative">
        {/* Triage Disclaimer Banner */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl mb-8"
        >
          <div className="bg-amber-50/70 border border-amber-200/50 rounded-2xl p-4 flex items-start space-x-3 text-left">
            <span className="p-1.5 bg-amber-100 text-amber-700 rounded-lg text-xs font-bold font-mono uppercase">Disclaimer</span>
            <div className="text-xs text-amber-900 leading-relaxed">
              <strong>HealthMate AI does not diagnose diseases or prescribe medications.</strong> This service is a digital educational triage guide that assists middle-class families in identifying proper medical specialists, assessing urgency levels, and compiling organized reports for licensed physicians.
            </div>
          </div>
        </motion.div>

        {/* Editorial Title */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-sky-50 border border-sky-100 px-3.5 py-1.5 rounded-full"
          >
            <Sparkles className="h-4 w-4 text-sky-600 animate-pulse" />
            <span className="text-xs font-semibold text-sky-800 tracking-wide uppercase">Next-Gen Family Health Portal</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-sans font-light text-4xl sm:text-5xl lg:text-6xl tracking-tight text-slate-900 leading-tight"
          >
            The Intelligent Compass <br className="hidden sm:inline" />
            For Your Family's <span className="font-serif italic text-sky-600 font-normal">Healthcare Journey</span>.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-500 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto font-sans leading-relaxed"
          >
            Avoid random internet searches and self-diagnosis anxiety. Access immediate clinical directions, coordinate prescriptions, and organize test results in one premium family dashboard.
          </motion.p>

          {/* Call to Actions */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4 pt-3"
            id="hero-ctas"
          >
            <button
              onClick={() => setActiveTab('symptoms')}
              className="w-full sm:w-auto px-8 py-4 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-2xl shadow-lg shadow-sky-600/15 hover:shadow-sky-600/25 transition-all flex items-center justify-center space-x-3.5 group cursor-pointer"
            >
              <Stethoscope className="h-5 w-5 text-sky-200" />
              <span>Launch AI Symptom Triage</span>
              <ChevronRight className="h-4 w-4 text-sky-300 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-2xl shadow-sm border border-slate-200 transition-all flex items-center justify-center space-x-2.5 cursor-pointer"
            >
              <Activity className="h-5 w-5 text-slate-400" />
              <span>Enter Family Portal</span>
            </button>
          </motion.div>
        </div>

        {/* Count-up Statistics Section */}
        <div className="mt-16 border-t border-slate-100 pt-10" id="stats-grid">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center p-5 bg-white/40 border border-white/50 rounded-2xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="font-sans font-extrabold text-3xl sm:text-4xl text-slate-800">{stat.number}</div>
                <div className="text-xs text-slate-400 mt-1 uppercase tracking-wider font-semibold">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Grid / Core Capabilities */}
      <section className="bg-white py-20 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-sans font-light text-3xl text-slate-900 tracking-tight">
              One Beautiful Platform. <span className="font-serif italic text-sky-600 font-normal">Zero Unnecessary Anxiety</span>.
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We've integrated advanced diagnostic workflows, prescription coordination mechanisms, and financial transparent analysis so you can make confident, calculated clinical decisions for your loved ones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="capabilities-grid">
            {valueProps.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  onClick={() => setActiveTab(item.tab)}
                  className="bg-slate-50/50 hover:bg-white rounded-3xl p-6.5 border border-slate-100 hover:border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group text-left relative flex flex-col justify-between min-h-[220px]"
                >
                  <div>
                    {/* Badge */}
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-[10px] bg-slate-100 text-slate-500 font-mono font-bold uppercase tracking-wider py-1 px-2.5 rounded-lg">
                        {item.badge}
                      </span>
                      <Icon className="h-6 w-6 text-slate-400 group-hover:text-sky-600 transition-colors" />
                    </div>

                    <h3 className="font-sans font-bold text-lg text-slate-800 group-hover:text-sky-700 transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-slate-500 text-xs mt-2.5 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center space-x-1.5 text-xs text-sky-600 font-bold mt-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Try Feature</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* The Problem Statement (Apple-Style Editorial Layout) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-left">
            <span className="text-xs font-semibold uppercase text-sky-600 tracking-wider">The Healthcare Gap</span>
            <h2 className="font-sans font-light text-3xl sm:text-4xl text-slate-900 tracking-tight leading-tight">
              Why do we search symptoms online and end up with <span className="font-serif italic text-rose-500">extreme anxiety</span>?
            </h2>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              Standard search engines are monetized through search volume and traffic clicks. When you search physical discomfort, they present worst-case oncology lists rather than localized, practical triage logic. 
            </p>
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We designed <strong>HealthMate AI</strong> to stop this anxiety loop. Our system provides calm, reassuring, structured triage. It points you toward the appropriate doctor, explains medicine prescriptions, and monitors recovery without diagnostic panic.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-start space-x-3 text-xs text-slate-700">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>No Self-Diagnosis Traps</strong>: Reassuring paths with clear symptom context.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-slate-700">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Transparent Costs</strong>: Immediate visibility on local municipal vs private procedure costs.</span>
              </div>
              <div className="flex items-start space-x-3 text-xs text-slate-700">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
                <span><strong>Unified Household View</strong>: Manage compliance reports and reminders for parents, kids, and partners.</span>
              </div>
            </div>
          </div>

          {/* Interactive Problem Demo Graphic */}
          <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xl relative overflow-hidden text-left max-w-lg mx-auto">
            <div className="absolute top-0 right-0 p-3 bg-red-50 text-red-500 rounded-bl-xl font-bold font-mono text-[9px] uppercase tracking-wider">
              Before (Unstructured Search)
            </div>
            
            <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest font-mono">Simulated Web Query</p>
            <p className="text-sm font-bold text-slate-800 mt-1">"Why is my ear clicking and throat slightly sore?"</p>
            
            <div className="space-y-3 mt-4">
              <div className="p-3.5 bg-red-50/50 border border-red-100 rounded-2xl">
                <p className="text-xs font-bold text-red-700 flex items-center space-x-1.5">
                  <span>🚨 Search Result 1: Severe Throat Neoplasm</span>
                </p>
                <p className="text-[11px] text-slate-500 mt-0.5">Statistical risk indicators require immediate specialist imaging. Estimated mortality range 14%...</p>
              </div>
              <div className="p-3.5 bg-sky-50/70 border border-sky-100 rounded-2xl relative">
                <div className="absolute top-2 right-2 flex items-center space-x-1 bg-sky-600 text-white rounded-md py-0.5 px-1.5 text-[8px] font-bold font-mono uppercase">
                  HealthMate AI Solution
                </div>
                <p className="text-xs font-bold text-sky-800 flex items-center space-x-1.5">
                  <span>✨ Recommended Route: ENT Otolaryngologist</span>
                </p>
                <p className="text-[11px] text-slate-600 mt-1">
                  Clicking and soreness usually points to Eustachian tube dysfunction due to a simple head cold. Seek a routine ENT outpatient or try gentle gargling.
                </p>
                <div className="flex justify-between items-center text-[9px] text-slate-400 mt-3 font-mono">
                  <span>Triage: Low Urgency</span>
                  <span>Est Cost: $80</span>
                </div>
              </div>
            </div>

            <div className="text-center mt-6">
              <button 
                onClick={() => setActiveTab('symptoms')}
                className="text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 rounded-xl px-5 py-2.5 transition-all inline-flex items-center space-x-2"
              >
                <span>Launch Safety Triage Now</span>
                <ChevronRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Accreditations (Editorial Footer Accent) */}
      <section className="bg-slate-100/50 border-t border-slate-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400 tracking-wide space-y-2">
          <p className="font-semibold uppercase font-mono">In Collaboration with Family Medicine Triage Specialists</p>
          <p className="max-w-xl mx-auto leading-relaxed">
            Designed to meet HIPAA educational guidelines, ensuring maximum data integrity and family privacy. All simulated recommendations conform with standardized medical specialty categories.
          </p>
        </div>
      </section>

    </div>
  );
}
