// ─── HERO TYPEWRITER ──────────────────────────
(function() {
  const el = document.getElementById('hero-typewriter');
  if (!el) return;

  // Each phrase: array of { text, gold } segments per line, separated by null for <br>
  const phrases = [
    [
      { text: 'Adventures That', gold: false },
      null,
      { text: 'Change Everything.', gold: true }
    ],
    [
      { text: 'Some trips you plan.', gold: false },
      null,
      { text: 'Some trips plan you.', gold: true }
    ]
  ];

  // Flatten each phrase into a typed string with a sentinel \n for line breaks
  // We'll type char by char, rendering white until \n then gold
  const PAUSE = 2200;   // ms to hold after fully typed
  const TYPE_SPD = 65;  // ms per char while typing
  const ERASE_SPD = 30; // ms per char while erasing

  let phraseIdx = 0;

  function buildHTML(phrase, visibleChars) {
    // Flatten phrase segments into plain chars with metadata
    let chars = [];
    for (const seg of phrase) {
      if (seg === null) { chars.push({ ch: '\n', gold: false }); continue; }
      for (const ch of seg.text) chars.push({ ch, gold: seg.gold });
    }
    let html = '';
    let inGold = false;
    for (let i = 0; i < Math.min(visibleChars, chars.length); i++) {
      const { ch, gold } = chars[i];
      if (ch === '\n') {
        if (inGold) { html += '</span>'; inGold = false; }
        html += '<br>';
        continue;
      }
      if (gold && !inGold) { html += '<span class="tw-gold">'; inGold = true; }
      if (!gold && inGold) { html += '</span>'; inGold = false; }
      html += ch === ' ' ? '&nbsp;' : ch.replace(/&/g,'&amp;').replace(/</g,'&lt;');
    }
    if (inGold) html += '</span>';
    return { html, total: chars.length };
  }

  function run() {
    const phrase = phrases[phraseIdx];
    let visible = 0;
    let { total } = buildHTML(phrase, 0);

    function type() {
      visible++;
      const { html } = buildHTML(phrase, visible);
      el.innerHTML = html;
      if (visible < total) {
        setTimeout(type, TYPE_SPD);
      } else {
        setTimeout(erase, PAUSE);
      }
    }

    function erase() {
      visible--;
      const { html } = buildHTML(phrase, visible);
      el.innerHTML = html;
      if (visible > 0) {
        setTimeout(erase, ERASE_SPD);
      } else {
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(run, 400);
      }
    }

    type();
  }

  run();
})();

// ─── NAVBAR SCROLL ────────────────────────────
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ─── PARALLAX PLANE SKETCHES ─────────────────
(function() {
  const sketches = document.querySelectorAll('.hf-sketch');
  if (!sketches.length) return;

  // scroll drift per pixel of page scroll
  const scrollSpeeds = [0.10, -0.07, 0.08, -0.09, 0.06, -0.11, 0.09, -0.05, 0.07, -0.08, 0.10, -0.06, 0.08, -0.07, 0.05];
  // cursor follow strength (all positive = all planes follow cursor)
  const cursorDepths = [0.80, 0.55, 0.70, 0.45, 0.60, 0.75, 0.40, 0.65, 0.55, 0.50, 0.70, 0.55, 0.65, 0.50, 0.40];
  // float amplitude (px) and period (seconds) per plane
  const floatAmps    = [10, 8, 12, 9, 11, 7, 10, 9, 8, 11, 10, 8, 12, 9, 10];
  const floatPeriods = [7,  9,  8, 10, 11, 8,  9, 7, 10,  8,  9, 11,  7, 10,  8];

  // store inline transform (e.g. scaleX(-1)) set at authoring time
  sketches.forEach(el => { el.dataset.baseTransform = el.style.transform || ''; });

  let scrollY = 0, cursorX = 0, cursorY = 0;
  const t0 = performance.now();

  function loop(now) {
    const t = (now - t0) / 1000;
    sketches.forEach((el, i) => {
      const base  = el.dataset.baseTransform;
      const sy    = scrollY  * scrollSpeeds[i % scrollSpeeds.length];
      const cx    = cursorX  * cursorDepths[i % cursorDepths.length] * window.innerWidth  * 0.28;
      const cy    = cursorY  * cursorDepths[i % cursorDepths.length] * window.innerHeight * 0.22;
      const phase = (i * 2.09) % (Math.PI * 2);
      const fy    = Math.sin(t / floatPeriods[i % floatPeriods.length] * Math.PI * 2 + phase) * floatAmps[i % floatAmps.length];
      const fr    = Math.sin(t / floatPeriods[i % floatPeriods.length] * Math.PI * 2 + phase) * 1.5;
      const tf    = `translate(${cx.toFixed(1)}px,${(sy+cy+fy).toFixed(1)}px) rotate(${fr.toFixed(2)}deg)`;
      el.style.transform = base ? `${base} ${tf}` : tf;
    });
    requestAnimationFrame(loop);
  }

  window.addEventListener('scroll',    () => { scrollY = window.scrollY; }, { passive: true });
  window.addEventListener('mousemove', e => {
    cursorX = (e.clientX / window.innerWidth  - 0.5) * 2;
    cursorY = (e.clientY / window.innerHeight - 0.5) * 2;
  }, { passive: true });

  requestAnimationFrame(loop);
})();

