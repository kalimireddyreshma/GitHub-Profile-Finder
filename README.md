# GitHub-Profile-Finder — README

This repo is a small static site that searches GitHub users and displays profile information.

What's changed in this branch
- Project structure was refactored: CSS moved to `css/`, JavaScript split into `js/api.js` (API calls) and `js/app.js` (UI).
- Legacy monolithic `script.js` was moved to `archive/script.js` to avoid accidental duplication.
- Added `.gitignore` and `CHANGELOG.md` in the refactor.

How to run locally
1. Open `index.html` directly in a browser for a basic preview.

OR, to run from a simple local HTTP server (recommended):

- With Python 3:

  python -m http.server 8000
  # then open http://localhost:8000 in your browser

- With Node (http-server):

  npx http-server -p 8000

Notes
- The app makes unauthenticated requests to the GitHub API. For higher rate limits, consider using a GitHub PAT (not checked into this repo) and updating `js/api.js` to send an Authorization header.
- If you confirm the refactor is good, we can remove `archive/script.js` and any other legacy files permanently.

Structure
- index.html
- css/style.css
- js/api.js
- js/app.js
- archive/script.js (legacy — moved here during cleanup)

