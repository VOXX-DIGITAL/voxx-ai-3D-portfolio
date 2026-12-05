<div align="center">

<img src="./sv-logo-ring.svg" width="120" alt="SISIREY.VOX" />

<h1>

SISIREY.VOX

</h1>
<h3>

AI-Powered Creative Developer Portfolio

</h3>
<p>

<strong>Featuring VOX NEXUS AI · Developed by VOXX DIGITAL</strong>

</p>
<p>

<img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" /> <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" /> <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=white" alt="JavaScript" /> <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" /> <img src="https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" /> <img src="https://img.shields.io/badge/Groq-F55036?style=for-the-badge&logo=groq&logoColor=white" alt="Groq" /> <img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel" />

</p>

<a href="https://portfoliovox.vercel.app"><img src="https://img.shields.io/badge/EXPLORE-LIVE_WEBSITE-7C3AED?style=for-the-badge" alt="Live website" /></a>

<p>

<em>A portfolio that can talk back.</em>

</p>

</div>

------------------------------------------------------------------------

## Project Overview

SISIREY.VOX combines a creative portfolio with VOX NEXUS AI, a conversational assistant that helps visitors explore services and formulate project enquiries. The repository also includes dedicated service, client portal, administration and custom request pages.

## Key Features

- Responsive, resizable AI chat widget with suggested prompts and keyboard controls.
- Portfolio-aware assistant instructions and server-side Groq requests.
- Loading, empty and error states.
- Dedicated service and project enquiry interfaces.
- Client portal and admin interface files.
- Supabase resources and Vercel deployment configuration.

## Technology Stack

<div align="center">

<img src="https://skillicons.dev/icons?i=html,css,js,nodejs,supabase,git,github,vercel" alt="Technology stack" />

</div>

| Technology            | Purpose                          |
|:----------------------|:---------------------------------|
| HTML, CSS, JavaScript | Frontend interface               |
| Node.js               | Server-side JavaScript           |
| Groq                  | AI inference                     |
| Supabase              | Backend resources                |
| Vercel                | Hosting and serverless functions |

## AI Architecture

``` mermaid
flowchart LR
 A[Visitor] --> B[VOX NEXUS AI widget]
 B --> C[Vercel API endpoint]
 C --> D[Groq API]
 D --> C
 C --> B
```

## Project Structure

``` text
Sisirey-Portfolio/
├── api/
├── assets/
├── images/
├── supabase/
├── vendor/
├── index.html
├── admin.html
├── portal.html
├── services.html
├── custom-request.html
├── chat.js
├── vox-site.css
├── vox-site.js
├── package.json
├── .env.example
└── vercel.json
```

## Getting Started

``` bash
npm install
npx vercel dev
```

Configure local environment variables according to `.env.example`. The existing AI documentation specifies:

``` env
GROQ_API_KEY=your_private_key
GROQ_MODEL=openai/gpt-oss-120b
```

Confirm model availability and any additional configuration required by the portal before deployment. Keep secrets server-side and out of Git.

## Project Scope

The AI assistant is designed to answer questions and guide enquiries. Automatic lead storage, owner notifications and persistent AI memory are not established by the existing assistant documentation. Portal and admin functionality should be tested independently. A distributed rate limiter is recommended for public production use.

## Live Deployment

https://portfoliovox.vercel.app

## Developed By

<div align="center">

<img src="https://github.com/VOXX-DIGITAL.png" width="100" alt="VOXX DIGITAL" />

<h2>

VOXX DIGITAL

</h2>
<p>

<strong>BUILD · AUTOMATE · SCALE</strong>

</p>

<a href="https://github.com/VOXX-DIGITAL"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github" alt="GitHub" /></a>


<a href="https://voxx.site"><img src="https://img.shields.io/badge/Website-7C3AED?style=for-the-badge&logo=googlechrome&logoColor=white" alt="Website" /></a>
<a href="https://www.instagram.com/voxx_site/"><img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" /></a>
<a href="https://t.me/voxxsite"><img src="https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram" /></a>

<p>

<strong>Beyond Code. Beyond Ordinary.</strong>

</p>

</div>
