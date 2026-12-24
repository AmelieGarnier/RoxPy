// RoxPy — le monde : régions, positions des zones et règles de progression.
// Source unique, partagée par RoxPy, la Carte du Monde et le Monde vivant.
// (Script classique et non module : le jeu s'ouvre ainsi aussi en double-cliquant sur index.html.)
window.ROXPY = window.ROXPY || {};

// Une région par décor. nodes : [zone, x %, y %, taille % (facultatif)], calés sur les pastilles peintes.
ROXPY.REGIONS = [
  {
    key: 'foret', nom: 'Forêt enchantée', sous: 'Les bases', icone: '✨', debut: 1, fin: 7,
    src: 'assets/maps/forest.webp', fx: 'fireflies', couleur: '#73C088', cadrage: '15% 34%',
    nodes: [[1, 22.2, 52.1], [2, 36.6, 61.3], [3, 53.2, 59.9], [4, 68.4, 59.8, 5.6], [5, 75.3, 47.2], [6, 82.1, 36.2], [7, 88, 25.3]],
  },
  {
    key: 'montagne', nom: 'Montagne enneigée', sous: 'Défis & logique', icone: '🏔️', debut: 8, fin: 15,
    src: 'assets/maps/snow-mountain.webp', fx: 'snow', couleur: '#5DADE2', cadrage: '100% 22%',
    nodes: [[8, 12.6, 38, 5.3], [9, 25, 44.8, 5.3], [10, 33.3, 55.3, 5.3], [11, 40.4, 47.9, 5.8], [12, 53, 43.8, 5.2], [13, 66.5, 50.1, 5.2], [14, 79.2, 56.8, 5.2], [15, 88.7, 67.7, 5.7]],
    coffres: [[70.4, 86.6, 5.7], [50.6, 85.5, 5.7]],
  },
  {
    key: 'temple', nom: 'Temple lunaire', sous: 'Réflexion & mémoire', icone: '🌙', debut: 16, fin: 22,
    src: 'assets/maps/lunar-temple.webp', fx: 'stars', couleur: '#A88BFA', cadrage: '100% 24%',
    nodes: [[16, 19.6, 56.6], [17, 31.6, 69.7], [18, 50.2, 72.9], [19, 61, 59.3, 5.8], [20, 79.4, 51.4], [21, 84.5, 66], [22, 76.6, 82.6]],
  },
  {
    key: 'village', nom: 'Village forestier', sous: 'Créativité & expression', icone: '🏘️', debut: 23, fin: 28,
    src: 'assets/maps/village.webp', fx: 'fireflies', couleur: '#F6B73C', cadrage: '20% 28%',
    nodes: [[23, 24, 43], [24, 36, 56], [25, 49.4, 56.8, 9.8], [26, 60, 55], [27, 70.7, 49, 9.8], [28, 85, 60]],
  },
  {
    key: 'sanctuaire', nom: 'Sanctuaire RoxPy', sous: 'Maîtrise ultime', icone: '🔮', debut: 29, fin: 35,
    src: 'assets/maps/sanctuaire.webp', fx: 'stars', couleur: '#D08CF5', cadrage: '80% 16%',
    nodes: [[29, 9, 68], [30, 17, 48], [31, 26, 61], [32, 34, 41], [33, 43, 56], [34, 54, 38], [35, 71.7, 50.5, 12.4]],
  },
];

