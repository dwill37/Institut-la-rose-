# Institut la Rose - site web

Site vitrine one-page en HTML/CSS/JS natif : aucune dépendance, aucune étape de build.
Direction artistique inspirée de `DESIGN.md` (typographie d'affiche, pilules, deux cartes en dégradé),
déclinée dans une palette pastel tirée du logo : rose poudré #d8a5a4, brun profond #2b1a17,
rouge de la rose #a8243a pour les liens.

```
index.html     page unique (SEO, Open Graph, JSON-LD BeautySalon)
styles.css     styles
script.js      menu mobile, galerie, bouton WhatsApp flottant, apparitions au défilement
fonts/         Mona Sans + Inter, auto-hébergées (woff2, licence OFL)
images/        logo.png (détouré), logo-original.png (favicon), og-image.png, photos en WebP recadrées au format de chaque cadre
robots.txt     sitemap.xml
```

## Placeholders à remplir

Rechercher `[` dans `index.html`, `robots.txt` et `sitemap.xml`.

| Placeholder | Où |
|---|---|
| `[VOTRE-DOMAINE]` | index.html (canonical, og:url, og:image, twitter:image, JSON-LD), robots.txt, sitemap.xml |
| `[HEURE D'OUVERTURE]` | index.html : section Accès, footer, JSON-LD (`opens`, format `09:00`) |
| `[JOURS D'OUVERTURE]` | index.html : section Accès, footer, JSON-LD (`dayOfWeek`, en anglais : `Monday`...) |
| `[COMPTE_INSTAGRAM]` | index.html : section Contact, footer, JSON-LD `sameAs` |
| `[FOURCHETTE DE PRIX]` | JSON-LD `priceRange` (supprimer la ligne si inconnu) |
| `[PRIX ...]` | commentaires dans les 4 cartes de soins (le site affiche « Tarif sur demande ») |
| Lien des avis Google | 2 liens `google.com/maps/search/...` : remplacer par le lien direct de la fiche |
| Photo soin du visage | `images/soin-visage.webp` ne fait que 588×441 px : une version plus grande sera plus nette |
| Logo HD | `images/logo.png` ne fait que 139×39 px : fournir une version SVG ou PNG 600 px+ pour un rendu net sur écrans Retina |

### Remplacer les photos

Les originaux sont dans `ajt-photo/`. Formats des cadres : hero 1200×1500 (4:5), soins 1000×750 (4:3), « Pour elle et pour lui » 1000×1000 (carré), À propos 16:10 (1206×754), galerie hauteur 1040 px (largeur libre).

1. Recadrer et exporter en **WebP** (qualité ~80) au format du cadre, par exemple :
   `magick ajt-photo/Manucure.jpg -resize 1000x750^ -gravity center -extent 1000x750 -quality 80 images/soin-manucure.webp`
2. Déposer dans `images/` avec le même nom pour remplacer l'existante.
3. Dans `index.html`, ajuster `width`/`height` si les dimensions changent et relire le texte `alt`.

## Lancer en local

```bash
cd la-rose
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déployer

- **Netlify (le plus simple)** : app.netlify.com/drop, glisser-déposer le dossier `la-rose`, puis ajouter le domaine.
- **Vercel** : `npx vercel --prod` dans le dossier.
- **GitHub Pages** : pousser dans un dépôt, *Settings > Pages > Deploy from branch*.
- **Hébergement classique** : envoyer le contenu du dossier dans `public_html/` par FTP.

Après la mise en ligne : tester le JSON-LD sur https://search.google.com/test/rich-results,
soumettre `sitemap.xml` dans Google Search Console, et ajouter l'URL du site sur la fiche Google Business Profile.