// ─── ACTIVE NAV LINK ─────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
// Pages that aren't in the menu light up the section they belong to.
const navSection = /^(dest-|search|outbound-tours)/.test(currentPage) ? 'destinations.html'
  : /^blog-/.test(currentPage) ? 'blog.html'
  : currentPage === 'flights.html' ? 'services.html'
  : currentPage;
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === navSection || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

// ─── MOBILE NAV ──────────────────────────────
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  const navbar = document.querySelector('.navbar');
  navToggle.setAttribute('aria-expanded', 'false');
  const setMenu = (open) => {
    navLinks.classList.toggle('open', open);
    navbar && navbar.classList.toggle('menu-open', open);
    document.body.classList.toggle('menu-lock', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) {
      // Only one panel at a time: close any search dropdowns.
      document.querySelectorAll('.dest-dropdown, .search-dropdown, #date-dropdown, #travelers-dropdown, #dest-dropdown-list').forEach(d => d.classList.remove('active'));
      document.activeElement && document.activeElement.blur && document.activeElement.blur();
    }
  };
  navToggle.addEventListener('click', (e) => { e.stopPropagation(); setMenu(!navLinks.classList.contains('open')); });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  window.addEventListener('resize', () => { if (innerWidth > 768) setMenu(false); });
}

// ─── SEARCH BAR ──────────────────────────────
const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
let selectedYear = new Date().getFullYear();
let selectedMonth = null;
let adults = 2;
let children = 0;
let infants = 0;

// Destination data — organized by region (G Adventures style)
const destinationRegions = [
  {
    name: 'Sri Lanka',
    tagline: 'The pearl of the Indian Ocean',
    destinations: [
      { name: 'Sri Lanka',     badge: 'Top Seller' },
      { name: 'Colombo',       badge: null },
      { name: 'Kandy',         badge: null },
      { name: 'Sigiriya',      badge: 'Popular' },
      { name: 'Ella',          badge: null },
      { name: 'Galle',         badge: null },
    ]
  },
  {
    name: 'Asia',
    tagline: 'Ancient temples, vibrant cities, world-class cuisine',
    destinations: [
      { name: 'Bali',          badge: 'Popular' },
      { name: 'Thailand',      badge: null },
      { name: 'Bangkok',       badge: null },
      { name: 'Japan',         badge: 'Top Seller' },
      { name: 'Tokyo',         badge: null },
      { name: 'Singapore',     badge: null },
      { name: 'Kuala Lumpur',  badge: null },
      { name: 'Vietnam',       badge: 'Trending' },
      { name: 'India',         badge: null },
    ]
  },
  {
    name: 'Indian Ocean',
    tagline: 'Crystal lagoons and luxury island retreats',
    destinations: [
      { name: 'Maldives',      badge: 'Top Seller' },
    ]
  },
  {
    name: 'Middle East',
    tagline: 'Ancient wonders and dazzling modernity',
    destinations: [
      { name: 'Dubai',         badge: 'Popular' },
      { name: 'Turkey',        badge: 'Trending' },
    ]
  },
  {
    name: 'Africa',
    tagline: 'Safaris, souks and ancient monuments',
    destinations: [
      { name: 'Morocco',       badge: null },
      { name: 'Egypt',         badge: null },
      { name: 'Kenya',         badge: null },
    ]
  },
  {
    name: 'Europe & Oceania',
    tagline: 'History, islands and breathtaking landscapes',
    destinations: [
      { name: 'Paris',         badge: null },
      { name: 'Santorini',     badge: 'Popular' },
      { name: 'New Zealand',   badge: null },
    ]
  },
];

