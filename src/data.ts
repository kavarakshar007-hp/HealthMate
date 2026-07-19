import { Hospital, Reminder, SavedReport } from "./types";

export const initialHospitals: Hospital[] = [
  {
    id: "hosp-1",
    name: "Metropolitan Medical Center",
    type: "Private",
    specialty: ["Cardiology", "Neurology", "Orthopedics", "Emergency Care"],
    emergency: true,
    distance: "1.2 miles",
    consultationFee: "$120",
    address: "742 Evergreen Terrace, Medical District",
    rating: 4.8,
    phone: "+1 (555) 101-2000"
  },
  {
    id: "hosp-2",
    name: "City Municipal Public Hospital",
    type: "Government",
    specialty: ["General Medicine", "Pediatrics", "ENT Specialist", "Emergency Care"],
    emergency: true,
    distance: "2.5 miles",
    consultationFee: "$15",
    address: "404 State Avenue, Downtown",
    rating: 4.1,
    phone: "+1 (555) 101-3000"
  },
  {
    id: "hosp-3",
    name: "St. Jude Orthopedic Specialty Center",
    type: "Private",
    specialty: ["Orthopedics", "Rehabilitation", "Sports Medicine"],
    emergency: false,
    distance: "3.8 miles",
    consultationFee: "$160",
    address: "12 Wellness Boulevard, West Side",
    rating: 4.9,
    phone: "+1 (555) 202-4000"
  },
  {
    id: "hosp-4",
    name: "Apex ENT & Allergy Care",
    type: "Private",
    specialty: ["ENT Specialist", "Allergy Care", "Audiology"],
    emergency: false,
    distance: "4.1 miles",
    consultationFee: "$95",
    address: "88 Whispering Pines Road, Suite 200",
    rating: 4.6,
    phone: "+1 (555) 303-5000"
  },
  {
    id: "hosp-5",
    name: "Community General Trauma Hospital",
    type: "Government",
    specialty: ["Trauma Surgery", "Burns Unit", "General Medicine"],
    emergency: true,
    distance: "5.0 miles",
    consultationFee: "$10",
    address: "100 Industrial Parkway, East District",
    rating: 3.9,
    phone: "+1 (555) 404-6000"
  }
];

export const initialReminders: Reminder[] = [
  {
    id: "rem-1",
    medicineName: "Amoxicillin 500mg",
    dosage: "1 capsule",
    timeSlot: "Morning",
    timeString: "08:30 AM",
    taken: true
  },
  {
    id: "rem-2",
    medicineName: "Amoxicillin 500mg",
    dosage: "1 capsule",
    timeSlot: "Afternoon",
    timeString: "01:30 PM",
    taken: false
  },
  {
    id: "rem-3",
    medicineName: "Amoxicillin 500mg",
    dosage: "1 capsule",
    timeSlot: "Night",
    timeString: "08:30 PM",
    taken: false
  },
  {
    id: "rem-4",
    medicineName: "Atorvastatin 20mg",
    dosage: "1 tablet",
    timeSlot: "Night",
    timeString: "10:00 PM",
    taken: false
  }
];

export const initialSavedReports: SavedReport[] = [
  {
    id: "rep-1",
    fileName: "Complete_Blood_Count_July_2026.pdf",
    date: "July 15, 2026",
    fileSize: "1.4 MB",
    category: "Blood Report",
    summary: "Complete Blood Count (CBC) report showcases healthy overall red and white blood cell levels, with slightly elevated LDL cholesterol markers.",
    metrics: [
      { name: "Hemoglobin", value: "14.1 g/dL", status: "Normal", normalRange: "13.5 - 17.5 g/dL" },
      { name: "White Blood Cells (WBC)", value: "7.8 K/uL", status: "Normal", normalRange: "4.5 - 11.0 K/uL" },
      { name: "LDL Cholesterol", value: "138 mg/dL", status: "High", normalRange: "Less than 100 mg/dL" },
      { name: "TSH (Thyroid)", value: "2.4 uIU/mL", status: "Normal", normalRange: "0.4 - 4.0 uIU/mL" },
      { name: "Vitamin D3", value: "21.5 ng/mL", status: "Low", normalRange: "30.0 - 100.0 ng/mL" }
    ],
    recommendations: [
      "Include more soluble fiber (like oats, apples, beans) to naturally reduce LDL cholesterol.",
      "Consider getting 15-20 minutes of daily natural sunlight or discuss Vitamin D3 supplementation.",
      "Maintain active cardiovascular exercise."
    ]
  },
  {
    id: "rep-2",
    fileName: "Dr_Wilson_Dental_XRay.pdf",
    date: "June 22, 2026",
    fileSize: "2.8 MB",
    category: "X-Ray",
    summary: "Routine dental panoramic imaging. Isolated horizontal impaction on lower left molar with minor apical bone density normalities.",
    recommendations: [
      "Maintain strict dental hygiene around the lower left quadrant.",
      "Schedule follow-up orthodontic examination in 6 months."
    ]
  },
  {
    id: "rep-3",
    fileName: "Annual_Flu_Shot_Certificate.pdf",
    date: "November 10, 2025",
    fileSize: "850 KB",
    category: "Vaccination",
    summary: "Quadrivalent influenza vaccine administered successfully. Batch #FL-908A7. No immediate post-injection anaphylactic reactions observed."
  }
];

export const preloadedTreatments = [
  "Cataract Surgery",
  "MRI Scan (Contrast)",
  "Appendectomy (Laparoscopic)",
  "Dental Root Canal Treatment",
  "Knee Arthroscopy",
  "Gallbladder Removal (Cholecystectomy)",
  "Electrocardiogram (ECG / EKG)"
];
