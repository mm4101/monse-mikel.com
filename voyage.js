// ============================================================
//  Famille Mangold - itinéraire du voyage (voyage.html)
//  The page is in French (for the French family); comments stay in English.
//
//  EVERYTHING YOU EDIT LIVES IN THE "STOPS" LIST BELOW:
//    photos   - { src: 'images/xyz.jpg', label: '...' }   (no src = grey placeholder)
//    where    - "Où est-ce ?" block: { map: { q, z }, aerial: { src, caption, credit }, note }
//    dayTrip  - true = one-day excursion inside another stop (own day in the calendar)
//    video    - a YouTube link or video id                ('' = placeholder, null = nothing)
//    clip     - our own video file: { src, poster, label }, shown under the YouTube video
//    flight   - the flight to get there (booked: true = "Vol réservé", else "Vol proposé"): { from, fromCode, dep, to, toCode, arr, date, airline, number, duration, fromPlace, fromMap, toPlace, toMap, note }
//               (price, priceFor and url still work, but we keep prices off the page)
//    routeMap - a map picture under the photos: { src, label }
//    hotels   - the Booking.com listings to vote on:
//               { id, name, area, img, address, mapUrl, rating, url, note }
//               (once filled, the hotel vote replaces any poll marked untilHotels)
//    hotelMode - 'pm' (plus/minus, default), 'pick' (choose one), 'yesno' (one proposal), 'booked' (decided, no vote)
//    booking  - { label, url, note }   (bookingOnTop: true = shown above the hotel cards)
//    roomsPage - { label, url }  second button next to the booking one
//    blogs    - { label, url }  French travel blogs, listed under the links
//    instagram / links - the "pour se faire une idée" bullet points
//               Each person gives a plus or a minus per place; a live graph
//               shows the pluses, the minuses and the total score.
//    polls    - type 'one' (pick one) or 'many' (pick all you like)
//
//  Votes are shared: they are stored by the Netlify function
//  netlify/functions/family-votes.mjs, so everybody sees the same result.
//  If that is unreachable (local preview), votes stay in this browser.
// ============================================================

const VOTERS = ['Yannick', 'Sarah', 'Lea Marie', 'Mikel', 'Papa', 'Mamo', 'Simon', 'Catherine', 'Emmanuel'];
const VOTE_API = '/api/family-votes'; // shared votes (Netlify function); falls back to this browser only

const maps = q => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
const insta = tag => 'https://www.instagram.com/explore/tags/' + tag + '/';
const hotels = (place, from, to) =>
  'https://www.booking.com/searchresults.html?ss=' + encodeURIComponent(place) + '&checkin=' + from + '&checkout=' + to;

