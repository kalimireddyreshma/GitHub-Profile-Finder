/**
 * GitHub Profile Finder - Main App Module
 * Handles UI rendering and event listeners
 */

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const profileCard = document.getElementById('profileCard');
const repositoriesSection = document.getElementById('repositoriesSection');

// ============================================
// EVENT LISTENERS
// ============================================

searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

window.addEventListener('load', () => {
    searchInput.focus();
});

// ============================================
// MAIN SEARCH HANDLER
// ============================================

/**
 * Main search handler - validates input and orchestrates the search flow
 */
async function handleSearch() {
    const username = searchInput.value.trim();

    if (!username) {
        showError('Please enter a GitHub username');
        return;
    }

    clearError();
    showLoading();
    hideProfile();

    try {
        const { userData, reposData } = await searchGitHubUser(username);
        displayProfile(userData);
        displayRepositories(reposData);
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

// ============================================
// PROFILE DISPLAY
// ============================================

/**
 * Display user profile information in the profile card
 * @param {Object} user - GitHub user object from API
 */
function displayProfile(user) {
    // Set profile header info
    document.getElementById('profileImage').src = user.avatar_url;
    document.getElementById('profileImage').alt = user.name || user.login;
    document.getElementById('profileName').textContent = user.name || user.login;
    document.getElementById('profileUsername').textContent = `@${user.login}`;
    document.getElementById('profileBio').textContent = user.bio || 'No bio available';

    // Set stats
    document.getElementById('followers').textContent = formatNumber(user.followers);
    document.getElementById('following').textContent = formatNumber(user.following);
    document.getElementById('publicRepos').textContent = formatNumber(user.public_repos);

    // Set location (conditional)
    if (user.location) {
        document.getElementById('location').textContent = user.location;
        document.getElementById('locationItem').style.display = 'flex';
    } else {
        document.getElementById('locationItem').style.display = 'none';
    }

    // Set company (conditional)
    if (user.company) {
        document.getElementById('company').textContent = user.company;
        document.getElementById('companyItem').style.display = 'flex';
    } else {
        document.getElementById('companyItem').style.display = 'none';
    }

    // Set blog/website (conditional)
    if (user.blog) {
        const blogLink = document.getElementById('blog');
        const url = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
        blogLink.href = url;
        blogLink.textContent = user.blog;
        document.getElementById('blogItem').style.display = 'flex';
    } else {
        document.getElementById('blogItem').style.display = 'none';
    }

    // Set Twitter (conditional)
    if (user.twitter_username) {
        const twitterLink = document.getElementById('twitter');
        twitterLink.href = `https://twitter.com/${user.twitter_username}`;
        twitterLink.textContent = `@${user.twitter_username}`;
        document.getElementById('twitterItem').style.display = 'flex';
    } else {
        document.getElementById('twitterItem').style.display = 'none';
    }

    // Set GitHub profile link
    document.getElementById('profileLink').href = user.html_url;

    profileCard.style.display = 'block';
}

// ============================================
// REPOSITORIES DISPLAY
// ============================================

/**
 * Display list of repositories
 * @param {Array} repos - Array of repository objects from API
 */
function displayRepositories(repos) {
    const repositoriesList = document.getElementById('repositoriesList');
    repositoriesList.innerHTML = '';

    if (repos.length === 0) {
        repositoriesList.innerHTML = '<p style="color: var(--text-secondary); text-align: center;">No repositories found</p>';
        return;
    }

    repos.forEach(repo => {
        const repoCard = createRepoCard(repo);
        repositoriesList.appendChild(repoCard);
    });

    repositoriesSection.style.display = 'block';
}

/**
 * Create a single repository card element
 * @param {Object} repo - Repository object from API
 * @returns {HTMLElement} Repository card DOM element
 */
function createRepoCard(repo) {
    const card = document.createElement('div');
    card.className = 'repo-card';

    const language = repo.language || 'Not specified';
    const stars = formatNumber(repo.stargazers_count);
    const forks = formatNumber(repo.forks_count);

    card.innerHTML = `
        <div class="repo-name">
            <a href="${repo.html_url}" target="_blank">${repo.name}</a>
        </div>
        <div class="repo-description">${repo.description || 'No description'}</div>
        <div class="repo-meta">
            <div class="repo-meta-item">
                <span>💻</span>
                <span>${language}</span>
            </div>
            <div class="repo-meta-item">
                <span>⭐</span>
                <span>${stars}</span>
            </div>
            <div class="repo-meta-item">
                <span>🔀</span>
                <span>${forks}</span>
            </div>
        </div>
    `;

    return card;
}

// ============================================
// UI STATE MANAGEMENT
// ============================================

/**
 * Show error message
 * @param {string} message - Error message to display
 */
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

/**
 * Clear error message
 */
function clearError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}

/**
 * Show loading spinner
 */
function showLoading() {
    loadingSpinner.style.display = 'flex';
}

/**
 * Hide loading spinner
 */
function hideLoading() {
    loadingSpinner.style.display = 'none';
}

/**
 * Hide profile and repositories sections
 */
function hideProfile() {
    profileCard.style.display = 'none';
    repositoriesSection.style.display = 'none';
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Format large numbers to a compact representation
 * @param {number} num - Number to format
 * @returns {string} Formatted number (e.g., "1.2K", "2.5M")
 */
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}