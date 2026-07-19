import React, { useState } from 'react';
import { ShieldAlert, AlertTriangle, Phone, Flame, Check, HelpCircle, Activity, HeartCrack } from 'lucide-react';

interface EmergencyProtocol {
  title: string;
  symptoms: string[];
  immediateSteps: string[];
  precautions: string[];
}

export default function EmergencyProtocols() {
  const [selectedEmergency, setSelectedEmergency] = useState<string>('Chest Pain');

  const protocols: Record<string, EmergencyProtocol> = {
    'Chest Pain': {
      title: "Acute Chest Pain (Suspected Heart Attack)",
      symptoms: [
        "Squeezing pressure, tightness, or radiating ache in chest center",
        "Discomfort radiating down the left arm, shoulder, jaw, or upper back",
        "Unexplained cold sweating, nausea, dizziness, or intense shortness of breath"
      ],
      immediateSteps: [
        "Call regional emergency services (e.g. 911 or local triage) immediately.",
        "Have the patient sit upright in a comfortable, relaxed, slightly reclined posture to reduce heart strain.",
        "Chew a standard adult aspirin (325mg) if the patient is fully conscious and not allergic.",
        "Loosen any restrictive clothing around the neck, chest, and waist."
      ],
      precautions: [
        "DO NOT let the patient walk, exercise, or carry out physical strain.",
        "DO NOT leave the patient unattended for any duration.",
        "DO NOT ignore the symptoms or wait to see if they pass; early intervention is critical."
      ]
    },
    'Stroke Symptoms': {
      title: "Acute Stroke Triage (F.A.S.T Protocol)",
      symptoms: [
        "F - Face Drooping: One side of the face droops or is numb when smiling",
        "A - Arm Weakness: One arm drifts downward when both are raised",
        "S - Speech Difficulty: Slurred words or inability to repeat a simple sentence",
        "T - Time to Call: Note the exact time symptoms started"
      ],
      immediateSteps: [
        "Contact your regional ambulance dispatch team immediately. Note the exact onset timeline.",
        "Keep the patient lying down on their side, with their head slightly elevated if conscious.",
        "Do not offer any food, fluids, or oral medications, as swallowing muscles may be compromised.",
        "Check and record heart rate and respiratory speed if possible."
      ],
      precautions: [
        "DO NOT administer aspirin or anticoagulants before clinical CT scans are completed.",
        "DO NOT let the patient fall asleep or minimize symptoms.",
        "DO NOT transport the patient yourself if professional medical EMS units are available."
      ]
    },
    'Severe Bleeding': {
      title: "Severe Bleeding & Hemorrhage Control",
      symptoms: [
        "Spurting bright red blood from arterial puncture sites",
        "Heavy continuous bleeding that does not clot within 3 minutes of baseline pressure"
      ],
      immediateSteps: [
        "Apply firm, continuous direct pressure to the wound site using a sterile cloth or clean palm.",
        "Elevate the injured limb above heart level if no fractures are suspected.",
        "Pack deep cavity wounds with clean gauze or cotton before applying pressure.",
        "If pressure fails and bleeding is life-threatening on limbs, apply a tourniquet 2 inches above the wound."
      ],
      precautions: [
        "DO NOT remove the soaked dressings. Instead, layer additional clean dressings on top.",
        "DO NOT wash or rinse deep, heavily bleeding puncture wounds under pressure.",
        "DO NOT pull out embedded foreign objects; stabilize them in place with wrapped dressings."
      ]
    },
    'Difficulty Breathing': {
      title: "Acute Respiratory Distress & Choking",
      symptoms: [
        "Inability to complete a short sentence without gasping",
        "Intercostal retractions (skin sucking in around ribs during inhalation)",
        "Stridor, wheezing, or silent throat choking signs"
      ],
      immediateSteps: [
        "If choking and unable to speak, immediately stand behind and execute abdominal thrusts (Heimlich Maneuver).",
        "Help the patient sit upright. Avoid letting them lie flat, as this further compresses lung volumes.",
        "Administer their prescription rescue inhaler if they have asthma or COPD.",
        "Ensure maximum fresh air ventilation by opening windows and doors."
      ],
      precautions: [
        "DO NOT offer drinking water to a patient in active respiratory struggle.",
        "DO NOT crowd around the patient; keep their immediate physical space open and ventilated."
      ]
    },
    'High Fever / Infant': {
      title: "High Fever / Toddler Convulsions",
      symptoms: [
        "Infantile temperatures exceeding 103°F (39.4°C) or rectal temperatures >100.4°F for newborns under 3 months",
        "Febrile seizures (uncontrolled muscle twitching, eyes rolling backward)"
      ],
      immediateSteps: [
        "Wipe their neck, forehead, and armpits with room-temperature damp washcloths (not ice cold water).",
        "In case of febrile seizure, lay the child on their side on a soft, flat surface to prevent airway aspiration.",
        "Monitor the duration of any seizure activity closely.",
        "Offer frequent small sips of water or pediatric electrolyte fluids if fully conscious."
      ],
      precautions: [
        "NEVER use rubbing alcohol or cold ice-water baths to reduce high temperatures.",
        "DO NOT place any objects in the child's mouth during active seizure convulsion.",
        "DO NOT bundle the child in multiple heavy blankets; allow heat to radiate safely."
      ]
    }
  };

  const emergencyNumbers = [
    { country: "United States & Canada", ambulance: "911", desc: "Universal Emergency" },
    { country: "European Union & UK", ambulance: "112 / 999", desc: "General Medical Dispatch" },
    { country: "India & South Asia", ambulance: "102 / 112", desc: "National Ambulatory Network" },
    { country: "Australia", ambulance: "000", desc: "Tri-Service Emergency Hotline" }
  ];

  const currentProtocol = protocols[selectedEmergency];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-left font-sans" id="emergency-root">
      
      {/* Title Header */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider font-mono">Critical life-safety protocols</span>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-tight">
          Emergency <span className="font-serif italic text-rose-500 font-normal">Action Guide</span>
        </h1>
        <p className="text-sm text-slate-400">
          Immediate, unambiguous step-by-step first-responder checklists. Keep your composure and execute these guidelines.
        </p>
      </div>

      {/* Extreme Emergency Warning Panel */}
      <div className="bg-rose-50 border border-rose-100 rounded-3xl p-6.5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-24 h-24 bg-rose-100 rounded-full blur-2xl pointer-events-none" />
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1 z-10">
            <h3 className="text-base font-extrabold text-rose-900 flex items-center space-x-2">
              <ShieldAlert className="h-5.5 w-5.5 text-rose-600 animate-pulse" />
              <span>Critical Medical Dispatch</span>
            </h3>
            <p className="text-xs text-rose-700 max-w-xl leading-relaxed">
              If someone is unresponsive, experiencing heavy cardiovascular chest pains, severe head trauma, or respiratory arrest, dial emergency medical dispatch immediately. Every minute saved directly influences prognosis.
            </p>
          </div>
          <div className="shrink-0 z-10">
            <a 
              href="tel:911"
              className="px-6 py-3.5 bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-rose-600/20 transition-all flex items-center space-x-2 cursor-pointer"
            >
              <Phone className="h-4.5 w-4.5" />
              <span>Call Local EMS (911)</span>
            </a>
          </div>
        </div>
      </div>

      {/* Multi-column layout: selector on left, instructions on right */}
      <div className="grid md:grid-cols-12 gap-8">
        
        {/* Left selector col (col-span-4) */}
        <div className="md:col-span-4 space-y-3">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Select Critical Symptom</span>
          
          <div className="flex flex-row md:flex-col overflow-x-auto gap-2.5" id="emergency-categories-nav">
            {Object.keys(protocols).map((key) => (
              <button
                key={key}
                onClick={() => setSelectedEmergency(key)}
                className={`w-full text-left px-4 py-3.5 rounded-2xl font-bold text-xs transition-all border cursor-pointer whitespace-nowrap md:whitespace-normal ${
                  selectedEmergency === key
                    ? 'bg-rose-600 text-white border-rose-600 shadow-md shadow-rose-600/10'
                    : 'bg-white text-slate-700 border-slate-100 hover:border-slate-200 shadow-sm'
                }`}
              >
                {key}
              </button>
            ))}
          </div>

          {/* Regional hotlines */}
          <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm space-y-3 pt-5">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider font-mono block">Regional EMS numbers</span>
            <div className="space-y-2">
              {emergencyNumbers.map((num, idx) => (
                <div key={idx} className="flex justify-between items-center text-xs border-b border-slate-50 pb-2 last:border-b-0 last:pb-0">
                  <div>
                    <p className="font-bold text-slate-700">{num.country}</p>
                    <p className="text-[10px] text-slate-400">{num.desc}</p>
                  </div>
                  <a 
                    href={`tel:${num.ambulance}`}
                    className="font-mono font-extrabold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-lg text-xs"
                  >
                    {num.ambulance}
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right instructions col (col-span-8) */}
        <div className="md:col-span-8 bg-white border border-slate-100 rounded-3xl p-6.5 shadow-xl space-y-6" id="emergency-instructions-box">
          
          <div>
            <span className="text-[10px] text-rose-500 font-mono font-bold uppercase tracking-wide">First-Responder Protocol</span>
            <h2 className="text-lg font-extrabold text-slate-800 mt-1">{currentProtocol.title}</h2>
          </div>

          {/* Symptom indicators */}
          <div className="space-y-2.5 bg-rose-50/20 border border-rose-100/50 p-4 rounded-2xl">
            <h3 className="text-xs font-bold text-rose-800 flex items-center space-x-1.5">
              <AlertTriangle className="h-4.5 w-4.5 text-rose-600" />
              <span>Critical Warning Symptoms</span>
            </h3>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {currentProtocol.symptoms.map((sym, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-rose-500 shrink-0 mt-1">•</span>
                  <span>{sym}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Urgent steps checklist */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">Immediate Actions Checklist</h3>
            <div className="space-y-2">
              {currentProtocol.immediateSteps.map((step, idx) => (
                <div key={idx} className="p-3 bg-slate-50/50 border border-slate-100 rounded-xl flex items-start space-x-3 text-xs text-slate-700 leading-relaxed">
                  <span className="h-5 w-5 bg-sky-50 text-sky-700 border border-sky-100 rounded-lg flex items-center justify-center font-bold text-[10px] shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Dangerous things to avoid */}
          <div className="space-y-2.5 border-t border-slate-50 pt-5">
            <h3 className="text-xs font-bold text-rose-700 uppercase tracking-wider font-mono">⚠️ Absolute Precautions (What NOT to do)</h3>
            <div className="space-y-1.5">
              {currentProtocol.precautions.map((prec, idx) => (
                <div key={idx} className="flex items-start space-x-2 text-xs text-slate-500">
                  <span className="text-rose-600 font-bold shrink-0">❌</span>
                  <span>{prec}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