const pics = (id, n = 6) => Array.from({ length: n }, (_, i) => 'images/hotels/' + id + '-' + (i + 1) + '.jpg');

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
      // No pictures for now, so no gallery is shown. Add a src and uncomment:
      // { label: 'Plage' },
      // { label: 'Cénote' },
      // { label: 'Xcaret' },
    ],
    where: {
      map: { q: '20.61618,-87.08568', z: 13 },
      aerial: { src: 'images/playa-aerial-1.jpg', caption: 'Playa del Carmen vue du ciel', credit: 'Photo : dronepicr, CC BY 2.0' },
      note: "Notre hôtel est à Playacar, au sud de Playa del Carmen, à environ 50 min de l'aéroport de Cancún.",
    },
    video: 'https://www.youtube.com/watch?v=xTj1kJgYuHU', // official Xcaret channel
    videoLabel: 'Xcaret, le parc en vidéo',
    // Booked on Booking.com (Dec 27, 2026). Keep booking numbers and names off this page.
    // Six photos: images/hotels/eurostars-1.jpg ... eurostars-6.jpg
    hotelTitle: 'Notre hôtel à Playa del Carmen',
    hotelMode: 'booked',
    hotelIntro: "C'est réservé : nous logeons à Playacar, un quartier calme de Playa del Carmen.",
    hotelDates: 'Lundi 5 avril - jeudi 8 avril · 3 nuits',
    hotels: [
      { id: 'eurostars', name: 'Eurostars Hacienda Vista Real', area: 'Hôtel · Playacar, Playa del Carmen', rating: '8,7',
        address: 'Paseo Chichen Itzá, Ret. 3, Lotes 12 y 13, Villas Pakal, Playacar, 77710 Playa del Carmen', mapUrl: maps('Eurostars Hacienda Vista Real, Playacar, 77710 Playa del Carmen'),
        note: "6 adultes et 2 enfants, petit-déjeuner compris. 4 chambres : 3 doubles Deluxe et 1 familiale. Arrivée le lundi à partir de 15 h, départ le jeudi avant midi. Prévoir une pièce d'identité. Le sauna et le jacuzzi du spa sont temporairement fermés pour travaux.",
        imgs: pics('eurostars'), url: 'https://www.booking.com/hotel/mx/eurostarshaciendavistareal.fr.html' },
    ],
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
    polls: [],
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
    text: "Vol de Cancún à Guadalajara dans l'après-midi, puis direction la Quinta San Carlos, au bord du lac. Soirée d'accueil le vendredi 9 avril, le grand jour le samedi 10 avril.",
    // Booked with Viva on Dec 27, 2026. Keep the booking code and passenger names off this page.
    flight: {
      booked: true,
      from: 'Cancún', fromCode: 'CUN', dep: '15:40', to: 'Guadalajara', toCode: 'GDL', arr: '17:40',
      date: 'Jeudi 8 avril', airline: 'Viva', number: 'VB4888', duration: '3 h',
      fromPlace: 'Aéroport de Cancún, terminal 2', fromMap: maps('Cancún International Airport Terminal 2'),
      toPlace: 'Aéroport de Guadalajara, terminal 1', toMap: maps('Guadalajara International Airport, Carretera Guadalajara-Chapala km 17.5'),
      note: "Heures locales : à Guadalajara, il est une heure de moins qu'à Cancún. 6 adultes et 2 enfants. Compris pour chacun, sauf le bébé : un petit sac, un bagage cabine de 15 kg et une valise de 25 kg.",
    },
    photos: [], // hotel and room pictures are on the home and Accommodation pages
    where: {
      map: { q: 'Quinta San Carlos, San Pedro Tesistán, Jalisco, Mexico', z: 12 },
      note: "Quinta San Carlos, San Pedro Tesistán, Jocotepec : sur la rive du lac de Chapala, à environ 1 h de l'aéroport de Guadalajara.",
    },
    video: '',
    // Rooms, prices and photos are on the Accommodation page (habitaciones.html): only the buttons here
    hotelTitle: 'Choisir sa chambre',
    hotelIntro: "L'hôtel est choisi : c'est la Quinta San Carlos. Regardez les chambres et les prix sur notre page, puis indiquez votre choix dans le formulaire.",
    hotelDates: 'Jeudi 8 avril - dimanche 11 avril · 3 nuits',
    hotelAddress: { address: 'Quinta San Carlos, Pino Suárez 1A, 45833 San Pedro Tesistán, Jalisco', mapUrl: 'https://maps.app.goo.gl/8WsZzF38iSG434b2A' },
    hotels: [],
    hideIdeas: true, // hides the "Pour se faire une idée" / "À vous de voter" block (video, links, polls)
    bookingOnTop: true, // buttons sit under the hotel title instead of at the bottom of the stop
    roomsPage: { label: 'Voir les chambres en détail', url: 'habitaciones.html?lang=fr' },
    booking: {
      label: "Réserver avec notre formulaire",
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSdTiIxOzWf0z29W_72ICVVkPD7J_5gQJ43VbzkDw36xYcMsDA/viewform',
      note: "Merci de ne pas contacter l'hôtel directement : remplissez le formulaire et nous réservons pour vous.",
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
    title: 'Guadalajara',
    icon: 'city',
    text: "La ville de Monse : mariachis, marchés et très bonne cuisine. Le mardi 13 et le mercredi 14 avril, nous visitons Guadalajara avec la famille de Monse.",
    photos: [
      { src: 'images/guadalajara/restaurant-tlaquepaque.jpg', label: 'Repas dans un restaurant de Tlaquepaque' },
      { src: 'images/hero-guadalajara.jpg', label: 'Guadalajara' },
      { src: 'images/tlaquepaque.jpg', label: 'Tlaquepaque' },
      { src: 'images/centro-historico.jpg', label: 'Centro Histórico' },
      { src: 'images/guadalajara/rue-jacarandas.jpg', label: 'Une rue bordée de jacarandas' }, // small file (329 px): replace with the original
    ],
    video: null, // null = no video box at all ('' = "à venir" placeholder)
    // Booked on Booking.com (Dec 27, 2026). Keep booking numbers and names off this page.
    hotelTitle: 'Notre hôtel à Guadalajara',
    hotelMode: 'booked',
    hotelIntro: "C'est réservé : nous logeons sur l'avenida Vallarta, à Guadalajara.",
    hotelDates: 'Dimanche 11 avril - jeudi 15 avril · 4 nuits',
    hotels: [
      { id: 'antre', name: 'Hotel Antré Chapultepec', area: 'Hôtel · Avenida Vallarta, Guadalajara', rating: '9,3',
        address: 'Avenida Ignacio L. Vallarta 1390, 44160 Guadalajara', mapUrl: maps('Hotel Antré Chapultepec, Avenida Ignacio L Vallarta 1390, 44160 Guadalajara'),
        note: '9 adultes et 2 enfants. 5 chambres : 4 avec un lit King-Size, petit-déjeuner compris, et 1 avec 2 lits doubles pour la famille avec enfants, sans petit-déjeuner. Arrivée le dimanche entre 15 h et 23 h 30, départ le jeudi avant midi.',
        imgs: pics('antre'), url: 'https://www.booking.com/hotel/mx/antre-guadalajara.fr.html' },
    ],
    instagram: [
      { label: '#guadalajara', url: insta('guadalajara') },
      { label: '#tlaquepaque', url: insta('tlaquepaque') },
    ],
    links: [
      { label: 'Tlaquepaque : céramique, verre soufflé et musique', url: maps('Tlaquepaque Centro') },
      { label: "Hospicio Cabañas et les fresques d'Orozco", url: maps('Hospicio Cabañas Guadalajara') },
      { label: "Lucha libre à l'Arena Coliseo", url: maps('Arena Coliseo Guadalajara') },
      { label: 'Colonia Americana', url: maps('Colonia Americana Guadalajara') },
      { label: 'Nos conseils pour Guadalajara', url: 'recomendaciones.html#sec-gdl' },
    ],
    polls: [],
  },
  {
    // Day trip during the Guadalajara stay: gets its own day in the calendar, no vote
    id: 'tequila',
    dayTrip: true,
    color: 'agave',
    from: 12, to: 13,
    dates: 'Lundi 12 avril',
    nights: '1 journée',
    label: 'Excursion · Depuis Guadalajara',
    title: 'Tequila',
    icon: 'agave',
    text: "Nous partons tous ensemble à Tequila : le village et ses champs d'agave bleu, à environ une heure de Guadalajara. Le soir, retour à l'hôtel.",
    photos: [],
    video: 'https://www.youtube.com/watch?v=iO7DAbxoARo', // Océ Report
    videoLabel: 'Sur la route de la tequila, à Amatitán',
    // Mikel's own drone video (Dec 1, 2023), compressed to 720p without sound
    clip: { src: 'videos/tequila-drone.mp4', poster: 'images/tequila-drone.jpg', label: 'Le village de Tequila vu du ciel, filmé par Mikel en 2023' },
    instagram: [
      { label: '#tequilajalisco', url: insta('tequilajalisco') },
    ],
    links: [
      { label: 'Le village de Tequila sur la carte', url: maps('Tequila Jalisco') },
    ],
    polls: [],
  },
  {
    id: 'vuelta',
    color: 'soft',
    from: 15, to: 21,
    dates: 'Jeudi 15 avril - mercredi 21 avril',
    nights: '6 nuits',
    label: 'Étape 04 · De Mérida à la mer des Caraïbes',
    title: 'Yucatán',
    icon: 'sun',
    text: "Après Guadalajara, cap sur la péninsule du Yucatán jusqu'au retour, le mercredi 21 avril : villes coloniales, cités mayas, cénotes et plages des Caraïbes. On commence par Mérida.",
    // Mikel's own photos, 2018
    photos: [
      { src: 'images/caraibes/plage-palapas.jpg', label: 'Plage et palapas' },
      { src: 'images/caraibes/chichen-itza.jpg', label: 'La pyramide de Chichén Itzá' },
      { src: 'images/caraibes/cenote.jpg', label: 'Baignade dans un cénote' },
      { src: 'images/caraibes/vue-drone.jpg', label: 'La côte vue du ciel' },
      { src: 'images/caraibes/pelican.jpg', label: 'Un pélican au-dessus de l\'eau turquoise' },
      { src: 'images/caraibes/plage-palmiers.jpg', label: 'Plage sous les palmiers' },
    ],
    hideIdeas: true, // pictures only: Mérida and the vote have their own blocks below
    polls: [],
  },
  {
    // First part of the Yucatán stop, not a stop of its own: hidden from the calendar and legend
    id: 'merida',
    noLegend: true,
    dayTrip: true,
    color: 'soft',
    from: 15, to: 16,
    dates: 'Jeudi 15 avril',
    nights: 'Arrivée',
    label: 'Étape 04 · Première halte',
    title: 'Mérida',
    icon: 'city',
    text: "Départ de l'hôtel avant midi, vol direct et arrivée à Mérida en fin d'après-midi. De quoi profiter d'une première soirée dans la capitale du Yucatán : la Plaza Grande, la cathédrale et les maisons colorées du centre.",
    // Booked with Viva on Dec 27, 2026. Keep the booking code, passenger names and price off this page.
    flight: {
      booked: true,
      from: 'Guadalajara', fromCode: 'GDL', dep: '14:18', to: 'Mérida', toCode: 'MID', arr: '16:37',
      date: 'Jeudi 15 avril', airline: 'Viva', number: 'VB7180', duration: '2 h 19',
      fromPlace: 'Aéroport de Guadalajara, terminal 1', fromMap: maps('Guadalajara International Airport, Carretera Guadalajara-Chapala km 17.5'),
      toPlace: 'Aéroport de Mérida', toMap: maps('Mérida International Airport, Yucatán'),
      note: 'Heures locales. 8 adultes et 2 enfants. Compris pour chacun, sauf le bébé : un petit sac, un bagage cabine de 15 kg et une valise de 25 kg.',
    },
    // From Unsplash (free licence), resized
    photos: [
      { src: 'images/merida/fleurs-mur-jaune.jpg', label: 'Un vendeur de fleurs dans une rue de Mérida' },
      { src: 'images/merida/danse-jarana.jpg', label: 'Danse traditionnelle sous les arcades de la Plaza Grande' },
      { src: 'images/merida/palacio-canton.jpg', label: 'Le Palacio Cantón, sur le Paseo de Montejo' },
      { src: 'images/merida/centre-plaza-grande.jpg', label: 'Une rue du centre, le long de la Plaza Grande' },
      { src: 'images/merida/ermita-santa-isabel.jpg', label: "L'Ermita de Santa Isabel" },
      { src: 'images/merida/place-ombragee.jpg', label: 'Une place ombragée du centre' },
    ],
    photoCredits: [
      { label: 'Vendeur de fleurs : Jorge Zapata', url: 'https://unsplash.com/photos/6FgbPqag3h8' },
      { label: 'Danse : Alan Morales', url: 'https://unsplash.com/photos/7G6Ld71m-Jo' },
      { label: 'Palacio Cantón : Jess Torre', url: 'https://unsplash.com/photos/1ZtK4sTtZ0I' },
      { label: 'Rue du centre : Osni Shelby', url: 'https://unsplash.com/photos/hgjUckGvhng' },
      { label: 'Ermita de Santa Isabel : Tomas Martinez', url: 'https://unsplash.com/photos/gLFd5SNN6fg' },
      { label: 'Place ombragée : Tomas Martinez', url: 'https://unsplash.com/photos/gmcDnsvyavY' },
    ],
    video: 'https://www.youtube.com/watch?v=4pWL8sbOGsc', // Culture Nomade TV, in French
    videoLabel: 'Mérida et ses alentours en 6 minutes : musée maya, cénotes et plages, par la famille de Culture Nomade TV',
    blogs: [
      { label: 'Les Globe Blogueurs : que faire à Mérida', url: 'https://lesglobeblogueurs.com/merida-mexique/' },
      { label: 'Bestjobers : 2 semaines de road trip au Yucatán', url: 'https://www.bestjobersblog.com/mexique-itineraire-15-jours-roadtrip-yucatan/' },
      { label: 'Génération Voyage : 7 incontournables à Mérida', url: 'https://generationvoyage.fr/visiter-merida-faire-voir/' },
    ],
    instagram: [
      { label: '#meridayucatan', url: insta('meridayucatan') },
      { label: '#paseodemontejo', url: insta('paseodemontejo') },
    ],
    links: [
      { label: 'Plaza Grande et la cathédrale', url: maps('Plaza Grande Mérida Yucatán') },
      { label: 'Paseo de Montejo', url: maps('Paseo de Montejo Mérida Yucatán') },
      { label: 'Palacio Cantón', url: maps('Palacio Cantón Mérida Yucatán') },
    ],
    polls: [],
  },
  {
    // The only vote left, at the end of the page. Not a stop of its own: hidden from the legend
    id: 'suite',
    noLegend: true,
    color: 'soft',
    from: 16, to: 21,
    dates: 'Vendredi 16 avril - mercredi 21 avril',
    nights: '5 nuits',
    label: 'Étape 04 · À vous de choisir',
    title: 'Et après Mérida ?',
    icon: 'palm',
    text: "Rien n'est encore décidé pour les derniers jours. Regardez la carte, puis votez pour les étapes qui vous tentent.",
    photos: [],
    routeMap: { src: 'images/caraibes/carte-yucatan.jpg', label: 'Idées d\'étapes dans le Yucatán, au départ de Cancún' },
    votesOnly: true, // no "Pour se faire une idée" column, just the vote
    video: null, // no video here; paste a YouTube link to show one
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
        // Every stop on the map above (main stops, day trips, "if you have more time") + Isla Mujeres
        options: [
          { id: 'cancun', label: 'Cancún', meta: 'Longues plages de sable blanc, et notre aéroport' },
          { id: 'isla', label: 'Isla Mujeres', meta: 'Petite île, en ferry depuis Cancún' },
          { id: 'holbox', label: 'Isla Holbox', meta: 'Île tranquille aux rues de sable, en ferry' },
          { id: 'valladolid', label: 'Valladolid', meta: 'Petite ville coloniale colorée, entourée de cénotes' },
          { id: 'chichen', label: 'Chichén Itzá', meta: 'La grande pyramide maya, près de Valladolid' },
          { id: 'merida', label: 'Mérida', meta: 'Ville coloniale, le cœur du Yucatán' },
          { id: 'izamal', label: 'Izamal', meta: 'La ville jaune et son grand couvent' },
          { id: 'uxmal', label: 'Uxmal', meta: 'Cité maya au sud de Mérida' },
          { id: 'tulum', label: 'Tulum', meta: "Des ruines au-dessus d'une plage turquoise" },
          { id: 'coba', label: 'Cobá', meta: 'Ruines mayas dans la jungle, près de Tulum' },
          { id: 'sian-kaan', label: "Sian Ka'an", meta: 'Réserve naturelle : lagunes, mangrove et oiseaux' },
          { id: 'bacalar', label: 'Bacalar', meta: 'La lagune aux sept couleurs, tout au sud' },
          { id: 'coloradas', label: 'Las Coloradas', meta: 'Les lagunes de sel roses, sur la côte nord' },
        ],
      },
    ],
  },
];

