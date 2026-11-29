// ============================================================
//  Famille Mangold - itinéraire du voyage (voyage.html)
//  The page is in French (for the French family); comments stay in English.
//
//  EVERYTHING YOU EDIT LIVES IN THE "STOPS" LIST BELOW:
//    photos   - { src: 'images/xyz.jpg', label: '...' }   (no src = grey placeholder)
//    where    - "Où est-ce ?" block: { map: { q, z }, aerial: { src, caption, credit }, note }
//    video    - a YouTube link or video id                ('' = placeholder)
//    hotels   - the Booking.com listings to vote on:
//               { id, name, area, img, price, rating, url, note }
//               (once filled, the hotel vote replaces any poll marked untilHotels)
//    booking  - { label, url, note }
//    instagram / links - the "pour se faire une idée" bullet points
//    polls    - type 'one' (pick one) or 'many' (pick all you like)
//
//  Votes are saved in this browser only (localStorage) for now.
//  When the page goes live they move to a small Netlify function
//  so everybody sees the same result - see VOTE_API below.
// ============================================================

const VOTERS = ['Yannick', 'Sarah', 'Lea Marie', 'Mikel', 'Papa', 'Mamo'];
const VOTE_API = null; // later: '/api/family-votes'

const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const insta = tag => 'https://www.instagram.com/explore/tags/' + tag + '/';
const hotels = (place, from, to) =>
  'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(place) + '&checkin=' + from + '&checkout=' + to;
const bk = slug => 'https://www.booking.com/hotel/mx/' + slug + '.html?checkin=2027-04-05&checkout=2027-04-08&group_adults=6&group_children=2';

