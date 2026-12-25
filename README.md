<h1><img src="public/laserfuse.jpg" alt="" width="56" align="center"> laserfuse</h1>

Site portfolio personnel présentant mes projets et mes moyens de contact, dans une interface monochrome adaptée aux écrans mobiles et de bureau.

## Contenu

- **Accueil** : présentation et bandeau défilant des logos de projets.
- **Projets** : grille des projets et pages détaillées avec captures, descriptions et liens utiles.
- **Informations** : profils et moyens de contact.
- **Licence** : informations sur la licence du site.

Les pages de projet présentent notamment Easy Maintenance, Yomu, Gif Studio, Markdown Editor, Additional Recipe, No Player Name et Simple Caveblock.

## Utilisation de l’intelligence artificielle

Des outils d’intelligence artificielle ont été utilisés pendant le développement de cet outil. Si cela vous freine dans son utilisation, j’en suis désolé et je comprends votre réserve.

## Technologies

- HTML, CSS et JavaScript
- [Vite](https://vite.dev/) pour le serveur de développement et la compilation multipage

Le site est statique et ne nécessite pas de serveur applicatif.

## Démarrage

Installe Node.js et npm, puis installe les dépendances du projet :

```sh
npm install
```

Démarre le serveur de développement :

```sh
npm run dev
```

Vite affiche l'adresse locale à ouvrir dans le navigateur (par défaut `http://localhost:5173`).

Sous Windows PowerShell, si l'exécution de `npm.ps1` est bloquée, utilise `npm.cmd` :

```powershell
npm.cmd install
npm.cmd run dev
```

## Commandes

| Commande | Description |
| --- | --- |
| `npm run dev` | Démarre le serveur local de développement. |
| `npm run build` | Compile le site dans le dossier `dist/`. |
| `npm run preview` | Sert localement la version compilée pour la vérifier. |

## Organisation

```text
index.html                 Page d'accueil
projets/                   Grille et pages détaillées des projets
informations/index.html    Page Informations
licence/index.html         Page Licence
public/                    Logos, images et autres ressources statiques
style.css                  Styles partagés
vite.config.js             Configuration des pages d'entrée de Vite
```

Pour ajouter une page, ajoute son fichier HTML aux entrées de build dans `vite.config.js` et ajoute les liens nécessaires à la navigation. Pour une nouvelle page de projet, ajoute également le projet à la grille dans `projets/index.html`. Les pages détaillées utilisent les URL sous `/projets/<nom-du-projet>/`.

## Déploiement

La commande `npm run build` génère les fichiers statiques dans `dist/`. Ce dossier peut être publié sur un hébergeur de sites statiques. La configuration du déploiement GitHub Pages reste à mettre en place.
