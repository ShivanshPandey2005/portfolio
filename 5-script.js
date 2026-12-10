(function () {
  var nav = document.getElementById('nav');
  var bar = document.getElementById('progress');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle('solid', y > 20);
    var h = document.documentElement.scrollHeight - window.innerHeight;
    if (bar) bar.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var items = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(function (el) { if (!el.classList.contains('in')) io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  var typed = document.getElementById('typed');
  if (typed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var words = ['backend engineer', 'full-stack developer', 'AI systems builder'];
    var wi = 0, ci = words[0].length, del = true;
    (function tick() {
      var word = words[wi];
      typed.textContent = word.slice(0, ci);
      var delay = del ? 40 : 70;
      if (!del && ci === word.length) { del = true; delay = 1900; }
      else if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; delay = 260; }
      else { ci += del ? -1 : 1; }
      setTimeout(tick, delay);
    })();
  }

  var yr = document.getElementById('yr');
  if (yr) yr.textContent = new Date().getFullYear();
})();