const STOPS = [
  {
    id: 'caribe',
    color: 'sage',
    from: 5, to: 8,
    dates: 'Lundi 5 avril - jeudi 8 avril',
    nights: '3 nuits',
    label: 'Étape 01 · Côte caraïbe',
    title: 'Riviera Maya',
    icon: 'palm',
    text: "On atterrit à Cancún et on commence en douceur : plage, jungle et ruines mayas. Deux journées complètes pour les excursions : mardi 6 avril et mercredi 7 avril.",
    photos: [
      { src: 'images/cancun-chichen.jpg', label: 'Chichén Itzá' },
      { label: 'Plage' },
      { label: 'Cénote' },
      { label: 'Xcaret' },
    ],
    where: {
      map: { q: 'Playa del Carmen, Quintana Roo, Mexico', z: 9 },
      aerial: { src: 'images/playa-aerial-1.jpg', caption: 'Playa del Carmen vue du ciel', credit: 'Photo : dronepicr, CC BY 2.0' },
      note: "Playa del Carmen est à environ 50 min au sud de l'aéroport de Cancún, Puerto Morelos à mi-chemin, à environ 20 min.",
    },
    video: '',
    hotelDates: 'Lundi 5 avril - jeudi 8 avril · 3 nuits',
    hotelNote: 'Prix relevés sur Booking.com le 29 novembre pour 6 adultes et 2 enfants, taxes comprises. Ils peuvent changer.',
    // From the Booking.com wishlist. Photos: save one per hotel as images/hotels/<id>.jpg
    // (Booking.com does not allow linking its photos directly).
    hotels: [
      { id: 'acanto', name: 'Acanto Hotel Playa del Carmen', area: 'Centro, Playa del Carmen', rating: '8,4', price: '1 360 € pour nous tous, 3 nuits', note: 'À 0,5 km du centre · annulation gratuite',
        img: 'images/hotels/acanto.jpg', url: bk('acanto-boutique') },
      { id: 'caribe-maya', name: 'Hotel Riviera Caribe Maya', area: 'Centro, Playa del Carmen', rating: '8,5', price: '659 € pour nous tous, 3 nuits', note: 'À 0,9 km du centre',
        img: 'images/hotels/caribe-maya.jpg', url: bk('riviera-caribe-maya') },
      { id: 'lafitte', name: 'Petit Lafitte Beach Front Hotel & Bungalows', area: 'Playa del Carmen', rating: '8,6', price: '1 871 € pour nous tous, 3 nuits', note: 'Sur la plage · à 6,1 km du centre',
        img: 'images/hotels/lafitte.jpg', url: bk('petit-lafitte') },
      { id: 'amar', name: 'Hotel Amar Inn', area: 'Puerto Morelos', rating: '8,8', price: '1 726 € pour nous tous, 3 nuits', note: 'À 0,8 km du centre · annulation gratuite',
        img: 'images/hotels/amar.jpg', url: bk('amar-inn') },
      { id: 'del-sol', name: 'Hotel Riviera Del Sol', area: 'Centro, Playa del Carmen', rating: '8,4', price: '1 092 € pour nous tous, 3 nuits', note: '',
        img: 'images/hotels/del-sol.jpg', url: bk('riviera-del-sol') },
      { id: 'eurostars', name: 'Eurostars Hacienda Vista Real', area: 'Playacar, Playa del Carmen', rating: '8,7', price: '1 425 € pour nous tous, 3 nuits', note: '',
        img: 'images/hotels/eurostars.jpg', url: bk('eurostarshaciendavistareal') },
    ],
    booking: {
      label: 'Voir tous les hôtels',
      url: hotels('Playa del Carmen', '2027-04-05', '2027-04-08'),
      note: "Le lien de réservation définitif viendra ici après le vote.",
    },
    instagram: [
      { label: '#playadelcarmen', url: insta('playadelcarmen') },
      { label: '#puertomorelos', url: insta('puertomorelos') },
      { label: '#xcaret', url: insta('xcaret') },
    ],
    links: [
      { label: 'Chichén Itzá sur la carte', url: maps('Chichén Itzá') },
      { label: 'Ruta de los Cenotes, Puerto Morelos', url: maps('Ruta de los Cenotes Puerto Morelos') },
      { label: 'Parc Xcaret', url: 'https://www.xcaret.com/fr/' },
    ],
    polls: [
      {
        id: 'caribe-base', type: 'one', untilHotels: true,
        q: 'Où loge-t-on ?',
        options: [
          { id: 'playa', label: 'Playa del Carmen', meta: "Ville animée, beach clubs, Xcaret à côté · environ 50 min de l'aéroport" },
          { id: 'morelos', label: 'Puerto Morelos', meta: "Village de pêcheurs tranquille, snorkeling sur le récif · environ 20 min de l'aéroport" },
        ],
      },
      {
        id: 'caribe-todo', type: 'many',
        q: 'Que fait-on ?',
        hint: 'Deux journées complètes : cochez tout ce qui vous tente.',
        options: [
          { id: 'chichen', label: 'Chichén Itzá', meta: 'La grande pyramide maya · journée entière' },
          { id: 'cenotes', label: 'Cénotes', meta: 'Baignade dans les puits naturels de la jungle · demi-journée' },
          { id: 'xcaret', label: 'Xcaret', meta: 'Parc aquatique et nature en bord de mer · journée entière' },
        ],
      },
    ],
  },
  {
    id: 'boda',
    color: 'rosa',
    from: 8, to: 11,
    dates: 'Jeudi 8 avril - dimanche 11 avril',
    nights: '3 nuits',
    label: 'Étape 02 · Lac de Chapala',
    title: 'Le mariage',
    icon: 'rings',
    text: "Vol du soir de Cancún à Guadalajara, puis direction la Quinta San Carlos, au bord du lac. Soirée d'accueil le vendredi 9 avril, le grand jour le samedi 10 avril.",
    photos: [
      { src: 'images/venue-1.jpg', label: 'Quinta San Carlos' },
      { src: 'images/venue-2.jpg', label: 'Quinta San Carlos' },
      { src: 'images/venue-3.jpg', label: 'Quinta San Carlos' },
      { src: 'images/venue-4.jpg', label: 'Quinta San Carlos' },
    ],
    where: {
      map: { q: 'Quinta San Carlos, San Pedro Tesistán, Jalisco, Mexico', z: 12 },
      note: "Quinta San Carlos, San Pedro Tesistán, Jocotepec : sur la rive du lac de Chapala, à environ 1 h de l'aéroport de Guadalajara.",
    },
    video: '',
    booking: {
      label: "Chambres à l'hôtel du mariage",
      url: '',
      note: "On réserve les chambres directement avec l'hôtel du mariage, le lien suivra.",
    },
    instagram: [
      { label: '#lagodechapala', url: insta('lagodechapala') },
      { label: '#ajijic', url: insta('ajijic') },
    ],
    links: [
      { label: "L'hôtel : Quinta San Carlos sur Google Maps", url: 'https://maps.app.goo.gl/8WsZzF38iSG434b2A' },
      { label: "L'hôtel : photos et avis (Expedia)", url: 'https://www.expedia.com/San-Pedro-Tesistan-Hotels-Quinta-San-Carlos.h8195435.Hotel-Information' },
      { label: 'Le lieu sur notre site', url: 'index.html#venue' },
      { label: 'Ajijic, à 25 min', url: maps('Ajijic Jalisco') },
    ],
    polls: [],
  },
  {
    id: 'gdl',
    color: 'wood',
    from: 11, to: 15,
    dates: 'Dimanche 11 avril - jeudi 15 avril',
    nights: '4 nuits',
    label: 'Étape 03 · Jalisco',
    title: 'Guadalajara & Tequila',
    icon: 'agave',
    text: "La ville de Monse : mariachis, marchés et très bonne cuisine. Une journée est réservée au village de Tequila et à ses champs d'agave bleu, à environ une heure.",
    photos: [
      { src: 'images/hero-guadalajara.jpg', label: 'Guadalajara' },
      { src: 'images/tlaquepaque.jpg', label: 'Tlaquepaque' },
      { src: 'images/centro-historico.jpg', label: 'Centro Histórico' },
      { label: 'Tequila' },
    ],
    video: '',
    booking: {
      label: 'Voir les hôtels',
      url: hotels('Guadalajara', '2027-04-11', '2027-04-15'),
      note: "Le lien de réservation définitif viendra ici après le vote.",
    },
    instagram: [
      { label: '#guadalajara', url: insta('guadalajara') },
      { label: '#tequilajalisco', url: insta('tequilajalisco') },
      { label: '#tlaquepaque', url: insta('tlaquepaque') },
    ],
    links: [
      { label: 'Le village de Tequila sur la carte', url: maps('Tequila Jalisco') },
      { label: 'Colonia Americana', url: maps('Colonia Americana Guadalajara') },
      { label: 'Nos conseils pour Guadalajara', url: 'recomendaciones.html#sec-gdl' },
    ],
    polls: [
      {
        id: 'gdl-hotel', type: 'one',
        q: "Choisir l'hôtel",
        hint: "Pour l'instant des quartiers, les hôtels suivront.",
        options: [
          { id: 'americana', label: 'Colonia Americana', meta: 'Cafés, bars et avenues bordées d\'arbres' },
          { id: 'centro', label: 'Centro Histórico', meta: 'Cathédrale, places et vieille ville au pied de l\'hôtel' },
          { id: 'tlaquepaque', label: 'Tlaquepaque', meta: 'Quartier des artisans, calme et coloré' },
        ],
      },
      {
        id: 'gdl-tequila', type: 'one',
        q: 'Quel jour pour Tequila ?',
        options: [
          { id: 'mon', label: 'Lundi 12 avril', meta: 'Juste après le week-end du mariage' },
          { id: 'tue', label: 'Mardi 13 avril', meta: "Un jour de repos d'abord" },
        ],
      },
      {
        id: 'gdl-todo', type: 'many',
        q: 'Et quoi d\'autre ?',
        hint: 'Cochez tout ce qui vous tente.',
        options: [
          { id: 'tlaq', label: 'Tlaquepaque', meta: 'Céramique, verre soufflé et musique sur la place' },
          { id: 'murals', label: "Centre & fresques d'Orozco", meta: "La cathédrale et l'Hospicio Cabañas" },
          { id: 'lucha', label: 'Lucha libre', meta: "Soirée de catch masqué à l'Arena Coliseo" },
        ],
      },
    ],
  },
  {
    id: 'vuelta',
    color: 'soft',
    from: 15, to: 21,
    dates: 'Jeudi 15 avril - mercredi 21 avril',
    nights: '6 nuits',
    label: 'Étape 04 · Quintana Roo',
    title: 'Retour aux Caraïbes',
    icon: 'sun',
    text: "Vol retour vers Cancún et une dernière semaine au bord de la mer, avant de rentrer le mercredi 21 avril. Encore ouvert : toutes les idées sont les bienvenues.",
    photos: [{ label: 'Tulum' }, { label: 'Mérida' }, { label: 'Isla Mujeres' }, { label: 'Plage' }],
    video: '',
    booking: { label: 'Lien de réservation', url: '', note: 'À planifier.' },
    instagram: [
      { label: '#tulum', url: insta('tulum') },
      { label: '#islamujeres', url: insta('islamujeres') },
    ],
    links: [
      { label: 'Les ruines de Tulum sur la carte', url: maps('Tulum ruins') },
      { label: 'Mérida sur la carte', url: maps('Mérida Yucatán') },
    ],
    polls: [
      {
        id: 'vuelta-todo', type: 'many',
        q: 'Que met-on au programme ?',
        hint: 'Cochez tout ce qui vous tente.',
        options: [
          { id: 'tulum', label: 'Tulum', meta: "Des ruines au-dessus d'une plage turquoise" },
          { id: 'merida', label: 'Mérida', meta: 'Ville coloniale, le cœur du Yucatán' },
          { id: 'isla', label: 'Isla Mujeres', meta: 'Petite île, en ferry depuis Cancún' },
        ],
      },
    ],
  },
];