// A stop with hotels gets a "Select hotel" vote, shown as listing cards
STOPS.forEach(s => {
  if (!s.hotels || !s.hotels.length) return;
  s.polls = s.polls.filter(p => !p.untilHotels);
  s.hotelPoll = { id: s.id + '-hotel', type: 'one', cards: true, mode: s.hotelMode || 'pm', q: s.hotelTitle || 'Choisir le logement', options: s.hotels.map(h => Object.assign({ label: h.name }, h)) };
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
  city: '<path d="M4 28h24"/><path d="M6 28V13h6v15M20 28V13h6v15"/><path d="M6 13l3-9 3 9M20 13l3-9 3 9"/><path d="M12 18c1-4 7-4 8 0"/><path d="M14 28v-5a2 2 0 0 1 4 0v5"/>',
  palm: '<path d="M16 29V14"/><path d="M16 14C13 9 8 8 4 10"/><path d="M16 14C19 9 24 8 28 10"/><path d="M16 14C12 12 8 14 6 18"/><path d="M16 14C20 12 24 14 26 18"/><path d="M16 14C16 9 15 6 13 4"/>',
  rings: '<circle cx="12" cy="18" r="7"/><circle cx="20" cy="18" r="7"/><path d="M14 6l2-3 2 3-2 2z"/>',
  agave: '<path d="M16 28V8"/><path d="M16 28C12 22 9 16 8 10"/><path d="M16 28C20 22 23 16 24 10"/><path d="M16 28C10 25 6 21 3 16"/><path d="M16 28C22 25 26 21 29 16"/><path d="M9 28h14"/>',
  sun: '<circle cx="16" cy="16" r="6"/><path d="M16 3v4M16 25v4M3 16h4M25 16h4M7 7l3 3M22 22l3 3M25 7l-3 3M10 22l-3 3"/>',
};
const icon = name => '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>';

// ---------- vote storage ----------
// Shape: { pollId: { voterName: [optionId, ...] } }
// Plus/minus polls (accommodation): { pollId: { voterName: { optionId: 1 | -1 } } }
const STORE_KEY = 'mangold_votes_v1';
const VOTER_KEY = 'mangold_voter';
let votes = {};
try { votes = JSON.parse(localStorage.getItem(STORE_KEY)) || {}; } catch (e) { votes = {}; }
let voter = localStorage.getItem(VOTER_KEY);
if (!VOTERS.includes(voter)) voter = null;

// Shared votes: load everybody's votes, refresh regularly, send each vote as it is cast
let shared = false;
function applyServerVotes(data) {
  if (!data || typeof data !== 'object') return;
  shared = true;
  votes = data;
  localStorage.setItem(STORE_KEY, JSON.stringify(votes));
  allPolls().forEach(p => renderPoll(p.id));
}
let sending = 0;
function loadVotes() {
  if (!VOTE_API || sending) return;
  fetch(VOTE_API, { cache: 'no-store' })
    .then(r => (r.ok ? r.json() : null))
    .then(d => { if (!sending) applyServerVotes(d); })
    .catch(() => {});
}
function saveVotes(pollId) {
  localStorage.setItem(STORE_KEY, JSON.stringify(votes));
  if (!VOTE_API || !voter) return;
  const value = (votes[pollId] || {})[voter] || [];
  sending++;
  fetch(VOTE_API, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ voter, poll: pollId, value }) })
    .then(r => (r.ok ? r.json() : null))
    .then(d => { sending--; if (!sending) applyServerVotes(d); })
    .catch(() => { sending--; });
}
const findPoll = id => allPolls().find(p => p.id === id);
const votersFor = (pollId, optId) => VOTERS.filter(v => { const x = (votes[pollId] || {})[v]; return Array.isArray(x) && x.includes(optId); });

