<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/a6b94e1a-f4a5-43e9-8ad5-8efaa56e8a09

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`

## Deploy to hosting

This is a Node.js application. Use Node.js 20 or newer.

Build command:

```bash
npm install
npm run build
```

Start command:

```bash
npm start
```

The server listens on the `PORT` environment variable (or port `3000` locally).
Configure `GEMINI_API_KEY` in the hosting provider's environment variables. Do
not commit a `.env` file or secret keys.
