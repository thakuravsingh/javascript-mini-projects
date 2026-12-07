const root = document.getElementById('root');
const statusEl = document.getElementById('status');
const form = document.getElementById('searchForm');
const countInput = document.getElementById('countInput');

async function fetchGithubUsers(number = 20) {
    statusEl.textContent = 'Loading users...';
    root.textContent = '';

    try {
        const res = await fetch(`https://api.github.com/users?per_page=${number}`);

        if (!res.ok) {
            throw new Error(res.status === 403 ? 'GitHub API rate limit reached. Try again later.' : `Error ${res.status}`);
        }

        const users = await res.json();
        statusEl.textContent = `Showing ${users.length} GitHub users`;

        for (const user of users) {
            const card = document.createElement('a');
            card.className = 'user-card';
            card.href = user.html_url;
            card.target = '_blank';
            card.rel = 'noopener noreferrer';

            const photo = document.createElement('img');
            photo.src = user.avatar_url;
            photo.alt = user.login;
            photo.loading = 'lazy';

            const name = document.createElement('p');
            name.textContent = user.login;

            const linkLabel = document.createElement('span');
            linkLabel.textContent = 'View Profile →';

            card.append(photo, name, linkLabel);
            root.append(card);
        }
    } catch (err) {
        statusEl.textContent = err.message;
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = Math.min(100, Math.max(1, Number(countInput.value) || 20));
    fetchGithubUsers(val);
});

fetchGithubUsers();