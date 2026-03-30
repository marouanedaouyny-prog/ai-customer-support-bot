# AI Customer Support Bot

A customizable chatbot that provides automated 24/7 customer support using the Gemini API.

## Features
- **Context-Aware Responses:** Answers based on provided support documentation.
- **Chat History:** Remembers previous messages in the conversation.
- **Modern UI:** Responsive and clean chat widget built with React and Tailwind CSS.

## Setup

### Backend
1. Go to `backend/`
2. Run `npm install`
3. Create a `.env` file based on `.env.example` and add your `GEMINI_API_KEY`.
4. Run `npm start`

### Frontend Widget
1. Go to `widget-app/`
2. Run `npm install`
3. Run `npm run dev`

## Tech Stack
- **Backend:** Node.js, Express, Google Generative AI (Gemini 2.0 Flash)
- **Frontend:** React, Vite, Tailwind CSS, Lucide React
