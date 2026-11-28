// Quiet entrance for the three theme sections, and email protection.
// The page is complete without this file.
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Sections below the first screen are hidden just before they arrive and fade in once.
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          e.target.classList.remove('pending');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px 15% 0px' });
    var vh = window.innerHeight;
    document.querySelectorAll('.reveal').forEach(function (el) {
      if (el.getBoundingClientRect().top > vh * 1.15) {
        el.classList.add('pending');
        io.observe(el);
      }
    });
    // Safety net: never leave anything hidden.
    setTimeout(function () {
      document.querySelectorAll('.reveal.pending').forEach(function (el) { el.classList.remove('pending'); el.classList.add('in'); });
    }, 8000);
  }

  // The address is stored reversed in the HTML so simple harvesters do not find it.
  var links = document.querySelectorAll('a.mail[data-m]');
  for (var i = 0; i < links.length; i++) {
    var addr = links[i].getAttribute('data-m').split('').reverse().join('');
    links[i].setAttribute('href', 'mailto:' + addr);
    links[i].textContent = addr;
  }
})();
