/* ===== VendorHub: all data lives in JS arrays/objects (localStorage persists it) ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = n => '₹' + Number(n).toLocaleString('en-IN');
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } };

const CATS = {
  'Venues': ['Banquet Halls', 'Resorts', 'Farmhouses', 'Beach Venues'],
  'Photographers': ['Wedding Photography', 'Pre-wedding Shoots', 'Candid Photography', 'Video Coverage'],
  'Caterers': ['Indian Cuisine', 'Continental', 'Biryani Specialists', 'Dessert Catering'],
  'Florists': ['Wedding Decor', 'Bridal Bouquets', 'Floral Arrangements', 'Mandap Decor'],
  'Makeup & Styling': ['Bridal Makeup', 'Mehndi Artists', 'Hairstyling', 'Draping'],
  'DJs': ['Wedding DJ', 'Live Band', 'Sangeet Music'],
  'Planners': ['Full Planning', 'Day-of Coordination', 'Destination Weddings']
};
const ICON = { 'Venues': '🏛️', 'Photographers': '📷', 'Caterers': '🍽️', 'Florists': '💐', 'Makeup & Styling': '💄', 'DJs': '🎧', 'Planners': '📋' };
const PACKS = [['Essential', 1, 'Core service'], ['Classic', 1.7, 'Extended coverage'], ['Royal', 2.6, 'Everything included']];

const V = (id, name, category, location, rating, min, max, description, services) =>
  ({ id, name, category, location, rating, min, max, description, images: [], services });
const DEFAULT_VENDORS = [
  V(1, 'Grand Palace Venue', 'Venues', 'Mumbai', 4.9, 50000, 500000, 'A stunning venue with capacity for 500+ guests, a grand ballroom and landscaped lawns.', ['Wedding Reception', 'Sangeet', 'Mehendi']),
  V(2, 'Shutter Magic Photography', 'Photographers', 'Delhi', 4.8, 30000, 150000, 'Capturing your special moments with creativity and passion.', ['Wedding Photography', 'Pre-wedding', 'Candid']),
  V(3, 'Palm Cove Beach Resort', 'Venues', 'Goa', 4.7, 120000, 600000, 'Beachfront ceremonies at sunset with 80 rooms for guests to stay.', ['Beach Wedding', 'Resort Stay', 'Reception']),
  V(4, 'Candid Tales Studio', 'Photographers', 'Bengaluru', 4.6, 40000, 180000, 'Documentary-style storytellers who shoot real, unposed moments.', ['Candid', 'Video Coverage', 'Pre-wedding']),
  V(5, 'Dum Biryani House', 'Caterers', 'Hyderabad', 4.8, 60000, 400000, 'Slow-cooked biryani and a full Indian menu for crowds of 100 to 1,000.', ['Biryani Specialists', 'Indian Cuisine', 'Live Counters']),
  V(6, 'Olive & Ember Catering', 'Caterers', 'Chennai', 4.5, 70000, 350000, 'Continental menus, tasting sessions and dessert tables.', ['Continental', 'Dessert Catering', 'Indian Cuisine']),
  V(7, 'Petal & Bloom Florals', 'Florists', 'Jaipur', 4.7, 25000, 300000, 'Fresh-flower mandaps, bridal bouquets and entrance arches.', ['Mandap Decor', 'Bridal Bouquets', 'Wedding Decor']),
  V(8, 'Marigold Mandaps', 'Florists', 'Chennai', 4.4, 35000, 250000, 'Traditional South Indian floral decor and garlands.', ['Mandap Decor', 'Floral Arrangements']),
  V(9, 'Glow by Meera', 'Makeup & Styling', 'Mumbai', 4.9, 15000, 80000, 'Bridal makeup, hairstyling and saree draping by a team of six artists.', ['Bridal Makeup', 'Hairstyling', 'Draping']),
  V(10, 'Henna Haven', 'Makeup & Styling', 'Delhi', 4.6, 8000, 40000, 'Intricate bridal and guest mehndi designs.', ['Mehndi Artists', 'Bridal Mehndi']),
  V(11, 'DJ Rhythm Nights', 'DJs', 'Pune', 4.5, 20000, 120000, 'High-energy sets, sound and lights for sangeet and receptions.', ['Wedding DJ', 'Sangeet Music']),
  V(12, 'Raga Live Band', 'DJs', 'Kolkata', 4.7, 35000, 200000, 'A seven-piece live band covering Bollywood, ghazals and fusion.', ['Live Band', 'Sangeet Music']),
  V(13, 'Knot & Co. Planners', 'Planners', 'Udaipur', 4.9, 150000, 1200000, 'End-to-end planning for destination weddings.', ['Full Planning', 'Destination Weddings']),
  V(14, 'Day One Coordination', 'Planners', 'Bengaluru', 4.6, 40000, 250000, 'On-the-day coordinators who keep every vendor on schedule.', ['Day-of Coordination', 'Vendor Management'])
];
const SEED_REVIEWS = [
  { id: 1, vendor_id: 1, user_id: 0, name: 'Priya & Rohan', rating: 5, comment: 'The ballroom looked magical and the staff handled 600 guests smoothly.', timestamp: '2026-10-12' },
  { id: 2, vendor_id: 1, user_id: 0, name: 'Sana & Imran', rating: 4, comment: 'Beautiful venue. Parking was tight but the team managed it well.', timestamp: '2026-09-03' },
  { id: 3, vendor_id: 2, user_id: 0, name: 'Karthik & Divya', rating: 5, comment: 'We still cry looking at the candid shots from the pheras.', timestamp: '2026-11-02' },
  { id: 4, vendor_id: 5, user_id: 0, name: 'Arjun & Neha', rating: 5, comment: 'Guests are still talking about the biryani.', timestamp: '2026-08-21' },
  { id: 5, vendor_id: 9, user_id: 0, name: 'Meghna', rating: 5, comment: 'My makeup lasted through a 14-hour day. Flawless.', timestamp: '2026-10-28' }
];

let vendors = load('vh_vendors', DEFAULT_VENDORS);
let users = load('vh_users', [
  { id: 1, name: 'Asha Demo', email: 'user@demo.com', password: '1234', role: 'user' },
  { id: 2, name: 'Grand Palace Team', email: 'vendor@demo.com', password: '1234', role: 'vendor', vendor_id: 1 }
]);
let bookings = load('vh_bookings', []);
let reviews = load('vh_reviews', SEED_REVIEWS);
let favs = load('vh_favs', {});
let session = load('vh_session', null);
let next = '', tab = '';
const persist = () => { save('vh_vendors', vendors); save('vh_users', users); save('vh_bookings', bookings); save('vh_reviews', reviews); save('vh_favs', favs); save('vh_session', session); };

/* ===== helpers ===== */
const vById = id => vendors.find(v => v.id == id);
const revsOf = id => reviews.filter(r => r.vendor_id == id);
const ratingOf = v => { const r = revsOf(v.id); return (v.rating * 5 + r.reduce((a, x) => a + x.rating, 0)) / (5 + r.length); };
const stars = r => '★'.repeat(Math.round(r)) + '☆'.repeat(5 - Math.round(r));
const range = v => `${fmt(v.min)} - ${fmt(v.max)}`;
const packPrice = (v, m) => Math.round(v.min * m / 1000) * 1000;
const favKey = () => session ? session.id : 'guest';
const isFav = id => (favs[favKey()] || []).includes(id);
const today = () => new Date().toISOString().slice(0, 10);
const taken = (vid, date) => bookings.some(b => b.vendor_id == vid && b.date === date && !['declined', 'cancelled'].includes(b.status));
const bg = v => `linear-gradient(135deg,hsl(${255 + (v.id * 9) % 40} 85% 78%),hsl(${275 + (v.id * 13) % 40} 75% 62%))`;
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2800); }

