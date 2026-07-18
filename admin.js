'use strict';

/* Hash SHA-256 du mot de passe admin — vérification côté navigateur uniquement. */
const ADMIN_PASSWORD_HASH = '133070a4b9716831b0e86ccf893a1fde413980eb3bc876fe964e7426ad582af5';
const SESSION_KEY = 'admin_unlocked';

async function sha256Hex(text) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

async function tenterConnexion() {
  const input = document.getElementById('admin-password').value;
  const errBox = document.getElementById('login-error');
  const hash = await sha256Hex(input);
  if (hash === ADMIN_PASSWORD_HASH) {
    sessionStorage.setItem(SESSION_KEY, '1');
    errBox.className = 'result';
    afficherDashboard();
  } else {
    errBox.className = 'result show error';
    errBox.textContent = 'Mot de passe incorrect.';
  }
}

const STAT_LABELS = {
  visite: 'Visites du site',
  pseudo: 'Recherches de pseudonyme',
  dork: 'Requêtes dork construites',
  image: "Recherches d'image inversée",
  exif: 'Analyses EXIF effectuées',
  ip: 'Géolocalisations IP',
  domaine: 'Fiches domaine consultées',
};

async function chargerStats() {
  const container = document.getElementById('stats-grid');
  container.innerHTML = '<p class="hint">Chargement des statistiques…</p>';
  const entries = Object.entries(STAT_LABELS);
  const results = await Promise.all(entries.map(([key]) => getStat(key)));
  container.innerHTML = '';
  entries.forEach(([, label], i) => {
    const val = results[i];
    const card = document.createElement('div');
    card.className = 'stat-card';
    card.innerHTML = `<div class="stat-value">${val === null ? '—' : val}</div><div class="stat-label">${label}</div>`;
    container.appendChild(card);
  });
}

const RESSOURCES_AVANCEES = [
  {
    categorie: 'Bases de données de fuites',
    liens: [
      { nom: 'Have I Been Pwned', href: 'https://haveibeenpwned.com' },
      { nom: 'DeHashed', href: 'https://dehashed.com' },
      { nom: 'Intelligence X', href: 'https://intelx.io' },
      { nom: 'LeakCheck', href: 'https://leakcheck.io' },
    ],
  },
  {
    categorie: 'Reconnaissance réseau avancée',
    liens: [
      { nom: 'GreyNoise', href: 'https://viz.greynoise.io' },
      { nom: 'urlscan.io', href: 'https://urlscan.io' },
      { nom: 'ZoomEye', href: 'https://www.zoomeye.org' },
      { nom: 'FullHunt', href: 'https://fullhunt.io' },
      { nom: 'BuiltWith', href: 'https://builtwith.com' },
      { nom: 'WiGLE (réseaux Wi-Fi)', href: 'https://wigle.net' },
    ],
  },
  {
    categorie: 'Frameworks & méthodologie',
    liens: [
      { nom: 'OSINT Framework', href: 'https://osintframework.com' },
      { nom: 'IntelTechniques (Michael Bazzell)', href: 'https://inteltechniques.com' },
      { nom: "Bellingcat's Online Investigation Toolkit", href: 'https://bellingcat.gitbook.io/toolkit' },
      { nom: 'OSINT Curious', href: 'https://osintcurio.us' },
    ],
  },
  {
    categorie: 'Outils logiciels professionnels',
    liens: [
      { nom: 'Maltego', href: 'https://www.maltego.com' },
      { nom: 'SpiderFoot', href: 'https://www.spiderfoot.net' },
      { nom: 'Recon-ng (GitHub)', href: 'https://github.com/lanmaster53/recon-ng' },
      { nom: 'theHarvester (GitHub)', href: 'https://github.com/laramies/theHarvester' },
    ],
  },
];

function afficherRessourcesAvancees() {
  const container = document.getElementById('ressources-avancees');
  container.innerHTML = '';
  RESSOURCES_AVANCEES.forEach((cat) => {
    const wrap = document.createElement('div');
    wrap.className = 'annuaire-cat';
    const h3 = document.createElement('h3');
    h3.textContent = cat.categorie;
    wrap.appendChild(h3);
    const linksWrap = document.createElement('div');
    linksWrap.className = 'annuaire-links';
    cat.liens.forEach((l) => {
      const a = document.createElement('a');
      a.href = l.href;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = l.nom;
      linksWrap.appendChild(a);
    });
    wrap.appendChild(linksWrap);
    container.appendChild(wrap);
  });
}

function afficherDashboard() {
  document.getElementById('login-screen').style.display = 'none';
  document.getElementById('dashboard-screen').style.display = 'block';
  chargerStats();
  afficherRessourcesAvancees();
}

document.addEventListener('DOMContentLoaded', () => {
  if (sessionStorage.getItem(SESSION_KEY) === '1') {
    afficherDashboard();
  }
  document.getElementById('admin-login-btn').addEventListener('click', tenterConnexion);
  document.getElementById('admin-password').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') tenterConnexion();
  });
  document.getElementById('refresh-stats-btn').addEventListener('click', chargerStats);
  document.getElementById('admin-logout-btn').addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    location.reload();
  });
});
