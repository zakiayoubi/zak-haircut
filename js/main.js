/* ─────────────────────────────────────────────────────────
   Zak Haircut Barbershop — main.js
───────────────────────────────────────────────────────── */

/* ── CAROUSEL ───────────────────────────────────────────── */
(function() {
  var track   = document.getElementById('carouselTrack');
  var prevBtn = document.getElementById('carouselPrev');
  var nextBtn = document.getElementById('carouselNext');
  var dotsEl  = document.getElementById('carouselDots');

  if (!track) return;

  var slides     = track.querySelectorAll('.carousel__slide');
  var total      = slides.length;
  var current    = 0;
  var autoTimer  = null;
  var touchStartX = 0;

  /* Build dots */
  var dots = [];
  for (var di = 0; di < total; di++) {
    var dot = document.createElement('button');
    dot.className = 'carousel__dot' + (di === 0 ? ' carousel__dot--active' : '');
    dot.setAttribute('aria-label', 'Go to slide ' + (di + 1));
    dot.setAttribute('role', 'tab');
    dot.dataset.index = di;
    dot.addEventListener('click', function() { goTo(parseInt(this.dataset.index)); });
    dotsEl.appendChild(dot);
    dots.push(dot);
  }

  function goTo(index) {
    current = (index + total) % total;
    track.style.transform = 'translateX(-' + (current * 100) + '%)';
    dots.forEach(function(d, i) {
      d.classList.toggle('carousel__dot--active', i === current);
    });
    resetAuto();
  }

  function goNext() { goTo(current + 1); }
  function goPrev() { goTo(current - 1); }

  nextBtn.addEventListener('click', goNext);
  prevBtn.addEventListener('click', goPrev);

  /* Keyboard navigation when carousel is focused */
  track.parentElement.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft')  goPrev();
    if (e.key === 'ArrowRight') goNext();
  });

  /* Touch swipe */
  track.addEventListener('touchstart', function(e) {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });

  track.addEventListener('touchend', function(e) {
    var dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 40) { dx < 0 ? goNext() : goPrev(); }
  }, { passive: true });

  /* Auto-advance every 5 seconds */
  function startAuto() {
    autoTimer = setInterval(goNext, 5000);
  }
  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }
  startAuto();

  /* Pause on hover */
  track.parentElement.addEventListener('mouseenter', function() { clearInterval(autoTimer); });
  track.parentElement.addEventListener('mouseleave', startAuto);
}());

/* ── SCROLL REVEAL ──────────────────────────────────────── */
var revealObs = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach(function(el) {
  revealObs.observe(el);
});

/* ── NAVBAR ─────────────────────────────────────────────── */
var navbar = document.getElementById('navbar');
window.addEventListener('scroll', function() {
  navbar.classList.toggle('navbar--scrolled', window.scrollY > 60);
}, { passive: true });

/* ── MOBILE DRAWER ──────────────────────────────────────── */
var hamburger     = document.getElementById('hamburger');
var drawer        = document.getElementById('drawer');
var drawerOverlay = document.getElementById('drawer-overlay');
var drawerClose   = document.getElementById('drawer-close');

function openDrawer() {
  drawer.classList.add('drawer--open');
  drawerOverlay.classList.add('drawer__overlay--active');
  hamburger.setAttribute('aria-expanded', 'true');
  drawer.setAttribute('aria-hidden', 'false');
}
function closeDrawer() {
  drawer.classList.remove('drawer--open');
  drawerOverlay.classList.remove('drawer__overlay--active');
  hamburger.setAttribute('aria-expanded', 'false');
  drawer.setAttribute('aria-hidden', 'true');
}
hamburger.addEventListener('click', openDrawer);
drawerClose.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);

drawer.querySelectorAll('a').forEach(function(a) {
  a.addEventListener('click', closeDrawer);
});

/* ── TODAY HOURS HIGHLIGHT ──────────────────────────────── */
var todayRow = document.querySelector('.hours__table tr[data-day="' + new Date().getDay() + '"]');
if (todayRow) todayRow.classList.add('today');

/* ── YEAR ───────────────────────────────────────────────── */
var yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();