const card = v => `<article class="vcard">
  <div class="thumb" style="background:${bg(v)}">${ICON[v.category] || '💍'}
    <button class="fav ${isFav(v.id) ? 'on' : ''}" data-fav="${v.id}" aria-label="Save to favorites"><i class="fa-solid fa-heart"></i></button></div>
  <div class="vbody"><span class="tag">${esc(v.category)}</span>
    <h3><a href="#vendor/${v.id}">${esc(v.name)}</a></h3>
    <div><span class="star">${stars(ratingOf(v))}</span> ${ratingOf(v).toFixed(1)} <span class="muted">(${revsOf(v.id).length})</span></div>
    <div class="muted"><i class="fa-solid fa-location-dot"></i> ${esc(v.location)}</div>
    <div class="price">${range(v)}</div>
    <a class="btn sm" href="#vendor/${v.id}">View details</a></div></article>`;
const topRated = n => [...vendors].sort((a, b) => ratingOf(b) - ratingOf(a)).slice(0, n);

/* ===== router ===== */
const VIEWS = ['home', 'vendors', 'vendor', 'categories', 'dashboard', 'login', 'about', 'contact'];
function route(keep) {
  let [view, arg] = (location.hash.slice(1) || 'home').split('/');
  if (!VIEWS.includes(view)) view = 'home';
  if (view === 'dashboard' && !session) { next = 'dashboard'; view = 'login'; }
  $$('main>section').forEach(s => s.hidden = s.id !== view);
  $$('#links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + view));
  ({ home: rHome, vendors: () => rVendors(arg), vendor: () => rDetail(arg), categories: rCats, dashboard: rDash })[view]?.();
  $('#links').classList.remove('open');
  $('#auth').textContent = session ? 'Logout' : 'Login';
  $('#auth').href = session ? '#home' : '#login';
  $('#auth').dataset.act = session ? 'logout' : '';
  if (keep !== true) scrollTo(0, 0);
}

/* ===== home / categories ===== */
function fillSelects() {
  const cats = Object.keys(CATS), locs = [...new Set(vendors.map(v => v.location))].sort();
  const o = (arr, keep) => keep + arr.map(x => `<option>${esc(x)}</option>`).join('');
  ['#hcat', '#fcat'].forEach(s => { const v = $(s).value; $(s).innerHTML = o(cats, '<option value="">All categories</option>'); $(s).value = v; });
  ['#hloc', '#floc'].forEach(s => { const v = $(s).value; $(s).innerHTML = o(locs, '<option value="">Any city</option>'); $(s).value = v; });
  $('#regCat').innerHTML = o(cats, '');
}
function rHome() {
  $('#homeCats').innerHTML = Object.keys(CATS).map(c => `<a class="catcard" href="#vendors/${encodeURIComponent(c)}"><span>${ICON[c]}</span>${esc(c)}</a>`).join('');
  $('#featured').innerHTML = topRated(4).map(card).join('');
  $('#trending').innerHTML = [...vendors].sort((a, b) => revsOf(b.id).length - revsOf(a.id).length || ratingOf(b) - ratingOf(a)).slice(0, 4).map(card).join('');
}
function rCats() {
  $('#catGrid').innerHTML = Object.entries(CATS).map(([c, subs]) => `<div class="panel"><h3>${ICON[c]} ${esc(c)}</h3>
    <ul>${subs.map(s => `<li>${esc(s)}</li>`).join('')}</ul><a class="btn sm" href="#vendors/${encodeURIComponent(c)}">Browse ${esc(c)}</a></div>`).join('');
}

/* ===== vendor listing ===== */
const F = { q: '', cat: '', loc: '', budget: 600000, rating: 0, date: '', sort: 'rating', view: 'grid' };
function rVendors(arg) {
  if (arg) F.cat = decodeURIComponent(arg);
  fillSelects();
  $('#fq').value = F.q; $('#fcat').value = F.cat; $('#floc').value = F.loc; $('#fbud').value = F.budget;
  $('#frate').value = F.rating; $('#fdate').value = F.date; $('#fsort').value = F.sort;
  drawList();
}
function drawList() {
  const q = F.q.toLowerCase();
  const l = vendors.filter(v =>
    (!q || [v.name, v.category, v.location, v.description, ...v.services].join(' ').toLowerCase().includes(q)) &&
    (!F.cat || v.category === F.cat) && (!F.loc || v.location === F.loc) &&
    v.min <= F.budget && ratingOf(v) >= F.rating && !(F.date && taken(v.id, F.date)));
  l.sort((a, b) => F.sort === 'low' ? a.min - b.min : F.sort === 'high' ? b.min - a.min : ratingOf(b) - ratingOf(a));
  $('#fbudv').textContent = F.budget >= 600000 ? 'any' : fmt(F.budget);
  $('#vcount').textContent = `${l.length} vendor${l.length === 1 ? '' : 's'} found`;
  $('#vlist').className = 'list ' + (F.view === 'grid' ? 'grid' : 'rows');
  $('#vgrid').classList.toggle('on', F.view === 'grid'); $('#vlistb').classList.toggle('on', F.view !== 'grid');
  $('#vlist').innerHTML = l.map(card).join('') || '<div class="empty">No vendors match these filters. Try a wider budget or clear the filters.</div>';
}

/* ===== vendor detail + booking + reviews ===== */
function rDetail(id) {
  const v = vById(id), out = $('#vendorOut');
  if (!v) { out.innerHTML = '<div class="empty">Vendor not found. <a href="#vendors">Browse vendors</a></div>'; return; }
  const revs = revsOf(v.id).slice().reverse(), r = ratingOf(v);
  out.innerHTML = `<div class="dhead"><div>
    <div class="banner" style="background:${bg(v)}">${ICON[v.category] || '💍'}</div>
    <div class="gallery">${[0, 1, 2, 3].map(i => `<div style="background:${bg({ id: v.id + i * 3 })}">${['✨', '🌸', '🥂', '📸'][i]}</div>`).join('')}</div>
    <span class="tag">${esc(v.category)}</span>
    <h2 style="margin:8px 0">${esc(v.name)}</h2>
    <p><span class="star">${stars(r)}</span> ${r.toFixed(1)} (${revs.length} reviews) · <i class="fa-solid fa-location-dot"></i> ${esc(v.location)} · <b>${range(v)}</b></p>
    <p>${esc(v.description)}</p>
    <h3>Services</h3><div class="chips">${v.services.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>
    <h3 style="margin-top:24px">Reviews</h3>
    ${revs.map(x => `<div class="review"><b>${esc(x.name)}</b> <span class="star">${stars(x.rating)}</span> <span class="muted small">${esc(x.timestamp)}</span><br>${esc(x.comment)}</div>`).join('') || '<p class="muted">No reviews yet.</p>'}
    <form class="panel" id="revForm" data-v="${v.id}"><h3>Write a review</h3>
      <label>Rating<select name="rating"><option value="5">5 - Excellent</option><option value="4">4 - Good</option><option value="3">3 - Okay</option><option value="2">2 - Poor</option><option value="1">1 - Bad</option></select></label>
      <label>Your experience<textarea name="comment" rows="3" required></textarea></label>
      <button class="btn">Post review</button></form></div>
    <aside class="panel book"><h3>Book ${esc(v.name)}</h3>
      <form id="bookForm" data-v="${v.id}">
        <label>Service<select name="service">${v.services.map(s => `<option>${esc(s)}</option>`).join('')}</select></label>
        <div class="packs">${PACKS.map(([n, m, d], i) => `<label class="pack"><input type="radio" name="pack" value="${i}" ${i === 1 ? 'checked' : ''}><b>${n}</b><small>${fmt(packPrice(v, m))}</small><br><small class="muted">${d}</small></label>`).join('')}</div>
        <label>Date<input type="date" name="date" min="${today()}" required></label>
        <p class="small" id="avail"></p>
        <label>Guests<input type="number" name="guests" min="1" value="100"></label>
        <label>Notes<textarea name="notes" rows="2"></textarea></label>
        <button class="btn wide">Book appointment</button></form></aside></div>`;
}

/* ===== dashboards ===== */
const chip = s => `<span class="chip ${s}">${s}</span>`;
const myVendor = () => vById(session.vendor_id);
const brow = (b, vendorView) => `<div class="brow"><div><b>${esc(vendorView ? b.user_name : (vById(b.vendor_id)?.name || 'Vendor'))}</b><br><span class="muted small">${esc(b.service)} · ${b.package} · ${b.guests} guests</span></div>
  <div>${esc(b.date)}<br><b>${fmt(b.price)}</b></div><div>${chip(b.status)} ${b.paid ? '<span class="chip confirmed">advance paid</span>' : ''}</div>
  <div>${vendorView ? (b.status === 'pending' ? `<button class="btn sm" data-act="accept" data-id="${b.id}">Accept</button> <button class="btn sm bad" data-act="decline" data-id="${b.id}">Decline</button>` : '')
    : (['pending', 'confirmed'].includes(b.status) ? `<button class="btn sm ghost" data-act="cancel" data-id="${b.id}">Cancel</button>` : '')}</div></div>`;
const TAB = {
  bookings: () => { const l = bookings.filter(b => b.user_id === session.id).reverse(); return l.length ? `<div class="panel">${l.map(b => brow(b)).join('')}</div>` : '<div class="empty">No bookings yet. <a href="#vendors">Find a vendor</a> to get started.</div>'; },
  favs: () => { const l = (favs[favKey()] || []).map(vById).filter(Boolean); return l.length ? `<div class="list grid">${l.map(card).join('')}</div>` : '<div class="empty">Tap the heart on any vendor to save it here.</div>'; },
  picks: () => { const seen = new Set(bookings.filter(b => b.user_id === session.id).map(b => b.vendor_id)); const cats = new Set([...seen, ...(favs[favKey()] || [])].map(id => vById(id)?.category)); const l = vendors.filter(v => !seen.has(v.id)).sort((a, b) => (cats.has(b.category) - cats.has(a.category)) || ratingOf(b) - ratingOf(a)).slice(0, 4); return `<p class="muted">Based on your bookings and favorites.</p><div class="list grid">${l.map(card).join('')}</div>`; },
  overview: () => {
    const v = myVendor(), bs = bookings.filter(b => b.vendor_id === v.id), c = s => bs.filter(b => b.status === s).length, max = Math.max(1, bs.length);
    return `<div class="stats">${[['Total bookings', bs.length], ['Confirmed', c('confirmed')], ['Revenue', fmt(bs.filter(b => b.status === 'confirmed').reduce((a, b) => a + b.price, 0))], ['Rating', ratingOf(v).toFixed(1) + ' ★']].map(([l, n]) => `<div class="panel stat"><b>${n}</b>${l}</div>`).join('')}</div>
    <div class="panel"><h3>Bookings by status</h3>${['pending', 'confirmed', 'declined', 'cancelled'].map(s => `<div class="bar-row"><span style="width:90px">${s}</span><i style="width:${c(s) / max * 60 + 1}%"></i>${c(s)}</div>`).join('')}</div>`;
  },
  vbookings: () => { const l = bookings.filter(b => b.vendor_id === session.vendor_id).reverse(); return l.length ? `<div class="panel">${l.map(b => brow(b, true)).join('')}</div>` : '<div class="empty">No booking requests yet.</div>'; },
  vreviews: () => { const l = revsOf(session.vendor_id).reverse(); return l.length ? `<div class="panel">${l.map(x => `<div class="review"><b>${esc(x.name)}</b> <span class="star">${stars(x.rating)}</span><br>${esc(x.comment)}</div>`).join('')}</div>` : '<div class="empty">No reviews yet.</div>'; },
  listing: () => { const v = myVendor(); return `<form class="panel" id="listForm"><label>Starting price (₹)<input type="number" name="min" value="${v.min}" min="1000" required></label>
    <label>Maximum price (₹)<input type="number" name="max" value="${v.max}" min="1000" required></label>
    <label>Description<textarea name="description" rows="4">${esc(v.description)}</textarea></label>
    <label>Services (comma separated)<input name="services" value="${esc(v.services.join(', '))}"></label><button class="btn">Save listing</button></form>`; }
};
function rDash() {
  const u = session, isV = u.role === 'vendor';
  const tabs = isV ? [['overview', 'Overview'], ['vbookings', 'Bookings'], ['vreviews', 'Reviews'], ['listing', 'My listing']] : [['bookings', 'My bookings'], ['favs', 'Favorites'], ['picks', 'Recommended']];
  if (!tabs.some(t => t[0] === tab)) tab = tabs[0][0];
  $('#dashOut').innerHTML = `<h2 class="h">Hi, ${esc(u.name)}</h2><div class="tabs">${tabs.map(([k, l]) => `<button data-tab="${k}" class="${k === tab ? 'on' : ''}">${l}</button>`).join('')}</div>${TAB[tab]()}`;
}

/* ===== events ===== */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-fav],[data-tab],[data-act],[data-auth]');
  if (!t) return;
  if (t.dataset.fav) {
    const id = +t.dataset.fav, k = favKey(), l = favs[k] || [];
    favs[k] = l.includes(id) ? l.filter(x => x !== id) : [...l, id]; persist(); route(true);
  } else if (t.dataset.tab) { tab = t.dataset.tab; rDash(); }
  else if (t.dataset.auth) {
    $$('[data-auth]').forEach(b => b.classList.toggle('on', b === t));
    $('#loginForm').hidden = t.dataset.auth !== 'in'; $('#regForm').hidden = t.dataset.auth !== 'up';
  } else {
    const a = t.dataset.act, b = bookings.find(x => x.id == t.dataset.id);
    if (a === 'logout') { session = null; persist(); toast('Logged out'); if (location.hash === '#dashboard') location.hash = '#home'; route(); }
    else if (b) { b.status = { accept: 'confirmed', decline: 'declined', cancel: 'cancelled' }[a]; persist(); toast('Booking ' + b.status); rDash(); }
  }
});
document.addEventListener('submit', e => {
  const f = e.target; if (f.id === 'dlgForm') return; e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  if (f.id === 'bookForm') {
    if (!session) { next = 'vendor/' + f.dataset.v; toast('Login to book'); location.hash = '#login'; return; }
    if (session.role === 'vendor') return toast('Use a couple account to book');
    const v = vById(f.dataset.v), [pn, m] = PACKS[d.pack];
    if (taken(v.id, d.date)) return toast('That date is already booked. Pick another.');
    const b = { id: Date.now(), vendor_id: v.id, user_id: session.id, user_name: session.name, service: d.service, package: pn, price: packPrice(v, m), guests: +d.guests, date: d.date, notes: d.notes, status: 'pending', paid: false };
    bookings.push(b); persist();
    $('#dlg').innerHTML = `<h3>Booking requested ✔</h3><p>Ref #${String(b.id).slice(-6)}<br><b>${esc(v.name)}</b><br>${esc(b.service)} · ${pn} · ${esc(b.date)}</p>
      <p>Total <b>${fmt(b.price)}</b>. Advance to pay now: <b>${fmt(b.price * .2)}</b> (demo payment).</p>
      <button class="btn" id="payBtn">Pay advance</button> <a class="btn ghost" href="#dashboard" id="goDash">View my bookings</a>`;
    $('#dlg').showModal();
    $('#payBtn').onclick = () => { b.paid = true; persist(); toast('Advance paid (simulated)'); $('#dlg').close(); location.hash = '#dashboard'; tab = 'bookings'; route(); };
    $('#goDash').onclick = () => { $('#dlg').close(); tab = 'bookings'; };
  } else if (f.id === 'revForm') {
    if (!session) { next = 'vendor/' + f.dataset.v; toast('Login to review'); location.hash = '#login'; return; }
    reviews.push({ id: Date.now(), vendor_id: +f.dataset.v, user_id: session.id, name: session.name, rating: +d.rating, comment: d.comment, timestamp: today() });
    persist(); toast('Review posted'); rDetail(f.dataset.v);
  } else if (f.id === 'loginForm') {
    const u = users.find(x => x.email === d.email.trim().toLowerCase() && x.password === d.password);
    if (!u) { $('#loginErr').textContent = 'Email or password is incorrect.'; return; }
    session = { id: u.id, name: u.name, role: u.role, vendor_id: u.vendor_id }; persist(); $('#loginErr').textContent = '';
    toast('Welcome back, ' + u.name); location.hash = '#' + (next || 'dashboard'); next = ''; f.reset(); route();
  } else if (f.id === 'regForm') {
    const email = d.email.trim().toLowerCase();
    if (users.some(x => x.email === email)) { $('#regErr').textContent = 'That email is already registered. Login instead.'; return; }
    const u = { id: Date.now(), name: d.name.trim(), email, password: d.password, role: d.role };
    if (d.role === 'vendor') {
      const vid = Math.max(...vendors.map(v => v.id)) + 1;
      vendors.push({ ...V(vid, d.biz.trim() || d.name.trim(), d.cat, d.city.trim() || 'India', 4, 20000, 100000, 'New on VendorHub. Add your story from the dashboard.', CATS[d.cat].slice(0, 3)) });
      u.vendor_id = vid;
    }
    users.push(u); session = { id: u.id, name: u.name, role: u.role, vendor_id: u.vendor_id }; persist();
    $('#regErr').textContent = ''; toast('Account created'); location.hash = '#' + (next || 'dashboard'); next = ''; f.reset(); route();
  } else if (f.id === 'listForm') {
    Object.assign(myVendor(), { min: +d.min, max: +d.max, description: d.description, services: d.services.split(',').map(s => s.trim()).filter(Boolean) });
    persist(); toast('Listing saved');
  } else if (f.id === 'contactForm') { toast('Message sent. We will reply soon.'); f.reset(); }
});
document.addEventListener('input', e => {
  const id = e.target.id;
  if (e.target.closest('#filters')) {
    const m = { fq: ['q', v => v], fcat: ['cat', v => v], floc: ['loc', v => v], fbud: ['budget', Number], frate: ['rating', Number], fdate: ['date', v => v], fsort: ['sort', v => v] }[id];
    if (m) { F[m[0]] = m[1](e.target.value); drawList(); }
  }
  if (id === 'fdate' || e.target.name === 'date') {
    const out = $('#avail'); if (out && e.target.name === 'date') { const taken_ = taken(location.hash.split('/')[1], e.target.value); out.textContent = taken_ ? 'Not available on this date' : 'Available'; out.style.color = taken_ ? 'var(--bad)' : 'var(--ok)'; }
  }
});
$('#regRole').addEventListener('change', e => $('#vFields').hidden = e.target.value !== 'vendor');
$('#vgrid').onclick = () => { F.view = 'grid'; drawList(); };
$('#vlistb').onclick = () => { F.view = 'list'; drawList(); };
$('#fclear').onclick = () => { Object.assign(F, { q: '', cat: '', loc: '', budget: 600000, rating: 0, date: '', sort: 'rating' }); rVendors(); };
$('#hgo').onclick = () => { F.q = $('#hq').value; F.cat = $('#hcat').value; F.loc = $('#hloc').value; location.hash = '#vendors'; };
$('#hq').addEventListener('keydown', e => e.key === 'Enter' && $('#hgo').click());
$('#burger').onclick = () => $('#links').classList.toggle('open');
$('#theme').onclick = () => { const d = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = d; save('vh_theme', d); };
document.documentElement.dataset.theme = load('vh_theme', matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
window.addEventListener('hashchange', () => route());
fillSelects(); route();