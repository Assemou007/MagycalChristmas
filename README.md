# Magie de Noël — version React

Petit site de cartes de vœux personnalisées, construit avec React et Vite. Un prénom, un lien, et une jolie surprise de Noël à partager.

## Lancer sur son ordinateur

```bash
npm install
npm run dev
```

Ouvrez ensuite l'adresse affichée par Vite (en général `http://localhost:5173`).

## Construire pour la publication

```bash
npm run build
npm run preview
```

Le dossier `dist/` contient le site prêt à être publié sur GitHub Pages, Cloudflare Pages ou tout autre hébergement statique.

Le service worker n'est enregistré qu'après un build de production, afin de ne pas gêner le rechargement à chaud pendant le développement. Pour tester le mode hors ligne, lancez `npm run build` puis `npm run preview`.

## Comment ça marche

- Saisissez un prénom et cliquez sur « Créer ma carte ».
- Le site crée une URL contenant le prénom, par exemple `?pour=Alice`.
- La personne qui ouvre ce lien voit sa carte personnalisée.
- Elle peut partager la carte avec le partage natif du téléphone ou copier le lien.
- La musique utilise de vrais enregistrements libres de droits hébergés dans le projet : « We Wish You a Merry Christmas », « Jingle Bells », « Joy to the World », « Deck the Halls », « Carol of the Bells » et « Silent Night ». Elle est activée par défaut : si le navigateur bloque le son au chargement, elle démarre à la première interaction (clic, touche ou toucher). À la fin d'un morceau, le suivant démarre automatiquement. Le bouton de la barre du haut permet de couper le son, et les petites flèches de changer de morceau.
- À l'ouverture d'une carte personnalisée, la scène de Noël s'illumine : guirlande, couronne, boules, sapins enneigés, cadeaux et neige. La carte rouge et or s'ouvre ensuite en 3D pour révéler le prénom et les vœux.

## Structure

```
index.html              page hôte de Vite
src/
  App.jsx               état de l'application et navigation par URL
  main.jsx              point d'entrée React
  styles.css            styles du site
  assets/fonts/         polices locales
  assets/music/         enregistrements musicaux libres de droits
  components/           vues et éléments d'interface
  hooks/useMusic.js     lecture de la musique et choix des morceaux
  lib/card.js           nettoyage du prénom et création des liens
public/
  manifest.webmanifest  manifeste PWA
  sw.js                 service worker pour le mode hors ligne
legacy/                 version statique d'origine (HTML/CSS/JS)
```

## À savoir

- Le bouton de partage natif dépend du navigateur et de l'appareil. Si indisponible, « Copier le lien » reste proposé.
- Le site n'enregistre pas les prénoms sur un serveur : le prénom est contenu dans le lien.
- Les polices sont hébergées localement dans `src/assets/fonts/`, avec des polices système en solution de repli. Aucun appel à un service externe n'est nécessaire au chargement.
- Les particules dorées et la neige sont en CSS : pas de moteur 3D ni de boucle JavaScript permanente, pour rester fluide sur mobile.
- La version statique d'origine est conservée dans `legacy/`.

## Crédits musique

- « We Wish You a Merry Christmas » : United States Marine Band (domaine public).
- « Jingle Bells » : U.S. Air Force Band of Mid-America (œuvre du gouvernement américain, domaine public).
- « Joy to the World » : U.S. Air Force Band of Mid-America (œuvre du gouvernement américain, domaine public).
- « Deck the Halls » : Christmas Carol Collection 2009 (domaine public).
- « Carol of the Bells » : U.S. Air Force Heritage of America Band (œuvre du gouvernement américain, domaine public).
- « Silent Night » : U.S. Air Force Band, Singing Sergeants (œuvre du gouvernement américain, domaine public).
