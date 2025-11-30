# Deployment Guide

This guide explains how to deploy the frontend and the secure backend proxy for your KielTech AI application.

## Folder Structure

Your project should be organized as follows:

```
.
├── my-ai-backend/        # Backend Node.js application
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── components/           # React components
├── services/             # Frontend services (auth, gemini)
├── ... (other frontend files and folders)
├── DEPLOYMENT.md         # This file
└── index.html
```

---

## 1. Backend Deployment (on Render.com or Railway)

The backend is a Node.js server that acts as a secure proxy to the Gemini API. We'll use Render.com for this example, but the steps are very similar for other services like [Railway](https://railway.app/).

### Steps:

1.  **Push to GitHub:**
    *   Create a new repository on GitHub.
    *   Push your entire project, including the `my-ai-backend` directory, to the repository.

2.  **Create a New Web Service on Render:**
    *   Go to your [Render Dashboard](https://dashboard.render.com/) and click **"New +"** -> **"Web Service"**.
    *   Connect your GitHub account and select your repository.

3.  **Configure the Service:**
    *   **Name:** Give your service a name (e.g., `kieltech-ai-backend`). Render will provide a URL like `https://kieltech-ai-backend.onrender.com`.
    *   **Root Directory:** Set this to `my-ai-backend`. This tells Render to run commands from within this sub-folder.
    *   **Environment:** Select `Node`.
    *   **Build Command:** `npm install`
    *   **Start Command:** `npm start`

4.  **Add Environment Variables:**
    *   Go to the **"Environment"** tab for your new service.
    *   Click **"Add Environment Variable"**.
    *   Add your `GEMINI_API_KEY`:
        *   **Key:** `GEMINI_API_KEY`
        *   **Value:** Paste your actual Gemini API key here. This value is kept secret.
    *   (Optional) You can also add a `PORT` variable, but Render provides one by default.

5.  **Deploy:**
    *   Click **"Create Web Service"**. Render will automatically build and deploy your backend.
    *   Once deployed, copy your service's URL (e.g., `https://kieltech-ai-backend.onrender.com`). You will need this for the frontend.

---

## 2. Frontend Configuration

The frontend needs to know the URL of your deployed backend.

### Steps:

1.  **Update the Backend URL:**
    *   Open the file `services/geminiService.ts`.
    *   Find the line: `const BACKEND_URL = 'https://YOUR_BACKEND_URL';`
    *   Replace `https://YOUR_BACKEND_URL` with the URL of your deployed Render service.

    ```typescript
    // Example:
    const BACKEND_URL = 'https://kieltech-ai-backend.onrender.com';
    ```

2.  **Deploy the Frontend:**
    *   Your frontend is a static site. You can deploy it to any static hosting provider like GitHub Pages, Vercel, or Netlify.
    *   Simply commit and push the updated `services/geminiService.ts` to your GitHub repository. If you are using a service like Vercel or Netlify connected to your repository, it will trigger a new deployment automatically.

Your application is now fully deployed! The frontend will securely communicate with your backend, and your Gemini API key will remain safe on the server.
