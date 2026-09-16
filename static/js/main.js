// JavaScript for interactivity on the personal portfolio

document.addEventListener('DOMContentLoaded', () => {
  // Logic for the "Show More" button in the News section
  const toggleBtn = document.getElementById('toggle-news-btn');
  const moreNewsDiv = document.getElementById('more-news');

  if (toggleBtn && moreNewsDiv) {
    toggleBtn.addEventListener('click', () => {
      // Toggle the 'is-hidden' class from Bulma
      moreNewsDiv.classList.toggle('is-hidden');
      
      // Update button text based on visibility
      if (moreNewsDiv.classList.contains('is-hidden')) {
        toggleBtn.innerText = '↓ SHOW MORE ↓';
      } else {
        toggleBtn.innerText = '↑ SHOW LESS ↑';
      }
    });
  }

  // --- Dark Mode Toggle Logic ---
  const themeToggleBtn = document.getElementById('theme-toggle');
  
  // FontAwesome might replace <i> with <svg>, so we look for both
  const getThemeIcon = () => themeToggleBtn ? themeToggleBtn.querySelector('svg, i') : null;

  // Check local storage for saved theme preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    const icon = getThemeIcon();
    if (icon) {
      icon.classList.remove('fa-moon');
      icon.classList.add('fa-sun');
    }
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const icon = getThemeIcon();
      
      if (currentTheme === 'dark') {
        // Switch to light mode
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('theme', 'light');
        if (icon) {
          icon.classList.remove('fa-sun');
          icon.classList.add('fa-moon');
        }
      } else {
        // Switch to dark mode
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        if (icon) {
          icon.classList.remove('fa-moon');
          icon.classList.add('fa-sun');
        }
      }
    });
  }
});