function initSearch() {
  // Pages may call this as well as main.js; binding twice made the fields toggle open and shut in one click.
  if (initSearch.done) return;
  initSearch.done = true;
  const dateField = document.getElementById('date-field');
  const travelersField = document.getElementById('travelers-field');
  const dateDropdown = document.getElementById('date-dropdown');
  const travelersDropdown = document.getElementById('travelers-dropdown');
  const destInput = document.getElementById('dest-input');
  const destDropdown = document.getElementById('dest-dropdown-list');

  if (!dateField) return;

  renderDateDropdown();
  renderTravelersDropdown();

  // ── Destination dropdown ──
  if (destInput && destDropdown) {
    let highlightIdx = -1;

    function badgeHtml(badge) {
      if (!badge) return '';
      const cls = badge.toLowerCase().replace(' ', '-');
      return `<span class="dest-badge dest-badge-${cls}">${badge}</span>`;
    }

    function renderDestDropdown(query) {
      const q = (query || '').toLowerCase().trim();

      if (q) {
        // Search mode: flat filtered list across all regions
        const results = [];
        destinationRegions.forEach(region => {
          region.destinations.forEach(d => {
            if (d.name.toLowerCase().includes(q) || region.name.toLowerCase().includes(q)) {
              results.push({ ...d, region: region.name });
            }
          });
        });

        if (results.length === 0) {
          destDropdown.innerHTML = `<div class="dest-no-results">No destinations found for "<strong>${query}</strong>"</div>`;
        } else {
          destDropdown.innerHTML = `
            <div class="dest-section-label">Search results</div>
            ${results.map((d, i) => `
              <div class="dest-result-item" data-idx="${i}" data-name="${d.name}" onmousedown="selectDest('${d.name}')">
                <div class="dest-result-info">
                  <span class="dest-result-name">${highlightMatch(d.name, q)}</span>
                  ${badgeHtml(d.badge)}
                </div>
                <span class="dest-result-region">${d.region}</span>
              </div>
            `).join('')}
          `;
        }
      } else {
        // Browse mode: regional mega panel
        destDropdown.innerHTML = `
          <div class="dest-section-label">Popular destinations</div>
          ${destinationRegions.map(region => `
            <div class="dest-region-block">
              <div class="dest-region-header">
                <span class="dest-region-name">${region.name}</span>
                <span class="dest-region-tagline">${region.tagline}</span>
              </div>
              <div class="dest-region-grid">
                ${region.destinations.map(d => `
                  <div class="dest-place-item" onmousedown="selectDest('${d.name}')">
                    <span class="dest-place-name">${d.name}</span>
                    ${badgeHtml(d.badge)}
                  </div>
                `).join('')}
              </div>
            </div>
          `).join('')}
        `;
      }
      highlightIdx = -1;
    }

    function highlightMatch(text, q) {
      if (!q) return text;
      const idx = text.toLowerCase().indexOf(q);
      if (idx === -1) return text;
      return text.slice(0, idx) + `<mark>${text.slice(idx, idx + q.length)}</mark>` + text.slice(idx + q.length);
    }

    const destClearBtn = document.getElementById('dest-clear');

    function updateDestClear() {
      if (destClearBtn) destClearBtn.style.display = destInput.value ? 'flex' : 'none';
    }

    let destJustClosed = false;
    let destJustOpened = false;
    destInput.addEventListener('mousedown', () => {
      if (destDropdown.classList.contains('active')) {
        destJustClosed = true;
        destDropdown.classList.remove('active');
      } else if (document.activeElement === destInput) {
        // Already focused but dropdown closed — reopen, flag to block document click
        destJustOpened = true;
        setTimeout(() => {
          renderDestDropdown(destInput.value);
          destDropdown.classList.add('active');
          closeOtherDropdowns();
        }, 0);
      }
    });
    destInput.addEventListener('focus', () => {
      if (destJustClosed) { destJustClosed = false; return; }
      renderDestDropdown(destInput.value);
      destDropdown.classList.add('active');
      closeOtherDropdowns();
    });

    destInput.addEventListener('input', () => {
      renderDestDropdown(destInput.value);
      destDropdown.classList.add('active');
      updateDestClear();
    });

    destInput.addEventListener('keydown', (e) => {
      const items = destDropdown.querySelectorAll('.dest-dropdown-item');
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        highlightIdx = Math.min(highlightIdx + 1, items.length - 1);
        items.forEach((el, i) => el.classList.toggle('highlighted', i === highlightIdx));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        highlightIdx = Math.max(highlightIdx - 1, 0);
        items.forEach((el, i) => el.classList.toggle('highlighted', i === highlightIdx));
      } else if (e.key === 'Enter') {
        if (highlightIdx >= 0 && items[highlightIdx]) {
          selectDest(items[highlightIdx].dataset.name);
        } else {
          destDropdown.classList.remove('active');
        }
      } else if (e.key === 'Escape') {
        destDropdown.classList.remove('active');
      }
    });
  }

  function closeOtherDropdowns() {
    dateDropdown?.classList.remove('active');
    travelersDropdown?.classList.remove('active');
  }

  dateField.addEventListener('click', (e) => {
    e.stopPropagation();
    destDropdown?.classList.remove('active');
    dateDropdown.classList.toggle('active');
    travelersDropdown.classList.remove('active');
  });

  travelersField.addEventListener('click', (e) => {
    e.stopPropagation();
    destDropdown?.classList.remove('active');
    travelersDropdown.classList.toggle('active');
    dateDropdown.classList.remove('active');
  });

  document.addEventListener('click', () => {
    if (destJustOpened) { destJustOpened = false; return; }
    dateDropdown.classList.remove('active');
    travelersDropdown.classList.remove('active');
    destDropdown?.classList.remove('active');
  });

  // Clicks inside the dropdowns must not bubble to the field and re-open them.
  [dateDropdown, travelersDropdown].forEach(dd => dd && dd.addEventListener('click', e => e.stopPropagation()));
}

