/**
 * GitHub API Module
 * Handles all API calls to GitHub REST API v3
 */

const API_BASE_URL = 'https://api.github.com';

/**
 * Fetch GitHub user data
 * @param {string} username - GitHub username to fetch
 * @returns {Promise<Object>} User data object
 * @throws {Error} If user not found or API call fails
 */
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

/**
 * Fetch GitHub user's repositories
 * Retrieves top 6 repositories sorted by stars in descending order
 * @param {string} username - GitHub username
 * @returns {Promise<Array>} Array of repository objects
 * @throws {Error} If API call fails
 */
async function fetchUserRepositories(username) {
    const response = await fetch(
        `${API_BASE_URL}/users/${username}/repos?sort=stars&order=desc&per_page=6`
    );

    if (!response.ok) {
        throw new Error('Failed to fetch repositories.');
    }

    return await response.json();
}

/**
 * Perform a complete search: fetch both user data and repositories
 * @param {string} username - GitHub username to search
 * @returns {Promise<Object>} Object containing user and repos data
 * @throws {Error} If either API call fails
 */
async function searchGitHubUser(username) {
    const userData = await fetchUserData(username);
    const reposData = await fetchUserRepositories(username);

    return { userData, reposData };
}