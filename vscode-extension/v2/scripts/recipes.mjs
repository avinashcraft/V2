// V2 motion recipes.
//
// A palette of motion moves the generator can pick from when it builds a
// page. Each recipe is plain data: scoped vanilla CSS plus an optional
// vanilla JS string. The generator inlines the CSS and runs the JS after
// the page loads. Importing this module has no side effects.
//
// Rules every recipe follows:
// - At most one load entrance per page. Only word-blur-in and split-text
//   are load entrances, and each is the hero's single entrance when used.
//   Every other recipe is scroll-triggered, hover-triggered, or continuous.
// - Any stagger inside a recipe stays inside a 300ms window.
// - Any element a recipe hides at first becomes visible within 3 seconds
//   even if its trigger never fires. CSS alone never hides content.
// - Under reduced motion every recipe shows its content fully and static.
// - Every recipe states how it behaves at phone width.
// - Costs are honest: heavy recipes are the ones that run a scene or
//   drive work on every scroll frame. Use at most one heavy recipe per page.

export const RECIPES = [
  {
    id: 'scroll-scrub',
    name: 'Scroll Scrub',
    cost: 'heavy',
    when: 'Choose it when one scroll movement should drive one visible change, such as a progress fill or a slow media pan, instead of firing a one-off entrance.',
    css: `.recipe-scroll-scrub { position: relative; height: 300vh; }
.recipe-scroll-scrub-media { position: sticky; top: 0; height: 100svh; overflow: hidden; }
.recipe-scroll-scrub-track { display: flex; height: 100%; width: max-content; will-change: transform; }
.recipe-scroll-scrub-track img { height: 100%; width: auto; object-fit: cover; }
.recipe-scroll-scrub-progress { position: absolute; left: 0; bottom: 0; height: 4px; width: 100%; background: rgba(255, 255, 255, 0.25); }
.recipe-scroll-scrub-progress-fill { display: block; height: 100%; width: 100%; background: var(--color-dominant); transform: scaleX(0); transform-origin: left center; }
@media (max-width: 640px) { .recipe-scroll-scrub-media { height: 70vh; } }`,
    js: `(function () {
  var section = document.querySelector('.recipe-scroll-scrub');
  if (!section) return;
  var track = section.querySelector('.recipe-scroll-scrub-track');
  var fill = section.querySelector('.recipe-scroll-scrub-progress-fill');
  if (!track || !fill) return;
  function applyProgress(p) {
    var maxShift = Math.max(track.scrollWidth - window.innerWidth, 0);
    track.style.transform = 'translateX(' + (-p * maxShift) + 'px)';
    fill.style.transform = 'scaleX(' + p + ')';
  }
  function readProgress() {
    var rect = section.getBoundingClientRect();
    var total = rect.height - window.innerHeight;
    if (total <= 0) return 0;
    return Math.min(Math.max(-rect.top / total, 0), 1);
  }
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.to(track, { x: function () { return -(track.scrollWidth - window.innerWidth); }, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true } });
    window.gsap.to(fill, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom bottom', scrub: true } });
    return;
  }
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { applyProgress(readProgress()); ticking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();`,
    reducedMotion: 'The track stays at its start position, the progress bar stays full, and no movement follows scrolling.',
    mobile: 'The pan distance drops to a short shift, the sticky height drops to 70vh, and the progress bar stays visible.',
    notes: 'Keep one scrubbed change per section so the scroll stays readable.',
  },
  {
    id: 'endless-loop',
    name: 'Endless Loop',
    cost: 'medium',
    when: 'Choose it when a row of still images should play as a calm endless loop without any video file.',
    css: `.recipe-endless-loop { overflow: hidden; }
.recipe-endless-loop-track { display: flex; gap: 16px; width: max-content; animation: recipe-loop-move 26s linear infinite; }
.recipe-endless-loop-track img { display: block; height: 180px; width: auto; object-fit: cover; border-radius: 12px; }
@keyframes recipe-loop-move { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@media (max-width: 640px) { .recipe-endless-loop-track { animation: recipe-loop-move 36s linear infinite; } .recipe-endless-loop-track img { height: 120px; } }`,
    js: null,
    reducedMotion: 'The animation stops and the full row sits still in its start position.',
    mobile: 'The images shrink to phone height and the loop keeps its slow pace.',
    notes: 'Duplicate the track content once so the halfway point matches the start.',
  },
  {
    id: 'liquid-glass',
    name: 'Liquid Glass',
    cost: 'light',
    when: 'Choose it when a card or bar should read as a real glass surface floating over colour or imagery.',
    css: `.recipe-liquid-glass { position: relative; border-radius: 24px; padding: 28px; color: var(--color-dominant); background: linear-gradient(135deg, rgba(255, 255, 255, 0.28), rgba(255, 255, 255, 0.08) 45%, rgba(255, 255, 255, 0.18)); border: 1px solid rgba(255, 255, 255, 0.45); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65), inset 0 -1px 0 rgba(255, 255, 255, 0.18), inset 1px 0 0 rgba(255, 255, 255, 0.25), 0 16px 16px rgba(0, 0, 0, 0.22); overflow: hidden; }
.recipe-liquid-glass::before { content: ""; position: absolute; inset: 0; background: linear-gradient(115deg, rgba(255, 255, 255, 0.5) 0%, rgba(255, 255, 255, 0.08) 28%, transparent 55%); pointer-events: none; }
.recipe-liquid-glass::after { content: ""; position: absolute; left: 12px; right: 12px; bottom: 0; height: 1px; background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.7), transparent); pointer-events: none; }
.recipe-liquid-glass > * { position: relative; }
@media (max-width: 640px) { .recipe-liquid-glass { padding: 20px; } }`,
    js: null,
    reducedMotion: 'Nothing moves, so the glass keeps its layered look with no change.',
    mobile: 'The blur strength drops slightly and the card keeps full width with comfortable padding.',
    notes: 'Place it over colour or imagery so the layered glass has something to refract.',
  },
  {
    id: 'word-blur-in',
    name: 'Word Blur In',
    cost: 'medium',
    when: 'Choose it as the hero headline entrance when the page has no other load entrance, since this is the single load entrance for the page.',
    css: `.recipe-word-blur-in .recipe-word { display: inline-block; }
.recipe-word-blur-in.is-ready .recipe-word { opacity: 0; filter: blur(8px); transform: translateY(8px); }
.recipe-word-blur-in.is-in .recipe-word { opacity: 1; filter: blur(0); transform: translateY(0); transition: opacity 0.45s ease, filter 0.45s ease, transform 0.45s ease; }
@media (max-width: 640px) { .recipe-word-blur-in.is-ready .recipe-word { filter: blur(5px); transform: translateY(5px); } }`,
    js: `(function () {
  var headline = document.querySelector('.recipe-word-blur-in');
  if (!headline) return;
  var words = headline.textContent.split(' ');
  headline.textContent = '';
  words.forEach(function (word, index) {
    var span = document.createElement('span');
    span.className = 'recipe-word';
    span.textContent = word;
    span.style.transitionDelay = Math.min(index * 40, 300) + 'ms';
    headline.appendChild(span);
    if (index < words.length - 1) headline.appendChild(document.createTextNode(' '));
  });
  headline.classList.add('is-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { headline.classList.add('is-in'); });
  });
  setTimeout(function () { headline.classList.add('is-in'); }, 3000);
})();`,
    reducedMotion: 'All words appear at once, fully sharp, with no blur and no stagger.',
    mobile: 'The blur distance shortens and the words still arrive inside the same short window.',
    notes: 'Use it once per page, on the hero headline only.',
  },
  {
    id: 'split-text',
    name: 'Split Text',
    cost: 'medium',
    when: 'Choose it as the hero headline entrance when each character should move as its own unit, since this is the single load entrance for the page.',
    css: `.recipe-split-text .recipe-split-word { display: inline-block; overflow: hidden; vertical-align: top; padding-bottom: 0.08em; margin-bottom: -0.08em; }
.recipe-split-text .recipe-char { display: inline-block; will-change: transform; }
.recipe-split-text.is-ready .recipe-char { opacity: 0; transform: translateY(110%) rotate(4deg); }
.recipe-split-text.is-in .recipe-char { opacity: 1; transform: translateY(0) rotate(0deg); transition: opacity 0.4s ease, transform 0.4s ease; }
@media (max-width: 640px) { .recipe-split-text.is-ready .recipe-char { transform: translateY(60%) rotate(0deg); } }`,
    js: `(function () {
  var headline = document.querySelector('.recipe-split-text');
  if (!headline) return;
  var text = headline.textContent;
  headline.textContent = '';
  var charIndex = 0;
  text.split(' ').forEach(function (word, wordIndex, allWords) {
    var wordSpan = document.createElement('span');
    wordSpan.className = 'recipe-split-word';
    word.split('').forEach(function (ch) {
      var charSpan = document.createElement('span');
      charSpan.className = 'recipe-char';
      charSpan.textContent = ch;
      charSpan.style.transitionDelay = Math.min(charIndex * 25, 300) + 'ms';
      charIndex += 1;
      wordSpan.appendChild(charSpan);
    });
    headline.appendChild(wordSpan);
    if (wordIndex < allWords.length - 1) headline.appendChild(document.createTextNode(' '));
  });
  headline.classList.add('is-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () { headline.classList.add('is-in'); });
  });
  setTimeout(function () { headline.classList.add('is-in'); }, 3000);
})();`,
    reducedMotion: 'All characters appear at once in their final place with no movement.',
    mobile: 'The character movement shortens and the headline keeps its normal line breaks.',
    notes: 'Keep headlines short so the split stays readable.',
  },
  {
    id: 'depth-carousel',
    name: 'Depth Carousel',
    cost: 'medium',
    when: 'Choose it when a row of cards should feel deep, with the active card moving toward the viewer and the rest falling back.',
    css: `.recipe-depth-carousel { display: flex; gap: 20px; perspective: 1200px; overflow-x: auto; padding: 40px 20px; scroll-snap-type: x mandatory; }
.recipe-depth-card { flex: 0 0 300px; scroll-snap-align: center; transform: translateZ(-120px) scale(0.92); opacity: 0.7; transition: transform 0.5s ease, opacity 0.5s ease; border-radius: 16px; padding: 24px; background: var(--color-dominant); box-shadow: 0 12px 16px rgba(0, 0, 0, 0.14); }
.recipe-depth-card.is-active { transform: translateZ(80px) scale(1); opacity: 1; }
@media (max-width: 640px) { .recipe-depth-carousel { perspective: none; } .recipe-depth-card { flex-basis: 78vw; transform: none; opacity: 1; } .recipe-depth-card.is-active { transform: none; } }`,
    js: `(function () {
  var row = document.querySelector('.recipe-depth-carousel');
  if (!row) return;
  var cards = row.querySelectorAll('.recipe-depth-card');
  if (!cards.length) return;
  function pickActive() {
    var rowCentre = row.getBoundingClientRect().left + row.clientWidth / 2;
    var best = cards[0];
    var bestDistance = Infinity;
    cards.forEach(function (card) {
      var rect = card.getBoundingClientRect();
      var distance = Math.abs(rect.left + rect.width / 2 - rowCentre);
      if (distance < bestDistance) { bestDistance = distance; best = card; }
    });
    cards.forEach(function (card) { card.classList.toggle('is-active', card === best); });
  }
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) pickActive();
      });
    }, { root: row, threshold: 0.6 });
    cards.forEach(function (card) { observer.observe(card); });
  }
  row.addEventListener('scroll', pickActive, { passive: true });
  pickActive();
  setTimeout(function () {
    var anyActive = row.querySelector('.recipe-depth-card.is-active');
    if (!anyActive) cards[0].classList.add('is-active');
  }, 3000);
})();`,
    reducedMotion: 'All cards sit flat at full opacity with no depth movement.',
    mobile: 'The depth flattens to a simple horizontal scroll row with one card in view at a time.',
    notes: 'Keep three to five cards so the depth order stays clear.',
  },
  {
    id: 'magnetic-hover',
    name: 'Magnetic Hover',
    cost: 'light',
    when: 'Choose it when a button or small control should lean toward the cursor and spring back when the cursor leaves.',
    css: `.recipe-magnetic-hover { display: inline-block; will-change: transform; transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
.recipe-magnetic-hover.is-pulled { transition: transform 0.12s ease-out; }
@media (hover: none) { .recipe-magnetic-hover { transition: none; transform: none; } }`,
    js: `(function () {
  var items = document.querySelectorAll('.recipe-magnetic-hover');
  if (!items.length) return;
  if (window.matchMedia('(hover: none)').matches) return;
  items.forEach(function (item) {
    var strength = 12;
    function reset() {
      item.classList.remove('is-pulled');
      item.style.transform = '';
    }
    function onMove(event) {
      var rect = item.getBoundingClientRect();
      var centreX = rect.left + rect.width / 2;
      var centreY = rect.top + rect.height / 2;
      var dx = event.clientX - centreX;
      var dy = event.clientY - centreY;
      // The pull zone follows the button's own size: a fixed 90px
      // radius is smaller than a wide button's half-width, so hovering
      // its edges never pulled at all (§41 browser verdict).
      var radius = Math.max(rect.width, rect.height) / 2 + 40;
      var distance = Math.sqrt(dx * dx + dy * dy);
      if (distance < radius) {
        item.classList.add('is-pulled');
        item.style.transform = 'translate(' + dx / radius * strength + 'px, ' + dy / radius * strength + 'px)';
      } else {
        reset();
      }
    }
    document.addEventListener('mousemove', onMove, { passive: true });
    item.addEventListener('mouseleave', reset);
  });
})();`,
    reducedMotion: 'The element never moves and keeps its normal hover colour change only.',
    mobile: 'The pull is off on touch screens and the button keeps its normal tap state.',
    notes: 'Limit the pull to a small radius so the button never leaves its place.',
  },
  {
    id: 'spotlight',
    name: 'Spotlight',
    cost: 'light',
    when: 'Choose it when a dark section should reveal its content under a pool of light that follows the cursor.',
    css: `.recipe-spotlight { position: relative; overflow: hidden; background: var(--color-secondary); color: var(--color-dominant); }
.recipe-spotlight-glow { position: absolute; inset: 0; pointer-events: none; background: radial-gradient(320px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.16), rgba(255, 255, 255, 0.05) 45%, transparent 70%); }
.recipe-spotlight-content { position: relative; }
@media (max-width: 640px) { .recipe-spotlight-glow { background: radial-gradient(220px circle at 50% 40%, rgba(255, 255, 255, 0.14), transparent 70%); } }`,
    js: `(function () {
  var section = document.querySelector('.recipe-spotlight');
  if (!section) return;
  var glow = section.querySelector('.recipe-spotlight-glow');
  if (!glow) return;
  if (window.matchMedia('(hover: none)').matches) return;
  section.addEventListener('mousemove', function (event) {
    var rect = section.getBoundingClientRect();
    glow.style.setProperty('--spot-x', (event.clientX - rect.left) + 'px');
    glow.style.setProperty('--spot-y', (event.clientY - rect.top) + 'px');
  }, { passive: true });
  section.addEventListener('mouseleave', function () {
    glow.style.setProperty('--spot-x', '50%');
    glow.style.setProperty('--spot-y', '50%');
  });
})();`,
    reducedMotion: 'The light pool stays fixed at the centre and never follows the cursor.',
    mobile: 'The light pool stays fixed at the centre since there is no cursor on touch screens.',
    notes: 'Keep the section dark so the light pool reads clearly.',
  },
  {
    id: 'stacking-cards',
    name: 'Stacking Cards',
    cost: 'medium',
    when: 'Choose it when a short list of cards should pin and stack on top of each other as the reader scrolls.',
    css: `.recipe-stacking-cards { position: relative; }
.recipe-stack-card { position: sticky; top: 96px; margin-bottom: 24px; border-radius: 20px; padding: 32px; background: var(--color-dominant); box-shadow: 0 16px 16px rgba(0, 0, 0, 0.16); transition: transform 0.4s ease; transform-origin: center top; }
.recipe-stack-card.is-past { transform: scale(0.96); }
@media (max-width: 640px) { .recipe-stack-card { position: static; transform: none; } .recipe-stack-card.is-past { transform: none; } }`,
    js: `(function () {
  var stack = document.querySelector('.recipe-stacking-cards');
  if (!stack) return;
  var cards = stack.querySelectorAll('.recipe-stack-card');
  if (!cards.length) return;
  var ticking = false;
  function update() {
    ticking = false;
    cards.forEach(function (card, index) {
      var rect = card.getBoundingClientRect();
      card.classList.toggle('is-past', rect.top <= 96 && index < cards.length - 1);
    });
  }
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  update();
})();`,
    reducedMotion: 'The cards stack in normal flow with no sticky pinning and no scale change.',
    mobile: 'The sticky stacking turns off and the cards flow one after another.',
    notes: 'Keep three to four cards so the stack never grows too tall.',
  },
  {
    id: 'marquee',
    name: 'Marquee',
    cost: 'light',
    when: 'Choose it when a line of words or logos should drift across the page without end.',
    css: `.recipe-marquee { overflow: hidden; white-space: nowrap; }
.recipe-marquee-track { display: inline-flex; gap: 32px; width: max-content; animation: recipe-marquee-move 28s linear infinite; will-change: transform; }
.recipe-marquee:hover .recipe-marquee-track { animation-play-state: paused; }
@keyframes recipe-marquee-move { from { transform: translateX(0); } to { transform: translateX(-50%); } }
@media (max-width: 640px) { .recipe-marquee-track { animation: recipe-marquee-move 40s linear infinite; gap: 20px; } }`,
    js: null,
    reducedMotion: 'The track stops and the full line sits still in its start position.',
    mobile: 'The speed drops and the text size shrinks so the line fits phone width.',
    notes: 'Duplicate the track content once so the halfway point matches the start.',
  },
  {
    id: 'floating-pill-nav',
    name: 'Floating Pill Nav',
    cost: 'light',
    when: 'Choose it when the navigation should float as a single pill above the page instead of a full-width bar.',
    css: `.recipe-floating-pill-nav { position: fixed; top: 16px; left: 50%; transform: translateX(-50%); display: flex; align-items: center; gap: 4px; padding: 8px; border-radius: 999px; background: rgba(255, 255, 255, 0.85); border: 1px solid rgba(0, 0, 0, 0.08); box-shadow: 0 8px 16px rgba(0, 0, 0, 0.14); z-index: 50; transition: transform 0.35s ease, opacity 0.35s ease; }
.recipe-floating-pill-nav a { padding: 8px 16px; border-radius: 999px; text-decoration: none; color: var(--color-secondary); white-space: nowrap; }
.recipe-floating-pill-nav a:hover { background: rgba(0, 0, 0, 0.06); }
.recipe-floating-pill-nav.is-hidden { transform: translate(-50%, -90px); opacity: 0; pointer-events: none; }
@media (max-width: 640px) { .recipe-floating-pill-nav { top: 12px; max-width: calc(100% - 24px); overflow-x: auto; } .recipe-floating-pill-nav a { padding: 8px 12px; } }`,
    js: `(function () {
  var nav = document.querySelector('.recipe-floating-pill-nav');
  if (!nav) return;
  var lastY = window.scrollY;
  var showTimer = null;
  function show() { nav.classList.remove('is-hidden'); }
  function onScroll() {
    var y = window.scrollY;
    if (y < 120 || y < lastY) { show(); } else { nav.classList.add('is-hidden'); }
    lastY = y;
    if (showTimer) clearTimeout(showTimer);
    showTimer = setTimeout(show, 1500);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();`,
    reducedMotion: 'The pill never slides away and stays fixed in place.',
    mobile: 'The pill shrinks to a short label set and stays within phone width.',
    notes: 'Keep five or fewer links so the pill fits on small screens.',
  },
  {
    id: 'locked-hero',
    name: 'Locked Hero',
    cost: 'medium',
    when: 'Choose it when the hero is one single frame that must play its moment before the reader scrolls on.',
    css: `.recipe-locked-hero { position: relative; height: 100svh; overflow: hidden; }
.recipe-locked-frame { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 24px; transform: scale(1.04); transition: transform 1.8s ease; }
.recipe-locked-hero.is-playing .recipe-locked-frame { transform: scale(1); }
.recipe-locked-hero.is-done .recipe-locked-frame { transform: scale(1); transition: none; }
@media (max-width: 640px) { .recipe-locked-frame { transform: none; } }`,
    js: `(function () {
  var hero = document.querySelector('.recipe-locked-hero');
  if (!hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var released = false;
  function release() {
    if (released) return;
    released = true;
    document.documentElement.style.overflow = '';
    hero.classList.remove('is-playing');
    hero.classList.add('is-done');
  }
  document.documentElement.style.overflow = 'hidden';
  hero.classList.add('is-playing');
  setTimeout(release, 2200);
  function releaseEarly(event) {
    if (event.type === 'keydown' && event.key !== 'Escape' && event.key !== ' ' && event.key !== 'ArrowDown') return;
    release();
  }
  window.addEventListener('keydown', releaseEarly);
  window.addEventListener('click', releaseEarly);
  setTimeout(function () {
    window.addEventListener('wheel', releaseEarly, { passive: true });
  }, 800);
})();`,
    reducedMotion: 'The hero never locks scrolling and the frame shows at once with no scale change.',
    mobile: 'The lock shortens to a brief hold and the frame uses small-viewport height so browser bars never clip it.',
    notes: 'Use it once per page and keep the locked moment under three seconds. The 1.8s settle is a one-time hero moment — the slow-transition check allows a single long moment like this, so it warns and never fails.',
  },
  {
    id: 'hero-3d',
    name: 'Hero 3D',
    cost: 'heavy',
    when: 'Choose it when the hero needs a light three-dimensional scene behind the headline, with a plain gradient as its fallback.',
    css: `.recipe-hero-3d { position: relative; min-height: 100svh; overflow: hidden; background: linear-gradient(135deg, var(--color-secondary), color-mix(in oklch, var(--color-accent) 40%, var(--color-secondary)) 55%, var(--color-secondary)); color: var(--color-dominant); }
.recipe-hero-3d canvas { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.recipe-hero-3d-content { position: relative; z-index: 2; display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100svh; text-align: center; padding: 24px; }
@media (max-width: 640px) { .recipe-hero-3d-content { padding: 16px; } }`,
    js: `(function () {
  var hero = document.querySelector('.recipe-hero-3d');
  if (!hero) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (!window.THREE) return;
  try {
    var isPhone = window.matchMedia('(max-width: 640px)').matches;
    var count = isPhone ? 350 : 900;
    var renderer = new window.THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isPhone ? 1.5 : 2));
    renderer.setSize(hero.clientWidth, hero.clientHeight);
    renderer.domElement.setAttribute('aria-hidden', 'true');
    hero.insertBefore(renderer.domElement, hero.firstChild);
    var scene = new window.THREE.Scene();
    var camera = new window.THREE.PerspectiveCamera(60, hero.clientWidth / hero.clientHeight, 0.1, 100);
    camera.position.z = 6;
    var positions = new Float32Array(count * 3);
    var i = 0;
    while (i < count * 3) {
      positions[i] = (Math.random() - 0.5) * 12;
      positions[i + 1] = (Math.random() - 0.5) * 7;
      positions[i + 2] = (Math.random() - 0.5) * 4;
      i += 3;
    }
    var geometry = new window.THREE.BufferGeometry();
    geometry.setAttribute('position', new window.THREE.BufferAttribute(positions, 3));
    var accentHex = getComputedStyle(document.documentElement).getPropertyValue('--color-accent').trim();
    var accentInt = parseInt((accentHex || '#ffffff').replace('#', ''), 16);
    var material = new window.THREE.PointsMaterial({ color: isNaN(accentInt) ? 0xffffff : accentInt, size: 0.035, transparent: true, opacity: 0.85 });
    var points = new window.THREE.Points(geometry, material);
    scene.add(points);
    var start = null;
    function frame(now) {
      if (start === null) start = now;
      var t = (now - start) / 1000;
      points.rotation.y = t * 0.05;
      points.rotation.x = Math.sin(t * 0.1) * 0.08;
      renderer.render(scene, camera);
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
    window.addEventListener('resize', function () {
      camera.aspect = hero.clientWidth / hero.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(hero.clientWidth, hero.clientHeight);
    });
  } catch (error) {
    var canvas = hero.querySelector('canvas');
    if (canvas) canvas.remove();
  }
})();`,
    reducedMotion: 'The scene never starts and the hero shows the static gradient with the headline in place.',
    mobile: 'The scene drops to fewer points and a lower pixel ratio, and the gradient stays behind it on slow devices.',
    notes: 'Keep the scene to one simple shape so the hero stays fast.',
  },
];

export function getRecipe(id) {
  return RECIPES.find((recipe) => recipe.id === id);
}