function toggleDateDropdown(e) {
  e.stopPropagation();
  var dd = document.getElementById('date-dropdown');
  var td = document.getElementById('travelers-dropdown');
  var dest = document.getElementById('dest-dropdown-list');
  td && td.classList.remove('active');
  dest && dest.classList.remove('active');
  dd && dd.classList.toggle('active');
}

function toggleTravelersDropdown(e) {
  e.stopPropagation();
  var dd = document.getElementById('date-dropdown');
  var td = document.getElementById('travelers-dropdown');
  var dest = document.getElementById('dest-dropdown-list');
  dd && dd.classList.remove('active');
  dest && dest.classList.remove('active');
  td && td.classList.toggle('active');
}

function buildTripParams(dest) {
  const p = new URLSearchParams();
  if (dest) p.set('q', dest);
  if (selectedMonth !== null && selectedMonth !== undefined && selectedMonth > -1) {
    p.set('month', `${months[selectedMonth]} ${selectedYear}`);
  }
  p.set('adults', adults);
  if (children) p.set('children', children);
  if (infants) p.set('infants', infants);
  return p;
}

function doSearch() {
  const dest = document.getElementById('dest-input')?.value?.trim();
  if (!dest) { document.getElementById('dest-input')?.focus(); return; }
  window.location.href = `search.html?${buildTripParams(dest).toString()}`;
}

function selectDest(name) {
  const input = document.getElementById('dest-input');
  const dropdown = document.getElementById('dest-dropdown-list');
  const clearBtn = document.getElementById('dest-clear');
  if (input) input.value = name;
  if (dropdown) dropdown.classList.remove('active');
  if (clearBtn) clearBtn.style.display = 'flex';
}

function clearDest() {
  const input = document.getElementById('dest-input');
  const dropdown = document.getElementById('dest-dropdown-list');
  const clearBtn = document.getElementById('dest-clear');
  if (input) { input.value = ''; input.focus(); }
  if (clearBtn) clearBtn.style.display = 'none';
  if (dropdown) {
    // re-render regional list and show it
    input && input.dispatchEvent(new Event('focus'));
  }
}

