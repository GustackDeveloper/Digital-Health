import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

export async function calculateTriage(patientData: Record<string, unknown>): Promise<{ level: number; reasoning: string; translatedReasoning?: any; clinicalSummary?: any }> {
  const { mainSymptom, painLevel, dynamicAnswers, language = 'es', symptomDuration, allergies, medications } = patientData as { mainSymptom: string, painLevel: number, dynamicAnswers: Record<string, string>, language?: string, symptomDuration?: string, allergies?: string, medications?: string };

  // 1. Try to use Artificial Intelligence (If API Key is present)
  if (process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== 'dummy_key') {
    try {
      const prompt = `
        You are an expert emergency room triage doctor using the Manchester Triage System (MTS) and Emergency Severity Index (ESI).
        Carefully analyze the following patient who has just arrived at the ER:
        
        - Main symptom described by the patient: "${mainSymptom}"
        - Symptom duration: "${symptomDuration || 'Unknown'}"
        - Current pain level (0-10 scale): ${painLevel}
        - Known Allergies: "${allergies || 'None reported'}"
        - Current Medications: "${medications || 'None reported'}"
        - Answers to dynamic anamnesis: ${JSON.stringify(dynamicAnswers || {})}

        Your task is to determine the medical priority of the patient and create a multilingual clinical summary.
        Priority rules:
        1: Resuscitation (Imminent risk of death. E.g., Cardiac arrest, massive bleeding, radiating chest pain with asphyxia).
        2: Emergency (High risk of rapid deterioration or severe pain >8/10. E.g., Worst headache of life, suspicious chest pain).
        3: Urgency (Requires multiple resources, stable vitals. E.g., Moderate abdominal pain).
        4: Less Urgent (Requires a single resource. E.g., Simple respiratory infection, mild fever).
        5: Non-Urgent (General consultation, no real emergency).

        You must return ONLY a valid JSON object with the following strict structure:
        {
          "level": <number from 1 to 5>,
          "reasoning": {
            "en": "<professional and concise medical justification in English>",
            "es": "<professional and concise medical justification in Spanish>",
            "de": "<professional and concise medical justification in German>",
            "ru": "<professional and concise medical justification in Russian>"
          },
          "clinicalSummary": {
            "en": "<Concise clinical summary (e.g. 'Patient presents with chest pain for 2 hours. Pain level 8/10. Radiates to left arm: Yes.') in English>",
            "es": "<Concise clinical summary in Spanish>",
            "de": "<Concise clinical summary in German>",
            "ru": "<Concise clinical summary in Russian>"
          }
        }
      `;

      const model = genAI.getGenerativeModel({ 
        model: "gemini-2.5-flash",
        generationConfig: {
          responseMimeType: "application/json",
          temperature: 0.2
        }
      });

      const response = await model.generateContent(prompt);
      const resultText = response.response.text();
      
      if (resultText) {
        const result = JSON.parse(resultText);
        if (result.level && result.reasoning && result.clinicalSummary) {
          return { 
            level: Number(result.level), 
            reasoning: String(result.reasoning[language as keyof typeof result.reasoning] || result.reasoning['en']),
            translatedReasoning: result.reasoning,
            clinicalSummary: result.clinicalSummary
          };
        }
      }
    } catch (error) {
      console.error("Error in Triage AI evaluation with Gemini. Falling back to manual logic...", error);
    }
  }

  // 2. Fallback: Manual keyword logic (If there is no AI or it fails)
  const level = 5;
  const reasoning = "Paciente sin síntomas de alarma significativos.";

  const symptom = mainSymptom?.toLowerCase() || "";

  if (
    symptom.includes("pecho") || symptom.includes("chest") ||
    symptom.includes("respirar") || symptom.includes("asfixia")
  ) {
    if (dynamicAnswers?.radiatesToLeftArm === 'yes' || dynamicAnswers?.shortnessOfBreath === 'yes') {
      return {
        level: 1,
        reasoning: "Dolor torácico con irradiación o dificultad para respirar. Posible SCA. Atención inmediata requerida."
      };
    }
    return {
      level: 2,
      reasoning: "Dolor torácico sin síntomas de irradiación clara, requiere evaluación ECG urgente."
    };
  }

  if (symptom.includes("sangrado") && dynamicAnswers?.severeBleeding === 'yes') {
    return { level: 1, reasoning: "Sangrado profuso activo. Riesgo de shock hipovolémico." };
  }

  if (painLevel >= 8) {
    return { level: 2, reasoning: `Dolor severo reportado (Nivel ${painLevel}/10). Requiere analgesia rápida.` };
  }

  if (symptom.includes("cabeza") && dynamicAnswers?.worstHeadache === 'yes') {
    return { level: 2, reasoning: "Peor dolor de cabeza de su vida (posible hemorragia subaracnoidea)." };
  }

  if (symptom.includes("abdominal") || symptom.includes("estómago")) {
    if (painLevel >= 5) {
      return { level: 3, reasoning: "Dolor abdominal moderado a severo. Posible patología quirúrgica." };
    }
  }

  if (painLevel >= 4 && painLevel < 8) {
    return { level: 3, reasoning: `Dolor moderado (Nivel ${painLevel}/10). Requiere evaluación y estudios.` };
  }

  if (symptom.includes("fiebre") || symptom.includes("tos") || symptom.includes("garganta")) {
    return { level: 4, reasoning: "Síntomas infecciosos leves/moderados. Evaluación clínica estándar." };
  }

  return { level, reasoning };
}