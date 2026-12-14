/* ==========================================================
   IKRAR BIKE POINT — INTERACTIVE LOGIC
   Change SHOP_PHONE & SHOP_WHATSAPP below to your own number
   ========================================================== */

const SHOP_NAME = 'Ikrar Bike Point';
const SHOP_CITY = 'Sultanpur, UP';
const SHOP_PHONE = '7408120016';
const SHOP_WHATSAPP = '917408120016';

// ==================== SOFT CLICK SOUND + DIRECT CALL ====================
let audioCtx = null;

function playClickSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(640, now);
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.045);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc.stop(now + 0.055);
  } catch (_) {
    // Audio playback ignored if blocked by browser policy
  }
}

function playVibrationSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const lfo = audioCtx.createOscillator();
    const lfoGain = audioCtx.createGain();
    const masterGain = audioCtx.createGain();

    // Soft phone-like low haptic buzz (~115Hz modulated at 40Hz)
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(118, now);
    osc.frequency.exponentialRampToValueAtTime(86, now + 0.095);

    lfo.type = 'sine';
    lfo.frequency.setValueAtTime(42, now);
    lfoGain.gain.setValueAtTime(22, now);

    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    masterGain.gain.setValueAtTime(0.18, now);
    masterGain.gain.exponentialRampToValueAtTime(0.001, now + 0.1);

    osc.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    osc.start(now);
    lfo.start(now);
    osc.stop(now + 0.105);
    lfo.stop(now + 0.105);
  } catch (_) {
    // Ignore if blocked
  }
}

let lastCallTrigger = 0;

function triggerDirectCall() {
  const now = Date.now();
  if (now - lastCallTrigger < 300) return;
  lastCallTrigger = now;
  window.location.href = `tel:${SHOP_PHONE}`;
}

// Kisi bhi element par click karne par halka sound + direct call
document.addEventListener('click', e => {
  // Bottom navbar par vibration sound bajega, normal click sound nahi
  if (e.target.closest('.bottom-nav')) {
    return;
  }

  playClickSound();

  // Agar native tel: link ya WhatsApp link hai toh browser khud khol dega
  if (e.target.closest('a[href^="tel:"], a[href^="https://wa.me"]')) {
    return;
  }

  // Input/typing, modal close, ya customer review slider par direct call na khule
  const tag = e.target.tagName ? e.target.tagName.toLowerCase() : '';
  if (
    tag === 'input' ||
    tag === 'textarea' ||
    e.target.closest('.modal-close, .close-drawer-btn, .clear-search-btn, .customer-card, .carousel-nav')
  ) {
    return;
  }

  triggerDirectCall();
});

