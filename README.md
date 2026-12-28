# Site de décoratrice événementielle

React 19, TypeScript, Vite, Tailwind CSS v4, GSAP.

```bash
npm install
npm run dev      # développement
npm run build    # version à mettre en ligne, dans dist/
```

## À compléter avant la mise en ligne

- `src/site.ts` : nom, e-mail (le formulaire reste inactif sans lui), téléphone, événements et textes des décors.
- Mentions légales : le pied de page est dans `src/components/Contact.tsx`.
- Photos : `public/images/` contient des photos Pexels d'illustration, à remplacer par de vraies réalisations. Retirer ensuite la mention « Photo d'inspiration » dans `src/components/EventPage.tsx`.
- Police Dirtyline : déposer `Dirtyline-36daysoftype-2022.woff2` dans `public/`, puis décommenter le bloc `@font-face` de `src/index.css`. Vérifier qu'elle contient « à » et « ê ».

## Ajouter ou changer un décor

Les événements, leurs couleurs et leurs décors sont dans `src/site.ts`. Chaque décor a deux photos dans `public/images/decors/` : `mariage-1.webp` (1500 px de large) et `mariage-1-mini.webp` (480 px).

`vercel.json` permet d'ouvrir directement une adresse comme `/decors/mariage`.