function castVote(pollId, optId) {
  if (!voter) { askVoter(() => castVote(pollId, optId)); return; }
  const poll = findPoll(pollId);
  const mine = ((votes[pollId] = votes[pollId] || {})[voter] || []).slice();
  const had = mine.includes(optId);
  let next;
  if (poll.type === 'one') next = had ? [] : [optId];
  else next = had ? mine.filter(o => o !== optId) : mine.concat(optId);
  votes[pollId][voter] = next;
  saveVotes(pollId);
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
      '<span class="fam-opt__who">' + dots(who, '') + '</span>' +
      '<span class="fam-opt__count">' + counts[i] + '</span>' +
      '</button>';
  }).join('');
  return '<div class="fam-poll__head"><h4>' + esc(poll.q) + '</h4><span class="fam-poll__kind">' + (poll.type === 'one' ? 'Un seul choix' : 'Plusieurs choix') + '</span></div>' +
    (poll.hint ? '<p class="fam-poll__hint">' + esc(poll.hint) + '</p>' : '') +
    '<div class="fam-poll__opts">' + rows + '</div>' +
    '<p class="fam-poll__foot">' + voted + ' sur ' + VOTERS.length + ' ont voté</p>';
}
// ---------- accommodation: plus / minus votes + live graph ----------
const pmOf = (pollId, v) => { const x = (votes[pollId] || {})[v]; return x && !Array.isArray(x) ? x : {}; };
function pmTally(poll) {
  if (poll.mode === 'pick') return poll.options.map(o => { const plus = votersFor(poll.id, o.id); return { o, plus, minus: [], score: plus.length }; });
  return poll.options.map(o => {
    const plus = VOTERS.filter(v => pmOf(poll.id, v)[o.id] === 1);
    const minus = VOTERS.filter(v => pmOf(poll.id, v)[o.id] === -1);
    return { o, plus, minus, score: plus.length - minus.length };
  });
}
function castPM(pollId, optId, val) {
  if (!voter) { askVoter(() => castPM(pollId, optId, val)); return; }
  votes[pollId] = votes[pollId] || {};
  const mine = Object.assign({}, pmOf(pollId, voter));
  if (mine[optId] === val) delete mine[optId]; else mine[optId] = val;
  votes[pollId][voter] = mine;
  saveVotes(pollId);
  renderPoll(pollId);
}
const dots = (names, cls) => names.map(v => '<span class="fam-dot ' + cls + '">' + esc(v) + '</span>').join('');
const signed = n => (n > 0 ? '+' : n < 0 ? '−' : '') + Math.abs(n);

