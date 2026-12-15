/**
 * Main interactivity script for Le Van Minh's academic portfolio
 * - Bio switcher (Professional Bio / Why AI & Robotics?)
 * - News Show More / Show Less toggle
 * - Auto-embed Publications from publications.html into index.html (single source of truth)
 * - Publications filter (All / Selected)
 * - BibTeX accordion + Copy to Clipboard
 */

function initPublications(root = document) {
  // Publications Filter (All / Selected)
  const pubFilterBtns = root.querySelectorAll('.pub-filter-btn');
  const extraPubs = root.querySelectorAll('.pub-extra');

  pubFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      pubFilterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      extraPubs.forEach((card) => {
        card.classList.toggle('is-hidden', filter === 'selected');
      });
    });
  });

  // BibTeX Collapsible Toggle
  const bibtexToggles = root.querySelectorAll('.bibtex-toggle');
  bibtexToggles.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-target');
      const box = root.querySelector(`#${CSS.escape(targetId)}`) || document.getElementById(targetId);
      if (box) {
        box.classList.toggle('is-hidden');
      }
    });
  });

  // BibTeX Copy Button
  const copyBtns = root.querySelectorAll('.copy-bibtex-btn');
  copyBtns.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const pre = btn.parentElement?.querySelector('pre');
      if (!pre) return;
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1600);
      } catch {
        btn.textContent = 'Failed';
        setTimeout(() => {
          btn.textContent = 'Copy';
        }, 1600);
      }
    });
  });
}

document.addEventListener('DOMContentLoaded', async () => {
  // 0. Theme Switcher: Sun (Default) -> Earth (Slate Blue) -> Moon (Dark)
  const themeToggleBtn = document.getElementById('theme-toggle');
  const THEME_LABELS = {
    sun: '☀️ Sun',
    earth: '🌍 Earth',
    moon: '🌙 Moon'
  };
  const THEME_ORDER = ['sun', 'earth', 'moon'];

  const applyTheme = (mode) => {
    const validMode = THEME_ORDER.includes(mode) ? mode : 'sun';
    if (validMode === 'sun') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', validMode);
    }
    if (themeToggleBtn) themeToggleBtn.textContent = THEME_LABELS[validMode];
    localStorage.setItem('theme', validMode);
  };

  applyTheme(localStorage.getItem('theme') || 'sun');

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') || 'sun';
      const next = THEME_ORDER[(THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length];
      applyTheme(next);
    });
  }

  // 1. Bio Filter Switcher
  const bioBtns = document.querySelectorAll('.bio-btn');
  const bioPro = document.getElementById('bio-professional');
  const bioWhy = document.getElementById('bio-why');

  bioBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-bio');
      bioBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      if (bioPro && bioWhy) {
        bioPro.classList.toggle('is-hidden', target !== 'professional');
        bioWhy.classList.toggle('is-hidden', target !== 'why');
      }
    });
  });

  // 2. News "Show More / Show Less" Toggle
  const toggleNewsBtn = document.getElementById('toggle-news-btn');
  const moreNewsItems = document.querySelectorAll('.news-extra');

  if (toggleNewsBtn && moreNewsItems.length > 0) {
    let expanded = false;
    toggleNewsBtn.addEventListener('click', () => {
      expanded = !expanded;
      moreNewsItems.forEach((item) => {
        item.classList.toggle('is-hidden', !expanded);
      });
      toggleNewsBtn.textContent = expanded ? '↑ Show Less' : '↓ Show More';
    });
  }

  // 3. Auto-load Publications from publications.html if placeholder exists on index.html
  const pubContainer = document.querySelector('#publications[data-src]');
  if (pubContainer) {
    try {
      const res = await fetch(pubContainer.getAttribute('data-src'));
      if (res.ok) {
        const html = await res.text();
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const wrapper = doc.querySelector('.publications-wrapper');
        if (wrapper) {
          wrapper.querySelector('.site-credit')?.remove();
          pubContainer.innerHTML = wrapper.innerHTML;
          initPublications(pubContainer);
        }
      }
    } catch {
      // Fallback link already rendered inside #publications
    }
  } else {
    // Direct publications.html page
    initPublications(document);
  }
});
