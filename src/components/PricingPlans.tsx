import React from 'react';
import { motion } from 'motion/react';
import { Check, ShieldCheck, Sparkles, AlertCircle } from 'lucide-react';

export default function PricingPlans() {
  const tiers = [
    {
      name: "Basic Family",
      price: "$0",
      period: "forever",
      desc: "Essential clinical triage assistance and drug search for single households.",
      features: [
        "Interactive AI Symptom Triage",
        "Chronological Nearby Hospital Directory",
        "Up to 3 Health Locker document slots",
        "Baseline Daily Prescription Reminders",
        "General Treatment Cost Estimations"
      ],
      cta: "Current Active Tier",
      popular: false,
      active: true
    },
    {
      name: "Family Core Pro",
      price: "$19",
      period: "per month",
      desc: "Our most popular tier. Complete compliance management and record analysis for up to 5 family members.",
      features: [
        "Everything in Basic Family",
        "Unlimited Health Locker AI summaries",
        "Prescription scan & pharmacological extraction",
        "Automatic drug adherence sync across profiles",
        "Priority specialty hospital routing guidelines",
        "Early warning metric abnormal alarms",
        "Insurance plan optimizations guide"
      ],
      cta: "Upgrade to Core Pro",
      popular: true,
      active: false
    },
    {
      name: "Care Unlimited",
      price: "$49",
      period: "per month",
      desc: "Full comprehensive concierge medicine, telehealth routing, and premium record integrations.",
      features: [
        "Everything in Family Core Pro",
        "HIPAA-compliant document storage integrations",
        "24/7 direct physician routing gateway",
        "Priority ambulance coordination services",
        "Custom clinical report exports for doctors",
        "Advanced surgical cost negotiation logs",
        "Lifetime clinical data backups"
      ],
      cta: "Join Unlimited Circle",
      popular: false,
      active: false
    }
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-left font-sans animate-in fade-in duration-200" id="pricing-plans-root">
      
      {/* Title Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Calm, transparent billing</span>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-tight">
          Flexible Family <span className="font-serif italic text-sky-600 font-normal">Care Plans</span>
        </h1>
        <p className="text-sm text-slate-400">
          No hidden clinical consult multipliers. Select the perfect support tier to protect and coordinate your household's medical compliance.
        </p>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 gap-8 pt-6">
        {tiers.map((tier, idx) => (
          <div
            key={idx}
            className={`rounded-3xl p-6.5 text-left flex flex-col justify-between relative transition-all border ${
              tier.popular 
                ? 'bg-sky-950 text-white border-sky-950 shadow-xl scale-102' 
                : 'bg-white text-slate-800 border-slate-100 shadow-sm'
            }`}
          >
            {tier.popular && (
              <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-sky-500 text-white text-[9px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full flex items-center space-x-1 shadow-md">
                <Sparkles className="h-3 w-3" />
                <span>Most Popular</span>
              </div>
            )}

            <div className="space-y-5">
              <div>
                <h3 className={`text-base font-extrabold ${tier.popular ? 'text-sky-300' : 'text-slate-800'}`}>{tier.name}</h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${tier.popular ? 'text-slate-300' : 'text-slate-400'}`}>{tier.desc}</p>
              </div>

              <div className="flex items-baseline space-x-1">
                <span className="text-3xl font-extrabold font-sans">{tier.price}</span>
                <span className={`text-xs font-mono ${tier.popular ? 'text-sky-200/70' : 'text-slate-400'}`}>/{tier.period}</span>
              </div>

              {/* Features list */}
              <div className="space-y-3 pt-2 border-t border-slate-100/10">
                <span className={`text-[9px] font-bold uppercase tracking-wider font-mono ${tier.popular ? 'text-sky-200' : 'text-slate-400'}`}>
                  Included Features:
                </span>
                <ul className="space-y-2.5">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start space-x-2.5 text-xs">
                      <Check className={`h-4 w-4 shrink-0 mt-0.5 ${tier.popular ? 'text-sky-400' : 'text-sky-600'}`} />
                      <span className={tier.popular ? 'text-slate-200' : 'text-slate-600'}>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => {
                  if (!tier.active) {
                    alert(`Simulating premium checkout parameters for ${tier.name}. Secure Stripe portal active.`);
                  }
                }}
                className={`w-full py-3 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  tier.active
                    ? 'bg-slate-100 text-slate-500 cursor-default border border-slate-200 text-center'
                    : tier.popular
                      ? 'bg-sky-500 hover:bg-sky-400 text-white shadow-lg shadow-sky-500/20 text-center'
                      : 'bg-slate-900 hover:bg-slate-800 text-white text-center'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Insurance compliance warning */}
      <div className="bg-slate-50/50 border border-slate-100 rounded-2xl p-4 flex items-start space-x-3 text-left">
        <ShieldCheck className="h-5 w-5 text-emerald-500 shrink-0 mt-0.5" />
        <p className="text-[11px] text-slate-500 leading-normal">
          🔒 <strong>Pre-tax Corporate Deductible Matching:</strong> If your employer supports medical HSA/FSA contributions, HealthMate AI core invoices can be submitted for 100% tax-free reimbursement under qualified healthcare IT product guidelines.
        </p>
      </div>

    </div>
  );
}
