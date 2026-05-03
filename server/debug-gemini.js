require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function checkModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  try {
    // There isn't a direct listModels in the SDK for some versions, 
    // but let's try a simple generation to see if it's the key or the model name.
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    const result = await model.generateContent("Hi");
    const response = await result.response;
    console.log("Gemini Pro Success:", response.text());
  } catch (e) {
    console.error("Gemini Pro Error:", e.status, e.statusText, e.message);
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hi");
    const response = await result.response;
    console.log("Gemini 1.5 Flash Success:", response.text());
  } catch (e) {
    console.error("Gemini 1.5 Flash Error:", e.status, e.statusText, e.message);
  }
}

checkModels();
