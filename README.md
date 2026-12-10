# fatou-birthday — 20 ans de FG (12 avril)

Application web interactive (HTML, CSS, JavaScript pur) créée pour les 20 ans de **Fatou Gueye ("FG")**.

## Personnalisation rapide

Ouvre le fichier `app.js` et modifie le tableau `BOOK_PHRASES` tout en haut du fichier (6 à 10 phrases recommandées).

## Fonctionnement

- **Zéro stockage persistant** : aucun `localStorage`, `sessionStorage` ni cookie. Tout reste en RAM ; rafraîchir la page relance toujours l'expérience depuis l'étape 1.
- **Audio 100 % Web Audio API** : clic doux, mélodie *Joyeux Anniversaire* à l'allumage des bougies, applaudissements au soufflage.

## Déploiement sur GitHub Pages (`fatou-birthday`)

1. Crée un dépôt GitHub nommé **`fatou-birthday`**.
2. Pousse ces fichiers (`index.html`, `styles.css`, `app.js`) sur la branche `main`.
3. Dans **Settings → Pages**, choisis **Deploy from a branch** → `main` / `(root)`.
4. Le site sera accessible à `https://<ton-pseudo>.github.io/fatou-birthday/`.

## Domaine gratuit avec GitHub Student Developer Pack

Avec le **GitHub Student Developer Pack** (https://education.github.com/pack) :
- **Name.com** : 1 domaine gratuit pendant 1 an parmi une sélection incluant **`.app`**, **`.dev`**, **`.live`**, **`.studio`**, etc.
- **`.TECH` Domains** : 1 domaine **`.tech`** gratuit pendant 1 an.
- **Namecheap** : 1 domaine **`.me`** gratuit pendant 1 an (avec SSL inclus).

Pour relier ton domaine personnalisé à GitHub Pages :
1. Dans **Settings → Pages → Custom domain** sur GitHub, saisis ton domaine (ex. `fatou-birthday.app` ou `fatou-birthday.tech`).
2. Chez ton registrar (Name.com / .TECH / Namecheap), configure les enregistrements DNS vers GitHub Pages (`A` vers les IP GitHub Pages ou `CNAME` `www` vers `<ton-pseudo>.github.io`).
3. Active **Enforce HTTPS** dans GitHub Pages (obligatoire pour `.app` qui impose HTTPS via HSTS).
