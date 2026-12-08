/* No More Lies — scroll scenes, reveals, FR/EN, booking form */

// ---- Edit these to your real contact details --------------------------
const CONFIG = {
  email: 'booking@example.com',   // TODO: booking email address
  socials: {                      // leave empty to hide a link
    Instagram: '',
    Facebook: '',
    YouTube: '',
  },
};
// ------------------------------------------------------------------------

const I18N = {
  fr: {
    'nav.show': 'Le show',
    'nav.gallery': 'Galerie',
    'nav.setlist': 'Répertoire',
    'nav.organizers': 'Organisateurs',
    'nav.cta': 'Réserver',
    'hero.eyebrow': 'Tribute Rage Against the Machine',
    'hero.sub': 'Toute la rage. Rien que la vérité.',
    'hero.cta': 'Réserver le groupe',
    'hero.cta2': 'Découvrir le show',
    'hero.scroll': 'Défiler',
    'manifesto': "Quatre musiciens. Une seule *rage.* Les hymnes de Rage Against the Machine, joués fort, joués vrai, comme si c'était la dernière fois.",
    'show.eyebrow': 'Le show',
    'show.1.t': 'La voix.',
    'show.1.p': 'Un chant qui crache le feu, ligne après ligne. Chaque couplet est un uppercut, chaque refrain un cri de ralliement.',
    'show.2.t': 'Les riffs.',
    'show.2.p': 'Des riffs massifs, des sons de guitare impossibles, des larsens maîtrisés. Le son est là, à la note près.',
    'show.3.t': 'Le groove.',
    'show.3.p': 'Une basse qui gronde et ne lâche rien. Le funk et le métal, soudés en un seul bloc.',
    'show.4.t': 'La frappe.',
    'show.4.p': 'Une batterie implacable, la colonne vertébrale du show. Quand elle accélère, toute la salle suit.',
    'alt.voice': 'La chanteuse de No More Lies au micro',
    'alt.riffs': 'Le guitariste de No More Lies dans les faisceaux de lumière',
    'alt.groove': 'Le bassiste de No More Lies de profil',
    'alt.drums': 'Le batteur de No More Lies face au public',
    'alt.crowd': 'La chanteuse face à une fosse déchaînée',
    'crowd.pre': 'Et puis il y a la fosse.',
    'crowd.t1': 'Le public ne regarde pas.',
    'crowd.t2': 'Il participe.',
    'crowd.p': 'Pogos, poings levés, refrains hurlés en chœur. Un concert de No More Lies se vit dans la fosse autant que sur scène.',
    'gallery.eyebrow': 'Live au NeoMetal Fest',
    'gallery.title': 'Sur scène.',
    'setlist.eyebrow': 'Le répertoire',
    'setlist.title': 'Les hymnes que vous attendez.',
    'setlist.more': "… et bien d'autres.",
    'org.eyebrow': 'Organisateurs',
    'org.title': 'Un show clé en main, taillé pour votre scène.',
    'org.c1.t': 'Festivals',
    'org.c1.p': 'Un set taillé pour les grandes scènes et les foules venues pour transpirer.',
    'org.c2.t': 'Salles & clubs',
    'org.c2.p': "L'intensité d'un concert de Rage Against the Machine, au plus près du public.",
    'org.c3.t': 'Événements privés',
    'org.c3.p': "Fêtes, soirées d'entreprise, anniversaires : on apporte la rage, vous gardez les souvenirs.",
    'org.p1': 'Un répertoire 100 % Rage Against the Machine',
    'org.p2': 'Une formation complète : chant, guitare, basse, batterie',
    'org.p3': 'Fiche technique et plan de scène envoyés sur demande',
    'org.p4': 'Un groupe réactif, du premier contact au dernier rappel',
    'book.eyebrow': 'Booking',
    'book.title': 'Faites trembler votre scène.',
    'book.lead': 'Festival, salle, événement privé : parlez-nous de votre date, on vous répond rapidement.',
    'book.direct': 'Ou écrivez-nous directement :',
    'form.name': 'Nom',
    'form.email': 'Email',
    'form.date': "Date de l'événement",
    'form.place': 'Ville / lieu',
    'form.type': "Type d'événement",
    'form.type.festival': 'Festival',
    'form.type.venue': 'Salle / club',
    'form.type.private': 'Événement privé',
    'form.type.other': 'Autre',
    'form.message': 'Message',
    'form.message.ph': 'Parlez-nous de votre événement : jauge, horaires, conditions…',
    'form.submit': 'Envoyer la demande',
    'form.note': 'Le bouton ouvre votre messagerie avec la demande pré-remplie.',
    'form.error': "Merci d'indiquer votre nom et un email valide.",
    'mail.subject': 'Demande de booking',
    'mail.intro': 'Bonjour No More Lies,',
    'mail.date': 'Date',
    'mail.place': 'Lieu',
    'mail.type': 'Type',
    'mail.from': 'Contact',
    'footer.tribute': 'Groupe hommage à Rage Against the Machine, non affilié au groupe original.',
    'footer.photos': 'Photos : live au NeoMetal Fest.',
    'meta.description': 'No More Lies, tribute à Rage Against the Machine. Toute la rage, rien que la vérité. Booking : festivals, salles et événements privés.',
  },
  en: {
    'nav.show': 'The show',
    'nav.gallery': 'Gallery',
    'nav.setlist': 'Setlist',
    'nav.organizers': 'Promoters',
    'nav.cta': 'Book us',
    'hero.eyebrow': 'Rage Against the Machine tribute',
    'hero.sub': 'All the rage. Nothing but the truth.',
    'hero.cta': 'Book the band',
    'hero.cta2': 'Discover the show',
    'hero.scroll': 'Scroll',
    'manifesto': "Four musicians. One *rage.* The anthems of Rage Against the Machine, played loud, played true, like it's the last time.",
    'show.eyebrow': 'The show',
    'show.1.t': 'The voice.',
    'show.1.p': 'A voice that spits fire, line after line. Every verse an uppercut, every chorus a rallying cry.',
    'show.2.t': 'The riffs.',
    'show.2.p': 'Massive riffs, impossible guitar sounds, feedback under control. The sound is right there, down to the note.',
    'show.3.t': 'The groove.',
    'show.3.p': 'A bass that rumbles and never lets go. Funk and metal, welded into one.',
    'show.4.t': 'The beat.',
    'show.4.p': 'Relentless drums, the backbone of the show. When they speed up, the whole room follows.',
    'alt.voice': 'The No More Lies singer at the mic',
    'alt.riffs': 'The No More Lies guitarist in the light beams',
    'alt.groove': 'The No More Lies bass player in profile',
    'alt.drums': 'The No More Lies drummer facing the crowd',
    'alt.crowd': 'The singer facing a wild pit',
    'crowd.pre': "And then there's the pit.",
    'crowd.t1': "The crowd doesn't watch.",
    'crowd.t2': 'It takes part.',
    'crowd.p': 'Mosh pits, raised fists, choruses screamed back at the stage. A No More Lies show happens in the pit as much as on stage.',
    'gallery.eyebrow': 'Live at NeoMetal Fest',
    'gallery.title': 'On stage.',
    'setlist.eyebrow': 'The setlist',
    'setlist.title': 'The anthems you came for.',
    'setlist.more': '…and many more.',
    'org.eyebrow': 'Promoters',
    'org.title': 'A turnkey show, built for your stage.',
    'org.c1.t': 'Festivals',
    'org.c1.p': 'A set built for big stages and crowds that came to sweat.',
    'org.c2.t': 'Venues & clubs',
    'org.c2.p': 'The intensity of a Rage Against the Machine show, right in the audience’s face.',
    'org.c3.t': 'Private events',
    'org.c3.p': 'Parties, corporate nights, birthdays: we bring the rage, you keep the memories.',
    'org.p1': 'A 100% Rage Against the Machine set',
    'org.p2': 'A full line-up: vocals, guitar, bass, drums',
    'org.p3': 'Tech rider and stage plot sent on request',
    'org.p4': 'A responsive band, from first contact to the last encore',
    'book.eyebrow': 'Booking',
    'book.title': 'Make your stage shake.',
    'book.lead': "Festival, venue, private event: tell us about your date and we'll get back to you quickly.",
    'book.direct': 'Or email us directly:',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.date': 'Event date',
    'form.place': 'City / venue',
    'form.type': 'Event type',
    'form.type.festival': 'Festival',
    'form.type.venue': 'Venue / club',
    'form.type.private': 'Private event',
    'form.type.other': 'Other',
    'form.message': 'Message',
    'form.message.ph': 'Tell us about your event: capacity, schedule, terms…',
    'form.submit': 'Send request',
    'form.note': 'The button opens your email app with the request pre-filled.',
    'form.error': 'Please enter your name and a valid email.',
    'mail.subject': 'Booking request',
    'mail.intro': 'Hi No More Lies,',
    'mail.date': 'Date',
    'mail.place': 'Place',
    'mail.type': 'Type',
    'mail.from': 'Contact',
    'footer.tribute': 'A tribute to Rage Against the Machine, not affiliated with the original band.',
    'footer.photos': 'Photos: live at NeoMetal Fest.',
    'meta.description': 'No More Lies, a Rage Against the Machine tribute. All the rage, nothing but the truth. Booking: festivals, venues and private events.',
  },
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let lang = 'fr';

/* ---------------- i18n ---------------- */
function t(key) { return I18N[lang][key] ?? I18N.fr[key] ?? key; }

function splitWords(el, text) {
  el.textContent = '';
  text.split(/\s+/).forEach((w, i, all) => {
    const span = document.createElement('span');
    span.className = 'word';
    if (w.startsWith('*')) { span.classList.add('accent'); w = w.replace(/\*/g, ''); }
    span.textContent = w;
    el.append(span, i < all.length - 1 ? ' ' : '');
  });
}

function applyLang(next) {
  lang = I18N[next] ? next : 'fr';
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  $$('[data-i18n-alt]').forEach(el => { el.alt = t(el.dataset.i18nAlt); });
  $$('[data-i18n-words]').forEach(el => splitWords(el, t(el.dataset.i18nWords)));
  $('meta[name="description"]').content = t('meta.description');
  $$('.lang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
  try { localStorage.setItem('nml-lang', lang); } catch {}
  requestTick();
}

function initialLang() {
  const q = new URLSearchParams(location.search).get('lang');
  if (q && I18N[q]) return q;
  try { const s = localStorage.getItem('nml-lang'); if (s && I18N[s]) return s; } catch {}
  return (navigator.language || 'fr').toLowerCase().startsWith('fr') ? 'fr' : 'en';
}

/* ---------------- Hero title letters ---------------- */
function splitLetters() {
  let i = 0;
  $$('[data-split]').forEach(line => {
    const text = line.textContent;
    line.textContent = '';
    line.setAttribute('aria-hidden', 'true');
    for (const ch of text) {
      const s = document.createElement('span');
      s.className = 'ch';
      s.style.setProperty('--i', i++);
      s.textContent = ch === ' ' ? ' ' : ch;
      line.append(s);
    }
  });
}

/* ---------------- Scroll scenes ---------------- */
function progressOf(el) {
  const r = el.getBoundingClientRect();
  const span = r.height - innerHeight;
  return span > 0 ? clamp(-r.top / span) : (r.top < 0 ? 1 : 0);
}

const scenes = [];

function setupScenes() {
  const hero = $('#hero');
  scenes.push(() => hero.style.setProperty('--p', progressOf(hero).toFixed(4)));

  const manifesto = $('#manifesto');
  scenes.push(() => {
    const words = $$('.word', manifesto);
    const p = clamp(progressOf(manifesto) * 1.25 - 0.05);
    const lit = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle('lit', i < lit));
  });

  const show = $('#show');
  const slides = $$('.slide', show);
  const bars = $$('.show-progress i', show);
  scenes.push(() => {
    const p = progressOf(show);
    const idx = Math.min(slides.length - 1, Math.floor(p * slides.length));
    slides.forEach((s, i) => s.classList.toggle('active', i === idx));
    bars.forEach((b, i) => b.classList.toggle('on', i === idx));
  });

  const crowd = $('#crowd');
  scenes.push(() => {
    const p = progressOf(crowd);
    const e = clamp(p / 0.5);
    const eased = 1 - Math.pow(1 - e, 3);
    crowd.style.setProperty('--e', eased.toFixed(4));
    crowd.style.setProperty('--t', clamp((p - 0.45) / 0.3).toFixed(4));
  });

  const gallery = $('#gallery');
  const track = $('.track', gallery);
  const sizeGallery = () => {
    const extra = Math.max(0, track.scrollWidth - innerWidth);
    gallery.style.height = `${innerHeight + extra}px`;
  };
  sizeGallery();
  addEventListener('resize', sizeGallery);
  $$('img', track).forEach(img => img.addEventListener('load', sizeGallery));
  scenes.push(() => {
    const extra = Math.max(0, track.scrollWidth - innerWidth);
    track.style.transform = `translate3d(${(-progressOf(gallery) * extra).toFixed(1)}px,0,0)`;
  });

  $$('[data-parallax]').forEach(img => {
    const host = img.parentElement;
    scenes.push(() => {
      const r = host.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const center = (r.top + r.height / 2 - innerHeight / 2) / innerHeight; // ~ -1..1
      img.style.setProperty('--py', `${(-10 - center * 8).toFixed(2)}%`);
    });
  });

  const nav = $('#nav');
  scenes.push(() => nav.classList.toggle('scrolled', scrollY > 20));
}

let ticking = false;
function requestTick() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => { ticking = false; scenes.forEach(fn => fn()); });
}

