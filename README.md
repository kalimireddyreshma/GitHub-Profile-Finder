# GitHub Profile Finder

A responsive web application built with HTML, CSS, and JavaScript that uses the GitHub API to fetch and display detailed user profiles and repositories.

## Features

✨ **Key Features:**
- 🔍 Real-time GitHub user search
- 👤 Display comprehensive user profile information
- 📊 Show follower/following counts and public repository count
- 📍 Display location, company, website, and Twitter profile
- 📚 List top 6 repositories sorted by stars
- 🎨 Modern, responsive UI with dark theme
- ⚠️ Comprehensive error handling
- 📱 Fully mobile-friendly design
- ⌨️ Keyboard support (press Enter to search)

## Project Structure

```
GitHub-Profile-Finder/
├── index.html          # Main HTML structure
├── style.css           # Responsive styling with dark theme
├── script.js           # GitHub API integration & DOM manipulation
├── README.md           # Project documentation
└── LICENSE             # MIT License
```

## How It Works

1. **Search**: Enter a GitHub username in the search box
2. **Fetch**: The app queries the GitHub API for user data and repositories
3. **Display**: Profile information and top repositories are displayed in a beautiful card layout
4. **Interact**: Click the "View on GitHub" button to visit the user's profile

## Usage

### Local Development

1. Clone the repository:
   ```bash
   git clone https://github.com/kalimireddyreshma/GitHub-Profile-Finder.git
   cd GitHub-Profile-Finder
   ```

2. Open `index.html` in your web browser or use a local server:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Node.js (with http-server)
   npx http-server
   ```

3. Open your browser and navigate to `http://localhost:8000`

### Live Demo

You can also view this project on GitHub Pages: [GitHub Profile Finder](https://kalimireddyreshma.github.io/GitHub-Profile-Finder/)

## API Reference

This project uses the GitHub REST API v3:

- **User Endpoint**: `GET /users/{username}`
- **Repositories Endpoint**: `GET /users/{username}/repos`

**Rate Limiting:**
- Unauthenticated requests: 60 requests per hour
- For higher limits, create a personal access token and add it to the headers

## Technologies Used

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with Grid and Flexbox
- **JavaScript (ES6+)** - Async/await, Fetch API
- **GitHub API** - User and repository data

## Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## Features in Detail

### Profile Information
- Avatar image
- Full name and username
- Bio/Description
- Location
- Company
- Website/Blog
- Twitter handle
- Followers/Following counts
- Total public repositories

### Repository Display
Shows the top 6 most starred repositories with:
- Repository name (clickable link)
- Description
- Primary language
- Star count
- Fork count

### Error Handling
- User not found messages
- Network error notifications
- Input validation
- Loading states with spinner animation

## Responsive Design

The application is fully responsive and works seamlessly on:
- Desktop (1920px+)
- Tablet (768px - 1024px)
- Mobile (320px - 767px)

## Future Enhancements

- 🔐 GitHub API authentication for higher rate limits
- 🌙 Light mode toggle
- 💾 Search history
- 🎯 Compare multiple users
- 📊 Advanced statistics and charts
- ⭐ Favorite users list

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Author

**Kalimireddy Reshma**
- GitHub: [@kalimireddyreshma](https://github.com/kalimireddyreshma)
- Email: kalimireddyreshma@gmail.com

## Support

If you found this project helpful, please consider giving it a ⭐ and sharing it with others!

For issues or questions, please open an issue on the GitHub repository.

---

**Happy profile searching! 🚀**