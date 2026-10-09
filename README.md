<div align="center">

<img src="assets/sisirey-logo.svg" alt="Sisirey logo" width="112" height="112" />

# SISIREY.VOX · VOX AI

### A portfolio that can talk back.

**A floating AI assistant for the Sisirey creative-tech portfolio — powered by OpenAI and deployed as a Vercel serverless function.**

<br />

![Portfolio](https://img.shields.io/badge/Portfolio-Sisirey.VOX-111111?style=for-the-badge&logo=vercel&logoColor=white)
![AI](https://img.shields.io/badge/AI-OpenAI-10A37F?style=for-the-badge&logo=openai&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-Project%20Use-FFB84D?style=for-the-badge)

**WEB · AI · APIs · AUTOMATION · CREATIVE**

</div>

---

## ✦ What this adds

VOX AI gives visitors a quick way to explore the portfolio, ask general questions, understand available services, and shape a project enquiry—without leaving the page.

| Capability | Included |
|:--|:--:|
| Floating, responsive chat widget | ✓ |
| Portfolio-aware assistant instructions | ✓ |
| Suggested starter prompts | ✓ |
| Loading, error and empty states | ✓ |
| Keyboard support (`Enter` to send, `Shift+Enter` for a new line) | ✓ |
| Server-side OpenAI API calls | ✓ |
| API key kept out of browser code | ✓ |
| Email and Instagram contact hand-off | ✓ |
| Automatic lead storage or owner notifications | **Not included** |

> [!IMPORTANT]
> This is an integration package for the existing portfolio—not a replacement for your whole website. Keep the original `images/` folder and any other assets already used by `index.html`.

## 🖥️ How it works

```mermaid
flowchart LR
    A[Visitor opens portfolio] --> B[VOX AI chat widget]
    B -->|POST /api/chat| C[Vercel Function]
    C --> D[Validate request]
    D --> E[OpenAI Responses API]
    E --> C
    C -->|JSON reply| B
    B --> F[Visitor gets an answer or contact links]
```

The browser sends chat messages to your own `/api/chat` endpoint. The Vercel function reads the secret API key from server-side environment variables and requests a response from OpenAI. The key is never placed in the public HTML.

## 📦 Project layout

```text
sisirey-vox-ai/
├── index.html          # Portfolio + floating VOX AI widget
├── api/
│   └── chat.js         # Server-side chat endpoint
├── assets/
│   └── sisirey-logo.svg # README brand mark
├── images/             # Keep your existing portfolio assets here
├── package.json        # OpenAI SDK dependency
├── .env.example        # Example environment configuration
├── .gitignore          # Prevent local secrets from being committed
└── README.md           # This guide
```

## 🚀 Deploy to your existing Vercel project

### 1 · Back up the repository

Commit your current working version or download a copy before replacing files.

### 2 · Copy the integration files

- Replace the repository's `index.html` with the supplied updated `index.html`.
- Add `api/chat.js` at the repository root, inside an `api/` directory.
- Keep your existing `images/` folder and any other assets referenced by the site.
- Merge the `openai` dependency into your existing `package.json`. **Do not overwrite existing scripts or unrelated dependencies.** If there is no `package.json`, use the one included here.

### 3 · Add environment variables in Vercel

Open **Vercel Dashboard → Your Project → Settings → Environment Variables** and add:

| Variable | Value | Required? |
|:--|:--|:--:|
| `OPENAI_API_KEY` | Your private OpenAI API key | **Yes** |
| `OPENAI_MODEL` | `gpt-4.1-mini` | Optional; this is the default |

Select the environments where you want the chatbot enabled. Save the variables, then redeploy the project so the new deployment receives them.

> [!CAUTION]
> Never put the real API key in `index.html`, GitHub commits, screenshots, client-side environment variables, or a public repository. If a key is accidentally exposed, revoke it and create a new one.

### 4 · Deploy and test

Push the changes to the GitHub branch connected to Vercel, or deploy through your usual Vercel workflow. Once deployment finishes:

1. Open the live portfolio and launch the chat bubble.
2. Try a portfolio question and a general question.
3. Confirm that a normal reply appears and that the contact links work.
4. Check the Vercel function logs if the widget shows an error.

The endpoint is `https://YOUR-DOMAIN/api/chat`. A `GET` request should return `405`; a valid `POST` request should return JSON with a `reply` field.

## 🧪 Local development

**Requirements:** Node.js 20+, an OpenAI API key, and the Vercel CLI.

```bash
npm install
npm install --global vercel
vercel dev
```

Set `OPENAI_API_KEY` in your local environment before testing. You can use `.env.local` for local development if it is excluded by `.gitignore`. Never commit real secrets.

## 🔐 Security & production checklist

- [x] API key is read on the server, not in the browser.
- [x] Request method and incoming message payload are validated.
- [x] Message length and conversation history are bounded.
- [x] Request origin is checked when provided.
- [x] Responses API request uses `store: false`.
- [ ] Add a **shared** rate limiter before a public launch. The included in-memory limiter is best-effort and applies per warm function instance; it is not a global limit.
- [ ] Set provider usage/spending limits and monitor API usage.
- [ ] Test the deployed endpoint with your own key and Vercel project.

Do not encourage visitors to send passwords, payment details, private keys, or other sensitive information to the assistant.

## 💬 What the assistant can—and cannot—do

**It can:** explain the portfolio and listed services, answer general questions, help visitors outline a project brief, and direct potential clients to the public contact channels.

**It cannot automatically:** save leads to a database, email the owner, send Telegram notifications, or promise project availability. Those features require a separate integration and are intentionally not implied by this package.

## 🛠️ Configuration

| Setting | Purpose |
|:--|:--|
| `OPENAI_API_KEY` | Authenticates server-side requests to OpenAI |
| `OPENAI_MODEL` | Selects the model; defaults to `gpt-4.1-mini` |
| `api/chat.js` | Request validation, assistant instructions and API call |
| Widget styles in `index.html` | Chat appearance and responsive layout |

The OpenAI API is usage-billed separately from a ChatGPT subscription. Check current model availability and API pricing before launching publicly.

## 🧩 Troubleshooting

<details>
<summary><strong>Chat widget opens but does not reply</strong></summary>

Check that `api/chat.js` is at the repository root under `api/`, `OPENAI_API_KEY` is configured in the correct Vercel project/environment, and you redeployed after adding the variable. Then inspect Vercel Function Logs.
</details>

<details>
<summary><strong>Deployment fails after adding package.json</strong></summary>

Merge the `openai` dependency into your existing package manifest rather than replacing existing dependencies, scripts, or framework settings.
</details>

<details>
<summary><strong>It works locally but not on the live site</strong></summary>

Confirm the production environment has the same required variables, the latest deployment is active, and the frontend is calling the same-origin `/api/chat` path.
</details>

<details>
<summary><strong>API errors or unexpected usage costs</strong></summary>

Review the Vercel function logs and OpenAI API usage dashboard. Check your account's API access, model availability, and spending limits.
</details>

---

<div align="center">

**SISIREY.VOX**  
*WE BUILD. WE DESIGN. WE AUTOMATE.*

[Portfolio](https://sisireyvox.vercel.app/) · [Instagram](https://www.instagram.com/sisirey.vox/) · [Email](mailto:sisirey12@gmail.com)

</div>
