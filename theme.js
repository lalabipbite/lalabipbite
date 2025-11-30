// Dark Mode / Light Mode Toggle
function initTheme() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
        updateThemeButton();
    }
}

function toggleTheme() {
    const isDarkMode = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
    updateThemeButton();
}

function updateThemeButton() {
    const button = document.getElementById('themeToggle');
    if (button) {
        const isDarkMode = document.body.classList.contains('dark-mode');
        button.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    }
}

// Initialize theme on page load
document.addEventListener('DOMContentLoaded', initTheme);