const BIKES = [
  {
    id: 'splendor-2021',
    name: 'Hero Splendor Plus',
    year: 2021,
    km: '35,000 km',
    price: 65000,
    category: 'bike',
    isTopDeal: true,
    owner: '1st Owner',
    fuel: 'Petrol (BS6)',
    engine: '97.2 cc',
    insurance: 'Valid till Dec 2026',
    rto: 'UP 44 (Sultanpur)',
    image: './bike-splendor.jpg',
    description: 'Mint condition Hero Splendor Plus with original paint, smooth engine, both tyres 85%+, and complete verified RC papers.'
  },
  {
    id: 'pulsar-2022',
    name: 'Bajaj Pulsar 150',
    year: 2022,
    km: '24,500 km',
    price: 82000,
    category: 'sports',
    isTopDeal: true,
    owner: '1st Owner',
    fuel: 'Petrol (BS6)',
    engine: '149.5 cc',
    insurance: 'Valid till Aug 2026',
    rto: 'UP 44 (Sultanpur)',
    image: './bike-pulsar.jpg',
    description: 'Well-maintained Bajaj Pulsar 150 Twin Disc with crisp pickup, dual disc brakes, LED tail lamp, and full service history.'
  },
  {
    id: 'activa-2022',
    name: 'Honda Activa 6G',
    year: 2022,
    km: '18,000 km',
    price: 64000,
    category: 'scooter',
    isTopDeal: true,
    owner: '1st Owner',
    fuel: 'Petrol (BS6)',
    engine: '109.5 cc',
    insurance: 'Valid till Nov 2026',
    rto: 'UP 44 (Sultanpur)',
    image: './bike-activa.jpg',
    description: 'Single-hand driven Pearl White Honda Activa 6G. Silent start, smooth suspension, great mileage, ready for immediate transfer.'
  },
  {
    id: 'shine-2021',
    name: 'Honda CB Shine 125',
    year: 2021,
    km: '29,000 km',
    price: 68500,
    category: 'bike',
    isTopDeal: false,
    owner: '1st Owner',
    fuel: 'Petrol (BS6)',
    engine: '124 cc',
    insurance: 'Valid till Oct 2026',
    rto: 'UP 44 (Sultanpur)',
    image: './bike-shine.jpg',
    description: 'Ultra-smooth 5-speed Honda Shine 125 with alloy wheels, silent ACG starter, and zero mechanical work needed.'
  },
  {
    id: 'apache-2021',
    name: 'TVS Apache RTR 160',
    year: 2021,
    km: '27,000 km',
    price: 92000,
    category: 'sports',
    isTopDeal: false,
    owner: '1st Owner',
    fuel: 'Petrol (BS6)',
    engine: '159.7 cc',
    insurance: 'Valid till Sep 2026',
    rto: 'UP 44 (Sultanpur)',
    image: './bike-apache.jpg',
    description: 'Sporty white-and-red Apache RTR 160 with ABS, digital console, aggressive throttle response, and clean Sultanpur RC.'
  },
  {
    id: 'classic350-2020',
    name: 'Royal Enfield Classic 350',
    year: 2020,
    km: '31,000 km',
    price: 145000,
    category: 'sports',
    isTopDeal: true,
    owner: '1st Owner',
    fuel: 'Petrol (BS6)',
    engine: '349 cc',
    insurance: 'Valid till Jan 2027',
    rto: 'UP 44 (Sultanpur)',
    image: './bike-classic350.jpg',
    description: 'Showroom-shine Stealth Black Royal Enfield Classic 350 with dual-channel ABS, signature thump, and scratchless tank.'
  }
];

let activeFilter = 'all';
let searchQuery = '';
let showOnlySaved = false;
let savedIds = JSON.parse(localStorage.getItem('ikrar_saved_bikes') || '[]');

// DOM Elements
const vehiclesGrid = document.getElementById('vehiclesGrid');
const emptyState = document.getElementById('emptyState');
const listingHeading = document.getElementById('listingHeading');
const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const clearSearchBtn = document.getElementById('clearSearchBtn');
const filterChips = document.getElementById('filterChips');
const viewAllBtn = document.getElementById('viewAllBtn');
const resetFilterBtn = document.getElementById('resetFilterBtn');
const topDealsBtn = document.getElementById('topDealsBtn');
const savedCountEl = document.getElementById('savedCount');

// Format INR price: 65000 -> ₹ 65,000
function formatINR(num) {
  return '₹ ' + Number(num).toLocaleString('en-IN');
}

function buildWhatsAppLink(text) {
  return `https://wa.me/${SHOP_WHATSAPP}?text=${encodeURIComponent(text)}`;
}

function updateSavedBadge() {
  if (savedIds.length > 0) {
    savedCountEl.textContent = savedIds.length;
    savedCountEl.hidden = false;
  } else {
    savedCountEl.hidden = true;
  }
}

function toggleFavorite(id, event) {
  event.stopPropagation();
  if (savedIds.includes(id)) {
    savedIds = savedIds.filter(item => item !== id);
  } else {
    savedIds.push(id);
  }
  localStorage.setItem('ikrar_saved_bikes', JSON.stringify(savedIds));
  updateSavedBadge();
  renderBikes();
}

