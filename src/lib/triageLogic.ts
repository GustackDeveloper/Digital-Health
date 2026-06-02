import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'dummy_key_to_prevent_crash',
});

export async function calculateTriage(patientData: Record<string, unknown>): Promise<{ level: number; reasoning: string }> {
  const { mainSymptom, painLevel, dynamicAnswers } = patientData as { mainSymptom: string, painLevel: number, dynamicAnswers: Record<string, string> };

  // 1. Try to use Artificial Intelligence (If API Key is present)
  if (process.env.OPENAI_API_KEY) {
    try {
      const prompt = `
        Eres un experto médico de triaje de urgencias utilizando el Sistema Manchester (MTS) y el Índice de Severidad de Emergencia (ESI).
        Analiza cuidadosamente al siguiente paciente que acaba de llegar a urgencias:
        
        - Síntoma principal descrito por el paciente: "${mainSymptom}"
        - Nivel de dolor actual (Escala 0-10): ${painLevel}
        - Respuestas a la anamnesis dinámica: ${JSON.stringify(dynamicAnswers || {})}

        Tu tarea es determinar la prioridad médica del paciente.
        Reglas de prioridad:
        1: Resucitación (Riesgo inminente de muerte. Ej: Paro cardíaco, sangrado masivo, dolor de pecho irradiado con asfixia).
        2: Emergencia (Alto riesgo de deterioro rápido o dolor severo >8/10. Ej: Peor dolor de cabeza, dolor torácico sospechoso).
        3: Urgencia (Requiere múltiples recursos, constante vital estable. Ej: Dolor abdominal moderado).
        4: Menos Urgente (Requiere un solo recurso. Ej: Infección respiratoria simple, fiebre leve).
        5: No Urgente (Consulta general, sin urgencia real).

        Debes devolver ÚNICAMENTE un objeto JSON válido con la siguiente estructura estricta:
        {
          "level": <número del 1 al 5>,
          "reasoning": "<justificación médica profesional y concisa en español (máximo 2 oraciones) del porqué de este nivel>"
        }
      `;

      const response = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'system', content: prompt }],
        response_format: { type: 'json_object' },
        temperature: 0.2, // Low temperature for consistent responses
      });

      const resultText = response.choices[0].message.content;
      if (resultText) {
        const result = JSON.parse(resultText);
        if (result.level && result.reasoning) {
          return { level: Number(result.level), reasoning: String(result.reasoning) };
        }
      }
    } catch (error) {
      console.error("Error in Triage AI evaluation. Falling back to manual logic...", error);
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
