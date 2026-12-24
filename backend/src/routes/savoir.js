import { Router } from 'express';
import { query } from '../db.js';
import { asyncHandler, notFound, userOf } from '../lib/http.js';
import {
  noteId, noteItem, noteRow, savoirData, savoirKey,
} from '../services/savoir.js';

export const savoirRouter = Router();

/**
 * L'univers du savoir : livres compris, planètes fondées, notes.
 *
 * Le client ne voit qu'une liste de clés et de contenus. Les notes
 * (`n-…`) sont pourtant rangées dans leur table d'origine : celles du
 * Carnet y étaient déjà, et `/api/notes` continue de les servir.
 */

/** GET /api/savoir */
savoirRouter.get('/', asyncHandler(async (req, res) => {
  const user = [userOf(req)];
  const [items, notes] = await Promise.all([
    query('SELECT item_key AS key, data FROM savoir_items WHERE user_id = $1 ORDER BY item_key', user),
    query(
      `SELECT id, body, pinned, planet, book, place, created_at
         FROM notes WHERE user_id = $1 ORDER BY created_at`,
      user,
    ),
  ]);
  res.json({ items: [...items.rows, ...notes.rows.map(noteItem)] });
}));

/** PUT /api/savoir/:key — crée ou remplace. */
savoirRouter.put('/:key', asyncHandler(async (req, res) => {
  const key = savoirKey(req.params.key);
  const id = noteId(key);

  if (id) {
    const n = noteRow(req.body?.data ?? {});
    // L'identifiant vient du client : la clause `WHERE` interdit de
    // réécrire la note d'un autre compte en devinant le sien.
    const { rowCount } = await query(
      `INSERT INTO notes (id, user_id, body, pinned, planet, book, place, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8)
       ON CONFLICT (id) DO UPDATE
         SET body = EXCLUDED.body, pinned = EXCLUDED.pinned, planet = EXCLUDED.planet,
             book = EXCLUDED.book, place = EXCLUDED.place
         WHERE notes.user_id = EXCLUDED.user_id`,
      [id, userOf(req), n.body, n.pinned, n.planet, n.book, n.place, n.createdAt],
    );
    if (!rowCount) throw notFound('Note introuvable.');
    return res.status(204).end();
  }

  await query(
    `INSERT INTO savoir_items (user_id, item_key, data) VALUES ($1, $2, $3::jsonb)
     ON CONFLICT (user_id, item_key)
       DO UPDATE SET data = EXCLUDED.data, updated_at = now()`,
    [userOf(req), key, savoirData(req.body?.data)],
  );
  return res.status(204).end();
}));

/**
 * DELETE /api/savoir/:key
 *
 * Effacer ce qui n'existe pas réussit : après une coupure, le client
 * rejoue ses écritures, et un 404 bloquerait sa file pour rien.
 */
savoirRouter.delete('/:key', asyncHandler(async (req, res) => {
  const key = savoirKey(req.params.key);
  const id = noteId(key);
  if (id) await query('DELETE FROM notes WHERE id = $1 AND user_id = $2', [id, userOf(req)]);
  else await query('DELETE FROM savoir_items WHERE user_id = $1 AND item_key = $2', [userOf(req), key]);
  res.status(204).end();
}));
