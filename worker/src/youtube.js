// Les dernières vidéos de la chaîne du Racing Club Podcast, pour relier une miniature à son épisode sans
// recopier le lien à la main (lot L-racing-club-podcast, demandé par Guillaume le 12/12/2026).
// Source : le flux public de la chaîne (le même que lisent les lecteurs de flux), sans clé ni compte.
// Il ne donne que les 15 dernières vidéos, Shorts compris (écartés ici) : assez pour la miniature de la semaine.

export const CHAINE = 'UCpT5R-xZ_tFNgVAh0SCgR7g';   // @LeRacingClubPodcast
const FLUX = `https://www.youtube.com/feeds/videos.xml?channel_id=${CHAINE}`;
const ID = /^[A-Za-z0-9_-]{11}$/;

export async function dernieresVideos() {
  let r;
  try { r = await fetch(FLUX, { headers: { 'Accept': 'application/atom+xml, application/xml' }, cf: { cacheTtl: 600 } }); }
  catch { return null; }
  if (!r.ok) return null;
  return lireFlux(await r.text());
}

// Le flux est de l'Atom : une <entry> par vidéo, la plus récente d'abord.
export function lireFlux(xml) {
  const videos = [];
  for (const [, entree] of String(xml).matchAll(/<entry>([\s\S]*?)<\/entry>/g)) {
    const id = (entree.match(/<yt:videoId>([^<]+)<\/yt:videoId>/) || [])[1];
    if (!id || !ID.test(id)) continue;
    // Les Shorts (extraits) ne sont pas des épisodes : le flux les signale par leur adresse /shorts/.
    if (/<link[^>]+href="https:\/\/www\.youtube\.com\/shorts\//.test(entree)) continue;
    const titre = texte((entree.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
    const publiee = Date.parse((entree.match(/<published>([^<]+)<\/published>/) || [])[1] || '');
    videos.push({
      id,
      titre: titre.slice(0, 200),
      publiee: Number.isFinite(publiee) ? Math.floor(publiee / 1000) : null,
      lien: `https://www.youtube.com/watch?v=${id}`,
      vignette: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
    });
  }
  return videos;
}

// L'identifiant de vidéo d'un lien YouTube (watch?v=, youtu.be/, shorts/, live/), sinon null.
export function idVideo(lien) {
  let u;
  try { u = new URL(lien); } catch { return null; }
  const hote = u.hostname.replace(/^(www|m)\./, '');
  let id = null;
  if (hote === 'youtu.be') id = u.pathname.slice(1);
  else if (hote === 'youtube.com') id = u.searchParams.get('v') || (u.pathname.match(/^\/(?:shorts|live|embed)\/([^/]+)/) || [])[1];
  return id && ID.test(id) ? id : null;
}

function texte(s) {
  return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    // un seul passage : « &amp;lt; » donne « &lt; », pas « < »
    .replace(/&#(\d{1,7});|&#x([0-9a-f]{1,6});|&(lt|gt|quot|apos|amp);/gi, (tout, dec, hex, nom) => {
      if (nom) return { lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' }[nom.toLowerCase()];
      const n = dec ? Number(dec) : parseInt(hex, 16);
      return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : tout;
    })
    .replace(/\s+/g, ' ').trim();
}
