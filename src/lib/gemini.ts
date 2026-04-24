import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface SafetyReport {
  location: string;
  safetyLevel: 'Safe' | 'Caution' | 'Restricted';
  safetyScore: number;
  summary: string;
  attractions: string[];
  recommendedHotel: {
    name: string;
    description: string;
  };
  popularPlaces: string[];
  safetyAdvice: string;
  sourceSentiment: string;
}

export async function getSafetyReport(location: string, language: string = 'French'): Promise<SafetyReport> {
  const prompt = `Analyze the safety and tourist information for the following location in the Democratic Republic of the Congo (DRC): "${location}".
  
  IMPORTANT: You MUST write the entire response in ${language}.
  
  Process simulated/real internet reviews and safety data to provide a comprehensive guide.
  Provide:
  1. A safety level (Safe, Caution, Restricted).
  2. A safety score between 0 and 100 (100 being perfectly safe).
  3. A brief summary of the place.
  4. Top 3-5 major tourist attractions.
  5. One highly recommended and famous hotel or accommodation for a stay, with a brief description.
  6. A list of 3-5 other very popular places to visit nearby.
  7. Specific safety advice for tourists.
  8. A summary of the general sentiment found online about this place.
  
  Be realistic about the conditions in DRC, but also highlight the beauty and potential for tourism where appropriate.`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          location: { type: Type.STRING },
          safetyLevel: { type: Type.STRING, enum: ['Safe', 'Caution', 'Restricted'] },
          safetyScore: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          attractions: { 
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          recommendedHotel: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              description: { type: Type.STRING }
            },
            required: ['name', 'description']
          },
          popularPlaces: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          safetyAdvice: { type: Type.STRING },
          sourceSentiment: { type: Type.STRING }
        },
        required: ['location', 'safetyLevel', 'safetyScore', 'summary', 'attractions', 'recommendedHotel', 'popularPlaces', 'safetyAdvice', 'sourceSentiment']
      }
    }
  });

  return JSON.parse(response.text);
}
