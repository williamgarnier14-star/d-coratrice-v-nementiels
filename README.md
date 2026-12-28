# Site de décoratrice événementielle

React 19, TypeScript, Vite, Tailwind CSS v4, GSAP.

```bash
npm install
npm run dev      # développement
npm run build    # version à mettre en ligne, dans dist/
```

## À compléter avant la mise en ligne

- `src/site.ts` : nom, e-mail (le formulaire reste inactif sans lui), téléphone, textes des prestations.
- Mentions légales : le pied de page est dans `src/components/Contact.tsx`.
- Photos : `public/images/` contient des photos Unsplash d'illustration, à remplacer par de vraies réalisations.
- Police Dirtyline : déposer `Dirtyline-36daysoftype-2022.woff2` dans `public/`, puis décommenter le bloc `@font-face` de `src/index.css`. Vérifier qu'elle contient « à » et « ê ».

## Vidéo

`public/video/villa.mp4` est la vidéo d'origine réencodée pour le défilement (une image clé toutes les 6 images) :

```bash
ffmpeg -i source.mp4 -an -c:v libx264 -crf 23 -g 6 -keyint_min 6 -sc_threshold 0 -bf 0 -pix_fmt yuv420p -movflags +faststart public/video/villa.mp4
```
