<div align="center">

<img src="assets/sisirey-logo.svg" alt="Sisirey logo" width="112" height="112" />

# SISIREY.VOX · VOX NEXUS AI

### A portfolio that can talk back.

**VOX NEXUS AI — developed and engineered by Sisirey Vox.**

A floating AI assistant for the Sisirey creative-tech portfolio — powered by Groq and deployed as a Vercel serverless function.

<br />

![Portfolio](https://img.shields.io/badge/Portfolio-Sisirey.VOX-111111?style=for-the-badge&logo=vercel&logoColor=white)
![AI](https://img.shields.io/badge/AI-Groq-F55036?style=for-the-badge&logo=groq&logoColor=white)
![Deploy](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)
![License](https://img.shields.io/badge/License-Project%20Use-FFB84D?style=for-the-badge)

**WEB · AI · APIs · AUTOMATION · CREATIVE**

</div>

---

## ✦ What this adds

VOX NEXUS AI gives visitors a quick way to explore the portfolio, ask general questions, understand available services, and shape a project enquiry—without leaving the page.

| Capability | Included |
|:--|:--:|
| Floating, responsive chat widget | ✓ |
| Resizable chat interface | ✓ |
| Portfolio-aware assistant instructions | ✓ |
| Suggested starter prompts | ✓ |
| Loading, error and empty states | ✓ |
| Keyboard support (`Enter` to send, `Shift+Enter` for a new line) | ✓ |
| Server-side Groq API calls | ✓ |
| API key kept out of browser code | ✓ |
| WhatsApp, Instagram, Telegram and email contact links | ✓ |
| Automatic lead storage or owner notifications | **Not included** |

> [!IMPORTANT]
> This is an integration for the existing Sisirey.VOX portfolio—not a replacement for the entire website. Keep your existing `images/` folder, logo, styles, scripts, and other assets referenced by `index.html`.

## 🖥️ How it works

```mermaid
flowchart LR
    A[Visitor opens portfolio] --> B[VOX NEXUS AI widget]
    B -->|POST /api/chat| C[Vercel serverless function]
    C --> D[Validate request]
    D --> E[Groq API]
    E --> C
    C -->|JSON reply| B
    B --> F[Visitor receives answer]
    F --> G[Contact Sisirey Vox]
```

The browser sends chat messages to your own `/api/chat` endpoint. The Vercel function reads the secret Groq API key from server-side environment variables and requests an AI response. The key is never placed in public HTML or frontend JavaScript.

## 📦 Project layout

```text
sisirey-vox-ai/
├── index.html        # Portfolio + floating VOX NEXUS AI widget
├── chat.js           # Frontend chat logic
├── api/
│   └── chat.js       # Server-side Groq API endpoint
├── assets/
│   └── sisirey-logo.svg
├── images/           # Existing portfolio assets
├── package.json      # Node.js dependencies
├── .env.example      # Example environment configuration
├── .gitignore        # Excludes local secrets
└── README.md         # Project documentation
```

**Important:** There are two different `chat.js` files. The root `chat.js` controls the frontend widget, while `api/chat.js` handles server-side AI requests. Keep both files.

## 🚀 Deploy to your existing Vercel project

### 1 · Back up your repository

Commit your current working version to GitHub or download a backup before replacing any files.

### 2 · Keep the correct project files

- Keep your existing portfolio `index.html`, including the floating chat widget and resize controls.
- Keep the frontend `chat.js` in the repository root.
- Keep the backend `api/chat.js` inside the `api/` directory.
- Preserve the existing `images/`, `assets/`, CSS, and other files your website needs.
- Merge dependencies into your existing `package.json`. Do not overwrite unrelated scripts or dependencies.

### 3 · Configure environment variables

Open **Vercel Dashboard → Your Project → Settings → Environment Variables** and configure:

| Variable | Value | Required? |
|:--|:--|:--:|
| `GROQ_API_KEY` | Your private Groq API key | **Yes** |
| `GROQ_MODEL` | `openai/gpt-oss-120b` | Optional if already configured in your backend |

Choose the environments where the chatbot should be enabled, save the variables, and redeploy the project.

> [!CAUTION]
> Never put your real API key in `index.html`, frontend `chat.js`, GitHub commits, screenshots, or a public repository. If a key is exposed, revoke it and create a replacement.

### 4 · Deploy and test

Push your changes to the GitHub branch connected to Vercel, or use your normal Vercel deployment workflow.

After deployment:

1. Open your live portfolio and click the VOX NEXUS AI floating button.
2. Confirm the chat opens and the resize controls work.
3. Ask a question about your services.
4. Check that the assistant responds successfully.
5. Test the WhatsApp, Instagram, Telegram, and email links.
6. Review Vercel Function Logs if the widget displays an error.

Your API endpoint is:

`https://YOUR-DOMAIN/api/chat`

The endpoint should accept valid `POST` requests according to your backend implementation. A `GET` request may return `405 Method Not Allowed` if the handler only accepts `POST`.

## 🧪 Local development

**Requirements:** Node.js, your project's existing dependencies, a Groq API key, and optionally the Vercel CLI.

```bash
npm install
npm install --global vercel
vercel dev
```

For local development, create `.env.local` in the project root and add:

```dotenv
GROQ_API_KEY=your_groq_api_key_here
GROQ_MODEL=openai/gpt-oss-120b
```

Replace the placeholder with your actual key. Keep `.env.local` out of Git using `.gitignore`.

## 🔐 Security & production checklist

- [x] API key is read on the server, not from public browser code.
- [x] Chat requests use a server-side endpoint.
- [x] Conversation history and message lengths should be bounded by the backend.
- [ ] Add a shared, distributed rate limiter for reliable public-production protection.
- [ ] Configure provider usage limits where available and monitor API usage.
- [ ] Test the deployed endpoint and widget with your own Vercel project.
- [ ] Verify that contact links open the correct destinations.

An in-memory rate limiter, if used, is only best-effort across individual serverless instances. It does not provide a reliable global request limit.

Do not encourage visitors to send passwords, payment details, private keys, or other sensitive information to the assistant.

## 💬 What VOX NEXUS AI can—and cannot—do

**It can:**

- Explain the Sisirey.VOX portfolio and listed services.
- Answer general questions.
- Help visitors outline project requirements.
- Guide potential clients toward an enquiry.
- Direct visitors to the public contact channels.

**It does not automatically:**

- Store leads in a database.
- Send email or Telegram notifications to the owner.
- Book projects or guarantee availability.
- Remember visitors across separate sessions unless additional storage is implemented.

These features require separate integrations and should not be advertised as available unless they have been implemented and tested.

## 🛠️ Configuration

| Setting | Purpose |
|:--|:--|
| `GROQ_API_KEY` | Authenticates server-side requests to Groq |
| `GROQ_MODEL` | Selects the model used by your backend |
| `index.html` | Portfolio structure and floating widget interface |
| Root `chat.js` | Frontend chat behaviour and API requests |
| `api/chat.js` | Request validation, assistant instructions and Groq API call |
| `package.json` | Project dependencies and scripts |

The exact model name must be supported by your Groq account and API at deployment time. API usage limits and pricing depend on Groq's current terms and the selected model.

## 🧩 Troubleshooting

<details>
<summary><strong>Chat widget does not open</strong></summary>

Check that the frontend script is loaded correctly from `/chat.js`, the HTML element IDs match those referenced in the script, and the browser console contains no JavaScript errors. Also verify that the floating button's click handler is connected to the correct open function.
</details>

<details>
<summary><strong>Chat opens but does not reply</strong></summary>

Confirm that `api/chat.js` exists at the repository root inside the `api/` directory. Check that `GROQ_API_KEY` is configured in the correct Vercel project and environment, then redeploy and inspect the Function Logs.
</details>

<details>
<summary><strong>It works locally but not on the live website</strong></summary>

Check that production environment variables are configured, the latest deployment is active, and the frontend calls the same-origin `/api/chat` endpoint.
</details>

<details>
<summary><strong>Chat resize controls do not work</strong></summary>

Confirm that the resize handle exists in the HTML and its pointer or touch event listeners are initialized. Test on both desktop and mobile, and check whether CSS `overflow`, `min-width`, `max-width`, or fixed positioning prevents resizing.
</details>

<details>
<summary><strong>API errors or unexpected usage</strong></summary>

Review Vercel Function Logs and your Groq account's API usage information. Confirm that the API key is valid, the selected model is available, and your account has not reached its usage limits.
</details>

---

## 📬 Contact the developer

Have a project idea, need a website, want a cinematic edit, or need a custom automation solution? Contact **Sisirey Vox** directly.

<div align="center">

### SISIREY VOX

*Creator & Developer of VOX NEXUS AI*

[![Portfolio](https://img.shields.io/badge/Portfolio-Visit%20Website-111111?style=for-the-badge&logo=vercel&logoColor=white)](https://sisireyvox.vercel.app/)

[![Instagram](https://img.shields.io/badge/Instagram-@sisirey.vox-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/sisirey.vox/)

[![WhatsApp](https://img.shields.io/badge/WhatsApp-Chat%20Now-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/918485800930)

[![Telegram](https://img.shields.io/badge/Telegram-Message%20Me-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/yor_forg3r)

[![Email](https://img.shields.io/badge/Email-sisirey12%40gmail.com-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:sisirey12@gmail.com)

<br />

**SISIREY.VOX**

*WE BUILD. WE DESIGN. WE AUTOMATE.*

**VOX NEXUS AI — Developed & Engineered by Sisirey Vox**

</div>
