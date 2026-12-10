# Magie de Noël

Petit site de cartes de vœux personnalisées, en HTML, CSS et JavaScript, sans abonnement ni dépendance de construction.

## Lancer sur son ordinateur
1. Décompressez le dossier.
2. Ouvrez un terminal dans ce dossier.
3. Lancez `python3 -m http.server 8000`.
4. Ouvrez `http://localhost:8000` dans votre navigateur.

Vous pouvez aussi ouvrir `index.html` directement pour tester les fonctions principales, mais le serveur local est préférable pour tester le mode hors ligne (service worker).

## Comment ça marche
- Saisissez un prénom et cliquez sur « Créer ma carte ».
- Le site crée une URL contenant le prénom, par exemple `?pour=Alice`.
- La personne qui ouvre ce lien voit sa carte personnalisée.
- Elle peut partager la carte avec le partage natif du téléphone ou copier le lien.
- La musique est une interprétation synthétisée et douce de l’air traditionnel de « We Wish You a Merry Christmas ». Elle démarre uniquement après un clic sur le bouton.
- À l’ouverture d’une carte personnalisée, un Père Noël illustré en SVG (costume, visage, barbe et bonnet) arrive en scène et anime son bras pour saluer. Les rideaux rouges à plis dorés s’écartent en perspective 3D, puis la carte apparaît avec une animation de profondeur.

## Publication gratuite
Le site est statique : il peut être publié sur GitHub Pages ou Cloudflare Pages, sans serveur ni base de données. Après publication, les liens personnalisés utilisent automatiquement l'adresse publique du site.

## À savoir
- Le bouton de partage natif dépend du navigateur et de l'appareil. Si indisponible, « Copier le lien » reste proposé.
- Le site n'enregistre pas les prénoms sur un serveur : le prénom est contenu dans le lien.
- Pour les polices, Google Fonts est utilisé avec des polices système en solution de repli.
