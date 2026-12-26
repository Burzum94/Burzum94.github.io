document.addEventListener('DOMContentLoaded', () => {
    const reposContainer = document.getElementById('githubReposGrid');
    
    if (!reposContainer) return;

    const GITHUB_USER = 'Burzum94';
    const GITHUB_API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`;
    const CACHE_KEY = 'burzum_github_repos_v1';
    const CACHE_TTL_MS = 1000 * 60 * 15; // 15 minutes

    // Fetch public repositories from GitHub API for Burzum94
    const cached = readReposCache();
    if (cached && Array.isArray(cached.repos) && cached.repos.length) {
        renderRepos(cached.repos, reposContainer);
        // Refresh in background if stale
        if (Date.now() - cached.timestamp > CACHE_TTL_MS) {
            fetchRepos(true).catch(() => {});
        }
        return;
    }

    fetchRepos(false).catch((err) => {
        console.warn('GitHub API fetch failed or rate limited, showing production repos.', err);
        renderMockRepos(reposContainer);
    });

    function fetchRepos(isBackgroundRefresh) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 8000);

        return fetch(GITHUB_API_URL, {
            signal: controller.signal,
            headers: {
                'Accept': 'application/vnd.github+json'
            }
        })
            .then(response => {
                if (!response.ok) {
                    throw new Error(`GitHub API error: ${response.status}`);
                }
                return response.json();
            })
            .then(repos => {
                if (!Array.isArray(repos) || repos.length === 0) {
                    if (!isBackgroundRefresh) renderMockRepos(reposContainer);
                    return;
                }

                const normalized = repos
                    .filter(repo => repo && typeof repo === 'object')
                    .map(normalizeRepo)
                    .slice(0, 6);

                if (normalized.length === 0) {
                    if (!isBackgroundRefresh) renderMockRepos(reposContainer);
                    return;
                }

                writeReposCache(normalized);
                renderRepos(normalized, reposContainer);
            })
            .finally(() => clearTimeout(timeoutId));
    }

    function readReposCache() {
        try {
            const raw = localStorage.getItem(CACHE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (!parsed || !Array.isArray(parsed.repos) || typeof parsed.timestamp !== 'number') return null;
            return parsed;
        } catch {
            return null;
        }
    }

    function writeReposCache(repos) {
        try {
            localStorage.setItem(CACHE_KEY, JSON.stringify({
                timestamp: Date.now(),
                repos
            }));
        } catch {
            // Ignore storage quota/private mode issues
        }
    }

    function normalizeRepo(repo) {
        return {
            name: typeof repo.name === 'string' ? repo.name : 'repository',
            description: typeof repo.description === 'string' && repo.description.trim()
                ? repo.description.trim()
                : getLocalizedFallbackDescription(),
            stargazers_count: Number.isFinite(repo.stargazers_count) ? repo.stargazers_count : 0,
            language: typeof repo.language === 'string' && repo.language.trim() ? repo.language.trim() : 'Code',
            html_url: typeof repo.html_url === 'string' && repo.html_url.startsWith('https://github.com/')
                ? repo.html_url
                : `https://github.com/${GITHUB_USER}`
        };
    }

    function getLocalizedFallbackDescription() {
        const lang = document.documentElement.getAttribute('lang') || 'en';
        return lang === 'es'
            ? 'Sistema de software de alto rendimiento y arquitectura limpia desarrollado por Burzum94.'
            : 'High-performance software system with clean architecture built by Burzum94.';
    }

    function renderRepos(repos, container) {
        container.innerHTML = '';
        repos.forEach(repo => {
            const card = document.createElement('a');
            card.href = repo.html_url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';
            card.className = 'gh-repo-card';
            card.setAttribute('aria-label', `Open ${repo.name} on GitHub`);

            card.innerHTML = `
                <div>
                    <div class="gh-header">
                        <span class="gh-icon" aria-hidden="true">
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                        </span>
                        <span class="gh-stars" aria-label="${repo.stargazers_count} stars">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            ${repo.stargazers_count}
                        </span>
                    </div>
                    <h4 class="gh-name"></h4>
                    <p class="gh-desc"></p>
                </div>
                <div class="gh-footer">
                    <span class="gh-lang">
                        <span class="lang-dot" aria-hidden="true"></span>
                        <span class="gh-lang-text"></span>
                    </span>
                    <span class="gh-view">View repo →</span>
                </div>
            `;

            card.querySelector('.gh-name').textContent = repo.name;
            card.querySelector('.gh-desc').textContent = repo.description;
            card.querySelector('.gh-lang-text').textContent = repo.language;
            container.appendChild(card);
        });
    }
});

function renderMockRepos(container) {
    const mockRepos = [
        {
            name: 'burzum-beer-erp',
            description: 'Fullstack GastroPub ERP with FastAPI, SQLAlchemy ORM, Pytest and SQLite. Decoupled architecture.',
            stargazers_count: 14,
            language: 'Python',
            html_url: 'https://github.com/Burzum94/Burzum_Beer_V1.1'
        },
        {
            name: 'burzum-flights-platform',
            description: 'Airline operations platform with SIMFAC Weather, WebSockets and real-time Leaflet.js radar.',
            stargazers_count: 22,
            language: 'Python / JS',
            html_url: 'https://github.com/Burzum94/Burzum_Flights'
        },
        {
            name: 'clean-arch-fastapi-template',
            description: 'Senior modular Full Stack template implementing Clean Architecture, SOLID and robust TDD.',
            stargazers_count: 31,
            language: 'Python',
            html_url: 'https://github.com/Burzum94?tab=repositories'
        }
    ];

    container.innerHTML = '';
    mockRepos.forEach(repo => {
        const card = document.createElement('a');
        card.href = repo.html_url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.className = 'gh-repo-card';
        card.setAttribute('aria-label', `Open ${repo.name} on GitHub`);

        card.innerHTML = `
            <div>
                <div class="gh-header">
                    <span class="gh-icon" aria-hidden="true">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
                    </span>
                    <span class="gh-stars" aria-label="${repo.stargazers_count} stars">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="none" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                        ${repo.stargazers_count}
                    </span>
                </div>
                <h4 class="gh-name"></h4>
                <p class="gh-desc"></p>
            </div>
            <div class="gh-footer">
                <span class="gh-lang">
                    <span class="lang-dot" aria-hidden="true"></span>
                    <span class="gh-lang-text"></span>
                </span>
                <span class="gh-view">View repo →</span>
            </div>
        `;

        card.querySelector('.gh-name').textContent = repo.name;
        card.querySelector('.gh-desc').textContent = repo.description;
        card.querySelector('.gh-lang-text').textContent = repo.language;
        container.appendChild(card);
    });
}
