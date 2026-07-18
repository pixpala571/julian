'use strict';

/* Compteur de statistiques anonyme, sans compte ni backend (api.countapi.xyz).
   Le namespace est aléatoire pour éviter les collisions/altérations par des tiers. */
const STATS_NAMESPACE = 'julian-osint-e6b566c4aa20';

function trackEvent(key) {
  fetch(`https://api.countapi.xyz/hit/${STATS_NAMESPACE}/${encodeURIComponent(key)}`).catch(() => {});
}

async function getStat(key) {
  try {
    const res = await fetch(`https://api.countapi.xyz/get/${STATS_NAMESPACE}/${encodeURIComponent(key)}`);
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.value === 'number' ? data.value : 0;
  } catch (e) {
    return null;
  }
}
