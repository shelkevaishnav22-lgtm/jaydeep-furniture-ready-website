// curtain-reveal.js
// Add this line just before </body>:  <script src="./curtain-reveal.js"></script>
(function () {
  var style = document.createElement('style');
  style.textContent = `
    /* ===== Curtain reveal on product photos ===== */
    #product-grid .curtain::before, #product-grid .curtain::after { content: ''; position: absolute; top: 0; bottom: 0; width: 50.5%; background: #1C1917; z-index: 5; pointer-events: none; transition: transform 1s cubic-bezier(0.77, 0, 0.18, 1) var(--delay, 0s); }
    #product-grid .curtain::before { left: 0; border-right: 2px solid #B48A5A; }
    #product-grid .curtain::after { right: 0; border-left: 2px solid #B48A5A; }
    #product-grid .curtain img { transform: scale(1.18); transition: transform 1.6s cubic-bezier(0.22, 1, 0.36, 1) var(--delay, 0s); }
    #product-grid .curtain.open::before { transform: translateX(-101%); }
    #product-grid .curtain.open::after { transform: translateX(101%); }
    #product-grid .curtain.open img { transform: scale(1); }
  `;
  document.head.appendChild(style);
})();

// Curtain reveal: each product photo opens when it scrolls into view
    (function () {
      var grid = document.getElementById('product-grid');
      if (!grid || !('IntersectionObserver' in window) || !('MutationObserver' in window)) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      var viewer = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (!e.isIntersecting) return;
          e.target.classList.add('open');
          viewer.unobserve(e.target);
        });
      }, { threshold: 0.25 });

      function prepare() {
        viewer.disconnect();
        var photos = grid.querySelectorAll('.tilt-wrap');
        for (var i = 0; i < photos.length; i++) {
          photos[i].style.setProperty('--delay', (i % 3) * 0.15 + 's');
          photos[i].classList.add('curtain');
          viewer.observe(photos[i]);
        }
      }

      // Runs again whenever a filter button redraws the products
      new MutationObserver(prepare).observe(grid, { childList: true });
      prepare();
    })();
