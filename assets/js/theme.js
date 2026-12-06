(() => {
  const root = document.documentElement;
  const toggle = document.querySelector('[data-theme-toggle]');
  const themeColor = document.querySelector('[data-theme-color]');
  if (!toggle) return;

  const applyTheme = (theme, save = true) => {
    const nextTheme = theme === 'light' ? 'light' : 'dark';
    const targetTheme = nextTheme === 'dark' ? 'light' : 'dark';

    root.dataset.theme = nextTheme;
    root.style.colorScheme = nextTheme;
    toggle.setAttribute('aria-label', `Switch to ${targetTheme} theme`);
    toggle.title = `Switch to ${targetTheme} theme`;
    if (themeColor) themeColor.content = nextTheme === 'light' ? '#eceff4' : '#1a1b26';

    if (save) {
      try {
        localStorage.setItem('igunis-theme', nextTheme);
      } catch (error) {}
    }
  };

  toggle.addEventListener('click', () => {
    applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  });

  applyTheme(root.dataset.theme, false);
})();
