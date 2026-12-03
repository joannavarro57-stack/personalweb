/* Shared motion: scroll-scrubbed 3D turns with smoothing, a gentle bob, and carousel arrows.
   Anything marked [data-scrub] moves as its section passes through the viewport:
     data-base="rx ry rz"   resting rotation in degrees
     data-turn="rx ry rz"   extra rotation across the section's pass
     data-x / data-y        extra travel in px across the pass
     data-bob               adds a slow idle float
   Reduced-motion visitors get the resting pose and nothing moves. */
(function () {
  var still = matchMedia("(prefers-reduced-motion: reduce)");

  /* fluid hero background (SMIL): frozen for reduced motion, paused while off screen */
  var fluids = [].slice.call(document.querySelectorAll("svg.fluid"));
  function freeze() { fluids.forEach(function (f) { if (f.pauseAnimations) { f.pauseAnimations(); f.setCurrentTime(0); } }); }
  if (still.matches) freeze();
  still.addEventListener && still.addEventListener("change", function (e) { if (e.matches) freeze(); else fluids.forEach(function (f) { f.unpauseAnimations && f.unpauseAnimations(); }); });
  if ("IntersectionObserver" in window) {
    var fio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (still.matches || !e.target.pauseAnimations) return; e.isIntersecting ? e.target.unpauseAnimations() : e.target.pauseAnimations(); });
    });
    fluids.forEach(function (f) { fio.observe(f); });
  }

  /* carousels work for everyone */
  document.querySelectorAll("[data-carousel]").forEach(function (box) {
    var list = box.querySelector("[data-track]"), prev = box.querySelector("[data-prev]"), next = box.querySelector("[data-next]");
    if (!list || !prev || !next) return;
    function step() { var c = list.firstElementChild; return c ? c.getBoundingClientRect().width + 16 : 280; }
    function sync() {
      prev.disabled = list.scrollLeft < 4;
      next.disabled = list.scrollLeft + list.clientWidth > list.scrollWidth - 4;
    }
    prev.addEventListener("click", function () { list.scrollBy({ left: -step(), behavior: still.matches ? "auto" : "smooth" }); });
    next.addEventListener("click", function () { list.scrollBy({ left: step(), behavior: still.matches ? "auto" : "smooth" }); });
    list.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync); sync();
  });

  var els = [].slice.call(document.querySelectorAll("[data-scrub]"));
  function nums(s, n) { var a = (s || "").trim().split(/\s+/).map(Number); while (a.length < n) a.push(0); return a.map(function (v) { return v || 0; }); }
  var items = els.map(function (el, i) {
    return { el: el, box: el.closest("[data-scrub-box]") || el.parentElement, base: nums(el.dataset.base, 3), turn: nums(el.dataset.turn, 3),
             x: +el.dataset.x || 0, y: +el.dataset.y || 0, bob: el.hasAttribute("data-bob"), seed: i * 1.7, p: null, on: true };
  });
  function pose(it, p, t) {
    var k = (p - 0.5) * (it.x ? Math.min(1, innerWidth / 1300) : 1), bob = it.bob && t ? Math.sin(t / 1300 + it.seed) * 7 : 0;
    it.el.style.transform = "translate3d(" + (it.x * k).toFixed(1) + "px," + (it.y * k + bob).toFixed(1) + "px,0) rotateX(" +
      (it.base[0] + it.turn[0] * k).toFixed(2) + "deg) rotateY(" + (it.base[1] + it.turn[1] * k).toFixed(2) + "deg) rotateZ(" +
      (it.base[2] + it.turn[2] * k).toFixed(2) + "deg)";
  }
  function target(it) {
    var r = it.box.getBoundingClientRect(), vh = innerHeight;
    return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
  }
  if (!items.length) return;
  if (still.matches) { items.forEach(function (it) { pose(it, 0.5, 0); }); return; }

  var raf = 0;
  function frame(t) {
    var any = false;
    items.forEach(function (it) {
      if (!it.on) return;
      any = true;
      var goal = target(it);
      it.p = it.p === null ? goal : it.p + (goal - it.p) * 0.085;
      pose(it, it.p, t);
    });
    raf = any ? requestAnimationFrame(frame) : 0; /* idle when nothing animated is on screen */
  }
  function wake() { if (!raf && !still.matches) raf = requestAnimationFrame(frame); }
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { items.forEach(function (it) { if (it.box === e.target) it.on = e.isIntersecting; }); });
      wake();
    }, { rootMargin: "120px 0px" });
    items.forEach(function (it) { io.observe(it.box); });
  }
  wake();
  still.addEventListener && still.addEventListener("change", function (e) {
    if (e.matches) { cancelAnimationFrame(raf); items.forEach(function (it) { pose(it, 0.5, 0); }); }
  });
})();
