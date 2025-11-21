
import { GoogleGenerativeAI } from '@google/generative-ai';

// This should be in an environment variable
const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

async function urlToGenerativePart(url: string, mimeType: string) {
    const response = await fetch(url);
    const blob = await response.blob();
    const arrayBuffer = await blob.arrayBuffer();
    return {
      inlineData: {
        data: Buffer.from(arrayBuffer).toString("base64"),
        mimeType
      },
    };
  }

export async function analyzeImage(imageUrl: string) {
  // For text-and-image input, use the gemini-pro-vision model
  const model = genAI.getGenerativeModel({ model: "gemini-pro-vision" });

  const prompt = "Analyze this worksheet image and provide a step-by-step guide on how to solve the problems.";

  const imagePart = await urlToGenerativePart(imageUrl, "image/png");

  const result = await model.generateContent([prompt, imagePart]);
  const response = await result.response;
  const text = response.text();
  return text;
}
