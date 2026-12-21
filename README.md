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

### 1. Formulaire de contact

Le formulaire utilise [Web3Forms](https://web3forms.com) (gratuit, jusqu'à 250 messages/mois) car GitHub Pages ne peut pas exécuter de code serveur.

La clé Web3Forms est **déjà renseignée** dans `index.html` (champ `access_key`). Pour la remplacer :

```html
<input type="hidden" name="access_key" value="TA_CLE">
```

Pense à activer la **restriction de domaine** dans le tableau de bord Web3Forms pour éviter que ta clé soit utilisée depuis un autre site.

> Alternative : Formspree (50 messages/mois) ou Formsubmit (sans compte, mais l'e-mail est exposé dans le code).

### 2. Mentions légales et confidentialité

Complète les champs entre crochets dans :

- `mentions-legales.md` (nom, statut, SIRET, adresse, responsable de publication) ;
- `politique-confidentialite.md` (date, statut, adresse).

Ces pages sont obligatoires pour un site professionnel en France.

### 3. Couleurs et textes

- Couleurs : variables en haut de `assets/css/style.css` (`--brand`, `--brand-2`, etc.).
- Textes : directement dans `index.html`.
- Coordonnées : `index.html`, `_includes/footer.html` et `_config.yml`.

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
