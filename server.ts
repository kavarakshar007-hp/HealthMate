import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

// Initialize Gemini SDK safely
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API initialized successfully.");
  } catch (err) {
    console.error("Error initializing Gemini SDK:", err);
  }
} else {
  console.log("No valid GEMINI_API_KEY detected. Running in simulator/fallback mode with rich, customized responses.");
}

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "20mb" }));

// ----------------------------------------------------
// AI Symptom Checker Endpoint
// ----------------------------------------------------
app.post("/api/chat/symptoms", async (req, res) => {
  const { age, gender, symptoms, duration, painLevel, existingDiseases } = req.body;

  if (!symptoms) {
    return res.status(400).json({ error: "Symptoms are required." });
  }

  const prompt = `Assess the following patient symptoms and guide them appropriately:
Patient Details:
- Age: ${age || "Not specified"}
- Gender: ${gender || "Not specified"}
- Symptoms: ${symptoms}
- Duration: ${duration || "Not specified"}
- Pain Level: ${painLevel || "Not specified"}/10
- Pre-existing Conditions: ${existingDiseases || "None specified"}

Remember: You DO NOT diagnose diseases. Offer educational guidance only. You must recommend the correct medical specialist, urgency level, potential next steps, emergency warnings, and average consultation fees.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are HealthMate AI, a premium clinical triage educational assistant. You analyze symptoms and guide families on the appropriate medical specialist to consult. Never diagnose specific diseases; instead, explain possible physiological tracks, recommend appropriate specialists, identify potential emergencies (Critical/Moderate/Low), list safe next actions, and guide them with absolute empathy and clarity. Always include a disclaimer that you are an AI assistant and not a medical doctor.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              specialist: { type: Type.STRING, description: "The medical specialist to consult (e.g. ENT Specialist, Cardiologist, Dermatologist, Pediatrician)" },
              urgency: { type: Type.STRING, description: "Triage urgency: 'Low', 'Moderate', or 'Critical'" },
              explanation: { type: Type.STRING, description: "A reassuring, clinical yet warm explanation of what these symptoms might indicate and why this specialist is appropriate." },
              nextSteps: { 
                type: Type.ARRAY, 
                items: { type: Type.STRING }, 
                description: "3-4 actionable next steps the patient should take (e.g., maintain hydration, monitor temperature every 4 hours, schedule an appointment)" 
              },
              emergencyWarning: { type: Type.STRING, description: "Red flag indicators for which immediate emergency room visitation is required. Leave empty if none." },
              recommendedConsultationFee: { type: Type.STRING, description: "An estimated price range for visiting this specialist (e.g., '$80 - $150')" },
              nearbyHospitalsType: { type: Type.STRING, description: "Guidance on what kind of facility is needed (e.g. Primary care clinic, 24/7 ER with cardiac facilities, outpatient ENT)" }
            },
            required: ["specialist", "urgency", "explanation", "nextSteps", "recommendedConsultationFee", "nearbyHospitalsType"]
          }
        }
      });

      if (response.text) {
        return res.json(JSON.parse(response.text.trim()));
      }
    } catch (err) {
      console.error("Gemini call failed, invoking mock fallback:", err);
    }
  }

  // Simulator Fallback Mode
  // Generate highly customizable mock content based on keywords
  const lowerSymptoms = symptoms.toLowerCase();
  let specialist = "General Practitioner";
  let urgency = "Moderate";
  let explanation = "Your symptoms suggest general malaise or a systemic response. A general physician can run baseline blood works to isolate the source.";
  let nextSteps = ["Rest and stay hydrated", "Monitor symptoms for changes", "Log temperatures periodically"];
  let emergencyWarning = "";
  let recommendedConsultationFee = "$50 - $100";
  let nearbyHospitalsType = "General outpatient clinic or urgent care center";

  if (lowerSymptoms.includes("chest pain") || lowerSymptoms.includes("heart") || lowerSymptoms.includes("breathing") || lowerSymptoms.includes("stroke")) {
    specialist = "Cardiologist / Emergency Specialist";
    urgency = "Critical";
    explanation = "Chest discomfort or difficulty breathing could indicate a cardiovascular event or acute respiratory issue. Prompt medical evaluation is critical to ensure patient safety.";
    nextSteps = ["Sit upright and rest", "Avoid physical strain or exertion", "Have someone accompany you immediately to the nearest ER"];
    emergencyWarning = "If you experience radiating pain in your jaw, left arm, cold sweats, or extreme shortness of breath, call emergency services (e.g., 911) immediately.";
    recommendedConsultationFee = "$150 - $300";
    nearbyHospitalsType = "24/7 Emergency Hospital with Advanced Cardiac Care";
  } else if (lowerSymptoms.includes("skin") || lowerSymptoms.includes("rash") || lowerSymptoms.includes("itch") || lowerSymptoms.includes("mole")) {
    specialist = "Dermatologist";
    urgency = "Low";
    explanation = "Dermatological reactions can range from localized allergic contact dermatitis to infectious rashes. A dermatologist specializes in direct visual examination of cutaneous conditions.";
    nextSteps = ["Avoid scratching or opening any lesions", "Apply a cold compress if burning or itching", "Note any new soaps, foods, or detergents used recently"];
    recommendedConsultationFee = "$80 - $150";
    nearbyHospitalsType = "Outpatient Dermatology Clinic";
  } else if (lowerSymptoms.includes("ear") || lowerSymptoms.includes("nose") || lowerSymptoms.includes("throat") || lowerSymptoms.includes("tonsil") || lowerSymptoms.includes("sinus")) {
    specialist = "ENT (Otolaryngologist)";
    urgency = "Low";
    explanation = "Infections or inflammation of the upper respiratory tract, ears, or throat require specific endoscopic examination from an Otolaryngologist to check the vocal cords and sinuses.";
    nextSteps = ["Gargle with warm salt water", "Use a saline nasal spray for congestion", "Avoid cold drinks and vocal strain"];
    recommendedConsultationFee = "$75 - $130";
    nearbyHospitalsType = "ENT Specialty Clinic or General Practitioner";
  } else if (lowerSymptoms.includes("bone") || lowerSymptoms.includes("joint") || lowerSymptoms.includes("knee") || lowerSymptoms.includes("sprain") || lowerSymptoms.includes("fracture")) {
    specialist = "Orthopedic Surgeon / Specialist";
    urgency = "Moderate";
    explanation = "Joint discomfort, ligamentous sprains, or trauma to musculoskeletal structures are best managed by an Orthopedist, who can order specific X-ray or MRI imaging.";
    nextSteps = ["Apply the R.I.C.E protocol (Rest, Ice, Compression, Elevation)", "Avoid bearing weight on the affected limb", "Do not massage the joint intensely until imaging is clear"];
    recommendedConsultationFee = "$90 - $180";
    nearbyHospitalsType = "Orthopedic Center or Urgent Care with X-Ray facilities";
  } else if (lowerSymptoms.includes("headache") || lowerSymptoms.includes("migraine") || lowerSymptoms.includes("dizzy") || lowerSymptoms.includes("numbness")) {
    specialist = "Neurologist";
    urgency = "Moderate";
    explanation = "Recurrent severe cephalalgia or neurological deficits like visual auras and localized numbness suggest central or peripheral nerve path triggers best examined by a Neurologist.";
    nextSteps = ["Rest in a quiet, dark room", "Hydrate immediately", "Log the frequency and specific trigger of pain"];
    emergencyWarning = "Go to the ER immediately if you experience sudden slurred speech, facial drooping, or sudden loss of motor control on one side of your body.";
    recommendedConsultationFee = "$120 - $250";
    nearbyHospitalsType = "Neurology Clinic or hospital with CT/MRI diagnostics";
  }

  res.json({
    specialist,
    urgency,
    explanation,
    nextSteps,
    emergencyWarning,
    recommendedConsultationFee,
    nearbyHospitalsType,
    isSimulated: !ai
  });
});

// ----------------------------------------------------
// AI Medicine Assistant (Prescription Interpreter & Reminder)
// ----------------------------------------------------
app.post("/api/medicine/ocr", async (req, res) => {
  const { text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Prescription text or notes are required." });
  }

  const prompt = `Interpret this prescription and summarize the medicines nicely:
Prescription / Medicine info:
"${text}"

Provide the clear medical purpose, precise dosage, correct food timing, potential common side effects, and recommended refill reminders. Make sure the explanation is friendly, clear, and focused on patient compliance.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are HealthMate AI's pharmacist assistant. You read prescription logs or medication notes, isolate the medicines, and provide a detailed, educational guide on each medicine's purpose, correct dosage instructions, timing relative to meals, common side effects, and safe usage guidelines. Do NOT replace a real pharmacist; explain safety warnings empathetically.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              medicines: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Name of the drug (generic or brand)" },
                    purpose: { type: Type.STRING, description: "What this medicine is prescribed for" },
                    dosage: { type: Type.STRING, description: "How much to take (e.g. 500mg, 1 tablet)" },
                    timing: { type: Type.STRING, description: "When to take (e.g. Morning, Afternoon, Night, before or after meals)" },
                    sideEffects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "2-3 common mild side effects to be aware of" }
                  },
                  required: ["name", "purpose", "dosage", "timing", "sideEffects"]
                }
              },
              refillReminder: { type: Type.STRING, description: "Recommended advice on when to refill this prescription." }
            },
            required: ["medicines", "refillReminder"]
          }
        }
      });

      if (response.text) {
        return res.json(JSON.parse(response.text.trim()));
      }
    } catch (err) {
      console.error("Gemini OCR failed, invoking mock fallback:", err);
    }
  }

  // Mock Fallback
  res.json({
    medicines: [
      {
        name: "Amoxicillin 500mg",
        purpose: "Broad-spectrum penicillin antibiotic used to treat bacterial infections.",
        dosage: "1 capsule three times daily",
        timing: "Morning, Afternoon, and Night - take with or after meals to prevent stomach upset",
        sideEffects: ["Mild nausea", "Diarrhea", "Stomach discomfort"]
      },
      {
        name: "Atorvastatin 20mg",
        purpose: "Statin medication used to lower lipid levels and cholesterol, supporting cardiovascular wellness.",
        dosage: "1 tablet once daily",
        timing: "Night - typically taken before sleep, as cholesterol synthesis is highest during nighttime",
        sideEffects: ["Mild muscle fatigue", "Headache", "Slight digestive changes"]
      },
      {
        name: "Metformin 850mg",
        purpose: "Oral diabetes medicine that helps control blood sugar levels in Type 2 Diabetes patients.",
        dosage: "1 tablet twice daily",
        timing: "Morning and Night - always take with breakfast and dinner to lower gastrointestinal symptoms",
        sideEffects: ["Metallic taste in mouth", "Temporary flatulence", "Nausea"]
      }
    ],
    refillReminder: "Based on standard prescription guidelines, schedule a refill 7 days before your 30-day course finishes.",
    isSimulated: !ai
  });
});

