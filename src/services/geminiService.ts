import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getFeedback(question: string, paraphrase: string, thesis: string) {
  const prompt = `
    As an IELTS expert, evaluate the following IELTS Writing Task 2 Introduction.
    
    Question: ${question}
    
    User's Introduction:
    - Paraphrase: ${paraphrase}
    - Thesis Statement: ${thesis}
    
    Instructions:
    1. Check if the paraphrase accurately reflects the question without copying too many words.
    2. Check if the thesis statement clearly states an opinion (Agree/Disagree).
    3. Provide constructive feedback in Vietnamese.
    4. Suggest an improved version of the introduction.
    5. Rate the introduction on a scale of 1-10.
    
    Format the response in Markdown.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash-exp", // Using a stable flash model
      contents: [{ parts: [{ text: prompt }] }],
    });
    return response.text || "Could not generate feedback.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Error getting feedback from AI.";
  }
}