// Vue d'ensemble (world-map.webp)
ROXPY.OVERVIEW = {
  src: 'assets/maps/world-map.webp', ratio: 1428 / 840, taille: 5,
  nodes: [
    [1, 10.2, 34.4], [2, 19.7, 40.1], [3, 30.9, 38.2], [4, 36, 43.6], [5, 41.6, 36.4], [6, 46, 30.4], [7, 47.6, 22.2],
    [8, 51.2, 29.3], [9, 58.7, 34.7], [10, 67.3, 38.7], [11, 78.3, 41.5], [12, 84.5, 36.5], [13, 89.5, 29.5], [14, 93.8, 37.4], [15, 90, 45.4],
    [16, 6.8, 79.6], [17, 16, 80.2], [18, 26.7, 77.9], [19, 34.5, 74.6], [20, 39.5, 68], [21, 43.3, 61.4], [22, 47, 54.4],
    [23, 50.6, 62.4], [24, 56.7, 67.5], [25, 51, 74.5], [26, 56.8, 79.4], [27, 62, 87], [28, 67.4, 75.9],
    [29, 74.5, 71.5], [30, 79.5, 64.5], [31, 84.6, 57.6], [32, 91.2, 56], [33, 96.2, 62.3], [34, 96, 71.7], [35, 88.5, 76.5],
  ],
};

ROXPY.NB_ZONES = 35;
ROXPY.XP_PAR_NIVEAU = 150;

ROXPY.regionDe = function (id) {
  return ROXPY.REGIONS.find(function (r) { return id >= r.debut && id <= r.fin; }) || ROXPY.REGIONS[0];
};
ROXPY.niveau = function (xp) { return Math.floor((xp || 0) / ROXPY.XP_PAR_NIVEAU) + 1; };

// Sauvegarde du joueur, lue par les pages de carte (jamais de valeurs inventées)
ROXPY.lireSave = function () {
  let s = null;
  try { s = JSON.parse(localStorage.getItem('roxpy_v1')); } catch (e) {}
  if (!s || typeof s !== 'object') s = {};
  s.badges = s.badges || [];
  s.chests = s.chests || [];
  s.unlocked = Math.max(1, Math.min(ROXPY.NB_ZONES, s.unlocked || 1));
  s.xp = s.xp || 0;
  return s;
};

// Zone où en est vraiment le joueur : la première sans badge (null si tout est conquis)
ROXPY.zoneCourante = function (save) {
  for (let z = 1; z <= ROXPY.NB_ZONES; z++) if (!save.badges.includes(z)) return z;
  return null;
};
// done : badge gagné · current : la prochaine à jouer · open : déjà débloquée · todo : à venir
ROXPY.statut = function (save, id) {
  if (save.badges.includes(id)) return 'done';
  if (id === ROXPY.zoneCourante(save)) return 'current';
  return id <= save.unlocked ? 'open' : 'todo';
};
ROXPY.STATUTS = {
  done: { anneau: '#73C088', fond: 'linear-gradient(180deg, #3f7a50, #24512f)', texte: '✅ Badge gagné — tu peux rejouer la zone' },
  current: { anneau: '#F6B73C', fond: 'linear-gradient(180deg, #d99a2b, #8f5f14)', texte: '⭐ Ta prochaine étape — à toi de jouer !' },
  open: { anneau: '#5DADE2', fond: 'linear-gradient(180deg, #2f6a95, #1b3d59)', texte: '🔓 Zone ouverte — il te reste son badge à gagner' },
  todo: { anneau: '#6f8fb0', fond: 'linear-gradient(180deg, #2b4058, #162436)', texte: '⚠️ Les zones d’avant t’aideraient, mais tu peux déjà tenter celle-ci' },
};
ROXPY.fondPastille = function (st) {
  return 'radial-gradient(circle at 35% 28%, rgba(255,255,255,.32), transparent 55%), ' + ROXPY.STATUTS[st].fond;
};

// Coffres : un par région, à ouvrir quand toutes ses zones ont leur badge
ROXPY.coffre = function (save, ri) {
  const r = ROXPY.REGIONS[ri];
  let faits = 0;
  for (let z = r.debut; z <= r.fin; z++) if (save.badges.includes(z)) faits++;
  const total = r.fin - r.debut + 1;
  const ouvert = save.chests.includes(ri);
  return { faits: faits, total: total, ouvert: ouvert, pret: faits === total && !ouvert };
};
ROXPY.coffresPrets = function (save) {
  return ROXPY.REGIONS.filter(function (_, ri) { return ROXPY.coffre(save, ri).pret; }).length;
};
