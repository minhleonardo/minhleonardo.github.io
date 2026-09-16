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
});
