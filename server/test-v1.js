require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  try {
    // Note: The SDK doesn't expose listModels directly easily in some versions, 
    // but we can try to fetch it via the base client if available or just try common names.
    console.log("Checking available models...");
    // Try gemini-1.5-flash with v1
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: 'v1' });
    const result = await model.generateContent("Hi");
    const response = await result.response;
    console.log("Success with v1:", response.text());
  } catch (e) {
    console.error("Error with v1:", e.status, e.message);
  }
}

listModels();
