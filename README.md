# VotePath 🗳️✨

VotePath is a smart, interactive election guidance system designed to help voters navigate the electoral process seamlessly. It features a premium, responsive UI, an integrated AI assistant powered by Google Gemini, and real-time polling booth location tracking using Google Maps.

## 🌟 Key Features

- **Interactive Election Guide:** A step-by-step walkthrough of the voting process.
- **Smart AI Assistant:** Integrated with Google Gemini to answer any voter queries instantly.
- **Real-Time Polling Booths:** Uses Google Maps and Places API to locate nearby polling stations dynamically.
- **Premium UI/UX:** Built with modern glassmorphism design, fluid Framer Motion animations, and responsive layouts.
- **Multi-Language Support:** Easily switchable languages using `i18next`.
- **Cloud-Ready:** Containerized and configured for seamless deployment to Google Cloud Run.

## 🛠️ Technology Stack

- **Frontend:** React, Vite, Framer Motion, Lucide React, i18next
- **Backend:** Node.js, Express.js
- **APIs:** Google Gemini API, Google Maps JavaScript API, Google Places API
- **Deployment:** Docker, Google Cloud Run

## 🚀 Getting Started Locally

### Prerequisites
- Node.js (v18 or higher recommended)
- A Google Cloud Project with the following APIs enabled:
  - Generative Language API (Gemini)
  - Maps JavaScript API
  - Places API

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/lathika0210/VotePath.git
   cd VotePath
   ```

2. **Install Client Dependencies:**
   ```bash
   cd client
   npm install
   ```

3. **Install Server Dependencies:**
   ```bash
   cd ../server
   npm install
   ```

### Configuration

Create a `.env` file in the `server` directory and add your API keys:

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=5000
```

*Note: The Google Maps API key is currently configured in `client/src/pages/PollingBooths.jsx`. Ensure your key has `http://localhost:3000/*` added to its website restrictions in the Google Cloud Console for local development.*

### Running the Application

1. **Start the backend server:**
   ```bash
   cd server
   npm run dev
   ```

2. **Start the frontend client:**
   In a new terminal window:
   ```bash
   cd client
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:3000`.

## ☁️ Deployment to Google Cloud Run

This application is configured as a monorepo that serves the built frontend through the Express backend, making deployment to Cloud Run simple.

1. **Build the frontend:**
   ```bash
   cd client
   npm run build
   ```

2. **Deploy using Google Cloud CLI:**
   ```bash
   gcloud run deploy votepath --source . --region us-central1 --allow-unauthenticated --set-env-vars GEMINI_API_KEY=your_gemini_key
   ```
   
*Important: After deployment, remember to add your new `*.run.app` URL to your Google Maps API Key website restrictions.*