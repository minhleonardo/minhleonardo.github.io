/**
 * Shared Floating Bottom Social Bar Web Component
 * Inspired by Marcel Torne's bottombar.js, upgraded for mobile responsiveness.
 *
 * 👉 UPDATE YOUR REAL SOCIAL LINKS BELOW IN ONE PLACE:
 */
const SOCIAL_LINKS = {
  linkedin: 'https://www.linkedin.com/in/minh-le-a93b75220/',
  github: 'https://github.com/minhleonardo',
  twitter: 'https://x.com/Minh_Vero',
  email: 'mailto:minhlionel19903@gmail.com',
  scholar: 'https://scholar.google.com/citations?user=syv94csAAAAJ&hl=en'
};

class BottomBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <style>
        .bottom-bar {
          position: fixed;
          bottom: 0;
          left: 0;
          width: 100%;
          z-index: 90;
          padding: 12px 24px 16px;
          pointer-events: none;
        }

        .bottom-bar-inner {
          display: inline-flex;
          align-items: center;
          gap: 14px;
          list-style: none;
          margin: 0;
          padding: 0;
          pointer-events: auto;
        }

        .bottom-bar .social-icon {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          border: 2px solid #8ca0ab;
          background-color: #8ca0ab;
          color: #e5e8eb;
          box-shadow: 0 2px 6px rgba(40, 67, 92, 0.18);
          text-decoration: none;
          transition: background-color 0.18s ease, color 0.18s ease, transform 0.18s ease;
        }

        .bottom-bar .social-icon svg {
          width: 20px;
          height: 20px;
          fill: currentColor;
        }

        .bottom-bar .social-icon:hover {
          background-color: #e5e8eb;
          color: #435d75;
          border-color: #435d75;
          transform: translateY(-2px);
        }

        [data-theme="moon"] .bottom-bar .social-icon {
          border-color: #475569;
          background-color: #334155;
          color: #e2e8f0;
        }

        [data-theme="moon"] .bottom-bar .social-icon:hover {
          background-color: #0f172a;
          color: #60a5fa;
          border-color: #60a5fa;
        }

        @media (max-width: 960px) {
          .bottom-bar {
            display: flex;
            justify-content: center;
            background: rgba(229, 232, 235, 0.88);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            border-top: 1px solid #cfd7de;
            padding: 10px 16px;
            pointer-events: auto;
          }

          [data-theme="moon"] .bottom-bar {
            background: rgba(15, 23, 42, 0.90);
            border-top-color: #334155;
          }
        }

        @media (max-width: 640px) {
          .bottom-bar-inner {
            gap: 12px;
          }

          .bottom-bar .social-icon {
            width: 40px;
            height: 40px;
          }

          .bottom-bar .social-icon svg {
            width: 18px;
            height: 18px;
          }
        }
      </style>

      <nav class="bottom-bar" aria-label="Social Links">
        <ul class="bottom-bar-inner">
          <li>
            <a href="${SOCIAL_LINKS.linkedin}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="LinkedIn" title="LinkedIn">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
            </a>
          </li>
          <li>
            <a href="${SOCIAL_LINKS.github}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>
            </a>
          </li>
          <li>
            <a href="${SOCIAL_LINKS.twitter}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="X / Twitter" title="X / Twitter">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </li>
          <li>
            <a href="${SOCIAL_LINKS.email}" class="social-icon" aria-label="Email" title="Email">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
            </a>
          </li>
          <li>
            <a href="${SOCIAL_LINKS.scholar}" target="_blank" rel="noopener noreferrer" class="social-icon" aria-label="Google Scholar" title="Google Scholar">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 1 9l4 2.18v6L12 21l7-3.82v-6l2-1.09V17h2V9L12 3zm6.82 6L12 12.72 5.18 9 12 5.28 18.82 9zM17 15.99l-5 2.73-5-2.73v-3.72L12 15l5-2.73v3.72z"/></svg>
            </a>
          </li>
        </ul>
      </nav>
    `;
  }
}

customElements.define('bottom-bar-component', BottomBar);
