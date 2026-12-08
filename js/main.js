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
    'nav.show': 'Le groupe',
    'nav.guitar': 'Guitare',
    'nav.gallery': 'Photos',
    'nav.setlist': 'Setlist',
    'nav.organizers': 'Organisateurs',
    'nav.cta': 'Réserver',
    'hero.sub': "Vivez l'expérience RATM en live",
    'hero.cta': 'Réserver le groupe',
    'hero.cta2': 'Voir le show',
    'hero.scroll': 'Descendre',
    'manifesto': "Rage Against the Machine, c'est une claque. On la rejoue à chaque concert : même son, même groove, même *colère.* Pas de demi-mesure.",
    'show.eyebrow': 'Le groupe',
    'show.1.r': 'Au chant',
    'show.1.p': 'Le flow, la hargne, les cris : au micro, Alexia porte chaque morceau du premier couplet au dernier refrain.',
    'show.2.r': 'Guitare & chœurs',
    'show.2.p': "Des riffs qui cognent et des sons qui ne ressemblent même plus à une guitare : tout l'univers de Tom Morello, joué en live.",
    'show.3.r': 'Basse & chœurs',
    'show.3.p': 'Le groove qui fait bouger la fosse. Funk, hip-hop, métal : chez Rage, tout part de la basse.',
    'show.4.r': 'Batterie',
    'show.4.p': 'Une frappe lourde et carrée qui tient tout le groupe. Quand ça accélère, toute la salle suit.',
    'guitar.eyebrow': 'Gros plan sur la guitare',
    'guitar.title': 'Six cordes contre la machine',
    'guitar.p': "Riffs massifs, larsens, effets qui sonnent comme des platines de DJ : Robin s'attaque à tout l'arsenal sonore de Tom Morello. Sur scène, pas une seconde de répit.",
    'alt.voice': 'Alexia au chant',
    'alt.riffs': 'Robin à la guitare',
    'alt.groove': 'Thomas à la basse',
    'alt.drums': 'Anthony à la batterie',
    'alt.robin1': 'Robin à la guitare sous les projecteurs rouges',
    'alt.robin2': 'Alexia et Robin face à face sur scène',
    'alt.robin3': 'Le groupe en noir et blanc, le public au premier rang',
    'alt.crowd': 'Alexia face à une fosse déchaînée',
    'crowd.pre': 'Et dans la fosse ?',
    'crowd.t1': 'Ça pogote, ça saute,',
    'crowd.t2': 'ça hurle les paroles.',
    'crowd.p': 'Les morceaux de Rage, tout le monde les connaît par cœur. À nos concerts, le public chante, saute et pogote du début à la fin.',
    'gallery.eyebrow': 'Live au NeoMetal Fest',
    'gallery.title': 'En concert',
    'setlist.eyebrow': 'La setlist',
    'setlist.title': 'Les classiques, à fond',
    'org.eyebrow': 'Organisateurs',
    'org.title': 'Vous organisez ? On arrive.',
    'org.c1.t': 'Festivals',
    'org.c1.p': 'Grande scène, gros son : le set est fait pour retourner une foule de festival.',
    'org.c2.t': 'Salles & bars',
    'org.c2.p': "Collés au public, sans barrière : l'énergie brute d'un concert de Rage.",
    'org.c3.t': 'Événements privés',
    'org.c3.p': "Anniversaire, soirée d'entreprise, fête de village : on vient aussi jouer chez vous.",
    'org.p1': 'Un répertoire 100 % Rage Against the Machine',
    'org.p2': 'Chant, guitare, basse, batterie et chœurs : la formation au complet',
    'org.p3': "Fiche technique et plan de scène prêts à l'envoi",
    'org.p4': "Pas d'ampli guitare à prévoir : la guitare passe en direct dans la façade",
    'book.eyebrow': 'Booking',
    'book.title': 'On vient jouer chez vous ?',
    'book.lead': "Donnez-nous la date, le lieu et le type d'événement : on revient vers vous rapidement.",
    'book.direct': 'Ou écrivez-nous directement :',
    'form.name': 'Nom',
    'form.email': 'Email',
    'form.date': "Date de l'événement",
    'form.place': 'Ville / lieu',
    'form.type': "Type d'événement",
    'form.type.festival': 'Festival',
    'form.type.venue': 'Salle / bar',
    'form.type.private': 'Événement privé',
    'form.type.other': 'Autre',
    'form.message': 'Message',
    'form.message.ph': 'Jauge, horaires, durée du set, conditions…',
    'form.submit': 'Envoyer la demande',
    'form.note': 'Le bouton ouvre votre messagerie avec la demande pré-remplie.',
    'form.error': "Merci d'indiquer votre nom et un email valide.",
    'mail.subject': 'Demande de booking',
    'mail.intro': 'Salut No More Lies,',
    'mail.date': 'Date',
    'mail.place': 'Lieu',
    'mail.type': 'Type',
    'mail.from': 'Contact',
    'footer.tribute': 'Groupe hommage à Rage Against the Machine, non affilié au groupe original.',
    'footer.photos': 'Photos : live au NeoMetal Fest.',
    'meta.description': "No More Lies, tribute à Rage Against the Machine. Vivez l'expérience RATM en live. Booking : festivals, salles et événements privés.",
  },
  en: {
    'nav.show': 'The band',
    'nav.guitar': 'Guitar',
    'nav.gallery': 'Photos',
    'nav.setlist': 'Setlist',
    'nav.organizers': 'Promoters',
    'nav.cta': 'Book us',
    'hero.sub': 'Live the RATM experience',
    'hero.cta': 'Book the band',
    'hero.cta2': 'See the show',
    'hero.scroll': 'Scroll',
    'manifesto': 'Rage Against the Machine hits like a slap in the face. We deliver it again at every show: same sound, same groove, same *anger.* No half measures.',
    'show.eyebrow': 'The band',
    'show.1.r': 'Vocals',
    'show.1.p': 'The flow, the fury, the screams: on the mic, Alexia carries every song from the first verse to the last chorus.',
    'show.2.r': 'Guitar & backing vocals',
    'show.2.p': "Riffs that hit hard and sounds that don't even sound like a guitar anymore: Tom Morello's whole universe, played live.",
    'show.3.r': 'Bass & backing vocals',
    'show.3.p': 'The groove that gets the pit moving. Funk, hip-hop, metal: with Rage, it all starts with the bass.',
    'show.4.r': 'Drums',
    'show.4.p': 'Heavy, tight drumming that holds the whole band together. When it speeds up, the whole room follows.',
    'guitar.eyebrow': 'Guitar close-up',
    'guitar.title': 'Six strings against the machine',
    'guitar.p': "Massive riffs, feedback, effects that sound like DJ turntables: Robin takes on Tom Morello's whole sonic arsenal. On stage, not a second to breathe.",
    'alt.voice': 'Alexia on vocals',
    'alt.riffs': 'Robin on guitar',
    'alt.groove': 'Thomas on bass',
    'alt.drums': 'Anthony on drums',
    'alt.robin1': 'Robin on guitar under red stage lights',
    'alt.robin2': 'Alexia and Robin face to face on stage',
    'alt.robin3': 'The band in black and white, the crowd in front',
    'alt.crowd': 'Alexia facing a wild pit',
    'crowd.pre': 'And in the pit?',
    'crowd.t1': 'Moshing, jumping,',
    'crowd.t2': 'screaming every word.',
    'crowd.p': 'Everybody knows Rage songs by heart. At our shows, the crowd sings, jumps and moshes from start to finish.',
    'gallery.eyebrow': 'Live at NeoMetal Fest',
    'gallery.title': 'Live',
    'setlist.eyebrow': 'The setlist',
    'setlist.title': 'The classics, full blast',
    'org.eyebrow': 'Promoters',
    'org.title': "Putting on a show? We're in.",
    'org.c1.t': 'Festivals',
    'org.c1.p': 'Big stage, big sound: the set is made to blow away a festival crowd.',
    'org.c2.t': 'Venues & bars',
    'org.c2.p': 'Right up against the crowd, no barrier: the raw energy of a Rage gig.',
    'org.c3.t': 'Private events',
    'org.c3.p': 'Birthdays, company parties, local fêtes: we come and play at yours too.',
    'org.p1': 'A 100% Rage Against the Machine set',
    'org.p2': 'Vocals, guitar, bass, drums and backing vocals: the full line-up',
    'org.p3': 'Tech rider and stage plot ready to send',
    'org.p4': 'No guitar amp needed: the guitar goes straight into the PA',
    'book.eyebrow': 'Booking',
    'book.title': 'Want us on your stage?',
    'book.lead': "Send us the date, the venue and the type of event, and we'll get back to you fast.",
    'book.direct': 'Or email us directly:',
    'form.name': 'Name',
    'form.email': 'Email',
    'form.date': 'Event date',
    'form.place': 'City / venue',
    'form.type': 'Event type',
    'form.type.festival': 'Festival',
    'form.type.venue': 'Venue / bar',
    'form.type.private': 'Private event',
    'form.type.other': 'Other',
    'form.message': 'Message',
    'form.message.ph': 'Capacity, schedule, set length, terms…',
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
    'meta.description': 'No More Lies, a Rage Against the Machine tribute. Live the RATM experience. Booking: festivals, venues and private events.',
  },
};

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let lang = 'fr';

