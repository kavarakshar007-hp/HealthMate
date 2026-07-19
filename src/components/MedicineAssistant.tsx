import React, { useState } from 'react';
import { ActiveTab, MedicineAssistantResult, Reminder } from '../types';
import { motion } from 'motion/react';
import { 
  ShieldAlert, 
  Sparkles, 
  Upload, 
  Loader2, 
  Check, 
  Calendar, 
  Clock, 
  CheckCircle,
  Plus,
  BookmarkPlus
} from 'lucide-react';

interface MedicineAssistantProps {
  onSyncReminders: (newReminders: Reminder[]) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function MedicineAssistant({ onSyncReminders, setActiveTab }: MedicineAssistantProps) {
  const [prescriptionText, setPrescriptionText] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<MedicineAssistantResult | null>(null);
  const [synced, setSynced] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const samplePrescriptions = [
    {
      label: "Standard Anti-Infective & Statin Log",
      text: "Amoxicillin 500mg - 1 capsule three times daily after breakfast, lunch, and dinner.\nAtorvastatin 20mg - 1 tablet once daily before bed."
    },
    {
      label: "Diabetic Support Course",
      text: "Metformin 850mg - 1 tablet twice daily with breakfast and dinner. Take with plenty of water."
    }
  ];

  const handleUploadClick = () => {
    // Simulate OCR Scan from a picture
    setLoading(true);
    setResult(null);
    setSynced(false);
    setError(null);

    setTimeout(() => {
      setPrescriptionText("Amoxicillin 500mg - 1 cap three times daily after food\nAtorvastatin 20mg - 1 tab at bedtime\nMetformin 850mg - 1 tab twice daily with meals");
      setLoading(false);
    }, 1500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prescriptionText.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setSynced(false);

    try {
      const response = await fetch('/api/medicine/ocr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: prescriptionText })
      });

      if (!response.ok) {
        throw new Error("Failed to consult pharmacist assistant backend.");
      }

      const data: MedicineAssistantResult = await response.json();
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError("An error occurred while analyzing prescription. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSync = () => {
    if (!result) return;

    // Convert extracted medicines to proper Daily Reminders
    const newReminders: Reminder[] = [];
    result.medicines.forEach((med, idx) => {
      const lowerTiming = med.timing.toLowerCase();

      if (lowerTiming.includes("morning") || lowerTiming.includes("three times") || lowerTiming.includes("twice")) {
        newReminders.push({
          id: `med-sync-morning-${idx}`,
          medicineName: med.name,
          dosage: med.dosage,
          timeSlot: 'Morning',
          timeString: '08:30 AM',
          taken: false
        });
      }
      if (lowerTiming.includes("afternoon") || lowerTiming.includes("three times")) {
        newReminders.push({
          id: `med-sync-afternoon-${idx}`,
          medicineName: med.name,
          dosage: med.dosage,
          timeSlot: 'Afternoon',
          timeString: '01:30 PM',
          taken: false
        });
      }
      if (lowerTiming.includes("night") || lowerTiming.includes("bed") || lowerTiming.includes("dinner") || lowerTiming.includes("three times") || lowerTiming.includes("twice")) {
        newReminders.push({
          id: `med-sync-night-${idx}`,
          medicineName: med.name,
          dosage: med.dosage,
          timeSlot: 'Night',
          timeString: '08:30 PM',
          taken: false
        });
      }
    });

    onSyncReminders(newReminders);
    setSynced(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left font-sans" id="medicine-root">
      
      {/* Title Header */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Pharmacist compliance engine</span>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-tight">
          AI Medicine & <span className="font-serif italic text-sky-600 font-normal">Prescription Assistant</span>
        </h1>
        <p className="text-sm text-slate-400">
          Upload prescriptions, read medicine instructions, understand common side-effects, and automate daily reminders.
        </p>
      </div>

      {/* Warning/Educational Banner */}
      <div className="bg-amber-50/70 border border-amber-200/50 rounded-2xl p-4 flex items-start space-x-3">
        <ShieldAlert className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-900 leading-relaxed">
          <strong>⚠️ Pharmacy Disclaimer:</strong> HealthMate AI provides educational explanations of prescription drugs and parameters. Do <strong>not alter medical doses or discontinue courses</strong> without prior authorization from your primary consulting doctor or registered pharmacist.
        </div>
      </div>

      <div className="grid lg:grid-cols-1 gap-8">
        
        {/* Form panel */}
        <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-sm space-y-6">
          <div className="flex justify-between items-center border-b border-slate-50 pb-3">
            <h2 className="text-base font-bold text-slate-800">Add Prescriptions or Medicines</h2>
            <button
              type="button"
              onClick={handleUploadClick}
              className="text-xs bg-sky-50 text-sky-600 hover:bg-sky-100 rounded-lg py-1.5 px-3 font-semibold transition-all cursor-pointer flex items-center space-x-1"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>Simulate OCR Photo Scan</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" id="prescription-form">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-600">Prescription Text or Notes</label>
              <textarea 
                value={prescriptionText}
                onChange={(e) => setPrescriptionText(e.target.value)}
                placeholder="Type your medications here (e.g. Amoxicillin 500mg, Atorvastatin 20mg once at night)..."
                rows={4}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-3 px-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
                required
              />
            </div>

            {/* Quick Prescriptions */}
            <div className="space-y-1.5">
              <p className="text-[10px] text-slate-400 font-mono font-bold uppercase">Insert Sample Log:</p>
              <div className="flex flex-wrap gap-2">
                {samplePrescriptions.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setPrescriptionText(sample.text)}
                    className="text-[10px] text-slate-500 bg-slate-50 hover:bg-sky-50 border border-slate-200 hover:border-sky-200 rounded-lg py-1.5 px-3 transition-colors cursor-pointer"
                  >
                    {sample.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-sky-600 hover:bg-sky-500 disabled:bg-slate-300 text-white font-bold py-3.5 rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2 cursor-pointer text-xs"
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin text-white" />
                  <span>Processing medications...</span>
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4 text-sky-200" />
                  <span>Analyze & Interpret Prescription</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Prescription Interpretation Results */}
        {result && (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6 text-left"
            id="prescription-result"
          >
            <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-xl space-y-6">
              
              <div className="flex flex-col sm:flex-row justify-between sm:items-center border-b border-slate-50 pb-4 gap-3">
                <div>
                  <h3 className="font-sans font-extrabold text-lg text-slate-800">Prescription Breakdown</h3>
                  <p className="text-xs text-slate-400">Our pharmacist AI has parsed {result.medicines.length} medications.</p>
                </div>

                {/* Sync reminders button */}
                <button
                  onClick={handleSync}
                  disabled={synced}
                  className={`px-5 py-2.5 rounded-xl text-xs font-bold shadow-md transition-all flex items-center space-x-1.5 ${
                    synced 
                      ? 'bg-emerald-500 text-white cursor-default' 
                      : 'bg-slate-900 hover:bg-slate-800 text-white cursor-pointer'
                  }`}
                >
                  {synced ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Synced with Calendar</span>
                    </>
                  ) : (
                    <>
                      <BookmarkPlus className="h-4 w-4 text-sky-300 animate-bounce" />
                      <span>Sync Doses with My Reminders</span>
                    </>
                  )}
                </button>
              </div>

              {/* Medicine cards grid */}
              <div className="grid md:grid-cols-2 gap-6" id="medicine-cards-list">
                {result.medicines.map((med, idx) => (
                  <div key={idx} className="bg-slate-50/40 hover:bg-slate-50 border border-slate-100 hover:border-slate-200 rounded-2xl p-5 space-y-4 transition-all">
                    <div className="flex justify-between items-start">
                      <span className="text-xs bg-sky-50 text-sky-700 border border-sky-100 font-bold px-2.5 py-1 rounded-lg">
                        Med {idx + 1}
                      </span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{med.dosage}</span>
                    </div>

                    <div>
                      <h4 className="text-sm font-extrabold text-slate-800">{med.name}</h4>
                      <p className="text-[11px] text-slate-500 mt-1.5 leading-relaxed">{med.purpose}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 border-t border-slate-100 pt-3">
                      <div>
                        <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">Correct Timing</span>
                        <p className="text-[10px] font-bold text-slate-700 mt-0.5">{med.timing}</p>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-400 font-mono font-bold uppercase">Precaution</span>
                        <p className="text-[10px] font-bold text-emerald-600 mt-0.5">Observe Side-Effects</p>
                      </div>
                    </div>

                    {/* Side effects list */}
                    <div className="bg-white/60 rounded-xl p-3 border border-slate-100 space-y-1">
                      <span className="text-[9px] text-slate-400 font-mono font-bold uppercase block">Common Side Effects:</span>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {med.sideEffects.map((se, sIdx) => (
                          <span key={sIdx} className="text-[9px] font-medium bg-rose-50 text-rose-600 border border-rose-100 px-2 py-0.5 rounded-md">
                            • {se}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Refill reminder guidance */}
              {result.refillReminder && (
                <div className="bg-sky-50/30 border border-sky-100 rounded-2xl p-4 flex items-center space-x-3">
                  <Calendar className="h-5 w-5 text-sky-600 shrink-0" />
                  <div>
                    <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wide block">Refill Calendar Guide</span>
                    <span className="text-xs text-slate-700 font-semibold">{result.refillReminder}</span>
                  </div>
                </div>
              )}

              {/* Success navigation tip */}
              {synced && (
                <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 text-xs text-emerald-800 flex items-center justify-between">
                  <span>Doses mapped correctly to Morning, Afternoon, and Night slots! Go check your main dashboard.</span>
                  <button 
                    onClick={() => setActiveTab('dashboard')} 
                    className="font-bold underline text-emerald-900 hover:text-emerald-700 cursor-pointer shrink-0"
                  >
                    View Portal Dashboard
                  </button>
                </div>
              )}

            </div>
          </motion.div>
        )}

        {/* Error */}
        {error && (
          <div className="bg-rose-50 border border-rose-100 p-4 rounded-2xl text-xs text-rose-700">
            {error}
          </div>
        )}

      </div>

    </div>
  );
}
