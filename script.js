'use strict';

/* ============================================
   TABS
   ============================================ */
document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

if (typeof trackEvent === 'function') trackEvent('visite');

/* ============================================
   PSEUDONYMES — génération de liens de profil
   ============================================ */
const PLATEFORMES = [
  { nom: 'X / Twitter', url: (u) => `https://twitter.com/${u}` },
  { nom: 'Instagram', url: (u) => `https://instagram.com/${u}` },
  { nom: 'Facebook', url: (u) => `https://facebook.com/${u}` },
  { nom: 'GitHub', url: (u) => `https://github.com/${u}` },
  { nom: 'GitLab', url: (u) => `https://gitlab.com/${u}` },
  { nom: 'Reddit', url: (u) => `https://reddit.com/user/${u}` },
  { nom: 'TikTok', url: (u) => `https://tiktok.com/@${u}` },
  { nom: 'YouTube', url: (u) => `https://youtube.com/@${u}` },
  { nom: 'LinkedIn', url: (u) => `https://linkedin.com/in/${u}` },
  { nom: 'Pinterest', url: (u) => `https://pinterest.com/${u}` },
  { nom: 'Twitch', url: (u) => `https://twitch.tv/${u}` },
  { nom: 'Steam', url: (u) => `https://steamcommunity.com/id/${u}` },
  { nom: 'Telegram', url: (u) => `https://t.me/${u}` },
  { nom: 'VK', url: (u) => `https://vk.com/${u}` },
  { nom: 'Medium', url: (u) => `https://medium.com/@${u}` },
  { nom: 'DeviantArt', url: (u) => `https://${u}.deviantart.com` },
  { nom: 'SoundCloud', url: (u) => `https://soundcloud.com/${u}` },
  { nom: 'Spotify', url: (u) => `https://open.spotify.com/user/${u}` },
  { nom: 'Keybase', url: (u) => `https://keybase.io/${u}` },
  { nom: 'npm', url: (u) => `https://www.npmjs.com/~${u}` },
  { nom: 'PyPI', url: (u) => `https://pypi.org/user/${u}` },
  { nom: 'Hacker News', url: (u) => `https://news.ycombinator.com/user?id=${u}` },
  { nom: 'Product Hunt', url: (u) => `https://www.producthunt.com/@${u}` },
  { nom: 'Behance', url: (u) => `https://www.behance.net/${u}` },
  { nom: 'Dribbble', url: (u) => `https://dribbble.com/${u}` },
  { nom: 'About.me', url: (u) => `https://about.me/${u}` },
];

function genererLiensPseudo() {
  const input = document.getElementById('pseudo-input').value.trim();
  const container = document.getElementById('pseudo-result');
  container.innerHTML = '';
  if (!input) return;
  trackEvent('pseudo');
  const encoded = encodeURIComponent(input);
  PLATEFORMES.forEach((p) => {
    const a = document.createElement('a');
    a.href = p.url(encoded);
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = p.nom;
    container.appendChild(a);
  });
}

/* ============================================
   GOOGLE DORKS
   ============================================ */
function construireRequeteDork() {
  const keywords = document.getElementById('dork-keywords').value.trim();
  const site = document.getElementById('dork-site').value.trim();
  const filetype = document.getElementById('dork-filetype').value.trim();
  const intitle = document.getElementById('dork-intitle').value.trim();
  const inurl = document.getElementById('dork-inurl').value.trim();
  const exclude = document.getElementById('dork-exclude').value.trim();

  const parts = [];
  if (keywords) parts.push(keywords);
  if (site) parts.push(`site:${site}`);
  if (filetype) parts.push(`filetype:${filetype}`);
  if (intitle) parts.push(`intitle:"${intitle}"`);
  if (inurl) parts.push(`inurl:${inurl}`);
  if (exclude) {
    exclude.split(',').map((t) => t.trim()).filter(Boolean).forEach((t) => parts.push(`-${t}`));
  }
  return parts.join(' ');
}

function construireDork() {
  const query = construireRequeteDork();
  const box = document.getElementById('dork-result');
  if (!query) {
    box.className = 'result show error';
    box.textContent = 'Renseignez au moins un champ pour construire une requête.';
    return;
  }
  trackEvent('dork');
  const encoded = encodeURIComponent(query);
  box.className = 'result show success';
  box.innerHTML =
    `Requête : <strong>${escapeHtml(query)}</strong>\n\n` +
    `<a href="https://www.google.com/search?q=${encoded}" target="_blank" rel="noopener noreferrer">→ Ouvrir dans Google</a>\n` +
    `<a href="https://www.bing.com/search?q=${encoded}" target="_blank" rel="noopener noreferrer">→ Ouvrir dans Bing</a>\n` +
    `<a href="https://duckduckgo.com/?q=${encoded}" target="_blank" rel="noopener noreferrer">→ Ouvrir dans DuckDuckGo</a>`;
}

