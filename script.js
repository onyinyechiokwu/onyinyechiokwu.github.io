// Mobile menu toggle + footer year. Kept intentionally minimal.
document.getElementById('year').textContent = new Date().getFullYear();

var toggle = document.getElementById('navToggle');
var links = document.getElementById('navLinks');

toggle.addEventListener('click', function () {
  var open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

links.addEventListener('click', function (e) {
  if (e.target.tagName === 'A') {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
});