// The vote row of one card
function pmRow(poll, t) {
  if (poll.mode === 'booked') return '<p class="fam-booked">Réservé ✓</p>'; // nothing left to vote on
  if (poll.mode === 'pick') {
    const mine = voter && t.plus.includes(voter);
    return '<div class="fam-pm__row"><button type="button" class="fam-hotel__btn' + (mine ? ' is-on' : '') + '" data-poll="' + poll.id + '" data-opt="' + esc(t.o.id) + '" aria-pressed="' + (mine ? 'true' : 'false') + '">' + (mine ? 'Mon choix ✓' : 'Je choisis') + '</button>' +
      '<span class="fam-pm__score" title="Nombre de voix">' + t.plus.length + '</span></div>' +
      (t.plus.length ? '<p class="fam-pm__names"><span>Choix</span>' + dots(t.plus, 'fam-dot--plus') + '</p>' : '<p class="fam-pm__names fam-pm__names--none">Personne pour l\'instant</p>');
  }
  const my = voter ? pmOf(poll.id, voter)[t.o.id] : 0;
  if (poll.mode === 'yesno') {
    const yn = (val, label, n) => '<button type="button" class="fam-pm fam-pm--yn fam-pm--' + (val > 0 ? 'plus' : 'minus') + (my === val ? ' is-on' : '') + '" data-poll="' + poll.id + '" data-opt="' + esc(t.o.id) + '" data-pm="' + val + '" aria-pressed="' + (my === val) + '"><b>' + label + '</b><span>' + n + '</span></button>';
    const who = (label, list, cls) => list.length ? '<p class="fam-pm__names"><span>' + label + '</span>' + dots(list, cls) + '</p>' : '';
    return '<div class="fam-pm__row">' + yn(1, 'Oui', t.plus.length) + yn(-1, 'Non', t.minus.length) +
      '<span class="fam-poll__kind fam-pm__count">' + (t.plus.length + t.minus.length) + ' sur ' + VOTERS.length + ' ont voté</span></div>' +
      who('Oui', t.plus, 'fam-dot--plus') + who('Non', t.minus, 'fam-dot--minus');
  }
  const btn = (val, sym, label, n) => '<button type="button" class="fam-pm fam-pm--' + (val > 0 ? 'plus' : 'minus') + (my === val ? ' is-on' : '') + '" data-poll="' + poll.id + '" data-opt="' + esc(t.o.id) + '" data-pm="' + val + '" aria-pressed="' + (my === val) + '" aria-label="' + label + '"><b>' + sym + '</b><span>' + n + '</span></button>';
  const names = (label, list, cls) => list.length ? '<p class="fam-pm__names"><span>' + label + '</span>' + dots(list, cls) + '</p>' : '';
  return '<div class="fam-pm__row">' + btn(1, '+', 'Plus', t.plus.length) + btn(-1, '−', 'Moins', t.minus.length) +
    '<span class="fam-pm__score" title="Score total">' + signed(t.score) + '</span></div>' +
    (t.plus.length || t.minus.length
      ? names('Pour', t.plus, 'fam-dot--plus') + names('Contre', t.minus, 'fam-dot--minus')
      : '<p class="fam-pm__names fam-pm__names--none">Personne n\'a encore voté</p>');
}
// The live graph: one line per place, best score first
function pmGraph(poll) {
  const tally = pmTally(poll).sort((a, b) => b.score - a.score || b.plus.length - a.plus.length);
  const any = tally.some(t => t.plus.length || t.minus.length);
  const best = any ? tally[0].score : null;
  const n = VOTERS.length;
  const rows = tally.map(t =>
    '<div class="fam-graph__row' + (poll.mode === 'pick' ? ' fam-graph__row--pick' : '') + (any && t.score === best && t.plus.length ? ' is-lead' : '') + '">' +
      '<span class="fam-graph__name">' + esc(t.o.name) + '<span class="fam-graph__who">' + dots(t.plus, 'fam-dot--plus') + dots(t.minus, 'fam-dot--minus') + '</span></span>' +
      '<span class="fam-graph__bars">' +
        '<span class="fam-graph__half fam-graph__half--minus"><i style="width:' + (t.minus.length / n * 100) + '%"></i></span>' +
        '<span class="fam-graph__half fam-graph__half--plus"><i style="width:' + (t.plus.length / n * 100) + '%"></i></span>' +
      '</span>' +
      (poll.mode === 'pick' ? '' : '<span class="fam-graph__nums"><b class="p">+' + t.plus.length + '</b><b class="m">−' + t.minus.length + '</b></span>') +
      '<span class="fam-graph__score">' + (poll.mode === 'pick' ? t.score : signed(t.score)) + '</span>' +
    '</div>').join('');
  const pick = poll.mode === 'pick';
  const voted = pick ? VOTERS.filter(v => ((votes[poll.id] || {})[v] || []).length).length : VOTERS.filter(v => Object.keys(pmOf(poll.id, v)).length).length;
  return '<div class="fam-graph__head"><h4>Résultat en direct</h4><span class="fam-poll__kind">' + voted + ' sur ' + n + ' ont voté</span></div>' +
    (pick ? '<div class="fam-graph__legend"><span><i class="p"></i>Nombre de voix</span></div>' : '<div class="fam-graph__legend"><span><i class="m"></i>Moins</span><span><i class="p"></i>Plus</span><span class="s">Score = plus − moins</span></div>') + rows;
}
function hotelCards(poll) {
  return pmTally(poll).map(t => {
    const h = t.o;
    const list = h.imgs || (h.img ? [h.img] : []);
    const img = list.length
      ? '<div class="fam-hotel__img fam-slider" data-slides="' + esc(list.join('|')) + '" data-at="0">' +
          '<img src="' + esc(list[0]) + '" alt="' + esc(h.name) + '" loading="lazy" />' +
          (list.length > 1
            ? '<button type="button" class="fam-slider__nav fam-slider__nav--prev" data-slide="-1" aria-label="Photo précédente">‹</button>' +
              '<button type="button" class="fam-slider__nav fam-slider__nav--next" data-slide="1" aria-label="Photo suivante">›</button>' +
              '<span class="fam-slider__count">1 / ' + list.length + '</span>'
            : '') +
        '</div>'
      : poll.mode === 'yesno' ? '' : '<div class="fam-hotel__img ph" data-label="Photo"></div>';
    return '<article class="fam-hotel">' + img +
      '<div class="fam-hotel__body">' +
        '<p class="fam-mini">' + esc(h.area || '') + (h.rating ? ' · ' + esc(h.rating) + ' / 10' : '') + '</p>' +
        '<h4>' + esc(h.name) + '</h4>' +
        (h.price ? '<p class="fam-hotel__price">' + esc(h.price) + '</p>' : '') +
        addressLink(h) +
        (h.note ? '<p class="fam-hotel__note">' + esc(h.note) + '</p>' : '') +
        (h.url ? '<a class="fam-hotel__link" href="' + esc(h.url) + '" target="_blank" rel="noopener">Voir sur Booking.com →</a>' : '') +
      '</div>' +
      '<div class="fam-hotel__vote" data-pm-row="' + poll.id + '/' + esc(h.id) + '">' + pmRow(poll, t) + '</div>' +
    '</article>';
  }).join('');
}
function hotelSection(s) {
  if (!s.hotels) return '';
  const head = '<div class="fam-hotels__head"><h3 class="fam-h3">' + esc(s.hotelTitle || 'Choisir le logement') + '</h3><p class="fam-stop__dates">' + esc(s.hotelDates || s.dates) + '</p></div>';
  const slot = '<article class="fam-hotel fam-hotel--empty"><div class="fam-hotel__img ph" data-label="Photo"></div><div class="fam-hotel__body"><p class="fam-mini">Booking.com</p><h4>Logement à ajouter</h4><p class="fam-hotel__note">Nom, prix pour les 3 nuits et lien.</p></div></article>';
  const slots = slot.repeat(s.hotelSlots || (s.hotelPoll ? 0 : 3));
  // Hotel already chosen, rooms listed on another page: title, intro and buttons only
  if (!s.hotelPoll && s.bookingOnTop) return '<section class="fam-hotels">' + head + '<p class="fam-where__note">' + esc(s.hotelIntro) + '</p>' + addressLink(s.hotelAddress) + bookingRow(s) + '</section>';
  if (!s.hotelPoll) return '<section class="fam-hotels">' + head + '<div class="fam-hotels__grid">' + slots + '</div></section>';
  return '<section class="fam-hotels">' + head +
    '<p class="fam-where__note">' + esc(s.hotelIntro || 'Donnez un plus ou un moins à chaque logement. Le graphique additionne les votes de toute la famille et se met à jour en direct.') + '</p>' +
    (s.bookingOnTop ? bookingRow(s) : '') +
    '<div class="fam-hotels__grid' + (['yesno', 'booked'].includes(s.hotelPoll.mode) ? ' fam-hotels__grid--one' : '') + '">' + hotelCards(s.hotelPoll) + slots + '</div>' +
    (s.hotelNote ? '<p class="fam-book__note">' + esc(s.hotelNote) + '</p>' : '') +
    (['yesno', 'booked'].includes(s.hotelPoll.mode) ? '' : '<div class="fam-graph" data-graph="' + s.hotelPoll.id + '" aria-live="polite">' + pmGraph(s.hotelPoll) + '</div>') + '</section>';
}

