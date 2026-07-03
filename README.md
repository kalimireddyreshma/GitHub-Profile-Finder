# GitHub-Profile-Finder

GitHub Profile Finder is a responsive static web app built with HTML, CSS, and JavaScript. It uses the public GitHub API to fetch and display user details such as profile photo, bio, repositories, followers, following, and location.

## What I added
This branch (add-site-scaffold) adds a minimal working scaffold so the project can be run locally:

- index.html — main single-page UI
- css/styles.css — simple responsive styles
- js/script.js — client-side logic to call the GitHub API and render results

## Features
- Search by GitHub username (press Enter or click Search)
- Profile card with avatar, name, bio, location, followers/following, public repo count
- Repository list with description, language, stars, and forks
- Error handling for "user not found" and API rate-limit responses

## Run locally
1. Clone the repo and switch to the scaffold branch (or merge it into main):

```bash
git clone https://github.com/kalimireddyreshma/GitHub-Profile-Finder.git
cd GitHub-Profile-Finder
git checkout add-site-scaffold
```

2. Open `index.html` in your browser (double-click) or serve with a simple server:

```bash
# Python 3
python -m http.server 8000
# or with npm
npx http-server . -p 8000
```

3. Visit http://localhost:8000 in your browser and search for a GitHub username.

## Notes on rate limits
This app uses unauthenticated requests to the GitHub API (no token). Unauthenticated requests are rate-limited by GitHub. To increase rate limits, you can add an access token on the server side or modify the client to include a token — see GitHub docs.

## Contributing
If you'd like changes to the UI or behavior (dark mode, sorting, pagination, or adding a token-based option), tell me and I can update the scaffold.

## License
This repository includes an MIT license (LICENSE file).
