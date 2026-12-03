# Egemen Gayret — CV Website + Chatbot

A responsive personal CV portfolio, built for a DevOps/Render deployment assignment. The website showcases projects, education, skills, experience, chess achievements, and an interactive chatbot that answers questions using Egemen's actual CV.

**Stack:** React 18, TypeScript, Vite (frontend), Node.js 22 + Express (backend), Render (hosting). Optional OpenAI Responses API for generative answers. The chatbot works **without** an API key via a local rule-based CV knowledge base.

## Website features

- Responsive portfolio (mobile, tablet and desktop)
- Contact links and downloadable `Egemen_Gayret_CV.pdf`
- Education, experience, Carom App and earlier innovation projects
- Real chatbot UI with example questions, message history and server requests
- JSON REST endpoints: `POST /api/chat`, `GET /api/health`
- Graceful fallback when no external AI key exists
- Single-service deploy with a Render blueprint (`render.yaml`)
- Optional multi-stage Dockerfile
- Small automated test suite for bot knowledge matching

## Deploy to Render (recommended for the assignment)

1. Create a new **GitHub repository** named `egemen-cv-chatbot`.
2. Unzip this project. Open its root folder (the folder with `package.json` and `render.yaml`) in Terminal.
3. Push the files to GitHub:

   ```bash
   git init
   git add .
   git commit -m "Build CV portfolio and chatbot"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/egemen-cv-chatbot.git
   git push -u origin main
   ```

4. Visit https://dashboard.render.com and choose **New → Web Service**.
5. Connect the GitHub repository.
6. Choose:

   | Setting | Value |
   |---|---|
   | Language / Runtime | Node |
   | Branch | main |
   | Build command | `npm install --no-audit --no-fund && npm run build` |
   | Start command | `npm start` |
   | Health check | `/api/health` |
   | Instance type | Free (when offered) |

7. Press **Deploy Web Service**. Render will generate an `https://YOUR-SERVICE.onrender.com` URL. Open it and test the chatbot with the example questions.
8. Paste your **live Render URL** into the university submission. A screenshot of the page and chat is useful evidence.

Alternatively, from Render choose **New → Blueprint**, connect the same repository, and Render can read `render.yaml` automatically.

> **Free-tier note:** Render Free web services spin down after 15 minutes without inbound requests. The first visit after inactivity can take longer while the service starts. This is normal; it does not mean your deployment failed.

### How the deploy works

```text
GitHub repository
      │ git push
      ▼
Render Web Service ─── npm install → TypeScript check → Vite build
      │
      ▼
Node / Express server (PORT provided by Render)
      ├── serves dist/index.html and React assets
      ├── serves /Egemen_Gayret_CV.pdf
      ├── GET  /api/health
      └── POST /api/chat
             ├── OPENAI_API_KEY set? → OpenAI API
             └── no key / API error? → local CV answers
```

## Running locally

**Requirements:** Node.js 20+ and npm.

```bash
npm install
npm run build
npm start
```

Then visit **http://localhost:10000**.

**Why these commands?**

- `npm install` downloads React, Vite, Express and other dependencies.
- `npm run build` type-checks TypeScript and compiles the React app to static files in `dist/`.
- `npm start` starts the backend, which serves the website and the chatbot API together.

For development with live reload, start `npm run dev:server` in one terminal and `npm run dev` in another; open http://localhost:5173. Vite forwards `/api/*` calls to the Express server using `vite.config.ts`.

### Test chatbot logic

```bash
npm test
```

Automated tests run with Node's built-in test runner. `server/chat.test.mjs` verifies that CV questions about Carom App, BUEPT and chess get appropriate answers and unknown questions are handled politely.

You can also test the deployed API:

```bash
curl -X POST https://YOUR-SERVICE.onrender.com/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"What is Carom App?"}'
```

Expected: a JSON object containing `answer`, `topic`, and `mode` (`knowledge-base` or `ai`).

## Optional real AI chatbot

Without keys, the chatbot is a **rule-based knowledge assistant**, not a generative AI model. It still works and replies to common CV questions.

To enable generative answers, create an OpenAI API key and set these in **Render Dashboard → your service → Environment**:

```text
OPENAI_API_KEY=your_secret_key
OPENAI_MODEL=gpt-4.1-mini
```

You can select another supported model. The backend reads the secret at runtime and calls the OpenAI Responses API. **Never put keys in React source, `public/`, or a Git commit.** API usage may incur charges depending on your API account. If the API fails or no key exists, the assistant falls back to local CV answers. Keep the public AI mode monitored; this simple coursework demo does not include production-grade abuse protection or cost caps.

## File map

```text
src/App.tsx             main React CV website, including chatbot interface
src/styles.css          responsive UI design
src/main.tsx            React entry point
server/index.mjs        Express server, static hosting and API endpoints
server/chat.mjs         chatbot selection and optional AI request
server/knowledge.mjs    CV facts, search terms and response text
server/chat.test.mjs    automated backend tests
public/Egemen_Gayret_CV.pdf  downloadable résumé
vite.config.ts          build tool, dev API proxy
render.yaml             Render deployment configuration
Dockerfile              optional container build
.env.example            optional environment variable example
```

## Customize safely

- Edit `server/knowledge.mjs` to change factual bot replies or add new FAQ topics.
- Edit visible content in `src/App.tsx` to update the CV website; change color and layout in `src/styles.css`.
- Replace `public/Egemen_Gayret_CV.pdf` with a newer PDF if needed.
- Personal email and phone are included intentionally because they appear on the public CV. Remove them if you don't want them public.
- Don't claim Carom App is released; it is an ongoing project.

## Suggested class demo

1. Open the live Render URL and scroll through the CV.
2. Show the Carom App project and video-to-coordinates pipeline.
3. Ask the chatbot “What is Carom App?” and “What languages does Egemen speak?”
4. Show `GET /api/health` and the Render deployment logs.
5. Explain how the frontend sends a `POST /api/chat` request to the backend.
6. Mention the chatbot's rule-based fallback and that a paid AI API is optional, not silently included.

## Troubleshooting

| Problem | Fix |
|---|---|
| Render cannot find `package.json` | Set the repository root correctly; `package.json` should be at its top level. |
| Build error about `npm ci` | Use the build command `npm install --no-audit --no-fund && npm run build` shown above. |
| Port detection fails | The server already reads `process.env.PORT`; keep the default `npm start`. |
| Website appears but chatbot fails | Check Render logs and visit `/api/health`; `/api/chat` needs the same server to be running. |
| First page load takes longer | Free Web Services can sleep after 15 minutes of inactivity. |
| Chatbot does not generate new prose | Normal in no-key mode: the local FAQ bot is rule-based. |