function renderDateDropdown() {
  const dropdown = document.getElementById('date-dropdown');
  if (!dropdown) return;

  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();
  const isPastYear = selectedYear < curYear;
  const canGoBack = selectedYear > curYear;

  dropdown.innerHTML = `
    <div class="year-nav">
      <button onclick="changeYear(-1);event.stopPropagation()" ${!canGoBack ? 'disabled' : ''}>&#8249;</button>
      <strong id="year-label">${selectedYear}</strong>
      <button onclick="changeYear(1);event.stopPropagation()">&#8250;</button>
    </div>
    <div class="month-grid">
      ${months.map((m, i) => {
        const isPast = isPastYear || (selectedYear === curYear && i < curMonth);
        return `<button class="month-btn ${selectedMonth === i ? 'selected' : ''} ${isPast ? 'disabled' : ''}" onclick="selectMonth(${i})">${m}</button>`;
      }).join('')}
    </div>
  `;
}

function changeYear(dir) {
  const curYear = new Date().getFullYear();
  const next = selectedYear + dir;
  if (next < curYear) return;
  selectedYear = next;
  renderDateDropdown();
}

function selectMonth(i) {
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth();
  if (selectedYear === curYear && i < curMonth) selectedYear = curYear + 1;
  selectedMonth = i;
  renderDateDropdown();
  const dateValue = document.getElementById('date-display');
  if (dateValue) { dateValue.textContent = `${months[i]} ${selectedYear}`; dateValue.classList.add('selected'); }
  document.getElementById('date-dropdown')?.classList.remove('active');
}

function renderTravelersDropdown() {
  const dropdown = document.getElementById('travelers-dropdown');
  if (!dropdown) return;

  dropdown.innerHTML = `
    <div class="travelers-counter">
      <div class="counter-row">
        <div>
          <div class="counter-label">Adults</div>
          <div class="counter-sub">Age 18+</div>
        </div>
        <div class="counter-controls">
          <button class="counter-btn" onclick="changeCount('adults', -1);event.stopPropagation()">−</button>
          <span class="counter-num" id="adults-count">${adults}</span>
          <button class="counter-btn" onclick="changeCount('adults', 1);event.stopPropagation()">+</button>
        </div>
      </div>
      <div class="counter-row">
        <div>
          <div class="counter-label">Children</div>
          <div class="counter-sub">Age 2–17</div>
        </div>
        <div class="counter-controls">
          <button class="counter-btn" onclick="changeCount('children', -1);event.stopPropagation()">−</button>
          <span class="counter-num" id="children-count">${children}</span>
          <button class="counter-btn" onclick="changeCount('children', 1);event.stopPropagation()">+</button>
        </div>
      </div>
      <div class="counter-row">
        <div>
          <div class="counter-label">Infants</div>
          <div class="counter-sub">Under 2</div>
        </div>
        <div class="counter-controls">
          <button class="counter-btn" onclick="changeCount('infants', -1);event.stopPropagation()">−</button>
          <span class="counter-num" id="infants-count">${infants}</span>
          <button class="counter-btn" onclick="changeCount('infants', 1);event.stopPropagation()">+</button>
        </div>
      </div>
      <button class="btn btn-navy" style="width:100%;justify-content:center" onclick="applyTravelers();event.stopPropagation()">Done</button>
    </div>
  `;
}

function changeCount(type, dir) {
  if (type === 'adults') adults = Math.max(1, adults + dir);
  else if (type === 'infants') infants = Math.max(0, Math.min(adults, infants + dir));
  else children = Math.max(0, children + dir);
  renderTravelersDropdown();
}

function travellersLabel(a, c, i) {
  let v = `${a} Adult${a !== 1 ? 's' : ''}`;
  if (c > 0) v += `, ${c} Child${c !== 1 ? 'ren' : ''}`;
  if (i > 0) v += `, ${i} Infant${i !== 1 ? 's' : ''}`;
  return v;
}

function applyTravelers() {
  const val = travellersLabel(adults, children, infants);
  const el = document.getElementById('travelers-display');
  if (el) { el.textContent = val; el.classList.add('selected'); }
  document.getElementById('travelers-dropdown')?.classList.remove('active');
}