function renderPoll(id) {
  const poll = findPoll(id);
  if (poll.cards) {
    // Update only the vote rows and the graph, so the photos do not reload
    pmTally(poll).forEach(t => {
      const row = document.querySelector('[data-pm-row="' + id + '/' + t.o.id + '"]');
      if (row) row.innerHTML = pmRow(poll, t);
    });
    const g = document.querySelector('[data-graph="' + id + '"]');
    if (g) g.innerHTML = pmGraph(poll);
    return;
  }
  const el = document.querySelector('[data-poll-box="' + id + '"]');
  if (el) el.innerHTML = pollInner(poll);
}

// Booking button (plus the optional link to the rooms page) and its note
function bookingRow(s) {
  if (!s.booking) return '';
  const booking = s.booking.url
    ? '<a class="fam-book" href="' + esc(s.booking.url) + '" target="_blank" rel="noopener">' + esc(s.booking.label) + ' <span aria-hidden="true">→</span></a>'
    : '<span class="fam-book fam-book--off">' + esc(s.booking.label) + ' · bientôt</span>';
  const rooms = s.roomsPage
    ? '<a class="fam-book fam-book--alt" href="' + esc(s.roomsPage.url) + '" target="_blank" rel="noopener">' + esc(s.roomsPage.label) + ' <span aria-hidden="true">→</span></a>'
    : '';
  return '<div class="fam-bookrow' + (s.bookingOnTop ? ' fam-bookrow--top' : '') + '"><div class="fam-bookrow__btns">' + booking + rooms + '</div><p class="fam-book__note">' + esc(s.booking.note || '') + '</p></div>';
}

// A pin + address that opens Google Maps
const addressLink = a => a && a.address ? '<a class="fam-address" href="' + esc(a.mapUrl) + '" target="_blank" rel="noopener"><span>' + esc(a.address) + '</span><b>Ouvrir dans Google Maps →</b></a>' : '';

