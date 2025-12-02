import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const polishPetDescription = async (rawInput: string): Promise<string> => {
  if (!apiKey) {
    return "API Key not configured. Please check your environment variables.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are a helpful assistant for a custom figurine artist. The user wants to describe their cat's unique markings for a custom paint job. 
      
      User's rough description: "${rawInput}"

      Please rewrite this into a clear, professional, yet cute and affectionate specification list for the artist in Russian language. 
      Focus on details like fur color, eye color, specific spots, tail shape, and expression. 
      Format it as a bulleted list.
      Keep the tone friendly.`,
    });

    return response.text || "Не удалось сгенерировать описание. Попробуйте еще раз.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Произошла ошибка при связи с AI помощником. Пожалуйста, попробуйте позже.";
  }
};