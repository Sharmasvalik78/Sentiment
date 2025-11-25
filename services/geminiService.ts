import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    primaryEmotion: {
      type: Type.STRING,
      description: "The single most dominant emotion detected in the text.",
    },
    sentimentScore: {
      type: Type.NUMBER,
      description: "A score from -100 (extremely negative) to 100 (extremely positive).",
    },
    intensity: {
      type: Type.NUMBER,
      description: "The overall intensity of the emotions expressed from 0 (flat) to 100 (extreme).",
    },
    emotions: {
      type: Type.OBJECT,
      description: "A breakdown of specific emotion scores from 0 to 100.",
      properties: {
        joy: { type: Type.NUMBER },
        sadness: { type: Type.NUMBER },
        anger: { type: Type.NUMBER },
        fear: { type: Type.NUMBER },
        surprise: { type: Type.NUMBER },
        disgust: { type: Type.NUMBER },
        neutral: { type: Type.NUMBER },
      },
      required: ["joy", "sadness", "anger", "fear", "surprise", "disgust", "neutral"],
    },
    summary: {
      type: Type.STRING,
      description: "A one-sentence summary of the emotional tone.",
    },
    keyPhrases: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Up to 3 short phrases from the text that most strongly convey the emotion.",
    },
  },
  required: ["primaryEmotion", "sentimentScore", "intensity", "emotions", "summary", "keyPhrases"],
};

export const analyzeEmotion = async (text: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Analyze the emotional content of the following text:\n\n"${text}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        systemInstruction: "You are HeartBeat AI, an advanced psychological sentiment analysis engine. Your goal is to deeply understand the nuances of human emotion in text. Be precise with scoring.",
      },
    });

    const jsonText = response.text;
    if (!jsonText) {
      throw new Error("No response received from Gemini.");
    }

    const data = JSON.parse(jsonText) as AnalysisResult;
    return data;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};
