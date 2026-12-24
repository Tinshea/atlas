import { badRequest } from '../lib/http.js';

/**
 * Règles d'écriture de l'univers du savoir.
 *
 * Fonctions pures, donc testables sans base. Le serveur ne connaît ni la
 * liste des livres ni celle des paysages : elles vivent dans
 * `frontend/public/savoir/`, et les recopier ici donnerait deux listes à
 * tenir d'accord. Il borne la FORME — assez pour qu'un client défaillant
 * ne remplisse pas la base.
 */
const KEY = /^[a-z][a-z0-9-]{0,39}$/;
const NOTE = /^n-([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$/;
const REF = /^[a-z0-9-]{1,40}$/;
export const MAX_BYTES = 64 * 1024;
export const MAX_NOTE = 2000;

export function savoirKey(raw) {
  const key = String(raw ?? '');
  if (!KEY.test(key)) throw badRequest('Clé invalide.');
  return key;
}

/** L'identifiant de la note que désigne une clé `n-…`, ou `null`. */
export function noteId(key) {
  if (!key.startsWith('n-')) return null;
  const m = NOTE.exec(key);
  if (!m) throw badRequest('Identifiant de note invalide.');
  return m[1];
}

export function savoirData(raw) {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    throw badRequest('Le contenu doit être un objet.');
  }
  const json = JSON.stringify(raw);
  if (Buffer.byteLength(json) > MAX_BYTES) {
    throw badRequest(`Contenu trop volumineux (${MAX_BYTES / 1024} Ko au plus).`);
  }
  return json;
}

const ref = (v) => (REF.test(String(v ?? '')) ? String(v) : null);

/** Note du monde → colonnes de la table `notes`. */
export function noteRow(data) {
  savoirData(data);
  const body = String(data.b ?? '').trim();
  if (!body) throw badRequest('Une note vide n’a rien à dire.');
  if (body.length > MAX_NOTE) throw badRequest(`Une note ne peut pas dépasser ${MAX_NOTE} caractères.`);
  const d = data.d;
  const placed = Array.isArray(d) && d.length === 3 && d.every((x) => Number.isFinite(x) && Math.abs(x) <= 1);
  // Une date absente, future ou illisible devient « maintenant » : elle
  // sert à trier, et une note venue de l'an 3000 resterait en tête.
  const at = Number(data.at);
  return {
    body,
    pinned: Boolean(data.e),
    planet: ref(data.p),
    book: ref(data.o),
    place: placed ? JSON.stringify(d) : null,
    createdAt: new Date(at > 0 && at <= Date.now() ? at : Date.now()),
  };
}

/** Et l'inverse. Une note d'avant l'univers n'a pas de planète. */
export const noteItem = (r) => ({
  key: `n-${r.id}`,
  data: {
    t: 'note', b: r.body, p: r.planet ?? '', o: r.book ?? null,
    e: r.pinned ? 1 : 0, at: new Date(r.created_at).getTime(), d: r.place ?? null,
  },
});
