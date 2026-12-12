// Essai des outils de connexion du back-office (src/connexion.js), sans réseau ni programme lancé.
// Usage : node test/connexion.mjs
import {
  SESSION_DUREE, creerSession, empreinteAdresse, lireCookie, motDePasseJuste, pageConnexion, sessionValide,
} from '../src/connexion.js';

let ok = 0, ko = 0;
const verifier = (nom, cond) => { if (cond) { ok++; console.log('  ✔ ' + nom); } else { ko++; console.log('  ✘ ' + nom); } };

const SECRET = 'un-mot-de-passe-assez-long', T = 1_800_000_000;

console.log('\nMot de passe');
verifier('bon mot de passe accepté', await motDePasseJuste(SECRET, SECRET));
verifier('mauvais mot de passe refusé', !await motDePasseJuste(SECRET, 'un-mot-de-passe-assez-lonG'));
verifier('début du mot de passe refusé', !await motDePasseJuste(SECRET, SECRET.slice(0, -1)));
verifier('vide refusé', !await motDePasseJuste(SECRET, ''));
verifier('absent refusé', !await motDePasseJuste(SECRET, null));
verifier('trop long refusé', !await motDePasseJuste(SECRET, 'x'.repeat(201)));

console.log('\nSession');
const s = await creerSession(SECRET, T);
verifier('session neuve valide', await sessionValide(SECRET, s, T));
verifier('encore valide juste avant la fin', await sessionValide(SECRET, s, T + SESSION_DUREE - 1));
verifier('finie après 30 jours', !await sessionValide(SECRET, s, T + SESSION_DUREE));
verifier('refusée après changement du mot de passe', !await sessionValide('un-autre-mot-de-passe-long', s, T));
const [fin, sig] = s.split('.');
verifier('fin repoussée à la main : refusée', !await sessionValide(SECRET, `${Number(fin) + 3600}.${sig}`, T));
verifier('fin trop lointaine : refusée', !await sessionValide(SECRET, await creerSession(SECRET, T + SESSION_DUREE), T));
verifier('signature changée : refusée', !await sessionValide(SECRET, `${fin}.${sig.replace(/^./, c => c === 'a' ? 'b' : 'a')}`, T));
verifier('texte quelconque refusé', !await sessionValide(SECRET, 'pas-une-session', T));
verifier('absente refusée', !await sessionValide(SECRET, null, T));

console.log('\nCookie, adresse, page');
const req = c => new Request('https://x.example/', { headers: c ? { Cookie: c } : {} });
verifier('cookie lu parmi d\'autres', lireCookie(req('a=1; rc_session=abc.def; b=2'), 'rc_session') === 'abc.def');
verifier('cookie absent : rien', lireCookie(req('a=1'), 'rc_session') === null && lireCookie(req(), 'rc_session') === null);
verifier('nom voisin ignoré', lireCookie(req('xrc_session=1'), 'rc_session') === null);
const e1 = await empreinteAdresse(SECRET, '203.0.113.5');
verifier('adresse gardée en empreinte, stable', e1 === await empreinteAdresse(SECRET, '203.0.113.5') && !e1.includes('203'));
verifier('deux adresses, deux empreintes', e1 !== await empreinteAdresse(SECRET, '203.0.113.6'));
verifier('message de la page échappé', pageConnexion('<b>x</b>').includes('&lt;b&gt;x&lt;/b&gt;'));

console.log(`\n${ok} vérifications réussies, ${ko} en échec.`);
process.exit(ko ? 1 : 0);
