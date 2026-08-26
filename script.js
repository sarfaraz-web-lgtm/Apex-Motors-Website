/* ============================================================
   APEX MOTORS — inventory data
   ============================================================ */
const CARS = [
  {
    id: 'velor-gt',
    name: 'VELOR GT',
    category: 'coupe',
    spec: '// 620hp · 3.8s 0-100 · awd',
    price: 148000,
    zero_to_100: '3.8s',
    top_speed: '312 km/h',
    power: '620 hp',
    drivetrain: 'AWD',
    desc: 'A carbon-bodied grand tourer built for the autobahn — twin-turbo V8, adaptive air suspension, and a cabin quiet enough to hold a phone call at 250.'
  },
  {
    id: 'terra-x7',
    name: 'TERRA X7',
    category: 'suv',
    spec: '// 400hp · 5.6s 0-100 · awd',
    price: 72000,
    zero_to_100: '5.6s',
    top_speed: '230 km/h',
    power: '400 hp',
    drivetrain: 'AWD',
    desc: 'Three-row family SUV with the bones of a sports sedan — air suspension, torque-vectoring AWD, and enough cargo room for the whole trip.',
  },
  {
    id: 'meridian-s',
    name: 'MERIDIAN S',
    category: 'sedan',
    spec: '// 280hp · 6.2s 0-100 · rwd',
    price: 46000,
    zero_to_100: '6.2s',
    top_speed: '240 km/h',
    power: '280 hp',
    drivetrain: 'RWD',
    desc: 'The everyday executive sedan — a turbo-four that doesn\'t feel like one, a cabin built for long commutes, and resale value that holds.',
  },
  {
    id: 'volt-e1',
    name: 'VOLT E1',
    category: 'electric',
    spec: '// 450hp · 3.4s 0-100 · dual motor',
    price: 58000,
    zero_to_100: '3.4s',
    top_speed: '250 km/h',
    power: '450 hp',
    drivetrain: 'Dual Motor',
    desc: 'A dual-motor electric sedan with a 520km real-world range and instant torque that makes the 0-100 sheet look like a typo.',
  },
  {
    id: 'falcon-rs',
    name: 'FALCON RS',
    category: 'coupe',
    spec: '// 500hp · 3.9s 0-100 · rwd',
    price: 98000,
    zero_to_100: '3.9s',
    top_speed: '300 km/h',
    power: '500 hp',
    drivetrain: 'RWD',
    desc: 'A track-focused coupe with a naturally-aspirated V8 and a manual gearbox option — for the buyer who still wants to do the shifting.',
  },
  {
    id: 'atlas-pro',
    name: 'ATLAS PRO',
    category: 'suv',
    spec: '// 350hp · 6.0s 0-100 · 4wd',
    price: 64000,
    zero_to_100: '6.0s',
    top_speed: '210 km/h',
    power: '350 hp',
    drivetrain: '4WD',
    desc: 'A body-on-frame SUV built for the unpaved road as much as the school run — low-range transfer case included, not an option.',
  }
];

/* ============================================================
   Icons — one line-art silhouette per body style
   ============================================================ */
const ICONS = {
  sedan: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 15.5h1.4l1-3a2 2 0 0 1 1.9-1.3h4.3l1.7-2.4A2 2 0 0 1 13.9 7.9h3.5a2 2 0 0 1 1.8 1.1l1.4 2.5H22a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1"/><circle cx="7" cy="16" r="1.7"/><circle cx="18" cy="16" r="1.7"/><path d="M6.2 11.9h11.8"/></svg>`,
  suv: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 15.5h1l.7-4.2a2 2 0 0 1 2-1.7h10.6a2 2 0 0 1 2 1.6l.6 2.5H22a1 1 0 0 1 1 1v.8a1 1 0 0 1-1 1h-1"/><circle cx="7" cy="16" r="1.7"/><circle cx="18" cy="16" r="1.7"/><path d="M6 13.2h13"/></svg>`,
  coupe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 15.5h1.4l2.1-3.7c.5-.9 1.5-1.5 2.6-1.5h6.6c1 0 2 .5 2.5 1.4l1.9 2.8H22a1 1 0 0 1 1 1v.5a1 1 0 0 1-1 1h-1"/><circle cx="7" cy="16" r="1.7"/><circle cx="18" cy="16" r="1.7"/></svg>`,
  electric: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M2 15.5h1.4l1-3a2 2 0 0 1 1.9-1.3h4.3l1.7-2.4A2 2 0 0 1 13.9 7.9h3.5a2 2 0 0 1 1.8 1.1l1.4 2.5H22a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-1"/><circle cx="7" cy="16" r="1.7"/><circle cx="18" cy="16" r="1.7"/><path d="M13 8.5l-2.4 3.6h2.2L11 15.8" stroke="currentColor" stroke-width="1.1"/></svg>`
};