// Flight, shown under the intro text (price, note and Google Flights link are optional)
function flightCard(f) {
  if (!f) return '';
  const end = (time, city, code) => '<div class="fam-flight__end"><span class="fam-flight__time">' + esc(time) + '</span><span class="fam-flight__city">' + esc(city) + ' <i>' + esc(code) + '</i></span></div>';
  const place = (what, name, url) => name ? '<div><p class="fam-mini">' + what + '</p>' + addressLink({ address: name, mapUrl: url }) + '</div>' : '';
  return '<section class="fam-flight">' +
    '<div class="fam-flight__main"><p class="fam-mini">' + (f.booked ? 'Vol réservé ✓' : 'Vol proposé') + ' · ' + esc(f.date) + '</p>' +
      '<div class="fam-flight__route">' + end(f.dep, f.from, f.fromCode) + '<span class="fam-flight__line">Direct' + (f.duration ? ' · ' + esc(f.duration) : '') + '</span>' + end(f.arr, f.to, f.toCode) + '</div>' +
    '</div>' +
    '<div class="fam-flight__side">' + (f.price ? '<p class="fam-flight__price">' + esc(f.price) + ' <span>' + esc(f.priceFor || 'par adulte') + '</span></p>' : '') + '<p class="fam-flight__no">' + esc(f.airline) + ' · ' + esc(f.number) + '</p>' +
      (f.url ? '<a class="fam-hotel__link" href="' + esc(f.url) + '" target="_blank" rel="noopener">Voir sur Google Flights →</a>' : '') + '</div>' +
    (f.fromPlace ? '<div class="fam-flight__places">' + place('Départ', f.fromPlace, f.fromMap) + place('Arrivée', f.toPlace, f.toMap) + '</div>' : '') +
    (f.note ? '<p class="fam-book__note">' + esc(f.note) + '</p>' : '') +
  '</section>';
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
    ? '<div class="fam-video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '" title="' + esc(s.title) + ' vidéo" loading="lazy" allow="accelerometer; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>' + (s.videoLabel ? '<p class="fam-book__note">' + esc(s.videoLabel) + '</p>' : '')
    : s.video === null ? '' : '<div class="fam-video fam-video--empty"><span class="fam-video__play" aria-hidden="true"></span><span>Vidéo YouTube · à venir</span></div>';

  // Our own video file, shown under the YouTube one (only loads when someone presses play)
  const clip = s.clip
    ? '<div class="fam-video fam-video--clip"><video controls playsinline muted preload="none" poster="' + esc(s.clip.poster) + '" src="' + esc(s.clip.src) + '" aria-label="' + esc(s.clip.label) + '"></video></div><p class="fam-book__note">' + esc(s.clip.label) + '</p>'
    : '';

  const li = l => '<li><a href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + '</a></li>';

  const polls = s.polls.length
    ? s.polls.map(p => '<div class="fam-poll" data-poll-box="' + p.id + '">' + pollInner(p) + '</div>').join('')
    : s.hotelPoll ? '<div class="fam-poll fam-poll--none"><h4>Le vote est plus haut</h4><p class="fam-poll__hint">Choisissez votre chambre dans la liste, le résultat s\'affiche en direct.</p></div>'
    : '<div class="fam-poll fam-poll--none"><h4>Rien à voter ici</h4><p class="fam-poll__hint">Ici, tout est décidé. Il ne reste plus qu\'à danser.</p></div>';

  const linkCols = '<div class="fam-linkcols">' +
    '<div><p class="fam-mini">Instagram</p><ul class="fam-links">' + (s.instagram || []).map(li).join('') + '</ul></div>' +
    '<div><p class="fam-mini">Liens</p><ul class="fam-links">' + (s.links || []).map(li).join('') + '</ul></div>' +
    (s.blogs ? '<div class="fam-linkcols__wide"><p class="fam-mini">Blogs en français</p><ul class="fam-links">' + s.blogs.map(li).join('') + '</ul></div>' : '') +
  '</div>';
  // Nothing to vote on: the video (if any) sits next to the links
  const dayCols = '<div class="fam-cols ' + (video || clip ? 'fam-cols--day"><div class="fam-feel"><h3 class="fam-h3">Pour se faire une idée</h3>' + video + clip + '</div>' : 'fam-cols--links">') +
    '<div class="fam-feel"><h3 class="fam-h3">À découvrir</h3>' + linkCols + '</div></div>';

  return '<article class="fam-stop fam-stop--' + s.color + '" id="stop-' + s.id + '">' +
    '<aside class="fam-date">' +
      '<span class="fam-date__icon">' + icon(s.icon) + '</span>' +
      '<span class="fam-date__nums">' + pad2(s.from) + (s.dayTrip ? '' : '<i>-</i>' + pad2(s.to)) + '</span>' +
      '<span class="fam-date__month">Avril 2027</span>' +
      '<span class="fam-date__nights">' + esc(s.nights) + '</span>' +
    '</aside>' +
    '<div class="fam-stop__body">' +
      '<p class="page__label">' + esc(s.label) + '</p>' +
      '<h2 class="fam-stop__title">' + esc(s.title) + '</h2>' +
      '<p class="fam-stop__dates">' + esc(s.dates) + '</p>' +
      '<p class="fam-stop__text">' + esc(s.text) + '</p>' +
      flightCard(s.flight) +
      (photos ? '<div class="fam-photos' + (s.photos.length === 3 ? ' fam-photos--three' : s.photos.length === 5 ? ' fam-photos--five' : s.photos.length === 6 ? ' fam-photos--six' : '') + '">' + photos + '</div>' : '') +
      (s.photoCredits ? '<p class="fam-credits">Photos : ' + s.photoCredits.map(c => '<a href="' + esc(c.url) + '" target="_blank" rel="noopener">' + esc(c.label) + '</a>').join(' · ') + ' (Unsplash)</p>' : '') +
      // Illustrated map under the photos; a click opens it full size
      (s.routeMap ? '<figure class="fam-route"><a href="' + esc(s.routeMap.src) + '" target="_blank" rel="noopener"><img src="' + esc(s.routeMap.src) + '" alt="' + esc(s.routeMap.label) + '" width="1100" height="880" loading="lazy" /></a><figcaption class="fam-book__note">' + esc(s.routeMap.label) + '</figcaption></figure>' : '') +
      whereSection(s) +
      hotelSection(s) +
      (s.hideIdeas ? '' : !s.polls.length ? dayCols : '<div class="fam-cols' + (s.votesOnly ? ' fam-cols--votes' : '') + '">' +
        (s.votesOnly ? '' : '<div class="fam-feel">' +
          '<h3 class="fam-h3">Pour se faire une idée</h3>' + video + clip +
          linkCols +
          (s.bookingOnTop ? '' : bookingRow(s)) +
        '</div>') +
        '<div class="fam-votes"><h3 class="fam-h3">À vous de voter</h3>' + polls + '</div>' +
      '</div>') +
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
  const main = STOPS.filter(s => !s.noLegend); // Mérida and the vote belong to the Yucatán stop
  let html = '';
  for (let d = 5; d <= 21; d++) {
    // A travel day belongs to the stop we arrive at
    const s = main.find(x => x.dayTrip && d === x.from) || main.find(x => d >= x.from && d < x.to) || main.find(x => x.to === d);
    const cls = ['fam-day', 'fam-day--' + s.color];
    if (d === 10) cls.push('is-wedding');
    if (main.some(x => x.from === d) || d === 21) cls.push('is-travel');
    html += '<a class="' + cls.join(' ') + '" href="#stop-' + s.id + '" title="' + wd[(d - 5) % 7] + ' ' + d + ' avril - ' + esc(s.title) + '">' +
      '<span class="fam-day__wd">' + wd[(d - 5) % 7][0] + '</span><span class="fam-day__n">' + d + '</span></a>';
  }
  document.getElementById('famRibbon').innerHTML = html;
  document.getElementById('famLegend').innerHTML = main.map(s =>
    '<a href="#stop-' + s.id + '" class="fam-leg fam-leg--' + s.color + '"><i></i>' + esc(s.title) + ' <span>' + s.from + (s.dayTrip ? '' : '-' + s.to) + '</span></a>').join('');
}

