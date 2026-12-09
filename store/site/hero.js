// Plays the hero card's peel: the corner springs open, peels further to show the details (as on
// hover), then settles back, every few seconds. Real hovering works too. Skipped for reduced motion.
(function () {
  var card = document.getElementById('hero-card');
  if (!card || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var peel = card.querySelector('.pricepeel-peel');
  function cycle() {
    if (card.matches(':hover')) return;
    // Re-insert the corner so its opening animation plays again, then peel it further and back.
    var fresh = peel.cloneNode(true);
    peel.replaceWith(fresh);
    peel = fresh;
    setTimeout(function () { card.classList.add('is-peeled'); }, 1300);
    setTimeout(function () { card.classList.remove('is-peeled'); }, 4300);
  }
  setTimeout(cycle, 600);
  setInterval(cycle, 7000);
})();
