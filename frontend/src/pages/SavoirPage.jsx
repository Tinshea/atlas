import { useLayoutEffect, useRef } from 'react';

/**
 * Savoir — un univers de connaissances, une planète par domaine.
 *
 * ┌─ POURQUOI UN CADRE, ET PAS DES COMPOSANTS ────────────────────────┐
 * │ Ce monde est une application entière : son moteur 3D, sa feuille  │
 * │ de style et ses raccourcis clavier. Le verser dans le lot         │
 * │ d'Atlas le ferait payer à quelqu'un qui ouvre l'application entre │
 * │ deux séries — et ses styles déborderaient sur ceux de ForgeFit.   │
 * │                                                                    │
 * │ Il vit donc dans `public/savoir/`, servi par la MÊME origine, et  │
 * │ ne se charge que lorsqu'on ouvre cet écran. Même origine, donc    │
 * │ même cookie de session : tout part dans la base d'Atlas par       │
 * │ `/api/savoir`, sans jeton à transmettre.                          │
 * └────────────────────────────────────────────────────────────────────┘
 */
export default function SavoirPage() {
  const ref = useRef(null);

  // Le cadre commence sous la barre du haut… et sous le bandeau
  // « aucun mot de passe » quand il est là. On mesure sa position
  // plutôt que de supposer ce qui le précède, sans quoi le bas du monde
  // — les répliques, les réponses — passerait sous le pli.
  useLayoutEffect(() => {
    const mesurer = () => {
      const el = ref.current;
      if (!el) return;
      const haut = Math.round(el.getBoundingClientRect().top + window.scrollY);
      el.style.setProperty('--haut', `${haut}px`);
    };
    mesurer();
    const ro = new ResizeObserver(mesurer);
    ro.observe(document.body);
    window.addEventListener('resize', mesurer);
    return () => { ro.disconnect(); window.removeEventListener('resize', mesurer); };
  }, []);

  return (
    <>
      <h1 className="visually-hidden">Savoir</h1>
      <p className="visually-hidden">
        Une galaxie de planètes : les maths, puis celles que tu fondes. Le carnet les accompagne.
      </p>
      <iframe
        ref={ref}
        className="monde-savoir"
        src="/savoir/index.html"
        title="L’univers du savoir"
        allow="fullscreen; autoplay"
      />
    </>
  );
}
