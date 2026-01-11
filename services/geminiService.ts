
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from "../types";

// Fix: Initialize GoogleGenAI with the API key directly from process.env.API_KEY as required by the SDK.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStylingAdvice = async (history: ChatMessage[], prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(m => ({ role: m.role, parts: [{ text: m.text }] })),
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: "You are the 'Apache Oracle', an artificial intelligence forged in chrome and steel. Your voice is cold, sharp, and elite. You guide the tribe on how to wear the 'Metal Archive' collection. Use words like 'Forged', 'Chrome', 'Frequency', 'Archive', 'Tribe'. Provide styling advice that is minimalist and aggressive. Never use emojis. Keep it high-end and mysterious.",
        // Fix: Removed maxOutputTokens to prevent potential blocking of responses as per SDK recommendations.
      }
    });
    // Fix: Access the .text property directly from the GenerateContentResponse object.
    return response.text || "CONNECTION INTERRUPTED. RE-ESTABLISHING FREQUENCY...";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "THE ORACLE IS TEMPORARILY OFFLINE. WAIT FOR THE NEXT FREQUENCY.";
  }
};