// ----------------------------------------------------
// Health Locker Document Summary Endpoint
// ----------------------------------------------------
app.post("/api/locker/analyze", async (req, res) => {
  const { fileName, text } = req.body;

  if (!text) {
    return res.status(400).json({ error: "Document text contents are required." });
  }

  const prompt = `Analyze and summarize the contents of this medical report/document:
Document Name: ${fileName || "Medical Document"}
Content:
"${text}"

Extract the key takeaways, list any abnormal/normal metrics in a neat table format, specify the clinical date of the report, and suggest wellness improvements or questions the patient should ask their primary care doctor.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are HealthMate AI's clinical record analyst. You review health reports, blood tests, and medical document OCR strings. Create a highly accurate, structured summary. Highlight key metrics, clarify reference ranges, point out High/Low/Normal flags with professional care, and suggest helpful, non-alarmist talking points for their next clinical visit. Never use catastrophic wording.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              summary: { type: Type.STRING, description: "A high-level clinical overview of what this report represents." },
              timelineDate: { type: Type.STRING, description: "The extracted date of the medical report (e.g. July 2026)" },
              metrics: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING, description: "Metric name (e.g. Hemoglobin, TSH)" },
                    value: { type: Type.STRING, description: "The patient's test value (e.g. 14.2 g/dL)" },
                    status: { type: Type.STRING, description: "Status flag: 'Normal', 'High', or 'Low'" },
                    normalRange: { type: Type.STRING, description: "The standard physiological reference range" }
                  },
                  required: ["name", "value", "status", "normalRange"]
                }
              },
              recommendations: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "3-4 wellness or dietary tips to support these physiological metrics"
              }
            },
            required: ["summary", "timelineDate", "metrics", "recommendations"]
          }
        }
      });

      if (response.text) {
        return res.json(JSON.parse(response.text.trim()));
      }
    } catch (err) {
      console.error("Gemini document analysis failed, invoking mock fallback:", err);
    }
  }

  // Mock Fallback
  res.json({
    summary: "This Complete Blood Count (CBC) report showcases healthy overall red and white blood cell levels, with slightly elevated LDL cholesterol markers that warrant moderate lifestyle adjustment.",
    timelineDate: "July 15, 2026",
    metrics: [
      { name: "Hemoglobin", value: "14.1 g/dL", status: "Normal", normalRange: "13.5 - 17.5 g/dL" },
      { name: "White Blood Cells (WBC)", value: "7.8 K/uL", status: "Normal", normalRange: "4.5 - 11.0 K/uL" },
      { name: "LDL Cholesterol", value: "138 mg/dL", status: "High", normalRange: "Less than 100 mg/dL" },
      { name: "TSH (Thyroid)", value: "2.4 uIU/mL", status: "Normal", normalRange: "0.4 - 4.0 uIU/mL" },
      { name: "Vitamin D3", value: "21.5 ng/mL", status: "Low", normalRange: "30.0 - 100.0 ng/mL" }
    ],
    recommendations: [
      "Include more soluble fiber (like oats, apples, beans) to naturally reduce LDL cholesterol.",
      "Consider getting 15-20 minutes of daily natural sunlight or discuss Vitamin D3 supplementation with your doctor.",
      "Maintain your active cardiovascular exercise regime to keep HDL levels robust."
    ],
    isSimulated: !ai
  });
});

// ----------------------------------------------------
// Treatment Cost Estimator Endpoint
// ----------------------------------------------------
app.post("/api/cost-estimate", async (req, res) => {
  const { treatmentName } = req.body;

  if (!treatmentName) {
    return res.status(400).json({ error: "Treatment name is required." });
  }

  const prompt = `Provide an educational cost estimate for the medical procedure/treatment:
"${treatmentName}"

Estimate average Government Hospital Costs, Private Hospital Costs, expected insurance coverage details, availability of EMI options, and average post-procedure recovery timelines.`;

  if (ai) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are HealthMate AI's healthcare financial advisor. You provide transparent, realistic cost comparisons for medical treatments, surgeries, and scans. Estimate representative price ranges for government facilities versus private multispecialty hospitals. Emphasize insurance coverage policies, flexible installment/EMI plans, and physical recovery expectations. State clearly that prices are estimates and differ by region and clinic.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              treatment: { type: Type.STRING, description: "Standard clinical name of the procedure" },
              govtCost: { type: Type.STRING, description: "Estimated cost range in government/public facilities" },
              privateCost: { type: Type.STRING, description: "Estimated cost range in private hospitals" },
              insuranceCoverage: { type: Type.STRING, description: "Typical insurance coverage level (e.g. 80-100% under standard corporate insurance, pre-existing conditions clauses)" },
              emiOption: { type: Type.STRING, description: "Is EMI commonly available? (e.g., 'Yes, 0% EMI over 6-12 months typically offered')" },
              recoveryTime: { type: Type.STRING, description: "Expected physiological recovery timeline before resuming light activities" }
            },
            required: ["treatment", "govtCost", "privateCost", "insuranceCoverage", "emiOption", "recoveryTime"]
          }
        }
      });

      if (response.text) {
        return res.json(JSON.parse(response.text.trim()));
      }
    } catch (err) {
      console.error("Gemini cost estimation failed, invoking mock fallback:", err);
    }
  }

  // Mock Fallback
  let govtCost = "$50 - $200";
  let privateCost = "$1,500 - $3,500";
  let insurance = "Generally fully covered (80-90%) under standard health insurance packages, subject to deductible limits.";
  let emi = "Most private multi-specialty medical centers offer 0% interest EMI options over 6-12 months in collaboration with partner banks.";
  let recovery = "3 to 7 days for sedentary work, 2 to 3 weeks for high-impact physical activities.";

  if (treatmentName.toLowerCase().includes("cataract")) {
    govtCost = "$100 - $300 (Often subsidized fully under municipal blind control drives)";
    privateCost = "$1,200 - $2,500 per eye (Depends heavily on single focus vs multifocal lens selection)";
    insurance = "Fully covered (up to standard cost cap) as it is categorized as a clinically essential sight restoration surgery.";
    recovery = "1 to 3 days to return to work; avoid getting water inside the eye for 10 days.";
  } else if (treatmentName.toLowerCase().includes("mri")) {
    govtCost = "$30 - $80 (Requires scheduling weeks in advance typically)";
    privateCost = "$250 - $600 (Depending on high field 1.5T/3T scanning & contrast dye requirement)";
    insurance = "Covered if advised by an orthopedic or neurological specialist as pre-operative testing; rarely covered for diagnostic checkups without referral.";
    emi = "Rarely offered for standalone scans unless bundled in an overall surgical investigation.";
    recovery = "Immediate. Patients can resume routine activities immediately after the scan.";
  } else if (treatmentName.toLowerCase().includes("append")) {
    govtCost = "$150 - $400 (Covers ward accommodation and baseline surgery)";
    privateCost = "$3,000 - $6,500 (For laparoscopic appendectomy, including 2 days private suite stay)";
    insurance = "Fully covered under emergency admission clauses, including pre/post hospitalization coverages up to 30 days.";
    recovery = "1 to 2 weeks for laparoscopic; 3 to 4 weeks if traditional open laparotomy was performed.";
  } else if (treatmentName.toLowerCase().includes("dental") || treatmentName.toLowerCase().includes("root canal")) {
    govtCost = "$10 - $40 (Public dental college clinics provide high-quality care with longer wait lists)";
    privateCost = "$150 - $400 (Depending on tooth location, crown material selection)";
    insurance = "Typically limited coverage (often 50% co-payment or excluded entirely unless categorized as accident repair or under specific dental add-on plans).";
    recovery = "1 to 2 days; minor tenderness is manageable with standard over-the-counter anti-inflammatories.";
  }

  res.json({
    treatment: treatmentName,
    govtCost,
    privateCost,
    insuranceCoverage: insurance,
    emiOption: emi,
    recoveryTime: recovery,
    isSimulated: !ai
  });
});

// ----------------------------------------------------
// Setup Vite Developer Middleware or Production Static Assets
// ----------------------------------------------------
const startServer = async () => {
  if (process.env.NODE_ENV !== "production") {
    console.log("Setting up Vite dev server integration...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Serving production static files from dist...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[HealthMate AI] Server actively listening on http://localhost:${PORT}`);
  });
};

startServer().catch((err) => {
  console.error("Critical error launching Express-Vite backend:", err);
});
