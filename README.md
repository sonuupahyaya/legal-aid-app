LEGAL AID APP - React + Tailwind + Bootstrap + Ionic (Scaffold)
open this in your brouser-:https://legal-aid-app-three.vercel.app/
How to run locally (after download):

1. Install Node.js (v18+) and npm.
2. In the project folder run:
   npm install
   npm run dev

Notes:
- This scaffold uses Vite. It includes Bootstrap CSS and Ionic components (IonButton).
- Tailwind is configured but you must run the dev server to see classes applied.
- The app uses mock flows for auth, payments, AI. Replace placeholders with real services:
  * Auth: Firebase or OAuth
  * Payments: Razorpay / Stripe (server-side)
  * AI: Add a server endpoint that calls OpenAI/ChatGPT API
- For quick demo you can also add a Tailwind CDN in index.html, but proper setup is included.

Files of interest:
- src/App.jsx  <-- main single-file app (UI + mock logic)
- src/main.jsx
- src/index.css
- package.json
- tailwind.config.cjs
- postcss.config.cjs

