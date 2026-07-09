
var hamburger  = document.querySelector('.hamburger');
var mobileMenu = document.querySelector('.mobile-menu');

if (hamburger && mobileMenu) {

  hamburger.addEventListener('click', function () {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

var fadeObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.12   
});

document.querySelectorAll('.fade-up').forEach(function (el) {
  fadeObserver.observe(el);
});

window.uwuObserver = fadeObserver;
