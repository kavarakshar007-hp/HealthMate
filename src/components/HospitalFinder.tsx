import React, { useState } from 'react';
import { Hospital } from '../types';
import { initialHospitals } from '../data';
import { 
  Search, 
  MapPin, 
  Star, 
  Phone, 
  Clock, 
  ShieldAlert, 
  ListFilter, 
  Compass, 
  Activity,
  ArrowUpRight,
  DollarSign
} from 'lucide-react';

interface HospitalFinderProps {
  initialFilterKeyword?: string;
  setHospitalFilter: (keyword: string) => void;
}

export default function HospitalFinder({ initialFilterKeyword = '', setHospitalFilter }: HospitalFinderProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedHospital, setSelectedHospital] = useState<Hospital>(initialHospitals[0]);
  const [onlyEmergency, setOnlyEmergency] = useState<boolean>(false);

  // Filters logic
  const filteredHospitals = initialHospitals.filter(hosp => {
    // Search query
    const matchQuery = hosp.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       hosp.address.toLowerCase().includes(searchQuery.toLowerCase());
    
    // Hospital type
    const matchType = selectedType === 'All' || hosp.type === selectedType;

    // Specialty or clinical keyword (passed from symptom checker recommendation)
    const matchSpecialty = !initialFilterKeyword || 
                           hosp.specialty.some(spec => spec.toLowerCase().includes(initialFilterKeyword.toLowerCase()));

    // Emergency filter
    const matchEmergency = !onlyEmergency || hosp.emergency;

    return matchQuery && matchType && matchSpecialty && matchEmergency;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-left font-sans" id="hospitals-root">
      
      {/* Title Header */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Geographic health navigator</span>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-tight">
          Nearby Care & <span className="font-serif italic text-sky-600 font-normal">Hospital Finder</span>
        </h1>
        <p className="text-sm text-slate-400">
          Find public and private specialist facilities within your local grid. Map coordinates update dynamically based on selections.
        </p>
      </div>

      {/* Active Triage Link Reminder */}
      {initialFilterKeyword && (
        <div className="bg-sky-50 border border-sky-100 rounded-2xl p-4 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <span className="h-2 w-2 rounded-full bg-sky-500 animate-ping" />
            <p className="text-xs text-sky-900">
              Filtering nearby care for recommended specialty: <strong>"{initialFilterKeyword}"</strong>
            </p>
          </div>
          <button
            onClick={() => setHospitalFilter('')}
            className="text-[10px] font-bold text-sky-700 bg-sky-100/50 hover:bg-sky-100 py-1 px-2.5 rounded-lg transition-colors cursor-pointer"
          >
            Clear Specialist Filter
          </button>
        </div>
      )}

      {/* Interactive Layout split: left directory, right map preview */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left Column - Directory and Filters (col-span-7) */}
        <div className="lg:col-span-7 space-y-5">
          
          {/* Filters controls bar */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5.5 shadow-sm space-y-4">
            
            {/* Search Input */}
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search hospitals by name, clinical ward, or neighborhood..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50/50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-xs font-medium focus:outline-none focus:ring-1 focus:ring-sky-500"
              />
            </div>

            {/* Type selections */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              
              <div className="flex items-center space-x-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-mono">Sector:</span>
                <div className="flex gap-1.5">
                  {['All', 'Government', 'Private'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`text-[10px] font-bold px-2.5 py-1.5 rounded-lg border transition-all cursor-pointer ${
                        selectedType === type
                          ? 'bg-sky-50 text-sky-700 border-sky-200 shadow-sm'
                          : 'bg-white text-slate-500 border-slate-100'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Emergency switch */}
              <label className="flex items-center space-x-2.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyEmergency}
                  onChange={(e) => setOnlyEmergency(e.target.checked)}
                  className="rounded border-slate-300 text-sky-600 focus:ring-sky-500 h-4 w-4"
                />
                <span className="text-[11px] font-bold text-slate-600 flex items-center space-x-1">
                  <ShieldAlert className="h-3.5 w-3.5 text-rose-500" />
                  <span>24/7 ER Trauma Units Only</span>
                </span>
              </label>

            </div>

          </div>

          {/* Directory Listings cards */}
          <div className="space-y-4" id="hospital-cards-list">
            {filteredHospitals.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-8 text-center text-xs text-slate-400">
                No hospitals found matching current parameters in our local care directory.
              </div>
            ) : (
              filteredHospitals.map((hosp) => {
                const isSelected = selectedHospital.id === hosp.id;
                return (
                  <div
                    key={hosp.id}
                    onClick={() => setSelectedHospital(hosp)}
                    className={`p-5 rounded-3xl border transition-all cursor-pointer relative text-left flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 ${
                      isSelected
                        ? 'bg-sky-50/40 border-sky-200/60 shadow-md'
                        : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="space-y-3 overflow-hidden">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-lg border uppercase tracking-wider ${
                          hosp.type === 'Private' 
                            ? 'bg-indigo-50 text-indigo-600 border-indigo-100' 
                            : 'bg-emerald-50 text-emerald-600 border-emerald-100'
                        }`}>
                          {hosp.type} Hospital
                        </span>
                        {hosp.emergency && (
                          <span className="bg-rose-50 border border-rose-100 text-rose-600 font-extrabold text-[9px] px-2 py-0.5 rounded-lg uppercase tracking-wider animate-pulse">
                            🚨 24/7 ER Trauma Unit
                          </span>
                        )}
                        <span className="text-[10px] text-slate-400 font-mono font-bold uppercase shrink-0">
                          📍 {hosp.distance}
                        </span>
                      </div>

                      <div>
                        <h3 className="font-sans font-extrabold text-base text-slate-800">{hosp.name}</h3>
                        <p className="text-xs text-slate-400 mt-1 flex items-center space-x-1">
                          <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                          <span className="truncate max-w-sm">{hosp.address}</span>
                        </p>
                      </div>

                      {/* Specialties chips */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {hosp.specialty.map((spec, sIdx) => (
                          <span key={sIdx} className="text-[9px] font-bold bg-slate-50 text-slate-500 border border-slate-100 rounded-md py-0.5 px-2">
                            {spec}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-row sm:flex-col justify-between sm:items-end sm:text-right border-t sm:border-t-0 border-slate-50 pt-3 sm:pt-0 shrink-0 gap-2">
                      <div className="flex items-center space-x-1 text-xs font-bold text-amber-500">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span>{hosp.rating}</span>
                      </div>
                      
                      <div className="space-y-0.5">
                        <span className="text-[9px] text-slate-400 font-mono font-bold uppercase block">Avg Consult Fee</span>
                        <p className="text-xs font-extrabold text-slate-800 flex items-center sm:justify-end">
                          <DollarSign className="h-3.5 w-3.5 text-slate-500" />
                          <span>{hosp.consultationFee.replace('$', '')}</span>
                        </p>
                      </div>

                      <a 
                        href={`tel:${hosp.phone}`} 
                        onClick={(e) => e.stopPropagation()}
                        className="text-[10px] text-sky-600 hover:text-sky-500 font-bold inline-flex items-center space-x-1 pt-1"
                      >
                        <Phone className="h-3 w-3 shrink-0" />
                        <span>Call Care</span>
                      </a>
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right Column - Map & Guide Placeholder (col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Map wrapper card */}
          <div className="bg-white border border-slate-100 rounded-3xl p-5.5 shadow-xl space-y-5">
            <div className="flex justify-between items-center border-b border-slate-50 pb-3.5">
              <div className="flex items-center space-x-2.5">
                <Compass className="h-5 w-5 text-sky-600 animate-spin" style={{ animationDuration: '6s' }} />
                <div>
                  <h3 className="text-sm font-extrabold text-slate-800">Geographic Map Guide</h3>
                  <p className="text-[10px] text-slate-400">Live positioning coordinates.</p>
                </div>
              </div>
              <span className="text-[9px] bg-slate-50 border border-slate-100 rounded-md py-0.5 px-2 font-mono text-slate-400">
                GPS active
              </span>
            </div>

            {/* Premium Simulated Google Map Drawing */}
            <div className="relative h-64 bg-slate-100 rounded-2xl border border-slate-100 overflow-hidden flex items-center justify-center">
              {/* Map grid aesthetic */}
              <div className="absolute inset-0 opacity-15" style={{ 
                backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', 
                backgroundSize: '16px 16px' 
              }} />
              
              {/* Map roads mock vector lines */}
              <div className="absolute inset-x-0 top-1/3 h-1.5 bg-slate-200/60 rotate-6" />
              <div className="absolute inset-x-0 top-2/3 h-1.5 bg-slate-200/60 -rotate-12" />
              <div className="absolute inset-y-0 left-1/3 w-1.5 bg-slate-200/60 rotate-45" />
              <div className="absolute inset-y-0 left-2/3 w-1.5 bg-slate-200/60 -rotate-45" />

              {/* Patient live GPS dot indicator */}
              <div className="absolute top-1/2 left-1/2 -translate-x-12 -translate-y-6 flex flex-col items-center">
                <span className="absolute h-6 w-6 rounded-full bg-emerald-500/20 animate-ping" />
                <div className="h-3 w-3 rounded-full bg-emerald-500 border-2 border-white shadow-md" />
                <span className="text-[8px] bg-slate-900 text-white font-bold py-0.5 px-1.5 rounded-md mt-1 shadow-sm font-mono whitespace-nowrap">
                  You (Home)
                </span>
              </div>

              {/* Selected hospital pin marker with pulse indicator */}
              <div className="absolute top-1/3 left-2/3 flex flex-col items-center transition-all duration-300">
                <span className="absolute h-8 w-8 rounded-full bg-sky-500/25 animate-ping" />
                <MapPin className="h-7 w-7 text-sky-600 drop-shadow-md animate-bounce" />
                <div className="bg-sky-900 text-white font-bold text-[9px] py-1 px-2.5 rounded-lg mt-1 shadow-md whitespace-nowrap max-w-[150px] truncate">
                  {selectedHospital.name}
                </div>
              </div>

              <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm border border-slate-100 rounded-lg p-2 text-[9px] text-slate-500 font-mono shadow-sm">
                Lat: 37.7749° N<br />
                Lon: 122.4194° W
              </div>
            </div>

            {/* Hospital Navigation directions guide card */}
            <div className="p-4 bg-slate-50/60 border border-slate-100 rounded-2xl space-y-3 text-left">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Routing Checklist</h4>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Estimated Driving Duration</span>
                  <span className="text-sky-600">8 - 12 mins</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Distance</span>
                  <span className="text-slate-500">{selectedHospital.distance}</span>
                </div>
                <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Emergency Line</span>
                  <span className="text-rose-600 font-mono">{selectedHospital.phone}</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => alert(`Initiating navigation route parameters to ${selectedHospital.name} in standard external GPS.`)}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-2.5 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <span>Initiate GPS Navigation Route</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-sky-300" />
              </button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
