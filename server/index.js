require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const path = require('path');

const app = express();
app.use(cors());
app.use(express.json());

// Serve static files from the React app
app.use(express.static(path.join(__dirname, '../client/dist')));

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'YOUR_API_KEY_HERE');

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history } = req.body;
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const chat = model.startChat({
      history: history || [],
      generationConfig: {
        maxOutputTokens: 1000,
      },
    });

    console.log('Sending to Gemini:', { message, historyLength: history?.length });
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();
    console.log('Gemini Response:', text.substring(0, 50) + '...');

    res.json({ response: text });
  } catch (error) {
    console.error('Gemini API Error Detail:', {
      message: error.message,
      stack: error.stack,
      status: error.status,
      statusText: error.statusText,
      errorDetails: error.errorDetails
    });
    res.status(500).json({ error: 'Failed to get response from AI', details: error.message });
  }
});

// The "catchall" handler: for any request that doesn't
// match one above, send back React's index.html file.
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

const PORT = process.env.PORT || 8080; // Cloud Run expects 8080 by default
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
