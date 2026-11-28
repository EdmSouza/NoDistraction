<div align="center">

# NoDistraction

**AI-assisted notification briefings**

Node.js · Express · Google Gemini

</div>

## Overview

NoDistraction is an experimental backend for reducing notification overload. It receives a batch of notifications and asks a generative AI model to produce a short briefing with a priority indicator.

The current repository contains the **backend API only**; the Android client mentioned in the server code is not included.

## How it works

```mermaid
flowchart LR
    A[Client] -->|POST /briefing| B[Express API]
    B --> C[Build prompt]
    C --> D[Gemini 2.5 Flash]
    D --> E[JSON response]
    E --> A
```

The prompt requests a one-line response in Portuguese with a priority symbol, sender and summary of up to ten words. The model is instructed to use 🔴 for urgent, 🟡 for important and 🟢 for low priority. These classifications and formatting are model-generated, not guaranteed by server-side validation.

## Getting started

Prerequisites: Node.js compatible with Express 5, npm, and a valid Gemini API key.

```bash
git clone https://github.com/EdmSouza/NoDistraction.git
cd NoDistraction
npm ci
```

Copy the provided [`.env.example`](.env.example) to a local `.env` file and set your own API key:

```dotenv
GEMINI_API_KEY=your_api_key_here
PORT=3000
```

Keep your API key private. The `.gitignore` excludes local `.env` files and dependencies; never commit real credentials.

```bash
npm start
```

The server uses port 3000 unless `PORT` is configured.

## API reference

**POST `/briefing`** — expects JSON containing an array of notification strings under the key `notificacoes`.

Example request (use synthetic notification data):

```json
{
  "notificacoes": [
    "Calendário: reunião às 14h",
    "Loja: promoção da semana"
  ]
}
```

Example response (illustrative; actual model output varies):

```json
{
  "resumo": "🟡 Calendário: reunião às 14h"
}
```

Errors during processing return HTTP 500 with `{"erro":"Erro ao gerar briefing"}`.

## Project structure

```text
NoDistraction/
├── server.js          # API, prompt and Gemini integration
├── package.json      # Dependencies and start command
├── package-lock.json # Dependency lockfile
├── .env.example      # Local configuration template
├── .gitignore        # Excludes secrets and dependencies
└── LICENSE
```

## Current limitations and next steps

This is a prototype, not a production-ready notification service. The current implementation sends notification contents to Google's Gemini API and logs received notifications and model responses. Use only synthetic or non-sensitive test data.

Before public deployment:

- Add request validation, authentication, rate limiting and restrictive CORS.
- Remove or redact sensitive logs and define data-handling policies.
- Validate model responses and handle API errors and quotas.
- Add automated tests and keep secrets outside version control.

## License

See [LICENSE](LICENSE) (MIT). The current package metadata lists ISC; the discrepancy has not been changed.

---

Part of the projects presented in [ESG. Portfolio](https://edsg-portifolio.vercel.app/).
