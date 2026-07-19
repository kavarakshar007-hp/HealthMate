export interface SymptomResult {
  specialist: string;
  urgency: 'Low' | 'Moderate' | 'Critical' | string;
  explanation: string;
  nextSteps: string[];
  emergencyWarning?: string;
  recommendedConsultationFee: string;
  nearbyHospitalsType: string;
  isSimulated?: boolean;
}

export interface Medicine {
  name: string;
  purpose: string;
  dosage: string;
  timing: string;
  sideEffects: string[];
}

export interface MedicineAssistantResult {
  medicines: Medicine[];
  refillReminder: string;
  isSimulated?: boolean;
}

export interface Metric {
  name: string;
  value: string;
  status: 'Normal' | 'High' | 'Low' | string;
  normalRange: string;
}

export interface LockerResult {
  summary: string;
  timelineDate: string;
  metrics: Metric[];
  recommendations: string[];
  isSimulated?: boolean;
}

export interface CostResult {
  treatment: string;
  govtCost: string;
  privateCost: string;
  insuranceCoverage: string;
  emiOption: string;
  recoveryTime: string;
  isSimulated?: boolean;
}

export interface Hospital {
  id: string;
  name: string;
  type: 'Government' | 'Private';
  specialty: string[];
  emergency: boolean;
  distance: string;
  consultationFee: string;
  address: string;
  rating: number;
  phone: string;
}

export interface Reminder {
  id: string;
  medicineName: string;
  dosage: string;
  timeSlot: 'Morning' | 'Afternoon' | 'Night';
  timeString: string;
  taken: boolean;
}

export interface SavedReport {
  id: string;
  fileName: string;
  date: string;
  fileSize: string;
  category: 'Blood Report' | 'Prescription' | 'X-Ray' | 'Vaccination';
  summary?: string;
  metrics?: Metric[];
  recommendations?: string[];
}

export type ActiveTab = 
  | 'landing'
  | 'dashboard'
  | 'symptoms'
  | 'medicine'
  | 'locker'
  | 'hospitals'
  | 'cost'
  | 'emergency'
  | 'pricing'
  | 'profile'
  | 'settings';
