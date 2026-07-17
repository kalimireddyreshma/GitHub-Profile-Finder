const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const errorMessage = document.getElementById('errorMessage');
const loadingSpinner = document.getElementById('loadingSpinner');
const profileCard = document.getElementById('profileCard');
const repositoriesSection = document.getElementById('repositoriesSection');

const API_BASE_URL = 'https://api.github.com';

// Event listeners
searchBtn.addEventListener('click', searchUser);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchUser();
    }
});

async function searchUser() {
    const username = searchInput.value.trim();

    if (!username) {
        showError('Please enter a GitHub username');
        return;
    }

    clearError();
    showLoading();
    hideProfile();

    try {
        const userData = await fetchUserData(username);
        const reposData = await fetchUserRepositories(username);

        displayProfile(userData);
        displayRepositories(reposData);
    } catch (error) {
        showError(error.message);
    } finally {
        hideLoading();
    }
}

async function fetchUserData(username) {
    const response = await fetch(`${API_BASE_URL}/users/${username}`);

    if (response.status === 404) {
        throw new Error(`User "${username}" not found. Please check the username and try again.`);
    }

    if (!response.ok) {
        throw new Error('Failed to fetch user data. Please try again later.');
    }

    return await response.json();
}

async function fetchUserRepositories(username) {
    const response = await fetch(
        `${API_BASE_URL}/users/${username}/repos?sort=stars&order=desc&per_page=6`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch repositories.');
    }

    return await response.json();
}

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

    // Set details (conditionally)
    if (user.location) {
        document.getElementById('location').textContent = user.location;
        document.getElementById('locationItem').style.display = 'flex';
    } else {
        document.getElementById('locationItem').style.display = 'none';
    }

    if (user.company) {
        document.getElementById('company').textContent = user.company;
        document.getElementById('companyItem').style.display = 'flex';
    } else {
        document.getElementById('companyItem').style.display = 'none';
    }

    if (user.blog) {
        const blogLink = document.getElementById('blog');
        const url = user.blog.startsWith('http') ? user.blog : `https://${user.blog}`;
        blogLink.href = url;
        blogLink.textContent = user.blog;
        document.getElementById('blogItem').style.display = 'flex';
    } else {
        document.getElementById('blogItem').style.display = 'none';
    }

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

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');
}

function clearError() {
    errorMessage.textContent = '';
    errorMessage.classList.remove('show');
}

function showLoading() {
    loadingSpinner.style.display = 'flex';
}

function hideLoading() {
    loadingSpinner.style.display = 'none';
}

function hideProfile() {
    profileCard.style.display = 'none';
    repositoriesSection.style.display = 'none';
}

function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Focus on search input on page load
window.addEventListener('load', () => {
    searchInput.focus();
});