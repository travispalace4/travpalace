(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const yearEl = document.getElementById('year');
  const metaTheme = document.getElementById('meta-theme-color');
  const resumeBtn = document.getElementById('resumeBtn');

  const THEME_KEY = 'prefers-theme';

  function setTheme(theme) {
    if (theme === 'light') {
      root.classList.add('light');
      themeToggle?.setAttribute('aria-pressed', 'true');
      metaTheme?.setAttribute('content', '#ffffff');
      localStorage.setItem(THEME_KEY, 'light');
    } else {
      root.classList.remove('light');
      themeToggle?.setAttribute('aria-pressed', 'false');
      metaTheme?.setAttribute('content', '#0ea5e9');
      localStorage.setItem(THEME_KEY, 'dark');
    }
  }

  // Initialize theme from storage or prefers-color-scheme
  const stored = localStorage.getItem(THEME_KEY);
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  setTheme(stored ?? (prefersLight ? 'light' : 'dark'));

  themeToggle?.addEventListener('click', () => {
    const isLight = root.classList.contains('light');
    setTheme(isLight ? 'dark' : 'light');
  });

  // Update footer year
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Intersection Observer for reveal animations
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

  // Smooth scroll for in-page links (native CSS handles most; this is a fallback)
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const href = a.getAttribute('href');
      if (!href || href.length <= 1) return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', href);
      }
    });
  });

  // Simple resume download (generates a minimal PDF via data URL)
  resumeBtn?.addEventListener('click', () => {
    const name = 'Alex';
    const content = `Resume - ${name}%0A%0ASkills:%0A- HTML, CSS, JS%0A- Scratch, Python, Arduino%0A%0AProjects:%0A- Snake Game (Python)%0A- Platformer (Scratch)%0A- Line-Following Robot`;
    const blob = new Blob([decodeURIComponent(content)], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Alex-Resume.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
})();
