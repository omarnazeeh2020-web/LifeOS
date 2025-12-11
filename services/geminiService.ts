
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export interface GeneratedScriptData {
  title: string;
  script: string;
  caption: string;
  hashtags: string[];
}

export const generateScript = async (topic: string, platform: string, tone: string, audience: string): Promise<GeneratedScriptData | null> => {
  try {
    const prompt = `
      Act as a professional content creator and scriptwriter.
      Create detailed content for a ${platform} video.
      Topic: ${topic}
      Tone: ${tone}
      Target Audience: ${audience}
      
      Please provide the output in the following JSON format:
      {
        "title": "A catchy, viral-worthy title for the video",
        "hashtags": ["#tag1", "#tag2", "#tag3", "#tag4", "#tag5"],
        "caption": "An engaging social media caption that includes the hook and a call to action.",
        "script": "The full video script structured with: 1. Hook (0-5s), 2. Intro, 3. Main Value/Body, 4. Call to Action (CTA)."
      }
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json'
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as GeneratedScriptData;
    }
    return null;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return null;
  }
};
