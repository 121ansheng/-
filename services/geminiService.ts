import { GoogleGenAI, Type } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateCreativeDetails = async (description: string): Promise<{ title: string; tags: string[] }> => {
  if (!apiKey) {
    console.warn("No API Key found, returning default values.");
    return { title: "Creative Idea", tags: ["Inspiration"] };
  }

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Based on this user description of a creative visual idea, generate a catchy short title (max 6 words) and a list of 3-5 relevant hashtags/keywords.
      
      User Description: "${description}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            tags: { 
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text);
    }
    throw new Error("Empty response from AI");
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return { title: "New Inspiration", tags: ["Creative", "Art"] };
  }
};