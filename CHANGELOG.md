# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Planned
- 🔐 GitHub API authentication for higher rate limits
- 🌙 Light mode toggle
- 💾 Search history with localStorage
- 🎯 Compare multiple users
- 📊 Advanced statistics and charts
- ⭐ Favorite users list

## [1.1.0] - 2026-08-08

### Changed
- **Refactored project structure** into modular folders for better maintainability
  - Moved CSS to `css/` directory
  - Split JavaScript into `js/api.js` (API logic) and `js/app.js` (UI logic)
  - Improved code organization with JSDoc comments

### Added
- `.gitignore` file for cleaner repository
- `CHANGELOG.md` for version tracking
- JSDoc comments for all functions

## [1.0.0] - 2026-07-17

### Added
- Initial release
- Real-time GitHub user search functionality
- Display comprehensive user profile information
- Show follower/following counts and public repository count
- Display location, company, website, and Twitter profile
- List top 6 repositories sorted by stars
- Modern, responsive UI with dark theme
- Comprehensive error handling
- Mobile-friendly design
- Keyboard support (Enter to search)
- Live demo on GitHub Pages