/* ---------------- Reveal on scroll ---------------- */
function setupReveal() {
  const els = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(e => e.classList.add('in')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
  // stagger list items
  $$('.songs li').forEach((li, i) => li.style.setProperty('--d', `${(i % 2) * 0.08 + Math.floor(i / 2) * 0.04}s`));
  els.forEach(e => io.observe(e));
}

/* ---------------- Lightbox ---------------- */
function setupLightbox() {
  const dlg = $('#lightbox');
  if (!dlg || typeof dlg.showModal !== 'function') return;
  const img = $('img', dlg);
  const items = $$('.track img');
  let cur = 0;
  const show = i => { cur = (i + items.length) % items.length; img.src = items[cur].dataset.full || items[cur].src; };
  items.forEach((it, i) => it.closest('figure').addEventListener('click', () => { show(i); dlg.showModal(); }));
  $('.lb-close', dlg).addEventListener('click', () => dlg.close());
  $('.lb-prev', dlg).addEventListener('click', e => { e.stopPropagation(); show(cur - 1); });
  $('.lb-next', dlg).addEventListener('click', e => { e.stopPropagation(); show(cur + 1); });
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
}

/* ---------------- Contact ---------------- */
function setupContact() {
  const link = $('.email-link');
  link.href = `mailto:${CONFIG.email}`;
  link.textContent = CONFIG.email;

  const ul = $('.socials');
  Object.entries(CONFIG.socials).forEach(([name, url]) => {
    if (!url) return;
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener'; a.textContent = name;
    li.append(a); ul.append(li);
  });

  const form = $('#booking-form');
  const err = $('.form-error', form);
  form.addEventListener('submit', e => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const okEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email || '');
    if (!d.name?.trim() || !okEmail) { err.hidden = false; return; }
    err.hidden = true;
    const typeLabel = t(`form.type.${d.type}`);
    const subject = [t('mail.subject'), typeLabel, d.date, d.place].filter(Boolean).join(' · ');
    const body = [
      t('mail.intro'), '',
      d.message?.trim() || '', '',
      `${t('mail.type')} : ${typeLabel}`,
      d.date ? `${t('mail.date')} : ${d.date}` : '',
      d.place ? `${t('mail.place')} : ${d.place}` : '',
      `${t('mail.from')} : ${d.name} <${d.email}>`,
    ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* ---------------- Boot ---------------- */
splitLetters();
setupScenes();
applyLang(initialLang());
setupReveal();
setupLightbox();
setupContact();
$('#year').textContent = new Date().getFullYear();
$$('.lang button').forEach(b => b.addEventListener('click', () => applyLang(b.dataset.lang)));
addEventListener('scroll', requestTick, { passive: true });
addEventListener('resize', requestTick);
requestTick();
