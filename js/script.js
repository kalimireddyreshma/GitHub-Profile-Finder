// js/script.js - fetches GitHub user data and repos and renders them
const form = document.getElementById('search-form');
const usernameInput = document.getElementById('username');
const statusEl = document.getElementById('status');
const profileArea = document.getElementById('profile-area');
const profileCard = document.getElementById('profile-card');
const repoList = document.getElementById('repo-list');

function setStatus(text, isError = false){
  statusEl.textContent = text || '';
  statusEl.style.color = isError ? 'crimson' : '';
}

function clearResults(){
  profileCard.innerHTML = '';
  repoList.innerHTML = '';
  profileArea.classList.add('hidden');
}

function renderProfile(user){
  const html = `
    <img class="avatar" src="${user.avatar_url}" alt="${user.login} avatar">
    <h2>${user.name || user.login}</h2>
    <p>${user.bio || ''}</p>
    <p class="meta">${user.location ? '📍 ' + user.location + ' • ' : ''} <a href="${user.html_url}" target="_blank" rel="noopener">View on GitHub</a></p>
    <p class="meta">⭐ ${user.public_repos} repos • 👥 ${user.followers} followers • ➕ ${user.following} following</p>
  `;
  profileCard.innerHTML = html;
}

function renderRepos(repos){
  if(!repos.length){
    repoList.innerHTML = '<li class="repo">No public repositories</li>';
    return;
  }
  repoList.innerHTML = repos.map(r => `
    <li class="repo">
      <a href="${r.html_url}" target="_blank" rel="noopener">${r.name}</a>
      <div class="meta">${r.description ? escapeHtml(r.description) + ' • ' : ''}${r.language ? r.language + ' • ' : ''}★ ${r.stargazers_count} • Forks: ${r.forks_count}</div>
    </li>
  `).join('');
}

// basic sanitizer for repo descriptions
function escapeHtml(s){
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'})[c]);
}

async function fetchUser(username){
  const userRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);
  if(userRes.status === 404) throw new Error('User not found');
  if(userRes.status === 403) throw new Error('Rate limit exceeded or access forbidden');
  if(!userRes.ok) throw new Error('Network error');
  return userRes.json();
}

async function fetchRepos(username){
  // fetch public repos, sorted by updated
  const reposRes = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`);
  if(reposRes.status === 403) throw new Error('Rate limit exceeded or access forbidden');
  if(!reposRes.ok) throw new Error('Failed to fetch repositories');
  return reposRes.json();
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const username = usernameInput.value.trim();
  if(!username) return;
  clearResults();
  setStatus('Loading...');
  try{
    const [user, repos] = await Promise.all([fetchUser(username), fetchRepos(username)]);
    renderProfile(user);
    renderRepos(repos);
    profileArea.classList.remove('hidden');
    setStatus('');
  }catch(err){
    clearResults();
    setStatus(err.message, true);
  }
});

// Allow pressing Enter in the input to submit as well as accessibility
usernameInput.addEventListener('keypress', (e) => {
  if(e.key === 'Enter') form.dispatchEvent(new Event('submit', {cancelable:true}));
});

// Optional: prefill with a demo username from the URL (e.g., ?user=octocat)
(function prefillFromQuery(){
  try{
    const params = new URLSearchParams(location.search);
    const u = params.get('user');
    if(u){ usernameInput.value = u; form.dispatchEvent(new Event('submit', {cancelable:true})); }
  }catch(e){}
})();