document.querySelectorAll('.preset-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById('dork-keywords').value = btn.dataset.keywords || '';
    document.getElementById('dork-site').value = btn.dataset.site || '';
    document.getElementById('dork-filetype').value = btn.dataset.filetype || '';
    document.getElementById('dork-intitle').value = btn.dataset.intitle || '';
    document.getElementById('dork-inurl').value = btn.dataset.inurl || '';
    construireDork();
  });
});

/* ============================================
   RECHERCHE D'IMAGE INVERSÉE (par URL)
   ============================================ */
function rechercheImageInversee() {
  const url = document.getElementById('img-url').value.trim();
  const container = document.getElementById('img-url-result');
  container.innerHTML = '';
  if (!url) return;
  trackEvent('image');
  const encoded = encodeURIComponent(url);
  const moteurs = [
    { nom: 'Google Lens', href: `https://lens.google.com/uploadbyurl?url=${encoded}` },
    { nom: 'Yandex Images', href: `https://yandex.com/images/search?rpt=imageview&url=${encoded}` },
    { nom: 'Bing Images', href: `https://www.bing.com/images/search?view=detailv2&iss=sbiupload&sbisrc=UrlPaste&q=imgurl:${encoded}` },
    { nom: 'TinEye', href: `https://tineye.com/search?url=${encoded}` },
  ];
  moteurs.forEach((m) => {
    const a = document.createElement('a');
    a.href = m.href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = m.nom;
    container.appendChild(a);
  });
}

/* ============================================
   ANALYSE EXIF (parsing JPEG/TIFF minimal, 100% local)
   ============================================ */
const EXIF_TAGS = {
  0x010f: 'Fabricant',
  0x0110: 'Modèle',
  0x0112: 'Orientation',
  0x0132: 'Date de modification',
  0x9003: 'Date de prise de vue',
  0x829a: "Temps d'exposition",
  0x829d: 'Ouverture (f/)',
  0x8827: 'ISO',
};

function lireChaine(view, offset, length) {
  let s = '';
  for (let i = 0; i < length; i++) {
    const c = view.getUint8(offset + i);
    if (c === 0) break;
    s += String.fromCharCode(c);
  }
  return s;
}

function parseTiff(view, tiffStart) {
  const byteOrder = view.getUint16(tiffStart);
  const little = byteOrder === 0x4949;
  const get16 = (o) => view.getUint16(o, little);
  const get32 = (o) => view.getUint32(o, little);
  const TYPE_SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

  function readIFD(ifdOffset) {
    const tags = {};
    const numEntries = get16(ifdOffset);
    for (let i = 0; i < numEntries; i++) {
      const entryOffset = ifdOffset + 2 + i * 12;
      const tag = get16(entryOffset);
      const type = get16(entryOffset + 2);
      const count = get32(entryOffset + 4);
      const typeSize = TYPE_SIZE[type] || 1;
      const totalSize = typeSize * count;
      const valuePos = entryOffset + 8;
      const dataOffset = totalSize <= 4 ? valuePos : tiffStart + get32(valuePos);
      let value = null;
      if (type === 2) {
        value = lireChaine(view, dataOffset, count).trim();
      } else if (type === 3) {
        value = count === 1 ? get16(dataOffset) : Array.from({ length: count }, (_, k) => get16(dataOffset + k * 2));
      } else if (type === 4) {
        value = count === 1 ? get32(dataOffset) : Array.from({ length: count }, (_, k) => get32(dataOffset + k * 4));
      } else if (type === 5) {
        const readRational = (o) => get32(o) / get32(o + 4);
        value = count === 1 ? readRational(dataOffset) : Array.from({ length: count }, (_, k) => readRational(dataOffset + k * 8));
      }
      tags[tag] = value;
    }
    return tags;
  }

  const firstIFDOffset = get32(tiffStart + 4);
  const tags = readIFD(tiffStart + firstIFDOffset);

  if (tags[0x8769] !== undefined) {
    Object.assign(tags, readIFD(tiffStart + tags[0x8769]));
  }

  let gps = null;
  if (tags[0x8825] !== undefined) {
    gps = readIFD(tiffStart + tags[0x8825]);
  }

  return { tags, gps };
}

