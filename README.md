# RTI Saathi

A responsive React guide to India's Right to Information Act, 2005, with a ChatGPT-powered chat assistant, built-in offline RTI guide fallback, and editable application / first-appeal drafter.

## Run locally

1. (Optional) Configure ChatGPT by copying `.env.example` to `.env` and adding your OpenAI API key:

```env
OPENAI_API_KEY=sk-...
OPENAI_MODEL=gpt-4o-mini
```

Or set the `OPENAI_API_KEY` environment variable directly before starting the server. You can also enter a session-only OpenAI API key in the UI via the **ChatGPT settings** button (`✨`) in the chat header.

2. Run the local server with Python (no extra Python packages required):

```bash
python server.py
```

Then visit <http://localhost:8000>. React, ReactDOM and Babel Standalone are loaded from unpkg.com, so an internet connection is required when opening the app. The optional `--host` and `--port` arguments configure the listening interface and port. The server defaults to `127.0.0.1`; only expose it on a wider network if you intend to do so.

## Features

- **ChatGPT integration (`/api/chat`)**: Proxies chat requests with conversation history and an RTI Act, 2005 system prompt to OpenAI's Chat Completions API via `server.py`, with English and Hindi response support and selectable models (`gpt-4o-mini`, `gpt-4o`, `gpt-4.1-mini`, `gpt-4.1`, `gpt-4.1-nano`).
- **Offline fallback**: If `OPENAI_API_KEY` is not configured or the API is unreachable, the assistant falls back cleanly to the built-in RTI topic guide.
- **Display modes**: React-powered full app, 420px-wide mobile-frame, and floating-widget display modes.
- **Voice & accessibility**: Voice input and text-to-speech where supported by the browser, plus English / Hindi toggle.
- **Record-focused drafting**: Editable templates for general information requests, public works, examinations, pension delays, PDS, municipal works and first appeals, with live preview, clipboard copy, `.txt` download, and print / Save as PDF.
- **Health endpoint (`/api/health`)**: Reports server status, whether `OPENAI_API_KEY` is configured on the server, and the active default model.

## Important legal notes

This tool offers general information, not legal advice. Check the current Act, applicable Central or State RTI Rules, and the public authority's filing instructions before submitting. Fees, payment methods, formats, and appeal procedures may vary by jurisdiction. Always verify AI-generated or offline guidance against the official Act and rules.

In general, the RTI Act provides a 30-day response period, with a 48-hour period for information concerning life or liberty. A first appeal is ordinarily due within 30 days; a second appeal is ordinarily due within 90 days. The Act also provides for additional response time in specified cases and allows the relevant Commission to condone delay. Verify the specific facts and applicable rules.

## Project files

- `index.html` — React entry point and browser dependencies.
- `App.jsx` — React interface, ChatGPT / offline chat logic, AI settings modal, language toggle, and application drafter.
- `styles.css` — responsive application styles.
- `server.py` — dependency-free local HTTP server with `/api/health` and `/api/chat`.
- `.env.example` — template for configuring `OPENAI_API_KEY` and `OPENAI_MODEL`.
- `README.md` — setup and legal-use notes.