/* ============================================================
   Garage state (wishlist, persisted in localStorage)
   ============================================================ */
let garage = JSON.parse(localStorage.getItem('apex_garage') || '[]');

function saveGarage(){
  localStorage.setItem('apex_garage', JSON.stringify(garage));
  renderGarage();
  updateGarageCount();
  renderCars(currentFilter);
}

function toggleGarage(id){
  const idx = garage.indexOf(id);
  const car = CARS.find(c => c.id === id);
  if(idx === -1){
    garage.push(id);
    showToast(`added to garage — ${car.name}`);
  } else {
    garage.splice(idx, 1);
    showToast(`removed — ${car.name}`);
  }
  saveGarage();
}

function updateGarageCount(){
  document.getElementById('garageCount').textContent = garage.length;
}

/* ============================================================
   Render: car grid
   ============================================================ */
let currentFilter = 'all';

function renderCars(filter = 'all'){
  currentFilter = filter;
  const grid = document.getElementById('carGrid');
  const list = filter === 'all' ? CARS : CARS.filter(c => c.category === filter);
  grid.innerHTML = list.map(c => `
    <div class="car-card reveal in" data-id="${c.id}">
      <div class="car-visual">
        <span class="car-cat-tag">${c.category}</span>
        <button class="car-heart ${garage.includes(c.id) ? 'saved' : ''}" data-heart="${c.id}" aria-label="Save to garage">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${garage.includes(c.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.8"><path d="M12 21s-7.5-4.6-10-9.3C.5 8.1 2.4 4.5 6 4c2-.3 3.8.6 6 3 2.2-2.4 4-3.3 6-3 3.6.5 5.5 4.1 4 7.7-2.5 4.7-10 9.3-10 9.3Z"/></svg>
        </button>
        ${ICONS[c.category]}
      </div>
      <div class="car-name">${c.name}</div>
      <div class="car-spec">${c.spec}</div>
      <div class="car-foot">
        <span class="car-price">$${c.price.toLocaleString()}</span>
        <button class="view-btn" data-view="${c.id}">view specs</button>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.car-card').forEach(card => {
    card.addEventListener('click', (e) => {
      if(e.target.closest('.car-heart') || e.target.closest('.view-btn')) return;
      openQuickView(card.dataset.id);
    });
  });
  grid.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); openQuickView(btn.dataset.view); });
  });
  grid.querySelectorAll('[data-heart]').forEach(btn => {
    btn.addEventListener('click', (e) => { e.stopPropagation(); toggleGarage(btn.dataset.heart); });
  });
}

/* ============================================================
   Render: garage drawer
   ============================================================ */
function renderGarage(){
  const wrap = document.getElementById('garageItems');
  if(garage.length === 0){
    wrap.innerHTML = `<p class="cart-empty">// garage is empty<br>tap the heart on any car to save it here</p>`;
    return;
  }
  wrap.innerHTML = garage.map(id => {
    const c = CARS.find(x => x.id === id);
    if(!c) return '';
    return `
      <div class="cart-row">
        <div class="cart-row-visual">${ICONS[c.category]}</div>
        <div class="cart-row-info">
          <div class="cart-row-name">${c.name}</div>
          <div class="cart-row-price">$${c.price.toLocaleString()}</div>
        </div>
        <button class="cart-row-remove" data-remove="${id}">✕</button>
      </div>
    `;
  }).join('');
  wrap.querySelectorAll('[data-remove]').forEach(b => b.addEventListener('click', () => toggleGarage(b.dataset.remove)));
}

/* ============================================================
   Quick view modal
   ============================================================ */
function openQuickView(id){
  const c = CARS.find(x => x.id === id);
  if(!c) return;
  const modal = document.getElementById('quickView');
  modal.innerHTML = `
    <button class="qv-close" id="qvClose">✕</button>
    <div class="qv-visual">${ICONS[c.category]}</div>
    <div>
      <div class="qv-name">${c.name}</div>
      <div class="qv-spec">${c.spec}</div>
      <p class="qv-desc">${c.desc}</p>
      <div class="qv-specs-grid">
        <div class="qv-spec-item">0-100 km/h<b>${c.zero_to_100}</b></div>
        <div class="qv-spec-item">top speed<b>${c.top_speed}</b></div>
        <div class="qv-spec-item">power<b>${c.power}</b></div>
        <div class="qv-spec-item">drivetrain<b>${c.drivetrain}</b></div>
      </div>
      <div class="qv-price">$${c.price.toLocaleString()}</div>
      <button class="btn btn-primary btn-block" id="qvSave">${garage.includes(c.id) ? 'Remove from garage' : 'Save to garage'}</button>
    </div>
  `;
  document.getElementById('qvClose').addEventListener('click', closeQuickView);
  document.getElementById('qvSave').addEventListener('click', () => {
    toggleGarage(c.id);
    closeQuickView();
  });
  document.getElementById('modalOverlay').classList.add('open');
}
function closeQuickView(){ document.getElementById('modalOverlay').classList.remove('open'); }

