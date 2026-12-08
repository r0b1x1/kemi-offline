'use strict';

(() => {
  const key = 'kemi-offline-theme';
  const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'dark' || saved === 'light') preference = saved;
  } catch { /* The switch still works for this window if storage is unavailable. */ }

  const currentTheme = () => preference ?? (systemTheme.matches ? 'dark' : 'light');
  document.documentElement.dataset.theme = currentTheme();

  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('#theme-toggle');
    const applyTheme = () => {
      document.documentElement.dataset.theme = currentTheme();
      toggle.setAttribute('aria-pressed', String(currentTheme() === 'dark'));
    };
    applyTheme();
    toggle.hidden = false;
    systemTheme.addEventListener('change', applyTheme);
    toggle.addEventListener('click', () => {
      preference = currentTheme() === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(key, preference); } catch { /* Keep the in-memory choice. */ }
      applyTheme();
    });
  });
})();