document.addEventListener('DOMContentLoaded', () => {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const body = document.body;

    // Load saved theme preference
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-mode');
        themeToggleBtn.textContent = '☀️ Light Mode';
    }

    // Toggle theme on click
    themeToggleBtn.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const isDark = body.classList.contains('dark-mode');
        themeToggleBtn.textContent = isDark ? '☀️ Light Mode' : '🌙 Night Mode';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
});

