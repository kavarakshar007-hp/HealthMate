import React, { useState } from 'react';
import { ActiveTab, SymptomResult } from '../types';
import { motion } from 'motion/react';
import { 
  Heart, 
  ChevronRight, 
  Activity, 
  Clock, 
  AlertTriangle, 
  HelpCircle, 
  Sparkles,
  ArrowRight,
  ShieldAlert,
  Loader2,
  DollarSign,
  MapPin,
  CheckCircle2
} from 'lucide-react';

interface SymptomCheckerProps {
  onAddConsult: (consult: { symptoms: string; specialist: string; urgency: string }) => void;
  setActiveTab: (tab: ActiveTab) => void;
  setHospitalFilter: (specialty: string) => void;
}

export default function SymptomChecker({ onAddConsult, setActiveTab, setHospitalFilter }: SymptomCheckerProps) {
  // Form states
  const [age, setAge] = useState<string>('');
  const [gender, setGender] = useState<string>('Male');
  const [symptoms, setSymptoms] = useState<string>('');
  const [duration, setDuration] = useState<string>('');
  const [painLevel, setPainLevel] = useState<number>(5);
  const [existingDiseases, setExistingDiseases] = useState<string>('');
  
  // Loading & Result States
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [result, setResult] = useState<SymptomResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Pre-configured symptom quick chips to help the user
  const quickSymptoms = [
    "Severe ear clicking and throat soreness",
    "Sharp knee joint click after a jogging trip",
    "Itchy red bumps on upper back",
    "Sudden radiating left arm pain and chest tightness",
    "Intense throbbing headache with visual light flashes"
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!symptoms.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    // Simulate loading steps to keep patient engaged
    const steps = [
      "Securing private connection...",
      "Analyzing symptom logs...",
      "Matching diagnostic specialty codes...",
      "Calculating local clinical cost metrics..."
    ];

    let stepIdx = 0;
    setLoadingStep(steps[0]);
    const interval = setInterval(() => {
      stepIdx++;
      if (stepIdx < steps.length) {
        setLoadingStep(steps[stepIdx]);
      }
    }, 1200);

    try {
      const response = await fetch('/api/chat/symptoms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          age,
          gender,
          symptoms,
          duration,
          painLevel,
          existingDiseases
        })
      });

      if (!response.ok) {
        throw new Error("Failed to contact HealthMate triage backend.");
      }

      const data: SymptomResult = await response.json();
      setResult(data);
      onAddConsult({
        symptoms: symptoms,
        specialist: data.specialist,
        urgency: data.urgency
      });
    } catch (err: any) {
      console.error(err);
      setError("An error occurred while analyzing symptoms. Please try again.");
    } finally {
      clearInterval(interval);
      setLoading(false);
    }
  };

  const handleQuickSymptom = (text: string) => {
    setSymptoms(text);
    if (text.includes("chest")) {
      setAge("45");
      setDuration("30 minutes");
      setPainLevel(8);
      setExistingDiseases("Hypertension");
    } else if (text.includes("knee")) {
      setAge("32");
      setDuration("2 days");
      setPainLevel(6);
      setExistingDiseases("None");
    } else if (text.includes("bumps") || text.includes("Itchy")) {
      setAge("28");
      setDuration("4 days");
      setPainLevel(3);
      setExistingDiseases("Mild eczema");
    } else if (text.includes("headache")) {
      setAge("38");
      setDuration("12 hours");
      setPainLevel(7);
      setExistingDiseases("None");
    } else {
      setAge("29");
      setDuration("3 days");
      setPainLevel(4);
    }
  };

  const handleLocateCare = (specialist: string) => {
    // Map specialist to hospital filter keyword
    let filter = "";
    const lowerSpec = specialist.toLowerCase();
    if (lowerSpec.includes("ent")) filter = "ENT Specialist";
    else if (lowerSpec.includes("cardio") || lowerSpec.includes("heart")) filter = "Cardiology";
    else if (lowerSpec.includes("ortho") || lowerSpec.includes("bone")) filter = "Orthopedics";
    else if (lowerSpec.includes("neurology") || lowerSpec.includes("neuro")) filter = "Neurology";
    else filter = "Emergency Care";

    setHospitalFilter(filter);
    setActiveTab('hospitals');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left font-sans" id="symptoms-root">
      
      {/* Title Header */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Triage Workflow Engine</span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
          AI Symptom Triage Checker
        </h1>
        <p className="text-sm text-slate-400">
          Understand your physical discomfort, determine triage urgency levels, and find the correct specialist.
        </p>
      </div>

      {/* Prominent Educational Disclaimer */}
      <div className="bg-sky-50/70 border border-sky-100 rounded-2xl p-4 flex items-start space-x-3">
        <ShieldAlert className="h-5 w-5 text-sky-600 shrink-0 mt-0.5" />
        <div className="text-xs text-sky-900 leading-relaxed">
          <strong>🔒 Clinical Disclaimer:</strong> HealthMate AI provides educational triage guidance. It is powered by high-fidelity clinical pathways and does <strong>not provide a medical diagnosis</strong>. In case of an immediate medical emergency, please click the red Emergency Guide tab or seek urgent medical services immediately.
        </div>
      </div>

      {/* Main Content Split: Form and Results */}
      <div className="grid md:grid-cols-1 gap-8">
        
        {/* Form Container */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-6">
          <h2 className="text-base font-bold text-slate-800 border-b border-slate-50 pb-3">Symptom Assessment Profile</h2>
          
          <form onSubmit={handleSubmit} className="space-y-5" id="symptom-form">
            <div className="grid sm:grid-cols-2 gap-5">
              
              {/* Age input */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600">Patient Age</label>
                <input 
                  type="number" 
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 35"
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                />
              </div>

              {/* Gender selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600">Biological Gender</label>
                <select 
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>

            </div>

            {/* Main Symptoms Input */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Describe Symptoms</label>
              <textarea 
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                placeholder="What discomfort are you experiencing? Specify location, onset triggers..."
                rows={3}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                required
              />
              
              {/* Quick Suggestion Chips */}
              <div className="space-y-1.5 pt-1.5">
                <p className="text-[10px] text-slate-400 font-mono font-bold uppercase">Quick Samples:</p>
                <div className="flex flex-wrap gap-2">
                  {quickSymptoms.map((qs, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleQuickSymptom(qs)}
                      className="text-[10px] text-slate-500 bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-200 rounded-lg py-1.5 px-2.5 transition-all cursor-pointer text-left leading-normal"
                    >
                      {qs}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-5">
              
              {/* Duration */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600">Symptom Duration</label>
                <input 
                  type="text" 
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 3 days, 2 weeks"
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                />
              </div>

              {/* Pre-existing conditions */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-600">Pre-existing Health Issues</label>
                <input 
                  type="text" 
                  value={existingDiseases}
                  onChange={(e) => setExistingDiseases(e.target.value)}
                  placeholder="e.g. Hypertension, Diabetes, Asthma"
                  className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>

            </div>

            {/* Pain level slider */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-xs text-slate-600 font-bold">
                <span>Pain / Discomfort Intensity</span>
                <span className="text-sky-600 font-mono">{painLevel}/10</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="10" 
                value={painLevel}
                onChange={(e) => setPainLevel(parseInt(e.target.value))}
                className="w-full accent-sky-600 h-2 bg-slate-100 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[9px] text-slate-400 font-bold uppercase font-mono px-0.5">
                <span>Mild</span>
                <span>Moderate</span>
                <span>Severe</span>
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-slate-300 text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-sky-600/10 hover:shadow-sky-600/25 transition-all flex items-center justify-center space-x-2 cursor-pointer text-xs"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>{loadingStep}</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-sky-200" />
                  <span>Execute Symptom Assessment</span>
                </>
              )}
            </button>
          </form>

        </div>

        {/* Results Container */}
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-xl space-y-6 text-left"
            id="symptom-result"
          >
            {/* Urgency Badge Header */}
            <div className="flex justify-between items-center border-b border-slate-50 pb-4">
              <div>
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Assessed Urgency Level</span>
                <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-wide uppercase mt-1 ${
                  result.urgency === 'Critical' ? 'bg-rose-50 text-rose-600 border border-rose-100 animate-pulse' :
                  result.urgency === 'Moderate' ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                  'bg-emerald-50 text-emerald-600 border border-emerald-100'
                }`}>
                  <Activity className="h-3.5 w-3.5" />
                  <span>{result.urgency} Urgency</span>
                </span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Recommended Specialist</span>
                <span className="text-sm font-bold text-sky-700 block mt-1">{result.specialist}</span>
              </div>
            </div>

            {/* Urgent Red Warning if Critical */}
            {result.emergencyWarning && (
              <div className="bg-rose-50 border border-rose-100 rounded-2xl p-4 flex items-start space-x-3 text-left">
                <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5 animate-bounce" />
                <div>
                  <p className="text-xs font-bold text-rose-800">Critical Red Flag Warning</p>
                  <p className="text-xs text-rose-700 mt-1 leading-relaxed">{result.emergencyWarning}</p>
                </div>
              </div>
            )}

            {/* Explanation */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Clinical Perspective</h4>
              <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 border border-slate-100 p-4 rounded-2xl">
                {result.explanation}
              </p>
            </div>

            {/* Next Steps List */}
            <div className="space-y-2.5">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Safe Actions / Next Steps</h4>
              <div className="space-y-2">
                {result.nextSteps.map((step, idx) => (
                  <div key={idx} className="flex items-start space-x-2 text-xs text-slate-600">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Guidelines & Facility Type */}
            <div className="grid sm:grid-cols-2 gap-5 border-t border-slate-50 pt-5">
              
              <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex items-center space-x-3">
                <div className="p-2 bg-sky-50 rounded-lg text-sky-600">
                  <DollarSign className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Estimated Consult Fee</p>
                  <p className="text-xs font-extrabold text-slate-800 mt-0.5">{result.recommendedConsultationFee}</p>
                </div>
              </div>

              <div className="p-3.5 bg-slate-50/50 border border-slate-100 rounded-2xl flex items-center space-x-3">
                <div className="p-2 bg-sky-50 rounded-lg text-sky-600">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider">Facility Type Required</p>
                  <p className="text-xs font-extrabold text-slate-800 mt-0.5 truncate max-w-[200px]">{result.nearbyHospitalsType}</p>
                </div>
              </div>

            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2" id="result-actions">
              <button
                onClick={() => handleLocateCare(result.specialist)}
                className="w-full sm:w-auto px-6 py-3 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center space-x-1.5"
              >
                <span>Locate Recommended Hospitals</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setResult(null)}
                className="w-full sm:w-auto px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-600 text-xs font-bold rounded-xl border border-slate-200 transition-all cursor-pointer"
              >
                Reset Assessment Form
              </button>
            </div>

            {/* Simulated Flag indicator */}
            {result.isSimulated && (
              <p className="text-[10px] text-slate-400 text-center font-mono">
                ℹ️ Simulator Fallback Active: Running with pre-configured clinical pathways.
              </p>
            )}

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