function parseExif(buffer) {
  const view = new DataView(buffer);
  if (view.getUint16(0) !== 0xffd8) return null;
  let offset = 2;
  const length = view.byteLength;
  while (offset < length - 4) {
    if (view.getUint8(offset) !== 0xff) break;
    const marker = view.getUint8(offset + 1);
    if (marker === 0xd8 || marker === 0xd9) {
      offset += 2;
      continue;
    }
    const segLength = view.getUint16(offset + 2);
    if (marker === 0xe1 && lireChaine(view, offset + 4, 4) === 'Exif') {
      return parseTiff(view, offset + 4 + 6);
    }
    if (marker === 0xda) break; // start of scan, no more metadata
    offset += 2 + segLength;
  }
  return null;
}

function gpsVersDecimal(dms, ref) {
  if (!dms || dms.length !== 3) return null;
  let dec = dms[0] + dms[1] / 60 + dms[2] / 3600;
  if (ref === 'S' || ref === 'W') dec = -dec;
  return dec;
}

function analyserExif(event) {
  const file = event.target.files[0];
  const box = document.getElementById('exif-result');
  const preview = document.getElementById('exif-preview');
  box.className = 'result show';
  if (!file) return;

  const objectUrl = URL.createObjectURL(file);
  preview.src = objectUrl;
  preview.style.display = 'block';

  const reader = new FileReader();
  reader.onload = () => {
    let lignes = [];
    try {
      const parsed = parseExif(reader.result);
      if (!parsed) {
        box.className = 'result show error';
        box.textContent = "Aucune métadonnée EXIF trouvée dans ce fichier (image recompressée, PNG, capture d'écran, ou métadonnées déjà supprimées).";
        return;
      }
      const { tags, gps } = parsed;
      Object.entries(EXIF_TAGS).forEach(([hex, label]) => {
        const val = tags[Number(hex)];
        if (val !== undefined && val !== null && val !== '') {
          lignes.push(`${label} : ${val}`);
        }
      });
      if (gps && gps[2] && gps[4]) {
        const lat = gpsVersDecimal(gps[2], gps[1]);
        const lon = gpsVersDecimal(gps[4], gps[3]);
        if (lat !== null && lon !== null) {
          lignes.push(`Coordonnées GPS : ${lat.toFixed(6)}, ${lon.toFixed(6)}`);
          lignes.push(`→ Voir sur la carte : https://www.google.com/maps?q=${lat.toFixed(6)},${lon.toFixed(6)}`);
        }
      }
      box.className = lignes.length ? 'result show success' : 'result show error';
      box.textContent = lignes.length ? lignes.join('\n') : "Fichier EXIF présent mais aucune donnée exploitable détectée.";
      if (lignes.length) trackEvent('exif');
    } catch (e) {
      box.className = 'result show error';
      box.textContent = "Impossible d'analyser ce fichier : " + e.message;
    }
  };
  reader.readAsArrayBuffer(file);
}

/* ============================================
   IP LOOKUP (ipapi.co)
   ============================================ */
async function lookupIp() {
  const ip = document.getElementById('ip-input').value.trim();
  const box = document.getElementById('ip-result');
  box.className = 'result show';
  box.textContent = 'Recherche en cours…';
  try {
    const endpoint = ip ? `https://ipapi.co/${encodeURIComponent(ip)}/json/` : 'https://ipapi.co/json/';
    const res = await fetch(endpoint);
    const data = await res.json();
    if (data.error) {
      box.className = 'result show error';
      box.textContent = 'Erreur : ' + (data.reason || 'requête invalide.');
      return;
    }
    const lignes = [
      `IP : ${data.ip}`,
      `Ville : ${data.city || '—'}`,
      `Région : ${data.region || '—'}`,
      `Pays : ${data.country_name || '—'}`,
      `Fournisseur (org) : ${data.org || '—'}`,
      `ASN : ${data.asn || '—'}`,
      `Fuseau horaire : ${data.timezone || '—'}`,
      `Coordonnées : ${data.latitude}, ${data.longitude}`,
      `→ Voir sur la carte : https://www.google.com/maps?q=${data.latitude},${data.longitude}`,
    ];
    box.className = 'result show success';
    box.textContent = lignes.join('\n');
    trackEvent('ip');
  } catch (e) {
    box.className = 'result show error';
    box.textContent = "Échec de la requête réseau. Réessayez plus tard, ou consultez manuellement : https://ipinfo.io/" + encodeURIComponent(ip);
  }
}

/* ============================================
   DOMAIN LOOKUP (RDAP)
   ============================================ */
