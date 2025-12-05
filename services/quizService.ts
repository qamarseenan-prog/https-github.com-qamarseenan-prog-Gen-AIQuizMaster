import { GoogleGenAI, Type } from "@google/genai";
import { QuizQuestion, QuizConfig } from "../types";

// Initialize the client. API_KEY is guaranteed to be available in process.env
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateQuizQuestions = async (config: QuizConfig): Promise<QuizQuestion[]> => {
  const modelId = "gemini-2.5-flash"; // Fast and efficient for structured JSON generation

  const prompt = `Generate a multiple-choice quiz about "${config.topic}" with a difficulty level of "${config.difficulty}".
  Create exactly 10 questions.
  For each question, provide:
  1. The question text.
  2. An array of 4 distinct options.
  3. The index (0-3) of the correct option.
  4. A brief explanation of why the answer is correct.
  
  Ensure the questions are engaging, accurate, and relevant to the difficulty level.`;

  try {
    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              correctAnswerIndex: { type: Type.INTEGER },
              explanation: { type: Type.STRING },
            },
            required: ["question", "options", "correctAnswerIndex", "explanation"],
          },
        },
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const questions = JSON.parse(text) as QuizQuestion[];
    
    // Basic validation
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error("Invalid format received from API");
    }

    return questions;
  } catch (error) {
    console.error("Quiz Generation Error:", error);
    throw error;
  }
};