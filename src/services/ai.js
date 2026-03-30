import { GoogleGenAI } from "@google/genai";

export async function enhanceText(text) {
  if (!text) return text;
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-preview",
      contents: `Rewrite the following resume bullet points to be more professional, impactful, and action-oriented. Keep the same meaning but improve the phrasing. Return ONLY the rewritten bullet points, separated by newlines, starting with a bullet point character (•). Do not include any introductory or concluding text.\n\nOriginal text:\n${text}`,
    });
    return response.text;
  } catch (error) {
    console.error("AI Enhancement failed:", error);
    throw error;
  }
}