// A stop with hotels gets a "Select hotel" vote, shown as listing cards
STOPS.forEach(s => {
  if (!s.hotels || !s.hotels.length) return;
  s.polls = s.polls.filter(p => !p.untilHotels);
  s.hotelPoll = { id: s.id + '-hotel', type: 'one', cards: true, q: "Choisir l'hôtel", options: s.hotels.map(h => Object.assign({ label: h.name }, h)) };
});
const allPolls = () => STOPS.flatMap(s => (s.hotelPoll ? [s.hotelPoll] : []).concat(s.polls));

// ---------- small helpers ----------
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pad2 = n => String(n).padStart(2, '0');
const initials = name => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
const youtubeId = v => {
  if (!v) return '';
  const m = String(v).match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/);
  return m ? m[1] : (/^[\w-]{11}$/.test(v) ? v : '');
};

const ICONS = {
  palm: '<path d="M16 29V14"/><path d="M16 14C13 9 8 8 4 10"/><path d="M16 14C19 9 24 8 28 10"/><path d="M16 14C12 12 8 14 6 18"/><path d="M16 14C20 12 24 14 26 18"/><path d="M16 14C16 9 15 6 13 4"/>',
  rings: '<circle cx="12" cy="18" r="7"/><circle cx="20" cy="18" r="7"/><path d="M14 6l2-3 2 3-2 2z"/>',
  agave: '<path d="M16 28V8"/><path d="M16 28C12 22 9 16 8 10"/><path d="M16 28C20 22 23 16 24 10"/><path d="M16 28C10 25 6 21 3 16"/><path d="M16 28C22 25 26 21 29 16"/><path d="M9 28h14"/>',
  sun: '<circle cx="16" cy="16" r="6"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/>',
};
const icon = name => '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';