/* ============================================================
   Garage drawer open/close
   ============================================================ */
function openGarage(){
  document.getElementById('garageDrawer').classList.add('open');
  document.getElementById('garageOverlay').classList.add('open');
}
function closeGarageFn(){
  document.getElementById('garageDrawer').classList.remove('open');
  document.getElementById('garageOverlay').classList.remove('open');
}

/* ============================================================
   Toast
   ============================================================ */
let toastTimer;
function showToast(msg){
  const toast = document.getElementById('toast');
  toast.textContent = `// ${msg}`;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

/* ============================================================
   Scroll reveal
   ============================================================ */
function initReveal(){
  const items = document.querySelectorAll('.reveal:not(.in)');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){ entry.target.classList.add('in'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.15 });
  items.forEach(el => io.observe(el));
}

/* ============================================================
   Animated stat counters
   ============================================================ */
function initCounters(){
  const nums = document.querySelectorAll('.stat-num');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(!entry.isIntersecting) return;
      io.unobserve(entry.target);
      const target = parseFloat(entry.target.dataset.count);
      const isDecimal = target % 1 !== 0;
      const duration = 1400;
      const start = performance.now();
      function tick(now){
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;
        entry.target.textContent = isDecimal ? value.toFixed(1) : Math.round(value).toLocaleString();
        if(progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  nums.forEach(el => io.observe(el));
}

/* ============================================================
   Header scroll shadow
   ============================================================ */
function initHeaderScroll(){
  const header = document.getElementById('siteHeader');
  window.addEventListener('scroll', () => {
    header.style.boxShadow = window.scrollY > 10 ? '0 8px 30px -20px rgba(0,0,0,.6)' : 'none';
  });
}

/* ============================================================
   Filter chips
   ============================================================ */
function initFilters(){
  document.querySelectorAll('.filter-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
      renderCars(chip.dataset.filter);
      initReveal();
    });
  });
}

/* ============================================================
   Book a test drive form (demo only — no backend)
   ============================================================ */
function initBookForm(){
  document.getElementById('bookForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('test drive requested — we\'ll call you');
    e.target.reset();
  });
}

/* ============================================================
   Garage "book test drives" button (demo only)
   ============================================================ */
function initGarageBook(){
  document.getElementById('garageBookBtn').addEventListener('click', () => {
    if(garage.length === 0){ showToast('garage is empty'); return; }
    showToast(`request sent for ${garage.length} car(s)`);
    closeGarageFn();
  });
}

/* ============================================================
   Mobile menu toggle
   ============================================================ */
function initMobileMenu(){
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  toggle.addEventListener('click', () => {
    const isOpen = nav.style.display === 'flex';
    nav.style.display = isOpen ? 'none' : 'flex';
    nav.style.cssText += isOpen ? '' : `
      position:fixed; top:70px; left:0; right:0;
      flex-direction:column; gap:0;
      background:${getComputedStyle(document.documentElement).getPropertyValue('--panel')};
      border-bottom:1px solid ${getComputedStyle(document.documentElement).getPropertyValue('--line')};
      padding:8px 28px 18px;
    `;
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    if(window.innerWidth <= 900) nav.style.display = 'none';
  }));
}

/* ============================================================
   Init
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  renderCars();
  renderGarage();
  updateGarageCount();
  initReveal();
  initCounters();
  initHeaderScroll();
  initFilters();
  initBookForm();
  initGarageBook();
  initMobileMenu();

  document.getElementById('garageBtn').addEventListener('click', openGarage);
  document.getElementById('garageClose').addEventListener('click', closeGarageFn);
  document.getElementById('garageOverlay').addEventListener('click', closeGarageFn);
  document.getElementById('modalOverlay').addEventListener('click', (e) => {
    if(e.target.id === 'modalOverlay') closeQuickView();
  });
  document.addEventListener('keydown', (e) => {
    if(e.key === 'Escape'){ closeGarageFn(); closeQuickView(); }
  });
});