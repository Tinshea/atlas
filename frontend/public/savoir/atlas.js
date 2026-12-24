/* Le pont entre l'univers du savoir et Atlas.
   L'application a été écrite pour un autre hébergement, où elle demande sa base par
   `window.claude.use('db')`. Ce fichier lui rend la même interface, servie par l'API d'Atlas :
   le reste du dossier peut donc être mis à jour sans être retouché.

   Hors ligne, chaque écriture attend dans le navigateur et repart au prochain chargement,
   AVANT la lecture : sans cet ordre, l'état du serveur effacerait ce qu'on vient d'apprendre. */
(() => {
  const FILE = 'atlas-savoir-attente';
  const LIEU = 'atlas-savoir-lieu';
  const lire = () => { try { return JSON.parse(localStorage.getItem(FILE)) || {}; } catch { return {}; } };
  const ecrire = (f) => { try { localStorage.setItem(FILE, JSON.stringify(f)); } catch { /* stockage plein ou refusé */ } };

  async function appel(chemin, options = {}) {
    const res = await fetch(`/api/savoir${chemin}`, {
      headers: { 'Content-Type': 'application/json' }, credentials: 'include', ...options,
    });
    if (res.status === 401) {
      // C'est la coquille qui sait montrer l'écran de connexion.
      try { parent.dispatchEvent(new parent.CustomEvent('forgefit:session-required')); } catch { /* ouvert seul */ }
    }
    if (!res.ok) { const e = new Error(`HTTP ${res.status}`); e.status = res.status; throw e; }
    return res.status === 204 ? null : res.json();
  }

  // Une seule vidange à la fois : deux écritures rapides sur le même livre
  // doivent arriver dans l'ordre où elles ont été faites.
  let vidange = null;
  const vider = () => {
    vidange ??= (async () => {
      // Sans cette attente, une file vide finit la fonction AVANT que sa
      // promesse soit rangée : `vidange` resterait pleine pour toujours, et
      // plus rien ne partirait avant un rechargement.
      await null;
      try {
        for (;;) {
          const f = lire();
          const cle = Object.keys(f)[0];
          if (!cle) return;
          const op = f[cle];
          try {
            await appel(`/${cle}`, op.d === null
              ? { method: 'DELETE' }
              : { method: 'PUT', body: JSON.stringify({ data: op.d }) });
          } catch (e) {
            // Une donnée refusée le sera toujours : la garder bloquerait la file.
            if (!(e.status === 400 || e.status === 413)) throw e;
          }
          const g = lire();
          if (g[cle]?.n === op.n) { delete g[cle]; ecrire(g); }
        }
      } finally { vidange = null; }
    })();
    return vidange;
  };
  let no = Date.now();
  const poser = (cle, d) => { const f = lire(); no += 1; f[cle] = { d, n: no }; ecrire(f); return vider(); };

  const db = {
    collection: () => ({
      onSnapshot(suite, rate) {
        vider().then(() => appel('')).then(({ items }) => suite({
          docs: items.map((x) => ({ id: x.key, data: () => x.data })),
          metadata: { fromCache: false },
        })).catch((e) => rate?.(e));
        return () => {};
      },
    }),
    doc: (chemin) => {
      const cle = chemin.split('/').pop();
      return { set: (d) => poser(cle, d), delete: () => poser(cle, null) };
    },
  };
  window.claude = { use: async (nom) => ({ db, user: { id: async () => 'moi' } }[nom] ?? null) };
  addEventListener('online', () => { vider().catch(() => {}); });

  // Le téléphone d'Atlas occupe le coin bas droit : le son et le plein écran passent à gauche.
  if (parent !== window) {
    const st = document.createElement('style');
    st.textContent = '.mo .mo-o{right:auto;left:14px}.mo .mo-tip{left:120px}';
    document.addEventListener('DOMContentLoaded', () => document.head.append(st));
  }

  // Quitter Atlas › Savoir puis y revenir doit rouvrir la même page.
  try {
    const ou = sessionStorage.getItem(LIEU);
    if (!location.hash && ou) history.replaceState(null, '', ou);
    addEventListener('hashchange', () => sessionStorage.setItem(LIEU, location.hash || '#galaxie'));
  } catch { /* stockage refusé : on repart de la galaxie */ }
})();
