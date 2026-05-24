# Islamic AI Agent

A specialized AI assistant designed to provide verified and scholarly information about Islam using Gemini AI.

## Features
- **Authentic Sources Only:** Encouraged by system prompts to use Quran, Sahih Hadith, and scholarly consensus.
- **Citations:** Built-in requirement to provide references.
- **Safety First:** Instructed to refer complex legal questions (Fatwas) to local scholars.
- **Pragmatic UI:** Simple, clean interface for easy integration into any website.

## Setup

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure API Key:**
   Create a `.env` file in the root directory and add your Google AI Key:
   ```env
   GOOGLE_AI_KEY=your_gemini_api_key_here
   ```

3. **Run the Server:**
   ```bash
   node server.js
   ```

4. **Access the Agent:**
   Open `http://localhost:3000` in your browser.

## Deployment Note
To add this to your website, you can:
1. Host this Node.js app on a platform like Vercel, Render, or Heroku.
2. Embed the frontend in an `<iframe>` or integrate the API into your existing backend.

## Disclaimer
This AI is a tool for information and does not replace the guidance of qualified Islamic scholars.