// ---------- vote storage ----------
// Shape: { pollId: { voterName: [optionId, ...] } }
const STORE_KEY = 'mangold_votes_v1';
const VOTER_KEY = 'mangold_voter';
let votes = {};
try { votes = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { votes = {}; }
let voter = localStorage.getItem(VOTER_KEY);
if (!VOTERS.includes(voter)) voter = null;

function saveVotes() {
  localStorage.setItem(STORE_KEY, JSON.stringify(votes));
  if (VOTE_API) {
    fetch(VOTE_API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(votes) }).catch(() => {});
  }
}
const findPoll = id => allPolls().find(p => p.id === id);
const votersFor = (pollId, optId) => VOTERS.filter(v => ((votes[pollId] || {})[v] || []).includes(optId));

function castVote(pollId, optId) {
  if (!voter) { nudgeVoter(); return; }
  const poll = findPoll(pollId);
  const mine = ((votes[pollId] = votes[pollId] || {})[voter] || []).slice();
  const had = mine.includes(optId);
  let next;
  if (poll.type === 'one') next = had ? [] : [optId];
  else next = had ? mine.filter(o => o !== optId) : mine.concat(optId);
  votes[pollId][voter] = next;
  saveVotes();
  renderPoll(pollId);
}

// ---------- rendering ----------
function pollInner(poll) {
  const counts = poll.options.map(o => votersFor(poll.id, o.id).length);
  const top = Math.max(...counts);
  const voted = VOTERS.filter(v => ((votes[poll.id] || {})[v] || []).length).length;
  const rows = poll.options.map((o, i) => {
    const who = votersFor(poll.id, o.id);
    const mine = voter && who.includes(voter);
    const lead = top > 0 && counts[i] === top;
    return '<button type="button" class="fam-opt' + (mine ? ' is-mine' : '') + (lead ? ' is-lead' : '') + '" data-poll="' + poll.id + '" data-opt="' + o.id + '" aria-pressed="' + (mine ? 'true' : 'false') + '">' +
      '<span class="fam-opt__bar" style="width:' + (counts[i] / VOTERS.length * 100) + '%"></span>' +
      '<span class="fam-opt__check" aria-hidden="true"></span>' +
      '<span class="fam-opt__text"><span class="fam-opt__label">' + esc(o.label) + '</span><span class="fam-opt__meta">' + esc(o.meta || '') + '</span></span>' +
      '<span class="fam-opt__who">' + who.map(v => '<span class="fam-dot" title="' + esc(v) + '">' + esc(initials(v)) + '</span>').join('') + '</span>' +
      '<span class="fam-opt__count">' + counts[i] + '</span>' +
      '</button>';
  }).join('');
  return '<div class="fam-poll__head"><h4>' + esc(poll.q) + '</h4><span class="fam-poll__kind">' + (poll.type === 'one' ? 'Un seul choix' : 'Plusieurs choix') + '</span></div>' +
    (poll.hint ? '<p class="fam-poll__hint">' + esc(poll.hint) + '</p>' : '') +
    '<div class="fam-poll__opts">' + rows + '</div>' +
    '<p class="fam-poll__foot">' + voted + ' sur ' + VOTERS.length + ' ont voté</p>';
}
// Hotel listings: one card per hotel, each with its own vote button
function hotelCards(poll) {
  const counts = poll.options.map(o => votersFor(poll.id, o.id).length);
  const top = Math.max(...counts);
  return poll.options.map((h, i) => {
    const who = votersFor(poll.id, h.id);
    const mine = voter && who.includes(voter);
    const lead = top > 0 && counts[i] === top;
    const img = h.img
      ? '<div class="fam-hotel__img"><img src="' + esc(h.img) + '" alt="' + esc(h.name) + '" loading="lazy" onerror="this.parentNode.classList.add(\'ph\');this.parentNode.dataset.label=\'Photo à venir\';this.remove()" /></div>'
      : '<div class="fam-hotel__img ph" data-label="Photo"></div>';
    return '<article class="fam-hotel' + (mine ? ' is-mine' : '') + (lead ? ' is-lead' : '') + '">' + img +
      '<div class="fam-hotel__body">' +
        '<p class="fam-mini">' + esc(h.area || '') + (h.rating ? ' · ' + esc(h.rating) + ' / 10' : '') + '</p>' +
        '<h4>' + esc(h.name) + '</h4>' +
        (h.price ? '<p class="fam-hotel__price">' + esc(h.price) + '</p>' : '') +
        (h.note ? '<p class="fam-hotel__note">' + esc(h.note) + '</p>' : '') +
        (h.url ? '<a class="fam-hotel__link" href="' + esc(h.url) + '" target="_blank" rel="noopener">Voir sur Booking.com →</a>' : '') +
      '</div>' +
      '<div class="fam-hotel__vote">' +
        '<button type="button" class="fam-hotel__btn" data-poll="' + poll.id + '" data-opt="' + esc(h.id) + '" aria-pressed="' + (mine ? 'true' : 'false') + '">' + (mine ? 'Mon vote ✓' : 'Voter') + '</button>' +
        '<span class="fam-opt__who">' + who.map(v => '<span class="fam-dot" title="' + esc(v) + '">' + esc(initials(v)) + '</span>').join('') + '</span>' +
        '<span class="fam-opt__count">' + counts[i] + '</span>' +
      '</div>' +
    '</article>';
  }).join('');
}
function hotelSection(s) {
  if (!s.hotels) return '';
  const head = '<div class="fam-hotels__head"><h3 class="fam-h3">Choisir l\'hôtel</h3><p class="fam-stop__dates">' + esc(s.hotelDates || s.dates) + '</p></div>';
  if (!s.hotelPoll) {
    const slot = '<article class="fam-hotel fam-hotel--empty"><div class="fam-hotel__img ph" data-label="Photo"></div><div class="fam-hotel__body"><p class="fam-mini">Booking.com</p><h4>Hôtel à ajouter</h4><p class="fam-hotel__note">Nom, prix pour les 3 nuits et lien.</p></div><div class="fam-hotel__vote"><span class="fam-hotel__btn is-off">Voter</span></div></article>';
    return '<section class="fam-hotels">' + head + '<div class="fam-hotels__grid">' + slot + slot + slot + '</div></section>';
  }
  return '<section class="fam-hotels">' + head + '<div class="fam-hotels__grid" data-poll-box="' + s.hotelPoll.id + '">' + hotelCards(s.hotelPoll) + '</div>' +
    (s.hotelNote ? '<p class="fam-book__note">' + esc(s.hotelNote) + '</p>' : '') + '</section>';
}

