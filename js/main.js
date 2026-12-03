/* ENGLISH ROSE GARDEN — campaign page (vanilla JS, no dependencies) */
(function () {
  'use strict';
  var body = document.body;
  var loader = document.getElementById('loader');
  var hero = document.getElementById('hero');
  var nav = document.getElementById('nav');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var entered = false;

  /* ---------- 1. Preloader: logo first, then everything pops in ---------- */
  function runLoader() {
    loader.classList.add('is-run');
  }
  var imgs = Array.prototype.slice.call(loader.querySelectorAll('img'));
  var pending = imgs.filter(function (i) { return !i.complete; });
  var started = false;
  function start() { if (!started) { started = true; runLoader(); } }
  if (!pending.length) { start(); }
  else {
    var left = pending.length;
    pending.forEach(function (i) {
      var done = function () { if (--left <= 0) start(); };
      i.addEventListener('load', done); i.addEventListener('error', done);
    });
    setTimeout(start, 2500); // never block on a slow image
  }

  /* ---------- Enter: loader -> hero ---------- */
  function enter() {
    if (entered) return;
    entered = true;
    loader.classList.add('is-out');
    body.classList.remove('is-loading');
    window.scrollTo(0, 0);
    setTimeout(function () {
      body.classList.add('is-ready');
      hero.classList.add('is-play');      // roses -> logo -> texts -> Discover
    }, reduce ? 0 : 500);
    setTimeout(function () { loader.style.display = 'none'; }, 1300);
  }
  document.getElementById('enterBtn').addEventListener('click', enter);

  /* ---------- Smooth anchor scrolling (incl. Discover arrow) ---------- */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute('href');
    var target = id.length > 1 && document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    history.replaceState(null, '', id);
  });

  /* ---------- Scroll reveal (plays once) ---------- */
  var anim = document.querySelectorAll('[data-anim]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -6% 0px' });
    anim.forEach(function (el) { io.observe(el); });
  } else {
    anim.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- Parallax (transform only, rAF-throttled) ---------- */
  var par = Array.prototype.slice.call(document.querySelectorAll('[data-parallax]'));
  var ticking = false;
  function update() {
    var vh = window.innerHeight;
    par.forEach(function (el) {
      var r = el.parentNode.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      var off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-parallax'));
      el.style.transform = 'translate3d(0,' + (-off).toFixed(1) + 'px,0)';
    });
    nav.classList.toggle('is-scrolled', window.scrollY > 40);
    ticking = false;
  }
  if (!reduce) {
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Nav: highlight current section ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__pill a'));
  var map = {};
  links.forEach(function (l) { map[l.getAttribute('href').slice(1)] = l; });
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          links.forEach(function (l) { l.classList.remove('is-active'); });
          if (map[en.target.id]) map[en.target.id].classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });
  }

  /* ---------- Demo buttons: click feedback, never navigate ---------- */
  var toast = document.getElementById('toast');
  var tt;
  document.querySelectorAll('[data-demo]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.preventDefault();
      b.classList.remove('is-pressed'); void b.offsetWidth; b.classList.add('is-pressed');
      toast.classList.add('is-show');
      clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('is-show'); }, 1800);
    });
  });
})();
