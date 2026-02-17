
import { GoogleGenAI, Type } from "@google/genai";

/**
 * Initialize GoogleGenAI with process.env.API_KEY as per guidelines.
 * The API key is assumed to be valid and available in the execution context.
 */
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const menuRecommendationSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      dish: { type: Type.STRING, description: "Nom du plat suggéré" },
      description: { type: Type.STRING, description: "Description appétissante" },
      pairing: { type: Type.STRING, description: "Boisson d'accompagnement suggérée" },
      reasoning: { type: Type.STRING, description: "Pourquoi ce choix selon l'envie du client" }
    },
    required: ["dish", "description", "pairing", "reasoning"]
  }
};

export const getMenuRecommendations = async (userDesire: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Tu es le Maître d'Hôtel du "Restaurant et Bar 2202" à Lomé. Un client te dit : "${userDesire}". Suggère 3 plats ou cocktails de notre carte.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: menuRecommendationSchema
    }
  });
  // Accessing the .text property directly as per @google/genai guidelines (it is a getter, not a function).
  return JSON.parse(response.text || "[]");
};

export const searchRestaurantInfo = async (query: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Recherche des informations sur : ${query}. Si cela concerne le Togo ou Lomé, sois précis sur les ingrédients locaux.`,
    config: {
      tools: [{ googleSearch: {} }]
    }
  });

  // Extract grounding information as required for Google Search grounding.
  const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
  const sources = groundingChunks.map((chunk: any) => ({
    title: chunk.web?.title || 'Source culinaire',
    uri: chunk.web?.uri || '#'
  }));

  return {
    content: response.text,
    sources
  };
};