function renderPoll(id) {
  const el = document.querySelector('[data-poll-box="' + id + '"]');
  const poll = findPoll(id);
  if (el) el.innerHTML = poll.cards ? hotelCards(poll) : pollInner(poll);
}

function stopHtml(s, i) {
  const photos = s.photos.map((p, n) => {
    const cls = 'fam-photo fam-photo--' + (n + 1);
    return p.src
      ? '<figure class="' + cls + '"><img src="' + esc(p.src) + '" alt="' + esc(p.label || '') + '" loading="lazy" /></figure>'
      : '<figure class="' + cls + ' ph" data-label="Photo · ' + esc(p.label || 'à venir') + '"></figure>';
  }).join('');

  const vid = youtubeId(s.video);
  const video = vid
    ? '<div class="fam-video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '" title="' + esc(s.title) + ' vidéo" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>'
    : '<div class="fam-video fam-video--empty"><span class="fam-video__play" aria-hidden="true"></span><span>Vidéo YouTube · à venir</span></div>';

  const li = l => '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a></li>';
  const booking = s.booking.url
    ? '<a class="fam-book" href="' + esc(s.booking.url) + '" target="_blank" rel="noopener">' + esc(s.booking.label) + ' <span aria-hidden="true">→</span></a>'
    : '<span class="fam-book fam-book--off">' + esc(s.booking.label) + ' · bientôt</span>';

  const polls = s.polls.length
    ? s.polls.map(p => '<div class="fam-poll" data-poll-box="' + p.id + '">' + pollInner(p) + '</div>').join('')
    : '<div class="fam-poll fam-poll--none"><h4>Rien à voter ici</h4><p class="fam-poll__hint">Ici, tout est décidé. Il ne reste plus qu\'à danser.</p></div>';

  return '<article class="fam-stop fam-stop--' + s.color + '" id="stop-' + s.id + '">' +
    '<aside class="fam-date">' +
      '<span class="fam-date__icon">' + icon(s.icon) + '</span>' +
      '<span class="fam-date__nums">' + pad2(s.from) + '<i>-</i>' + pad2(s.to) + '</span>' +
      '<span class="fam-date__month">Avril 2027</span>' +
      '<span class="fam-date__nights">' + esc(s.nights) + '</span>' +
    '</aside>' +
    '<div class="fam-stop__body">' +
      '<p class="page__label">' + esc(s.label) + '</p>' +
      '<h2 class="fam-stop__title">' + esc(s.title) + '</h2>' +
      '<p class="fam-stop__dates">' + esc(s.dates) + '</p>' +
      '<p class="fam-stop__text">' + esc(s.text) + '</p>' +
      '<div class="fam-photos">' + photos + '</div>' +
      whereSection(s) +
      hotelSection(s) +
      '<div class="fam-cols">' +
        '<div class="fam-feel">' +
          '<h3 class="fam-h3">Pour se faire une idée</h3>' + video +
          '<div class="fam-linkcols">' +
            '<div><p class="fam-mini">Instagram</p><ul class="fam-links">' + s.instagram.map(li).join('') + '</ul></div>' +
            '<div><p class="fam-mini">Liens</p><ul class="fam-links">' + s.links.map(li).join('') + '</ul></div>' +
          '</div>' +
          '<div class="fam-bookrow">' + booking + '<p class="fam-book__note">' + esc(s.booking.note || '') + '</p></div>' +
        '</div>' +
        '<div class="fam-votes"><h3 class="fam-h3">À vous de voter</h3>' + polls + '</div>' +
      '</div>' +
    '</div>' +
  '</article>';
}

