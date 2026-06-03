import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'dummy_key');

export async function POST(req: Request) {
  let language = 'es'; // default language

  try {
    const body = await req.json();
    const { symptom, painLevel } = body;
    if (body.language) language = body.language;

    if (!symptom) {
      return NextResponse.json({ error: 'Symptom is required' }, { status: 400 });
    }

    // Si no hay API Key real, devolvemos preguntas genéricas como fallback
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'dummy_key') {
      return NextResponse.json({
        questions: [
          {
            id: 'duration_ai',
            question: language === 'es' ? '¿Cuándo empezó exactamente este dolor/síntoma?' : 'When exactly did this pain/symptom start?',
            type: 'text'
          },
          {
            id: 'worsening_ai',
            question: language === 'es' ? '¿Hay algo que lo empeore o lo mejore?' : 'Is there anything that makes it worse or better?',
            type: 'text'
          }
        ]
      });
    }

    const prompt = `
      You are an expert emergency room triage doctor. 
      A patient has just arrived with the following main symptom: "${symptom}".
      Their reported pain level is: ${painLevel}/10.
      
      Your task is to generate EXACTLY 3 highly relevant follow-up questions to help determine the medical priority of this patient.
      The questions MUST be in this language code: "${language}" (e.g. 'es' for Spanish, 'en' for English, 'de' for German, 'ru' for Russian).
      
      CRITICAL INSTRUCTION: Each question MUST be a simple "Yes/No" question (Boolean) or ask ONE single thing at a time. NEVER combine multiple questions into one (e.g. Do not ask "Where does it hurt and do you have a fever?"). Keep it extremely direct and simple for a patient in pain to answer.
      
      Focus on "red flag" symptoms (e.g., if chest pain, ask about radiation or sweating. If abdominal pain, ask about vomiting or fever).
      Make the questions simple enough for a non-medical patient to understand.
      
      You must respond ONLY with a valid JSON object matching this strict structure:
      {
        "questions": [
          {
            "id": "q1",
            "question": "The actual single question text here",
            "type": "boolean"
          },
          {
            "id": "q2",
            "question": "The actual single question text here",
            "type": "boolean"
          },
          {
            "id": "q3",
            "question": "The actual single question text here",
            "type": "text"
          }
        ]
      }
    `;

    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash",
      generationConfig: {
        responseMimeType: "application/json",
        temperature: 0.3
      }
    });

    const response = await model.generateContent(prompt);
    const resultText = response.response.text();
    
    if (resultText) {
      const result = JSON.parse(resultText);
      return NextResponse.json(result);
    }

    throw new Error("No response from Gemini");

  } catch (error) {
    console.error("Error generating AI questions:", error);
    
    // Fallback response in case of API failure (e.g. Quota Exceeded)
    // We return language-specific fallback questions
    let fallbackQuestion = '¿Ha tenido síntomas similares antes?';
    
    if (language === 'en') fallbackQuestion = 'Have you had similar symptoms before?';
    if (language === 'de') fallbackQuestion = 'Hatten Sie schon einmal ähnliche Symptome?';
    if (language === 'ru') fallbackQuestion = 'У вас были подобные симптомы раньше?';

    return NextResponse.json({
      questions: [
        {
          id: 'fallback_1',
          question: fallbackQuestion,
          type: 'text'
        }
      ]
    });
  }
}
