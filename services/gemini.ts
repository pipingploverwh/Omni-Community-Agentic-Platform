
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || "";

export const sendMessageToGemini = async (
  message: string, 
  systemInstruction: string,
  history: { role: 'user' | 'model', parts: { text: string }[] }[] = []
) => {
  if (!apiKey) {
    return "API Key is missing. Please ensure process.env.API_KEY is configured.";
  }

  const ai = new GoogleGenAI({ apiKey });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: "user", parts: [{ text: message }] }
      ],
      config: {
        systemInstruction,
        temperature: 0.7,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 1024,
      }
    });

    return response.text || "I'm sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error communicating with the AI Agent. Please try again.";
  }
};
