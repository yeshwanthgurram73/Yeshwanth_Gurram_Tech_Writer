/* Shared theme controller for all pages. */
(() => {
    const root = document.documentElement;
    const toggle = document.getElementById('themeToggle');
    const icon = document.getElementById('themeIcon');

    function readTheme() {
        try {
            return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
        } catch (_error) {
            return 'light';
        }
    }

    function applyTheme(theme) {
        const isDark = theme === 'dark';
        root.classList.toggle('dark-mode', isDark);
        if (icon) icon.textContent = isDark ? '☀️' : '🌙';
        if (toggle) {
            const label = isDark ? 'Switch to light mode' : 'Switch to dark mode';
            toggle.setAttribute('aria-label', label);
            toggle.setAttribute('title', label);
            toggle.setAttribute('aria-pressed', String(isDark));
        }
    }

    applyTheme(readTheme());

    if (toggle) {
        toggle.addEventListener('click', () => {
            const theme = root.classList.contains('dark-mode') ? 'light' : 'dark';
            applyTheme(theme);
            try {
                localStorage.setItem('theme', theme);
            } catch (_error) {
                // The selected theme still works for this page if storage is unavailable.
            }
        });
    }

    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');
    if (hamburger && mobileMenu) {
        const toggleMenu = () => {
            hamburger.classList.toggle('active');
            mobileMenu.classList.toggle('active');
        };
        hamburger.addEventListener('click', toggleMenu);
        hamburger.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                toggleMenu();
            }
        });
        mobileMenu.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                mobileMenu.classList.remove('active');
            });
        });
    }
})();
