// Les images des miniatures, rangées dans la base (lot L-racing-club-podcast, DS-010, migration 0003).
// Partagé par le programme des votes (la page publique) et le back-office (ses vignettes).

const NOM = /^[a-z0-9-]{1,40}\.webp$/;

// GET /img/<nom> : un nom ne désigne jamais qu'une seule image, d'où une garde d'un an par le navigateur.
export async function servirImage(env, chemin) {
  const nom = decodeURIComponent(chemin.slice('/img/'.length));
  if (!NOM.test(nom)) return null;
  const r = await env.DB.prepare('SELECT donnees FROM images WHERE nom = ?').bind(nom).first();
  if (!r) return null;
  return new Response(new Uint8Array(r.donnees), {
    headers: {
      'Content-Type': 'image/webp',
      'Cache-Control': 'public, max-age=31536000, immutable',
      // la page recopie les images dans « Partager mon podium » (DS-011) : sans cet en-tête, le navigateur
      // refuse d'exporter un canvas qui contient une image d'un autre site. Images publiques : « * » suffit,
      // et la réponse gardée un an reste la même quelle que soit la page qui la demande.
      'Access-Control-Allow-Origin': '*',
      'X-Content-Type-Options': 'nosniff',
    },
  });
}
