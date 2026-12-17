# BCS Newspaper Intelligence — Prototype 1

A personal, Android-friendly Progressive Web App for converting newspaper reading into structured BCS preparation.

## Included
- Dashboard and daily workflow
- Article capture with Bangla and English newspaper source list
- Seven-dimensional article analysis framework
- 15-theme master knowledge repository
- Practice question prompt generator
- Answer-writing self-assessment checklist
- Revision tracker
- Browser-local storage
- PWA manifest and service worker for install/offline app shell

## Run locally
For basic testing, open `index.html` in a modern browser. PWA installation and offline caching require HTTPS or localhost.

For local server testing:
```bash
python -m http.server 8000
```
Then visit `http://localhost:8000`.

## Install on Android
1. Deploy the folder to an HTTPS host (for example, GitHub Pages, Netlify or another static host).
2. Open the deployed URL in Chrome on Android.
3. Use Chrome's menu → **Install app** or **Add to Home screen**.
4. Launch it from the home screen.

## Important limitations
- This is a functional front-end prototype, not yet a hosted production service.
- It does not automatically scrape newspaper websites. Add article URLs and paste text/excerpts manually; respect each publisher's terms and copyright.
- It does not call an AI model. The question generator and answer rubric are local practice aids, not AI analysis or official marking.
- Data is stored in this browser's local storage. Clearing browser data can erase it. Export/backup and cloud sync are planned next.
- For integrated AI analysis, a secure backend and separately billed AI API access would be needed. Never put an API secret in browser JavaScript.

## Suggested next build
1. Export/import backup (JSON/CSV)
2. AI-powered analysis through a secure backend
3. Reliable news source ingestion via permitted feeds/APIs
4. Cross-device sync and user authentication
5. More rigorous answer evaluation with explicit examiner rubric
