import React, { useState } from 'react';
import { ActiveTab, LockerResult, SavedReport } from '../types';
import { motion } from 'motion/react';
import { 
  FileText, 
  Sparkles, 
  Upload, 
  Loader2, 
  ChevronRight, 
  Clock, 
  ShieldAlert, 
  FileSpreadsheet, 
  Plus, 
  Eye, 
  Trash2,
  ListFilter,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

interface HealthLockerProps {
  savedReports: SavedReport[];
  onAddReport: (newReport: SavedReport) => void;
  onDeleteReport: (id: string) => void;
  setActiveTab: (tab: ActiveTab) => void;
}

export default function HealthLocker({ savedReports, onAddReport, onDeleteReport, setActiveTab }: HealthLockerProps) {
  const [loading, setLoading] = useState<boolean>(false);
  const [selectedReport, setSelectedReport] = useState<SavedReport | null>(savedReports[0]);
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [error, setError] = useState<string | null>(null);

  // Sample report text that we feed to Gemini for realistic simulation
  const sampleReportTexts = {
    cbc: `COMPLETE BLOOD COUNT REPORT - CLINICAL METRICS
Patient: Kavarakshar Email: kavarakshar007@gmail.com
Report Date: July 15, 2026
----------------------------------------------------
Hemoglobin: 14.1 g/dL         (Normal Range: 13.5 - 17.5 g/dL)
White Blood Cells: 7.8 K/uL   (Normal Range: 4.5 - 11.0 K/uL)
LDL Cholesterol: 138 mg/dL    (Normal Range: Less than 100 mg/dL)
TSH (Thyroid): 2.4 uIU/mL     (Normal Range: 0.4 - 4.0 uIU/mL)
Vitamin D3: 21.5 ng/mL        (Normal Range: 30.0 - 100.0 ng/mL)`,
    
    xray: `RADIOLOGY SPECIALTY CENTER - ORTHODONTIC X-RAY
Report Date: June 22, 2026
----------------------------------------------------
Finding: Horizontal orthodontic impaction identified on mandibular lower left molar. Minor bone density compromise at root tip.`
  };

  const handleSimulatedUpload = async (type: 'cbc' | 'xray') => {
    setLoading(true);
    setError(null);

    const fileName = type === 'cbc' 
      ? 'Complete_Blood_Count_July_2026.pdf' 
      : 'Orthodontic_Dental_XRay_June.pdf';
    
    const category = type === 'cbc' ? 'Blood Report' : 'X-Ray';
    const text = type === 'cbc' ? sampleReportTexts.cbc : sampleReportTexts.xray;

    try {
      const response = await fetch('/api/locker/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName, text })
      });

      if (!response.ok) {
        throw new Error("Failed to analyze health document.");
      }

      const data: LockerResult = await response.json();
      
      const newRep: SavedReport = {
        id: `rep-${Date.now()}`,
        fileName,
        date: data.timelineDate || "July 2026",
        fileSize: "1.2 MB",
        category,
        summary: data.summary,
        metrics: data.metrics,
        recommendations: data.recommendations
      };

      onAddReport(newRep);
      setSelectedReport(newRep);
    } catch (err: any) {
      console.error(err);
      setError("An error occurred during report parsing. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const categories = ['All', 'Blood Report', 'Prescription', 'X-Ray', 'Vaccination'];

  const filteredReports = filterCategory === 'All'
    ? savedReports
    : savedReports.filter(r => r.category === filterCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-left font-sans" id="locker-root">
      
      {/* Title Header */}
      <div className="space-y-2">
        <span className="text-xs font-semibold text-sky-600 uppercase tracking-wider font-mono">Durable clinical vault</span>
        <h1 className="text-2xl sm:text-3xl font-light text-slate-950 tracking-tight">
          Secure Family <span className="font-serif italic text-sky-600 font-normal">Health Locker</span>
        </h1>
        <p className="text-sm text-slate-400">
          Chronologically store, track, and interpret essential family reports. Let AI highlight clinical status anomalies.
        </p>
      </div>

      {/* Main Grid Split: Left side timeline, Right side AI detail view */}
      <div className="grid lg:grid-cols-12 gap-8">
        
        {/* Left column - Document list & Drag zone (col-span-5) */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Simulated File upload dropzone */}
          <div className="bg-white border border-dashed border-slate-200 hover:border-sky-300 rounded-3xl p-6 shadow-inner text-center space-y-4 transition-all">
            <div className="mx-auto h-12 w-12 rounded-2xl bg-sky-50 flex items-center justify-center text-sky-600">
              <Upload className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-700">Drag & drop blood reports or prescription scans here</p>
              <p className="text-[10px] text-slate-400 mt-1 font-sans">Supported formats: PDF, JPEG, PNG, DICOM (Max 15MB)</p>
            </div>
            
            <div className="space-y-2 pt-2">
              <p className="text-[9px] text-slate-400 font-mono font-bold uppercase tracking-wider">Simulate Scanning Sample Docs:</p>
              <div className="flex justify-center gap-2">
                <button
                  type="button"
                  onClick={() => handleSimulatedUpload('cbc')}
                  disabled={loading}
                  className="px-3 py-1.5 bg-sky-50 hover:bg-sky-100 text-sky-600 font-bold rounded-lg text-[10px] flex items-center space-x-1 cursor-pointer transition-colors"
                >
                  {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                  <span>Scan Blood Report CBC</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSimulatedUpload('xray')}
                  disabled={loading}
                  className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-[10px] flex items-center space-x-1 cursor-pointer transition-colors"
                >
                  {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Plus className="h-3 w-3" />}
                  <span>Scan Dental X-Ray</span>
                </button>
              </div>
            </div>
          </div>

          {/* Filter block */}
          <div className="bg-white border border-slate-100 rounded-3xl p-4 shadow-sm flex items-center justify-between gap-2 overflow-x-auto">
            <span className="text-xs font-bold text-slate-500 flex items-center space-x-1 shrink-0">
              <ListFilter className="h-3.5 w-3.5" />
              <span>Filter:</span>
            </span>
            <div className="flex gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setFilterCategory(cat)}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer shrink-0 ${
                    filterCategory === cat
                      ? 'bg-sky-50 text-sky-700 border-sky-200 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-100'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Chronological Vertical Timeline list */}
          <div className="space-y-3" id="timeline-list">
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest font-mono">Locker Timeline Chronology</h3>
            
            {filteredReports.length === 0 ? (
              <p className="text-xs text-slate-400 text-center py-8">No documents match this filter.</p>
            ) : (
              filteredReports.map((rep) => {
                const isSelected = selectedReport?.id === rep.id;
                return (
                  <div
                    key={rep.id}
                    onClick={() => setSelectedReport(rep)}
                    className={`p-4 rounded-2xl border transition-all cursor-pointer relative text-left flex justify-between items-center ${
                      isSelected
                        ? 'bg-sky-50/50 border-sky-200/60 shadow-md'
                        : 'bg-white border-slate-100 hover:border-slate-200 shadow-sm'
                    }`}
                  >
                    <div className="flex items-start space-x-3 overflow-hidden">
                      <div className={`p-2.5 rounded-xl border shrink-0 ${
                        isSelected ? 'bg-sky-100/50 border-sky-200 text-sky-600' : 'bg-slate-50 border-slate-100 text-slate-400'
                      }`}>
                        <FileText className="h-4.5 w-4.5" />
                      </div>
                      <div className="overflow-hidden">
                        <h4 className="text-xs font-bold text-slate-800 truncate">{rep.fileName}</h4>
                        <div className="flex items-center space-x-1.5 text-[10px] text-slate-400 mt-0.5 font-mono">
                          <span className="font-semibold text-sky-600 bg-sky-50 px-1 py-0.2 rounded">{rep.category}</span>
                          <span>•</span>
                          <span>{rep.date}</span>
                          <span>•</span>
                          <span>{rep.fileSize}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center space-x-1.5 ml-2">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteReport(rep.id);
                          if (selectedReport?.id === rep.id) {
                            setSelectedReport(null);
                          }
                        }}
                        className="p-1.5 text-slate-400 hover:text-rose-500 rounded-lg hover:bg-rose-50/50"
                        title="Delete Document"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                      <ChevronRight className="h-4 w-4 text-slate-300" />
                    </div>
                  </div>
                );
              })
            )}
          </div>

        </div>

        {/* Right column - AI Analysis result card (col-span-7) */}
        <div className="lg:col-span-7" id="locker-detail-panel">
          {selectedReport ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-6.5 shadow-xl space-y-6">
              
              {/* Document Header */}
              <div className="flex justify-between items-start border-b border-slate-50 pb-4">
                <div>
                  <span className="text-[10px] text-slate-400 font-mono uppercase tracking-wider block">Currently Viewing Document</span>
                  <h3 className="text-base font-extrabold text-slate-800 mt-1">{selectedReport.fileName}</h3>
                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mt-1 font-mono">
                    <span className="bg-slate-50 border border-slate-100 px-2 py-0.5 rounded-md font-semibold text-slate-600">
                      {selectedReport.category}
                    </span>
                    <span>Date: {selectedReport.date}</span>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-sky-600 font-mono font-bold uppercase block">AI Status</span>
                  <span className="inline-flex items-center space-x-1 text-[10px] bg-sky-50 text-sky-700 font-semibold px-2 py-0.5 rounded-full mt-1 border border-sky-100">
                    <Sparkles className="h-3 w-3" />
                    <span>Analyzed</span>
                  </span>
                </div>
              </div>

              {/* Dynamic Health Locker summary */}
              {selectedReport.summary ? (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Clinical Report Summary</h4>
                  <p className="text-xs text-slate-600 leading-relaxed bg-slate-50/50 border border-slate-100 p-4 rounded-2xl">
                    {selectedReport.summary}
                  </p>
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-slate-400 bg-slate-50/50 border border-dashed rounded-2xl">
                  📄 Standard document meta logs saved. Add a complete clinical report to initiate deep parameter-level metrics breakdowns.
                </div>
              )}

              {/* Parsed Metrics List (specifically for Blood Reports) */}
              {selectedReport.metrics && selectedReport.metrics.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">Extracted Lab Parameters</h4>
                  
                  <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-inner">
                    <table className="w-full text-xs text-left">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-100 text-slate-500 text-[10px] font-bold uppercase tracking-wider">
                          <th className="py-2.5 px-4">Parameter</th>
                          <th className="py-2.5 px-4 text-center">Your Value</th>
                          <th className="py-2.5 px-4 text-center">Status</th>
                          <th className="py-2.5 px-4 text-right">Standard Range</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {selectedReport.metrics.map((met, mIdx) => {
                          const isHigh = met.status === 'High';
                          const isLow = met.status === 'Low';
                          return (
                            <tr key={mIdx} className="hover:bg-slate-50/50">
                              <td className="py-3 px-4 font-bold text-slate-700">{met.name}</td>
                              <td className="py-3 px-4 text-center font-mono font-semibold text-slate-800">{met.value}</td>
                              <td className="py-3 px-4 text-center">
                                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                                  isHigh ? 'bg-rose-50 text-rose-600 border border-rose-100' :
                                  isLow ? 'bg-amber-50 text-amber-600 border border-amber-100' :
                                  'bg-emerald-50 text-emerald-600 border border-emerald-100'
                                }`}>
                                  {met.status}
                                </span>
                              </td>
                              <td className="py-3 px-4 text-right font-mono text-slate-500">{met.normalRange}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Action recommendations based on clinical parameters */}
              {selectedReport.recommendations && selectedReport.recommendations.length > 0 && (
                <div className="space-y-2.5 border-t border-slate-100 pt-5">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider font-mono">AI Recommended Health Actions</h4>
                  <div className="space-y-2">
                    {selectedReport.recommendations.map((rec, rIdx) => (
                      <div key={rIdx} className="flex items-start space-x-2.5 text-xs text-slate-600 leading-normal">
                        <CheckCircle className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          ) : (
            <div className="h-full flex flex-col justify-center items-center text-center p-8 border border-dashed border-slate-200 rounded-3xl bg-slate-50/20 py-20">
              <FileText className="h-12 w-12 text-slate-300 mb-3" />
              <p className="text-xs font-bold text-slate-700">No Report Selected</p>
              <p className="text-xs text-slate-400 mt-1">Select an item from the left chronology timeline or click sample scans above to parse a document.</p>
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