// "Où est-ce ?" - Google map of the area, plus an aerial photo when there is one
function whereSection(s) {
  const w = s.where;
  if (!w) return '';
  const map = '<div class="fam-where__map"><iframe src="https://maps.google.com/maps?q=' + encodeURIComponent(w.map.q) + '&z=' + (w.map.z || 10) + '&hl=fr&ie=UTF8&output=embed" title="Carte : ' + esc(s.title) + '" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>';
  const aerial = w.aerial
    ? '<figure class="fam-where__aerial"><img src="' + esc(w.aerial.src) + '" alt="' + esc(w.aerial.caption) + '" loading="lazy" /><figcaption>' + esc(w.aerial.caption) + ' <span>' + esc(w.aerial.credit || '') + '</span></figcaption></figure>'
    : '';
  return '<section class="fam-where' + (w.aerial ? '' : ' fam-where--solo') + '"><h3 class="fam-h3">Où est-ce ?</h3>' +
    (w.note ? '<p class="fam-where__note">' + esc(w.note) + '</p>' : '') +
    '<div class="fam-where__grid">' + aerial + map + '</div></section>';
}

function renderRibbon() {
  const wd = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche']; // April 5, 2027 is a Monday
  let html = '';
  for (let d = 5; d <= 21; d++) {
    // A travel day belongs to the stop we arrive at
    const s = STOPS.find(x => d >= x.from && d < x.to) || STOPS[STOPS.length - 1];
    const cls = ['fam-day', 'fam-day--' + s.color];
    if (d === 10) cls.push('is-wedding');
    if (STOPS.some(x => x.from === d) || d === 21) cls.push('is-travel');
    html += '<a class="' + cls.join(' ') + '" href="#stop-' + s.id + '" title="' + wd[(d - 5) % 7] + ' ' + d + ' avril - ' + esc(s.title) + '">' +
      '<span class="fam-day__wd">' + wd[(d - 5) % 7][0] + '</span><span class="fam-day__n">' + d + '</span></a>';
  }
  document.getElementById('famRibbon').innerHTML = html;
  document.getElementById('famLegend').innerHTML = STOPS.map(s =>
    '<a href="#stop-' + s.id + '" class="fam-leg fam-leg--' + s.color + '"><i></i>' + esc(s.title) + ' <span>' + s.from + '-' + s.to + '</span></a>').join('');
}

function renderVoter() {
  document.getElementById('famVoterChips').innerHTML = VOTERS.map(v =>
    '<button type="button" class="fam-chip' + (v === voter ? ' is-on' : '') + '" data-voter="' + esc(v) + '" aria-pressed="' + (v === voter) + '">' + esc(v) + '</button>').join('');
}
function nudgeVoter() {
  const bar = document.getElementById('famVoter');
  bar.classList.remove('is-nudge');
  void bar.offsetWidth; // restart the animation
  bar.classList.add('is-nudge');
}

renderRibbon();
document.getElementById('famTimeline').innerHTML = STOPS.map(stopHtml).join('');
renderVoter();

document.addEventListener('click', e => {
  const chip = e.target.closest('[data-voter]');
  if (chip) {
    voter = chip.dataset.voter === voter ? null : chip.dataset.voter;
    if (voter) localStorage.setItem(VOTER_KEY, voter); else localStorage.removeItem(VOTER_KEY);
    renderVoter();
    allPolls().forEach(p => renderPoll(p.id));
    return;
  }
  const opt = e.target.closest('[data-opt]');
  if (opt) castVote(opt.dataset.poll, opt.dataset.opt);
});