function getFilteredBikes() {
  return BIKES.filter(bike => {
    if (showOnlySaved && !savedIds.includes(bike.id)) return false;

    if (activeFilter === 'deal' && !bike.isTopDeal) return false;
    if (activeFilter !== 'all' && activeFilter !== 'deal' && bike.category !== activeFilter) {
      return false;
    }

    if (searchQuery.trim() !== '') {
      const q = searchQuery.trim().toLowerCase();
      const hay = `${bike.name} ${bike.year} ${bike.category} ${bike.engine} ${bike.rto}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });
}

function renderBikes() {
  const list = getFilteredBikes();
  vehiclesGrid.innerHTML = '';

  if (showOnlySaved) {
    listingHeading.textContent = 'My Saved Bikes';
  } else if (activeFilter === 'deal') {
    listingHeading.textContent = 'Top Deals in Sultanpur';
  } else if (activeFilter === 'scooter') {
    listingHeading.textContent = 'Second Hand Scooters';
  } else if (activeFilter === 'bike') {
    listingHeading.textContent = 'Commuter Bikes';
  } else if (activeFilter === 'sports') {
    listingHeading.textContent = 'Sports & Cruiser Bikes';
  } else {
    listingHeading.textContent = 'Latest Bikes';
  }

  if (list.length === 0) {
    emptyState.hidden = false;
    return;
  }
  emptyState.hidden = true;

  list.forEach(bike => {
    const isLiked = savedIds.includes(bike.id);
    const waMsg = `Hello ${SHOP_NAME}, mujhe ${bike.name} (${bike.year}, ${formatINR(bike.price)}) ke baare mein jaankari chahiye.`;
    const card = document.createElement('article');
    card.className = 'vehicle-card';
    card.innerHTML = `
      <div class="card-media">
        <img src="${bike.image}" alt="${bike.name}" decoding="async" />
        <span class="sale-badge">For Sale</span>
        ${bike.isTopDeal ? '<span class="deal-tag">★ Top Deal</span>' : ''}
        <button type="button" class="fav-btn ${isLiked ? 'liked' : ''}" aria-label="Save ${bike.name}">
          <svg viewBox="0 0 24 24" fill="${isLiked ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
          </svg>
        </button>
      </div>
      <div class="card-content">
        <h3 class="card-title">${bike.name}</h3>
        <div class="card-meta">
          <span class="meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <path d="M16 2v4M8 2v4M3 10h18"/>
            </svg>
            ${bike.year}
          </span>
          <span class="meta-sep">|</span>
          <span class="meta-item">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M12 21s-6-5.686-6-10a6 6 0 1112 0c0 4.314-6 10-6 10z"/>
              <circle cx="12" cy="11" r="2.2"/>
            </svg>
            ${bike.km}
          </span>
        </div>
        <div class="card-bottom">
          <div class="card-price">${formatINR(bike.price)}</div>
          <a href="${buildWhatsAppLink(waMsg)}" target="_blank" rel="noopener" class="wa-card-btn" aria-label="WhatsApp about ${bike.name}">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.03 2C6.5 2 2 6.48 2 12c0 1.97.57 3.88 1.65 5.52L2.5 22l4.6-1.2A9.97 9.97 0 0012.03 22C17.56 22 22 17.52 22 12S17.56 2 12.03 2zm5.82 14.12c-.24.68-1.42 1.3-1.97 1.38-.52.08-1.18.11-1.9-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.06-2.52.28-.3.61-.38.81-.38h.59c.19 0 .44-.07.69.52.25.6.86 2.1.94 2.25.08.15.13.33.03.53-.1.2-.15.33-.3.51-.15.18-.32.4-.45.54-.15.15-.3.31-.13.61.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.84 2.07.99.3.15.5.23.58.35.08.13.08.73-.17 1.41z"/>
            </svg>
            <span>WhatsApp</span>
          </a>
        </div>
      </div>
    `;

    card.querySelector('.fav-btn').addEventListener('click', e => toggleFavorite(bike.id, e));
    card.querySelector('.wa-card-btn').addEventListener('click', e => e.stopPropagation());
    card.addEventListener('click', () => {
      playClickSound();
      triggerDirectCall();
    });

    vehiclesGrid.appendChild(card);
  });
}

// ==================== FILTERS & SEARCH ====================
function setFilter(filterKey, scrollToSection = false) {
  showOnlySaved = false;
  activeFilter = filterKey;
  document.querySelectorAll('.chip').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.filter === filterKey);
  });
  setActiveNav('home');
  renderBikes();
  if (scrollToSection) {
    document.getElementById('latestBikes').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

filterChips.addEventListener('click', e => {
  const btn = e.target.closest('.chip');
  if (!btn) return;
  setFilter(btn.dataset.filter);
});

// Quick cards (Buy Bike / Buy Car) & Top Deals direct tel:7408120016 open karte hain (koi list/modal nahi khulta)

viewAllBtn.addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.hidden = true;
  setFilter('all');
});

resetFilterBtn.addEventListener('click', () => {
  searchQuery = '';
  searchInput.value = '';
  clearSearchBtn.hidden = true;
  setFilter('all');
});

searchForm.addEventListener('submit', e => {
  e.preventDefault();
  searchQuery = searchInput.value;
  renderBikes();
  document.getElementById('latestBikes').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

searchInput.addEventListener('input', () => {
  searchQuery = searchInput.value;
  clearSearchBtn.hidden = searchQuery.trim() === '';
  renderBikes();
});

clearSearchBtn.addEventListener('click', () => {
  searchInput.value = '';
  searchQuery = '';
  clearSearchBtn.hidden = true;
  renderBikes();
});

// ==================== LOCATION DROPDOWN ====================
const locationBtn = document.getElementById('locationBtn');
const locationDropdown = document.getElementById('locationDropdown');
const selectedLocation = document.getElementById('selectedLocation');

locationBtn.addEventListener('click', e => {
  e.stopPropagation();
  const isOpen = locationDropdown.classList.toggle('open');
  locationBtn.setAttribute('aria-expanded', String(isOpen));
});

locationDropdown.addEventListener('click', e => {
  const item = e.target.closest('li[data-loc]');
  if (!item) return;
  selectedLocation.textContent = item.dataset.loc;
  locationDropdown.querySelectorAll('li').forEach(li => li.classList.remove('active'));
  item.classList.add('active');
  locationDropdown.classList.remove('open');
  locationBtn.setAttribute('aria-expanded', 'false');
});

document.addEventListener('click', () => {
  locationDropdown.classList.remove('open');
  locationBtn.setAttribute('aria-expanded', 'false');
});

// ==================== SIDE DRAWER ====================
const menuBtn = document.getElementById('menuBtn');
const sideDrawer = document.getElementById('sideDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const closeDrawerBtn = document.getElementById('closeDrawerBtn');

function openDrawer() {
  sideDrawer.classList.add('open');
  sideDrawer.setAttribute('aria-hidden', 'false');
  drawerBackdrop.hidden = false;
}

function closeDrawer() {
  sideDrawer.classList.remove('open');
  sideDrawer.setAttribute('aria-hidden', 'true');
  drawerBackdrop.hidden = true;
}

menuBtn.addEventListener('click', openDrawer);
closeDrawerBtn.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);

sideDrawer.addEventListener('click', e => {
  const btn = e.target.closest('button[data-drawer-action]');
  if (!btn) return;
  const action = btn.dataset.drawerAction;
  closeDrawer();
  if (action === 'home') {
    setFilter('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else if (action === 'bike' || action === 'scooter' || action === 'deal') {
    setFilter(action, true);
  } else if (action === 'sell') {
    openSellModal();
  } else if (action === 'customers') {
    document.getElementById('happyCustomers').scrollIntoView({ behavior: 'smooth' });
  } else if (action === 'contact') {
    openContactModal();
  }
});

// ==================== BIKE DETAILS MODAL ====================
const bikeModalBackdrop = document.getElementById('bikeModalBackdrop');
const closeBikeModalBtn = document.getElementById('closeBikeModal');

function openBikeModal(bike) {
  document.getElementById('modalBikeImg').src = bike.image;
  document.getElementById('modalBikeImg').alt = bike.name;
  document.getElementById('modalBikeTitle').textContent = bike.name;
  document.getElementById('modalBikePrice').textContent = formatINR(bike.price);
  document.getElementById('modalBikeDesc').textContent = bike.description;
  document.getElementById('modalBikeSpecs').innerHTML = `
    <div class="spec-box"><span>Model Year</span><strong>${bike.year}</strong></div>
    <div class="spec-box"><span>KM Driven</span><strong>${bike.km}</strong></div>
    <div class="spec-box"><span>Ownership</span><strong>${bike.owner}</strong></div>
    <div class="spec-box"><span>Engine</span><strong>${bike.engine} • ${bike.fuel}</strong></div>
    <div class="spec-box"><span>Registration</span><strong>${bike.rto}</strong></div>
    <div class="spec-box"><span>Insurance</span><strong>${bike.insurance}</strong></div>
  `;
  document.getElementById('modalCallBtn').href = `tel:${SHOP_PHONE}`;
  document.getElementById('modalCallBtn').textContent = `📞 Call ${SHOP_PHONE}`;
  const msg = `Hello ${SHOP_NAME}, mujhe ${bike.name} (${bike.year}, ${bike.km}, ${formatINR(bike.price)}) dekhni hai. Kya ye showroom par available hai?`;
  document.getElementById('modalWaBtn').href = buildWhatsAppLink(msg);
  bikeModalBackdrop.hidden = false;
}

closeBikeModalBtn.addEventListener('click', () => (bikeModalBackdrop.hidden = true));
bikeModalBackdrop.addEventListener('click', e => {
  if (e.target === bikeModalBackdrop) bikeModalBackdrop.hidden = true;
});

// ==================== SELL YOUR BIKE MODAL ====================
const sellModalBackdrop = document.getElementById('sellModalBackdrop');
const openSellModalBtn = document.getElementById('openSellModalBtn');
const closeSellModalBtn = document.getElementById('closeSellModal');
const sellBikeForm = document.getElementById('sellBikeForm');

function openSellModal() {
  sellModalBackdrop.hidden = false;
}

openSellModalBtn.addEventListener('click', openSellModal);
closeSellModalBtn.addEventListener('click', () => (sellModalBackdrop.hidden = true));
sellModalBackdrop.addEventListener('click', e => {
  if (e.target === sellModalBackdrop) sellModalBackdrop.hidden = true;
});

sellBikeForm.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(sellBikeForm);
  const text = `Hello ${SHOP_NAME}, main apni bike bechna chahta hoon:\n• Model: ${data.get('model')}\n• Year: ${data.get('year')}\n• KM Driven: ${data.get('km')} km\n• Expected Price: ₹${data.get('price') || 'Best Offer'}\n• Mobile: ${data.get('phone')}`;
  window.open(buildWhatsAppLink(text), '_blank', 'noopener');
  sellBikeForm.reset();
  sellModalBackdrop.hidden = true;
});

// ==================== NOTIFICATIONS & CONTACT MODAL ====================
const infoModalBackdrop = document.getElementById('infoModalBackdrop');
const closeInfoModalBtn = document.getElementById('closeInfoModal');
const infoModalTitle = document.getElementById('infoModalTitle');
const infoModalContent = document.getElementById('infoModalContent');
const notifBadge = document.getElementById('notifBadge');

function openNotificationsModal() {
  infoModalTitle.textContent = '🔔 Latest Updates & Deals';
  infoModalContent.innerHTML = `
    <div class="notif-list">
      <div class="notif-item">
        <strong>🔥 New Arrival: Hero Splendor Plus (2021)</strong>
        <p>Only 35,000 km driven, UP 44 Sultanpur number — ₹ 65,000.</p>
      </div>
      <div class="notif-item">
        <strong>🎉 Free Helmet + RC Transfer Assistance</strong>
        <p>Every bike purchase this week includes a complimentary ISI helmet.</p>
      </div>
      <div class="notif-item">
        <strong>💸 Instant Cash for Your Old Bike</strong>
        <p>Bring your old bike to Ikrar Bike Point for spot valuation &amp; payment.</p>
      </div>
    </div>
  `;
  notifBadge.hidden = true;
  infoModalBackdrop.hidden = false;
}

function openContactModal() {
  infoModalTitle.textContent = '📞 Contact Ikrar Bike Point';
  infoModalContent.innerHTML = `
    <div class="contact-box">
      <div class="contact-row"><strong>Showroom:</strong> Ikrar Bike Point (Buy • Sell • Exchange)</div>
      <div class="contact-row"><strong>Phone / WhatsApp:</strong> <a href="tel:${SHOP_PHONE}" style="color:#ea580c;font-weight:700;text-decoration:none;">${SHOP_PHONE}</a></div>
      <div class="contact-row"><strong>Address:</strong> Near Victoria Manzil, Sultanpur, UP 228001</div>
      <div class="contact-row"><strong>Timings:</strong> Monday – Sunday, 9:30 AM to 8:30 PM</div>
      <div class="modal-actions" style="margin-top:4px;">
        <a href="tel:${SHOP_PHONE}" class="modal-btn call-btn">📞 Call ${SHOP_PHONE}</a>
        <a href="${buildWhatsAppLink('Hello Ikrar Bike Point, mujhe second hand bike leni hai.')}" target="_blank" rel="noopener" class="modal-btn wa-btn">💬 WhatsApp</a>
      </div>
    </div>
  `;
  infoModalBackdrop.hidden = false;
}

// Contact Us button direct tel:7408120016 link hai (koi modal nahi khulta)
closeInfoModalBtn.addEventListener('click', () => (infoModalBackdrop.hidden = true));
infoModalBackdrop.addEventListener('click', e => {
  if (e.target === infoModalBackdrop) infoModalBackdrop.hidden = true;
});

// ==================== BOTTOM NAVIGATION + HAPTIC VIBRATION ====================
const bottomNavEl = document.querySelector('.bottom-nav');
if (bottomNavEl) {
  bottomNavEl.addEventListener('click', e => {
    const targetBtn = e.target.closest('button');
    if (!targetBtn) return;

    // Vibration sound + mobile haptic vibration
    playVibrationSound();
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(35);
    }

    // Subtle visual micro-vibration pulse for all devices
    targetBtn.classList.remove('vibe-tap');
    void targetBtn.offsetWidth;
    targetBtn.classList.add('vibe-tap');
  });
}

function setActiveNav(navKey) {
  document.querySelectorAll('.bottom-nav .nav-item').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.nav === navKey);
  });
}

document.getElementById('navHome').addEventListener('click', () => {
  showOnlySaved = false;
  setActiveNav('home');
  renderBikes();
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

document.getElementById('navSaved').addEventListener('click', () => {
  showOnlySaved = true;
  setActiveNav('saved');
  renderBikes();
  document.getElementById('latestBikes').scrollIntoView({ behavior: 'smooth', block: 'start' });
});

document.getElementById('navNotifications').addEventListener('click', () => {
  setActiveNav('notifications');
  openNotificationsModal();
});

// ==================== HAPPY CUSTOMERS SMOOTH AUTO-SLIDER + 1s ZOOM ====================
const customersTrack = document.getElementById('customersTrack');
const carouselDots = document.querySelectorAll('#carouselDots .dot');

if (customersTrack) {
  // Seamless infinite loop ke liye cards ki copy append karein
  const originalCardsHTML = customersTrack.innerHTML;
  customersTrack.insertAdjacentHTML('beforeend', originalCardsHTML);

  let isSliderPaused = false;
  let isPageScrolling = false;
  let pageScrollTimer = null;
  let zoomHoldTimer = null;
  let activeZoomCard = null;
  let scrollPos = 0;
  let cachedHalfWidth = customersTrack.scrollWidth / 2;
  let frameCounter = 0;
  const SLIDE_SPEED = 0.65; // smooth one-by-one glide speed

  window.addEventListener(
    'resize',
    () => {
      cachedHalfWidth = customersTrack.scrollWidth / 2;
    },
    { passive: true }
  );

  // Page vertical scroll ke waqt slider ko momentarily pause rakhein taaki 60fps buttery smooth scroll mile
  window.addEventListener(
    'scroll',
    () => {
      isPageScrolling = true;
      clearTimeout(pageScrollTimer);
      pageScrollTimer = setTimeout(() => {
        isPageScrolling = false;
      }, 120);
    },
    { passive: true }
  );

  function stepCustomerSlider() {
    if (cachedHalfWidth <= 0) {
      cachedHalfWidth = customersTrack.scrollWidth / 2;
    }

    if (!isSliderPaused && !isPageScrolling && cachedHalfWidth > 0) {
      scrollPos += SLIDE_SPEED;
      if (scrollPos >= cachedHalfWidth) {
        scrollPos = 0;
      }
      customersTrack.scrollLeft = scrollPos;

      frameCounter++;
      if (frameCounter % 12 === 0 && carouselDots.length > 0) {
        const ratio = (scrollPos % cachedHalfWidth) / cachedHalfWidth;
        const activeIdx = Math.min(carouselDots.length - 1, Math.floor(ratio * carouselDots.length));
        carouselDots.forEach((dot, idx) => dot.classList.toggle('active', idx === activeIdx));
      }
    }

    requestAnimationFrame(stepCustomerSlider);
  }

  requestAnimationFrame(stepCustomerSlider);

  // Kisi bhi customer photo par click karne par zoom + 1 second hold, phir auto-slide resume
  customersTrack.addEventListener('click', e => {
    const card = e.target.closest('.customer-card');
    if (!card) return;

    if (activeZoomCard && activeZoomCard !== card) {
      activeZoomCard.classList.remove('zoomed');
    }

    clearTimeout(zoomHoldTimer);
    isSliderPaused = true;
    activeZoomCard = card;
    card.classList.add('zoomed');

    zoomHoldTimer = setTimeout(() => {
      card.classList.remove('zoomed');
      activeZoomCard = null;
      isSliderPaused = false;
    }, 1000);
  });

  // Ungli (touch/drag) se aage-peechhe swipe karte waqt auto-slide pause aur phir smooth resume
  let touchResumeTimer = null;
  customersTrack.addEventListener(
    'touchstart',
    () => {
      clearTimeout(touchResumeTimer);
      isSliderPaused = true;
    },
    { passive: true }
  );

  customersTrack.addEventListener(
    'touchend',
    () => {
      clearTimeout(touchResumeTimer);
      touchResumeTimer = setTimeout(() => {
        if (!activeZoomCard) {
          scrollPos = customersTrack.scrollLeft;
          isSliderPaused = false;
        }
      }, 600);
    },
    { passive: true }
  );
}

// ==================== HERO VIDEO SLOW MOTION ====================
const heroVideo = document.querySelector('.hero-bg-video');
if (heroVideo) {
  const applySlowSpeed = () => {
    heroVideo.playbackRate = 0.55;
  };
  applySlowSpeed();
  heroVideo.addEventListener('loadedmetadata', applySlowSpeed);
  heroVideo.addEventListener('play', applySlowSpeed);
}

// ==================== INITIALIZE ====================
updateSavedBadge();
renderBikes();