function renderVoter() {
  document.getElementById('famVoterChips').innerHTML = VOTERS.map(v =>
    '<button type="button" class="fam-chip' + (v === voter ? ' is-on' : '') + '" data-voter="' + esc(v) + '" aria-pressed="' + (v === voter) + '">' + esc(v) + '</button>').join('');
}
function setVoter(v) {
  voter = v;
  if (voter) localStorage.setItem(VOTER_KEY, voter); else localStorage.removeItem(VOTER_KEY);
  renderVoter();
  allPolls().forEach(p => renderPoll(p.id));
}
// First vote without a name: ask "Qui êtes-vous ?", then apply the vote
let pendingVote = null;
function askVoter(then, welcome) {
  pendingVote = then || null;
  let dlg = document.getElementById('famWho');
  if (!dlg) {
    dlg = document.createElement('div');
    dlg.id = 'famWho'; dlg.className = 'fam-who';
    dlg.innerHTML = '<div class="fam-who__box" role="dialog" aria-modal="true" aria-label="Qui êtes-vous ?"><p class="page__label" data-who-label></p><h3>Qui êtes-vous ?</h3>' +
      '<p class="fam-who__lead" data-who-lead></p>' +
      '<div class="fam-who__names">' + VOTERS.map(v => '<button type="button" data-who="' + esc(v) + '">' + esc(v) + '</button>').join('') + '</div>' +
      '<button type="button" class="fam-who__close" data-who-close>Annuler</button></div>';
    document.body.appendChild(dlg);
  }
  // On arrival the name is required (no cancel); before a vote it can be cancelled
  dlg.classList.toggle('is-welcome', !!welcome);
  dlg.querySelector('[data-who-label]').textContent = welcome ? 'Bienvenidos · Bienvenue' : 'Avant de voter';
  dlg.querySelector('[data-who-lead]').textContent = welcome ? 'Choisissez votre prénom pour voter sur le voyage.' : '';
  dlg.classList.add('is-open');
}

// A little fiesta: Mexican symbols fly up from where the name was clicked
function fiesta(x, y) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const symbols = ['🌵', '🌮', '🪅', '🌶️', '🎺', '💃', '🇲🇽', '🌺', '🍹', '🪇'];
  const layer = document.createElement('div');
  layer.className = 'fam-fiesta';
  for (let i = 0; i < 26; i++) {
    const el = document.createElement('span');
    el.textContent = symbols[i % symbols.length];
    el.style.left = x + 'px';
    el.style.top = y + 'px';
    el.style.fontSize = (22 + Math.random() * 22) + 'px';
    el.style.setProperty('--dx', (Math.random() * 2 - 1) * Math.min(420, window.innerWidth * 0.45) + 'px');
    el.style.setProperty('--dy', -(180 + Math.random() * Math.min(520, window.innerHeight * 0.6)) + 'px');
    el.style.setProperty('--rot', (Math.random() * 2 - 1) * 260 + 'deg');
    el.style.animationDelay = (Math.random() * 0.25) + 's';
    el.style.animationDuration = (1.5 + Math.random() * 0.9) + 's';
    layer.appendChild(el);
  }
  document.body.appendChild(layer);
  setTimeout(() => layer.remove(), 3200);
}

function slide(box, dir) {
  const list = box.dataset.slides.split('|');
  const at = (Number(box.dataset.at) + dir + list.length) % list.length;
  box.dataset.at = at;
  box.querySelector('img').src = list[at];
  box.querySelector('.fam-slider__count').textContent = (at + 1) + ' / ' + list.length;
}

renderRibbon();
document.getElementById('famTimeline').innerHTML = STOPS.map(stopHtml).join('');
// "Je suis" sits right above the only vote left, at the end of the page
document.querySelector('.fam-votes .fam-h3').after(document.getElementById('famVoter'));
renderVoter();

document.addEventListener('click', e => {
  const nav = e.target.closest('[data-slide]');
  if (nav) { slide(nav.closest('.fam-slider'), Number(nav.dataset.slide)); return; }
  const who = e.target.closest('[data-who]');
  const dlg = document.getElementById('famWho');
  if (who) {
    dlg.classList.remove('is-open');
    setVoter(who.dataset.who);
    fiesta(e.clientX || window.innerWidth / 2, e.clientY || window.innerHeight / 2);
    if (pendingVote) { const go = pendingVote; pendingVote = null; go(); }
    return;
  }
  if (dlg && !dlg.classList.contains('is-welcome') && (e.target === dlg || e.target.closest('[data-who-close]'))) { dlg.classList.remove('is-open'); pendingVote = null; return; }
  const chip = e.target.closest('[data-voter]');
  if (chip) { setVoter(chip.dataset.voter === voter ? null : chip.dataset.voter); return; }
  const opt = e.target.closest('[data-opt]');
  if (opt && opt.dataset.pm) castPM(opt.dataset.poll, opt.dataset.opt, Number(opt.dataset.pm));
  else if (opt) castVote(opt.dataset.poll, opt.dataset.opt);
});

// Swipe left / right on a photo
let swipeX = null;
document.addEventListener('touchstart', e => { swipeX = e.target.closest('.fam-slider') ? e.touches[0].clientX : null; }, { passive: true });
document.addEventListener('touchend', e => {
  const box = e.target.closest('.fam-slider');
  if (box && swipeX !== null && box.dataset.slides.includes('|')) {
    const dx = e.changedTouches[0].clientX - swipeX;
    if (Math.abs(dx) > 40) slide(box, dx < 0 ? 1 : -1);
  }
  swipeX = null;
}, { passive: true });

// Everybody's votes: load now, then refresh every 8 seconds and when the tab comes back
loadVotes();
setInterval(loadVotes, 8000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) loadVotes(); });