// ─── SCROLL ANIMATIONS ────────────────────────
function initAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
}

// ─── COUNTER ANIMATION ────────────────────────
function animateCounters() {
  document.querySelectorAll('.stat-number').forEach(el => {
    const target = parseInt(el.dataset.target);
    let count = 0;
    const step = target / 60;
    const timer = setInterval(() => {
      count += step;
      if (count >= target) {
        el.textContent = target + (el.dataset.suffix || '');
        clearInterval(timer);
      } else {
        el.textContent = Math.floor(count) + (el.dataset.suffix || '');
      }
    }, 20);
  });
}

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      statsObserver.disconnect();
    }
  });
}, { threshold: 0.5 });

const statsBar = document.querySelector('.stats-bar');
if (statsBar) statsObserver.observe(statsBar);

// ─── BLOG PREVIEW ON HOME ────────────────────
function loadHomeBlogPosts() {
  const container = document.querySelector('.home-blog-grid');
  if (!container) return;

  // Use blog.js getPosts() if available (seeds data), else fall back to raw key
  const allPosts = typeof getPosts === 'function'
    ? getPosts()
    : JSON.parse(localStorage.getItem('hf_posts_v5') || localStorage.getItem('hf_posts_v4') || '[]');
  const posts = allPosts.filter(p => p.published).slice(0, 3);

  if (posts.length === 0) {
    container.innerHTML = '<p style="text-align:center;color:var(--gray);grid-column:1/-1">No blog posts yet. Check back soon!</p>';
    return;
  }

  container.innerHTML = posts.map(p => `
    <a class="blog-card" href="blog-${p.slug}.html" style="text-decoration:none;color:inherit">
      <div class="blog-card-img">
        <img src="${p.image || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&q=80'}" alt="${p.title}" loading="lazy">
      </div>
      <div class="blog-card-body">
        <div class="blog-meta">
          <span class="blog-category">${p.category}</span>
          <span class="blog-date">${formatDate(p.date)}</span>
        </div>
        <h3>${p.title}</h3>
        <p>${p.excerpt}</p>
      </div>
      <div class="blog-card-footer">
        <span class="read-more">Read More →</span>
      </div>
    </a>
  `).join('');
}