/* ---------------- i18n ---------------- */
function t(key) {
  const s = I18N[lang][key] ?? I18N.fr[key] ?? key;
  // French typography: non-breaking space before ? ! : ; so they never wrap alone
  return lang === 'fr' ? s.replace(/ ([?!:;])/g, ' $1') : s;
}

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

  // Red/white bands: text slides sideways as the page scrolls
  $$('[data-band]').forEach(band => {
    const dir = Number(band.dataset.band) || 1;
    const bandTrack = $('.band-track', band);
    scenes.push(() => {
      const r = band.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const base = dir > 0 ? 0 : -bandTrack.scrollWidth * 0.35;
      bandTrack.style.setProperty('--x', `${(base + dir * (r.top - innerHeight) * 0.45).toFixed(1)}px`);
    });
  });

  // Guitar photos drift at different speeds
  $$('[data-speed]').forEach(el => {
    const speed = Number(el.dataset.speed) || 0;
    scenes.push(() => {
      if (matchMedia('(max-width: 760px)').matches) { el.style.setProperty('--sy', '0px'); return; }
      const r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > innerHeight + 200) return;
      const offset = r.top + r.height / 2 - innerHeight / 2;
      el.style.setProperty('--sy', `${(offset * speed).toFixed(1)}px`);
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
