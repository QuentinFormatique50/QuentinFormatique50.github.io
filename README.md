# Site QuentinFormatique

Site vitrine de QuentinFormatique — dépannage informatique Windows / Linux / open source entre Portbail et Barneville-Carteret.

Construit avec **Jekyll** et prévu pour **GitHub Pages**.

## Prévisualiser en local

```bash
cd ~/QuentinFormatique50.github.io
jekyll serve
# → http://localhost:4000
```

## Personnaliser

### Modifier le site avec Pages CMS (interface graphique)

Le contenu de la page d'accueil est dans `_data/home.yml` et décrit par `.pages.yml` à la racine du dépôt.

1. Va sur [app.pagescms.org](https://app.pagescms.org) et connecte-toi (compte GitHub `QuentinFormatique50`).
2. Ajoute le dépôt `QuentinFormatique50.github.io`.
3. Ouvre **Page d'accueil** : tu peux modifier les textes (bandeau, services, étapes, encarts, contact, localisation) et ajouter des photos dans **Galerie photos**.
4. Clique sur **Save** : Pages CMS crée un commit et GitHub Pages republie le site en 1 à 2 minutes.

Les images envoyées sont stockées dans `assets/img/`. La galerie n'apparaît sur le site que lorsqu'au moins une photo est ajoutée.

### 1. Formulaire de contact

Le formulaire utilise [Static Forms](https://www.staticforms.dev) (offre gratuite : 250 envois par période de 30 jours) car GitHub Pages ne peut pas exécuter de code serveur. Il remplace FormSubmit, dont les envois prenaient 30 à 60 secondes, et Web3Forms, dont l'offre gratuite bloque les sous-domaines gratuits comme `github.io`.

Le formulaire envoie ses données en JSON vers `https://api.staticforms.dev/submit` (attribut `action` du formulaire dans `index.html`). La clé API Static Forms (`apiKey`, champ caché) est publique par conception : elle permet seulement d'envoyer des messages, pas de les lire ni d'accéder au compte. Le formulaire inclut aussi un champ honeypot (`honeypot`) et l'objet du message (`subject`).

Pour changer l'adresse de réception, modifie le formulaire dans le tableau de bord Static Forms (l'adresse doit être vérifiée). Pour changer de clé API, remplace la valeur du champ `apiKey` dans `index.html` ; la règle de sécurité `connect-src` / `form-action` dans `_layouts/default.html` n'a besoin d'être modifiée que si le domaine du service change.

### 2. Mentions légales et confidentialité

Les mentions légales et la politique de confidentialité sont complétées dans :

- `mentions-legales.md` (nom, statut, SIRET, adresse, responsable de publication) ;
- `politique-confidentialite.md` (date, statut, adresse).

Pense à mettre à jour ces informations (notamment la date) si ta situation change.

Ces pages sont obligatoires pour un site professionnel en France.

### 3. Couleurs et textes

- Couleurs : variables en haut de `assets/css/style.css` (`--brand`, `--brand-2`, etc.).
- Textes : dans `_data/home.yml` (ou via Pages CMS) ; la structure HTML est dans `index.html`.
- Coordonnées et carte : `_data/home.yml` (sections `contact` et `map`), `_includes/header.html`, `_includes/footer.html` et `_config.yml`.
- La carte Google Maps n'est chargée qu'au clic sur « Afficher la carte » (aucune requête vers Google avant) ; le lien « Ouvrir dans Google Maps » s'ouvre dans un nouvel onglet.

## Publier sur GitHub Pages

1. Crée un dépôt **public** nommé exactement `QuentinFormatique50.github.io`.
2. Pousse le contenu :

```bash
cd ~/QuentinFormatique50.github.io
git init
git add .
git commit -m "Site QuentinFormatique"
git branch -M main
git remote add origin https://github.com/QuentinFormatique50/QuentinFormatique50.github.io.git
git push -u origin main
```

3. Sur GitHub : **Settings → Pages → Source : Deploy from a branch → main / (root) → Save**.
4. Le site est publié sur `https://quentinformatique50.github.io/` en quelques minutes.

## Notes techniques

- Le build « Deploy from a branch » de GitHub Pages utilise Jekyll 3.10, alors que Jekyll 4.4 est installé en local. Ce site n'utilise aucun plugin : le rendu est identique.
- Aucun `Gemfile` n'est versionné, pour éviter tout conflit avec le build de GitHub Pages.
- Le site n'utilise ni cookie ni script de mesure d'audience.
- Pour un nom de domaine personnalisé (ex. `quentinformatique.fr`), ajoute-le dans **Settings → Pages → Custom domain**, puis crée un enregistrement DNS `CNAME` vers `quentinformatique50.github.io`.
