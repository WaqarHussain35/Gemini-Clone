import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({apiKey:"AIzaSyBDFlnm8eIDCLc8NCfhhvFlHc78k1a1I88"});

async function main(uPrompt) {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: uPrompt,
  });
  console.log(response.text);
  return response.text;
}

export default main;