async function lookupDomain() {
  const domain = document.getElementById('domain-input').value.trim();
  const box = document.getElementById('domain-result');
  box.className = 'result show';
  if (!domain) return;
  box.textContent = 'Recherche en cours…';
  try {
    const res = await fetch(`https://rdap.org/domain/${encodeURIComponent(domain)}`);
    if (!res.ok) throw new Error('domaine introuvable via RDAP (statut ' + res.status + ')');
    const data = await res.json();
    const lignes = [];
    lignes.push(`Nom : ${data.ldhName || domain}`);
    if (Array.isArray(data.status)) lignes.push(`Statut : ${data.status.join(', ')}`);
    if (Array.isArray(data.nameservers)) {
      lignes.push(`Serveurs DNS : ${data.nameservers.map((n) => n.ldhName).join(', ')}`);
    }
    if (Array.isArray(data.events)) {
      data.events.forEach((ev) => {
        lignes.push(`${ev.eventAction} : ${ev.eventDate}`);
      });
    }
    if (Array.isArray(data.entities)) {
      data.entities.forEach((ent) => {
        if (Array.isArray(ent.roles) && ent.roles.includes('registrar')) {
          const nameEl = ent.vcardArray && ent.vcardArray[1] && ent.vcardArray[1].find((v) => v[0] === 'fn');
          if (nameEl) lignes.push(`Registrar : ${nameEl[3]}`);
        }
      });
    }
    box.className = 'result show success';
    box.textContent = lignes.join('\n') + `\n\n→ Fiche complète : https://who.is/whois/${encodeURIComponent(domain)}`;
    trackEvent('domaine');
  } catch (e) {
    box.className = 'result show error';
    box.textContent = `Recherche RDAP indisponible pour ce domaine.\n→ Consultez manuellement : https://who.is/whois/${encodeURIComponent(domain)}`;
  }
}

/* ============================================
   ANNUAIRE D'OUTILS OSINT
   ============================================ */
const ANNUAIRE = [
  {
    categorie: 'Personnes',
    liens: [
      { nom: 'LinkedIn', href: 'https://www.linkedin.com/search/results/people/' },
      { nom: 'Pipl', href: 'https://pipl.com' },
      { nom: 'TruePeopleSearch', href: 'https://www.truepeoplesearch.com' },
      { nom: 'Annuaire inversé (Pages Jaunes)', href: 'https://www.pagesjaunes.fr' },
    ],
  },
  {
    categorie: 'Entreprises',
    liens: [
      { nom: 'Societe.com', href: 'https://www.societe.com' },
      { nom: 'Infogreffe', href: 'https://www.infogreffe.fr' },
      { nom: 'OpenCorporates', href: 'https://opencorporates.com' },
      { nom: 'Pappers', href: 'https://www.pappers.fr' },
    ],
  },
  {
    categorie: 'Domaines & Infrastructure',
    liens: [
      { nom: 'Shodan', href: 'https://www.shodan.io' },
      { nom: 'Censys', href: 'https://search.censys.io' },
      { nom: 'crt.sh (certificats SSL)', href: 'https://crt.sh' },
      { nom: 'SecurityTrails', href: 'https://securitytrails.com' },
      { nom: 'VirusTotal', href: 'https://www.virustotal.com' },
      { nom: 'DNSdumpster', href: 'https://dnsdumpster.com' },
    ],
  },
  {
    categorie: 'Images & Vidéos',
    liens: [
      { nom: 'Google Images', href: 'https://images.google.com' },
      { nom: 'Yandex Images', href: 'https://yandex.com/images' },
      { nom: 'TinEye', href: 'https://tineye.com' },
      { nom: 'InVID/WeVerify (vidéo)', href: 'https://weverify.eu/verification-plugin/' },
    ],
  },
  {
    categorie: 'Archives & Historique',
    liens: [
      { nom: 'Wayback Machine', href: 'https://web.archive.org' },
      { nom: 'Archive.today', href: 'https://archive.ph' },
      { nom: 'Google Cache (via texte)', href: 'https://cachedview.nl' },
    ],
  },
  {
    categorie: 'Réseaux sociaux (recherche)',
    liens: [
      { nom: 'Social Searcher', href: 'https://www.social-searcher.com' },
      { nom: 'Sherlock (outil GitHub)', href: 'https://github.com/sherlock-project/sherlock' },
    ],
  },
];

function afficherAnnuaire() {
  const container = document.getElementById('annuaire-content');
  container.innerHTML = '';
  ANNUAIRE.forEach((cat) => {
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

afficherAnnuaire();
