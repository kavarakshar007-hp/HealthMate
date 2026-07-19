import React, { useState } from 'react';
import { ActiveTab, CostResult } from '../types';
import { preloadedTreatments } from '../data';
import { motion } from 'motion/react';
import { 
  DollarSign, 
  Sparkles, 
  ChevronRight, 
  Calendar, 
  TrendingUp, 
  HelpCircle, 
  Loader2, 
  ShieldCheck, 
  CreditCard, 
  Activity, 
  ArrowUpRight 
} from 'lucide-react';

interface CostEstimatorProps {
  setActiveTab: (tab: ActiveTab) => void;
}

export default function CostEstimator({ setActiveTab }: CostEstimatorProps) {
  const [treatment, setTreatment] = useState<string>('Appendectomy (Laparoscopic)');
  const [customTreatment, setCustomTreatment] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<CostResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const finalTreatment = customTreatment.trim() || treatment;
    if (!finalTreatment) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/cost-estimate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ treatmentName: finalTreatment })
      });

      if (!response.ok) {
        throw new Error("Failed to load medical cost estimations.");
      }

      const data: CostResult = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError("An error occurred while fetching cost estimates. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left font-sans" id="cost-estimator-root">
      
      {/* Title Header */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Healthcare financial transparency</span>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-tight">
          Treatment & <span className="font-serif italic text-sky-600 font-normal">Procedure Cost Estimator</span>
        </h1>
        <p className="text-sm text-slate-400">
          Compare public and private clinical procedure costs, isolate typical insurance parameters, and check EMI eligibility metrics.
        </p>
      </div>

      {/* Financial disclaimer */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-xs text-slate-500 leading-relaxed font-sans">
        ℹ️ <strong>Financial Disclaimer:</strong> Cost estimates are educational benchmarks compiled through regional surveys and clinical averages. Actual clinical billing depends on specific patient conditions, private ward choices, consulting fee policies, and geographic location.
      </div>

      {/* Interactive Form split */}
      <div className="grid md:grid-cols-1 gap-8">
        
        {/* Form selection card */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800 border-b border-slate-50 pb-3">Configure Medical Procedure</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5" id="cost-estimate-form">
            
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Select Standard Procedure</label>
              <select
                value={treatment}
                onChange={(e) => {
                  setTreatment(e.target.value);
                  setCustomTreatment('');
                }}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
              >
                {preloadedTreatments.map((t, idx) => (
                  <option key={idx} value={t}>{t}</option>
                ))}
                <option value="custom">-- Enter Custom Procedure --</option>
              </select>
            </div>

            {/* Custom Treatment input if requested */}
            {treatment === 'custom' && (
              <div className="space-y-2 animate-in fade-in duration-200">
                <label className="text-xs font-bold text-slate-600">Enter Treatment / Scan Name</label>
                <input
                  type="text"
                  placeholder="e.g. Gallbladder removal, Hip replacement, Knee MRI"
                  value={customTreatment}
                  onChange={(e) => setCustomTreatment(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                />
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-slate-300 text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer text-xs"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>Fetching cost benchmarks...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-sky-200" />
                  <span>Generate Comparative Cost Estimate</span>
                </>
              )}
            </button>

          </form>

        </div>

        {/* Cost Analysis Results Card */}
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-xl space-y-6 text-left"
            id="cost-estimator-result"
          >
            <div>
              <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Currently Estimating For</span>
              <h3 className="text-base font-extrabold text-slate-800 mt-1">{result.treatment}</h3>
            </div>

            {/* Public vs Private Side-by-Side Comparison block */}
            <div className="grid sm:grid-cols-2 gap-6 pt-2">
              
              {/* Government facility cost */}
              <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4.5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Government Sector</span>
                  <span className="text-[9px] bg-emerald-50 text-emerald-600 font-bold px-2 py-0.5 rounded uppercase font-mono">Highly Subsidized</span>
                </div>
                <h4 className="text-xl font-extrabold text-slate-800 flex items-center">
                  <span>{result.govtCost}</span>
                </h4>
                <p className="text-[10px] text-slate-400">Covers general ward accommodation, generic medications, and core surgery costs.</p>
              </div>

              {/* Private facility cost */}
              <div className="bg-sky-50/20 border border-sky-100 rounded-2xl p-4.5 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Private Healthcare</span>
                  <span className="text-[9px] bg-sky-50 text-sky-700 font-bold px-2 py-0.5 rounded uppercase font-mono">Multispecialty</span>
                </div>
                <h4 className="text-xl font-extrabold text-sky-700 flex items-center">
                  <span>{result.privateCost}</span>
                </h4>
                <p className="text-[10px] text-slate-400">Covers private room configurations, advanced diagnostics, and chosen surgeon fees.</p>
              </div>

            </div>

            {/* Visual comparative bar representing private vs public cost multiplier */}
            <div className="space-y-1.5 pt-2">
              <span className="text-[9px] text-slate-400 font-mono font-bold uppercase block">Cost Multiplier Ratio Indicator</span>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden flex">
                <div className="bg-emerald-500 h-full w-[15%]" title="Govt Share" />
                <div className="bg-sky-500 h-full w-[85%]" title="Private Share" />
              </div>
              <div className="flex justify-between text-[8px] text-slate-400 font-bold font-mono">
                <span>Public (Subsidized base)</span>
                <span>Private (Premium multiplier x12 average)</span>
              </div>
            </div>

            {/* Supporting Financial Features: Insurance & EMI options */}
            <div className="grid sm:grid-cols-2 gap-6 border-t border-slate-50 pt-5">
              
              {/* Insurance info */}
              <div className="space-y-2.5 text-left">
                <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-2">
                  <ShieldCheck className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                  <span>Standard Insurance Coverage</span>
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  {result.insuranceCoverage}
                </p>
              </div>

              {/* EMI info */}
              <div className="space-y-2.5 text-left">
                <h4 className="text-xs font-bold text-slate-800 flex items-center space-x-2">
                  <CreditCard className="h-4.5 w-4.5 text-sky-500 shrink-0" />
                  <span>Flexible Installments / EMI</span>
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  {result.emiOption}
                </p>
              </div>

            </div>

            {/* Recovery Timeline */}
            <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex items-center space-x-3.5 mt-2">
              <Activity className="h-5 w-5 text-sky-600 shrink-0" />
              <div>
                <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wide block">Physiological Recovery expectations</span>
                <span className="text-xs text-slate-700 font-bold">{result.recoveryTime}</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2" id="cost-result-ctas">
              <button
                onClick={() => setActiveTab('hospitals')}
                className="w-full sm:w-auto px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <span>Find Nearby Specialist Facilities</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
              </button>
            </div>

          </motion.div>
        )}

        {/* Error message */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl text-xs text-rose-700">
            {error}
          </div>
        )}

      </div>

    </div>
  );
}