function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// ─── CURSOR FRIEND ────────────────────────────
document.addEventListener('DOMContentLoaded', function() {
(function() {
  if (window.matchMedia('(hover: none)').matches) return;
  var el = document.getElementById('hf-friend');
  if (!el) {
    el = document.createElement('div');
    el.id = 'hf-friend';
    el.setAttribute('aria-hidden', 'true');
    document.body.appendChild(el);
  }
  el.innerHTML = '<svg viewBox="0 0 100 130" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="hfBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7B2FBE"/><stop offset="1" stop-color="#5C0D8A"/></linearGradient></defs><path d="M38 42 V27 Q38 18 50 18 Q62 18 62 27 V42" fill="none" stroke="#3D0960" stroke-width="9" stroke-linecap="round"/><path d="M38 42 V27 Q38 18 50 18 Q62 18 62 27 V42" fill="none" stroke="#F5B800" stroke-width="5" stroke-linecap="round"/><circle cx="28" cy="118" r="6" fill="#111827"/><circle cx="72" cy="118" r="6" fill="#111827"/><circle cx="28" cy="118" r="2.2" fill="#F5B800"/><circle cx="72" cy="118" r="2.2" fill="#F5B800"/><rect x="12" y="40" width="76" height="72" rx="10" fill="url(#hfBody)" stroke="#3D0960" stroke-width="3"/><path d="M32 46 V106 M50 46 V106 M68 46 V106" stroke="#9B5BD6" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/><rect x="12" y="72" width="76" height="8" fill="#F5B800" stroke="#3D0960" stroke-width="1.5"/><rect x="42" y="68" width="16" height="16" rx="3" fill="#D9A300" stroke="#3D0960" stroke-width="2"/><circle cx="50" cy="76" r="2" fill="#3D0960"/><path d="M12 52 V50 Q12 40 22 40 H24" fill="none" stroke="#F5B800" stroke-width="4" stroke-linecap="round"/><path d="M76 40 H78 Q88 40 88 50 V52" fill="none" stroke="#F5B800" stroke-width="4" stroke-linecap="round"/><path d="M12 100 V102 Q12 112 22 112 H24" fill="none" stroke="#F5B800" stroke-width="4" stroke-linecap="round"/><path d="M76 112 H78 Q88 112 88 102 V100" fill="none" stroke="#F5B800" stroke-width="4" stroke-linecap="round"/><path d="M19 50 V64" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.45"/><path d="M62 36 Q70 40 74 50" fill="none" stroke="#3D0960" stroke-width="1.5"/><rect x="68" y="48" width="14" height="19" rx="2.5" transform="rotate(14 75 57)" fill="#FFFFFF" stroke="#3D0960" stroke-width="1.5"/><rect x="70.5" y="53" width="9" height="3" rx="1" transform="rotate(14 75 57)" fill="#F5B800"/></svg>';
  var tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, ang = 0, seen = false, lastT = 0;
  var sx = null, sy = null, foot = 0;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var STEP_SVG = '<svg viewBox="0 0 10 18" width="8" height="14"><ellipse cx="5" cy="8" rx="3.4" ry="4.6"/><ellipse cx="5.2" cy="15.2" rx="2.5" ry="2.4"/><circle cx="2.2" cy="2.3" r="1"/><circle cx="4.2" cy="1.4" r="1.05"/><circle cx="6.3" cy="1.6" r="0.95"/><circle cx="8" cy="2.8" r="0.85"/></svg>';
  window.addEventListener('mousemove', function(e) {
    var t = e.target;
    el.classList.toggle('hf-hushed', !!(t && t.closest && t.closest('form,input,select,textarea,label,button,.nav-links,[role=search],.search-field,.dest-dropdown,.search-dropdown,.date-dropdown,.travelers-dropdown')));
    tx = e.clientX + 26; ty = e.clientY + 22;
    if (!seen) { seen = true; x = tx; y = ty; el.classList.add('hf-on'); }
  }, { passive: true });
  document.addEventListener('mouseleave', function() { el.classList.remove('hf-on'); seen = false; sx = null; });
  (function tick(now) {
    var dt = lastT ? Math.min(now - lastT, 100) : 16.7;
    lastT = now;
    if (seen) {
      var dx = tx - x, dy = ty - y, d = Math.sqrt(dx * dx + dy * dy);
      // Same follow speed on every screen: closes 25% of the gap per 60fps frame.
      var k = 1 - Math.pow(0.75, dt / 16.7);
      x += dx * k; y += dy * k;
      if (d > 5) {
        var a = Math.atan2(dy, dx) * 180 / Math.PI;
        var da = ((a - ang + 540) % 360) - 180;
        ang += da * 0.12;
        ang = Math.max(-18, Math.min(18, ang));
      } else { ang *= 0.88; }
      el.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + ang.toFixed(2) + 'deg)';
      // Fading footsteps: a left and right print every ~26px of travel, pointing the way it moves.
      var px = x, py = y + 30;
      if (sx === null || el.classList.contains('hf-hushed')) { sx = px; sy = py; }
      var mx = px - sx, my = py - sy;
      if (!reduceMotion && Math.sqrt(mx * mx + my * my) > 30) {
        var dir = Math.atan2(my, mx);
        foot = 1 - foot;
        var side = foot ? 1 : -1;
        var fp = document.createElement('i');
        fp.className = 'hf-step';
        fp.innerHTML = STEP_SVG;
        fp.style.left = (px - Math.sin(dir) * 6 * side) + 'px';
        fp.style.top = (py + Math.cos(dir) * 6 * side) + 'px';
        fp.style.transform = 'translate(-50%,-50%) rotate(' + (dir * 180 / Math.PI + 90).toFixed(1) + 'deg)' + (foot ? '' : ' scaleX(-1)');
        document.body.appendChild(fp);
        setTimeout(function() { fp.classList.add('hf-step-fade'); }, 30);
        setTimeout(function() { fp.remove(); }, 1900);
        sx = px; sy = py;
      }
    }
    requestAnimationFrame(tick);
  })(0);
})();
});

// ─── INIT ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initSearch();
  initAnimations();
  loadHomeBlogPosts();
});
