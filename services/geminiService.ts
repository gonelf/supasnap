
import { GoogleGenAI, Type } from "@google/genai";
import { AISuggestion } from "../types";

export const getAISuggestions = async (base64Image: string): Promise<AISuggestion> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/png',
            data: base64Image.split(',')[1] || base64Image,
          },
        },
        {
          text: "Analyze this screenshot. Suggest a professional color palette (2-3 hex colors) for a background gradient that complements the image content. Also provide a short, catchy social media caption."
        }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          palette: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
            description: "List of hex color strings (e.g. '#FFFFFF')"
          },
          caption: {
            type: Type.STRING,
            description: "Catchy social media caption"
          },
          reasoning: {
            type: Type.STRING,
            description: "Brief reason for these choices"
          }
        },
        required: ["palette", "caption", "reasoning"]
      }
    }
  });

  try {
    return JSON.parse(response.text || "{}") as AISuggestion;
  } catch (e) {
    throw new Error("Failed to parse AI suggestion");
  }
};
