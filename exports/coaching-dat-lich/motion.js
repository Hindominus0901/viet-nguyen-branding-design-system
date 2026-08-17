/* Reveal on scroll — chờ Babel render xong rồi gắn. */
function coachingMotion() {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: .06 });
  document.querySelectorAll('.rv').forEach(function (n) {
    io.observe(n);
    if (n.getBoundingClientRect().top < innerHeight) {
      requestAnimationFrame(function () { n.classList.add('in'); io.unobserve(n); });
    }
  });
}

(function wait(n) {
  if (document.getElementById('root') && document.getElementById('root').childNodes.length) {
    coachingMotion();
    return;
  }
  if (n > 80) return;
  setTimeout(function () { wait(n + 1); }, 120);
})(0);
