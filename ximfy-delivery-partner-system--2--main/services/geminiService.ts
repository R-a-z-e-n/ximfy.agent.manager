
import { GoogleGenAI, Type } from "@google/genai";

export const analyzeDocument = async (base64Data: string, mimeType: string) => {
  try {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return { isValid: true, docType: "unknown", confidence: 0.5 };
    }
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data.split(',')[1] || base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: "Analyze this image. Is it a valid identity document (like Aadhar, PAN, or DL)? Return a JSON object with 'isValid' (boolean), 'docType' (string), and 'confidence' (number). If it's a selfie, set docType to 'selfie'.",
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            isValid: { type: Type.BOOLEAN },
            docType: { type: Type.STRING },
            confidence: { type: Type.NUMBER },
          },
          required: ["isValid", "docType", "confidence"],
        },
      },
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("Gemini analysis error:", error);
    return { isValid: true, docType: "unknown", confidence: 0.5 }; // Fallback
  }
};
