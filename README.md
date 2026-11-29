# 🎄 Le Grand Tirage de Noël de l'équipe AQM

> Direction artistique « Nuit & feuille d'or ». Les 3 calendriers : **n° 1 = Kinder**, **n° 2 = Lindt**, **n° 3 = Ferrero** (images dans `docs/img/`). À l'écran : Lindt à gauche, Ferrero au centre, Kinder à droite.

Un calendrier de l'Avent en ligne pour l'équipe AQM. **Du 1er au 24 décembre 2026**, trois calendriers de l'Avent sont à gagner chaque jour parmi les **13 participants**. Le résultat du jour s'ouvre **à 9 h 45 précises (heure de Paris)**, au même instant et à l'identique pour tout le monde, sur ordinateur comme sur téléphone, avec un simple lien ou un QR code.

Et quand **Jérôme** gagne… c'est la finale de Coupe du monde. 🏆🎆

---

## Sommaire

1. [Comment ça marche : des tirages faits à l'avance et scellés](#1-comment-ça-marche)
2. [Coût et limites](#2-coût-et-limites)
3. [Ajouter les 13 photos](#3-ajouter-les-13-photos)
4. [Tester sur votre ordinateur](#4-tester-sur-votre-ordinateur)
5. [Mettre le site en ligne (pas à pas)](#5-mettre-le-site-en-ligne-pas-à-pas)
6. [Le QR code](#6-le-qr-code)
7. [Checklist finale avant le 1er décembre](#7-checklist-finale-avant-le-1er-décembre)
8. [Questions fréquentes](#8-questions-fréquentes)
9. [Organisation des fichiers](#9-organisation-des-fichiers)

---

## 1. Comment ça marche

### Les 24 tirages sont déjà faits… et personne ne peut les lire

Le 28 novembre 2026, les **24 tirages ont été effectués en une seule fois**, hors ligne, avec le générateur aléatoire cryptographique de Node.js (`crypto.randomInt`). Pour chaque jour : 3 personnes différentes parmi les 13, dans un ordre aléatoire qui donne les calendriers 1, 2 et 3. Aucun résultat n'a été affiché ni enregistré en clair.

Chaque résultat a ensuite été **scellé par un verrou temporel** (*time-lock encryption*) :

- Le résultat du 1er décembre est chiffré pour l'instant **1er décembre 2026, 9 h 45, heure de Paris**. Celui du 2 décembre pour le 2 décembre à 9 h 45, et ainsi de suite.
- La clé qui permet de l'ouvrir **n'existe encore nulle part**. Elle sera publiée à cet instant précis par **drand**, un réseau public de génération d'aléa. drand est exploité depuis 2019 par la *League of Entropy*, un consortium d'organisations indépendantes (dont Cloudflare, l'EPFL et Protocol Labs). Il publie une nouvelle clé toutes les 3 secondes.
- À 9 h 45, le navigateur de chaque visiteur récupère cette clé, **vérifie sa signature** (une fausse clé est rejetée), puis déchiffre le résultat du jour.

**Conséquences :**

| Garantie | Pourquoi |
|---|---|
| ⏰ Ouverture à 9 h 45 pile, sans retard | Aucun robot à attendre : la clé est publiée à l'heure exacte. |
| 👀 Impossible de tricher ou de regarder en avance | Même en fouillant le code du site, on ne voit que des données chiffrées, y compris pour l'organisatrice. |
| 👥 Même résultat pour tout le monde | Il n'existe qu'un seul fichier scellé, identique pour tous. |
| 🧊 Résultats définitifs | Le fichier est créé une seule fois. Le script refuse de le refaire. |
| 💤 Aucune intervention, aucun serveur | Le site est 100 % statique : il n'y a rien à lancer chaque matin. |
| ⚖️ Égalité parfaite | Chacun a 3 chances sur 13 chaque jour, et 1 chance sur 13 par calendrier. Les jours sont indépendants et les statistiques ne servent à rien dans le tirage. |
| 🚫 Aucun visiteur ne peut agir | Le site ne possède aucune fonction d'écriture ni d'administration. |

> Cliquer sur une case ou sur « Rejouer » ne fait **que rejouer l'animation** du résultat déjà scellé.

---

## 2. Coût et limites

**Coût : 0 €.** Le site est hébergé gratuitement par GitHub Pages. GitHub Actions n'est plus utilisé : plus de tâche planifiée, donc plus de retard.

**Limites à connaître :**

1. **Le réseau drand doit être joignable** au moment de l'ouverture. Le site interroge 4 serveurs différents à tour de rôle. Si aucun ne répond, la case affiche « Ouverture… » et réessaie toute seule toutes les 12 secondes.
2. **L'horloge du téléphone ou de l'ordinateur compte.** Un appareil en retard de 2 minutes ouvrira la case 2 minutes plus tard. Une horloge en avance ne permet pas de tricher, car la clé n'existe pas encore.
3. **Le site a besoin d'Internet** (évidemment) et d'un navigateur récent : Chrome, Safari, Edge ou Firefox des 3 dernières années.
4. **Dépôt GitHub public** obligatoire pour la gratuité de Pages. Ce n'est pas un problème : les résultats y sont chiffrés.

---

## 3. Ajouter les 13 photos

Placez les photos dans **`docs/photos/`** avec **exactement** ces noms (minuscules, sans accents ni espaces) :

| Participant | Fichier |
|---|---|
| Audrey | `audrey.jpg` |
| Nadira | `nadira.jpg` |
| Jérôme | `jerome.jpg` |
| Anne-Cécile | `anne-cecile.jpg` |
| Rayane | `rayane.jpg` |
| Amine | `amine.jpg` |
| Clémence | `clemence.jpg` |
| Megan | `megan.jpg` |
| Sandra | `sandra.jpg` |
| Nina | `nina.jpg` |
| Matthieu | `matthieu.jpg` |
| Alicia | `alicia.jpg` |
| Charlène | `charlene.jpg` |

- Les formats `.jpg`, `.jpeg`, `.png` et `.webp` sont acceptés (par exemple `jerome.png`).
- Idéalement : photo **carrée**, visage centré, environ **600 × 600 px**, moins de 300 Ko. Le site recadre en cercle, légèrement vers le haut.
- Tant qu'une photo manque, une pastille avec les initiales s'affiche. Aucune fausse photo n'est générée.
- Vous pouvez ajouter ou changer les photos à tout moment, **même après le 1er décembre** : cela ne change rien aux tirages scellés.

---

## 4. Tester sur votre ordinateur

La page **`test-env/test.html`** est un environnement de test **séparé** : elle n'est **jamais publiée** et ses tirages fictifs n'ont aucun lien avec les vrais.

1. Décompressez le projet et ajoutez les photos dans `docs/photos/`.
2. Double-cliquez sur **`test-env/test.html`**.
3. Avec le **panneau de test** (bandeau rouge « ENVIRONNEMENT DE TEST »), vous pouvez :
   - choisir une **date et une heure simulées** (par exemple 8 h 59, puis 9 h 01) ;
   - **simuler les 24 journées** ;
   - créer un tirage **où Jérôme gagne** (calendrier 1, 2 ou 3) et l'ouvrir ;
   - lancer **uniquement le show de Jérôme** ;
   - tester les **feux d'artifice** et la **fanfare** ;
   - **tester le vrai verrou temporel** : un tirage fictif est scellé pour dans 15 secondes. Le panneau montre qu'il est illisible tout de suite, puis qu'il s'ouvre tout seul quand drand publie la clé.

> ⚠️ Le bouton « Jérôme gagnant » n'existe que dans cette page de test. Un test automatique vérifie qu'aucune fonction de forçage n'est présente dans le site publié (`docs/`).

---

## 5. Mettre le site en ligne (pas à pas)

Tout se fait dans le navigateur, en 10 minutes environ.

### Étape 1 : Compte GitHub
Créez un compte gratuit sur **github.com** (*Sign up*) si vous n'en avez pas.

### Étape 2 : Créer le dépôt
1. En haut à droite, cliquez sur **+** puis **New repository**.
2. Nom : par exemple `grand-tirage-aqm`. Cochez **Public**. Cliquez sur **Create repository**.

### Étape 3 : Envoyer les fichiers
1. Sur la page du dépôt vide, cliquez sur **uploading an existing file**.
2. Ouvrez le dossier du projet, **sélectionnez tout son contenu** (`docs`, `scripts`, `tests`, `test-env`, `package.json`, `package-lock.json`, `README.md`…), puis glissez-le dans la page. Ne glissez pas `node_modules` s'il existe.
3. Vérifiez que `docs/data/tirages-scelles.json` et vos photos dans `docs/photos/` font bien partie de l'envoi.
4. Cliquez sur **Commit changes**.

### Étape 4 : Activer le site
1. Ouvrez **Settings**, puis **Pages** dans le menu de gauche.
2. Sous **Build and deployment**, réglez **Source** sur **Deploy from a branch**.
3. Dans **Branch**, choisissez **main**, puis le dossier **/docs**. Cliquez sur **Save**.
4. Attendez 1 à 2 minutes et rechargez la page. L'adresse du site apparaît en haut, sous la forme `https://VOTRE-IDENTIFIANT.github.io/grand-tirage-aqm/`.

🎉 **C'est cette adresse qu'il faut transmettre à l'équipe.** Avant le 1er décembre, le site affiche un compte à rebours et toutes les cases sont fermées.

Seul le dossier `docs/` est publié : l'environnement de test et les scripts ne sont pas accessibles en ligne.

### Pour modifier quelque chose plus tard
Ouvrez le fichier sur GitHub, cliquez sur le crayon ✏️, puis **Commit changes**. Pour une photo : ouvrez `docs/photos`, puis **Add file > Upload files** avec le même nom de fichier. Le site se met à jour en 1 à 2 minutes.

> ⛔ Ne modifiez **jamais** `docs/data/tirages-scelles.json` : ce sont les tirages officiels scellés. Le moindre changement les rendrait illisibles.

---

## 6. Le QR code

Ouvrez **`VOTRE-ADRESSE/qr.html`** (ajoutez `qr.html` à la fin de l'adresse du site). Le QR code y est généré **à partir de l'adresse réelle de la page**, et jamais d'une adresse inventée. Vous pouvez le **télécharger** en PNG ou l'**imprimer**.

---

## 7. Checklist finale avant le 1er décembre

| ✔ | Vérification | Comment |
|---|---|---|
| ☐ | Les 13 participants sont présents | Section « Les 13 participants » du site en ligne |
| ☐ | Les 13 photos sont bien associées | Même section : chaque photo sous le bon prénom |
| ☐ | Les 24 journées sont créées | La grille affiche les cases 1 à 24, toutes verrouillées avant le 1er |
| ☐ | Fuseau `Europe/Paris` | Le compte à rebours vise le mardi 1er décembre à 9 h 45 |
| ☐ | Tirages faits et scellés | `docs/data/tirages-scelles.json` est présent sur GitHub (24 entrées chiffrées) |
| ☐ | Ouverture indépendante des visites et de tout robot | Rien à lancer : c'est le verrou temporel qui ouvre |
| ☐ | Le verrou fonctionne vraiment | Page de test : « Tester le vrai verrou temporel » |
| ☐ | Animation classique | Page de test : « Ouvrir un tirage sans Jérôme » |
| ☐ | Show de Jérôme, feux d'artifice sur mobile | Page de test, puis le site en ligne sur votre téléphone |
| ☐ | Environnement de test séparé | `VOTRE-ADRESSE/test-env/test.html` doit renvoyer une erreur 404 |
| ☐ | Le lien public fonctionne | Ouvrez-le sur votre téléphone en 4G |
| ☐ | QR code = vraie adresse | Scannez `VOTRE-ADRESSE/qr.html` |

**Le 1er décembre à 9 h 45** : ouvrez le site. La case 1 s'ouvre dans les secondes qui suivent 9 h 45, sans rien faire.

---

## 8. Questions fréquentes

**Est-ce que je peux voir les résultats à l'avance, moi l'organisatrice ?**
Non. Le fichier ne contient que des données chiffrées, et la clé de chaque jour n'existera qu'à 9 h 45 ce jour-là. Vous découvrirez les gagnants en même temps que tout le monde.

**Que voit-on dans le fichier `tirages-scelles.json` ?**
Pour chaque jour : la date, l'heure d'ouverture, le numéro de « tour » drand attendu et un bloc chiffré illisible. Aucun prénom.

**La case reste sur « Ouverture… ».**
Le site n'arrive pas à joindre le réseau drand (réseau d'entreprise restrictif, coupure…). Il réessaie tout seul. Essayez depuis un téléphone en 4G. Une fois une journée ouverte, elle est mémorisée dans le navigateur.

**Peut-on refaire le tirage ?**
Le script `npm run sceller` refuse d'écraser un tirage existant, par principe d'équité. Pour repartir de zéro avant le 1er décembre (par exemple si la liste des participants changeait), il faudrait supprimer le fichier scellé et relancer le script, avec Node.js 20 ou plus.

**Le son ne marche pas.**
Il est coupé par défaut : touchez « Son coupé » en haut à droite. Sur iPhone, désactivez aussi le mode silencieux.

**Et après le 24 décembre ?**
Le site reste consultable avec tout l'historique et les statistiques.

---

## 🧪 Version démo (une case toutes les 10 minutes)

Une fois le site en ligne, la démo est accessible à l'adresse **`VOTRE-ADRESSE/demo/`**.

- Elle fonctionne **exactement comme la vraie** : même calendrier, mêmes animations (y compris le show de Jérôme), même verrou temporel drand. La seule différence : **une case s'ouvre toutes les 10 minutes** au lieu de chaque matin à 9 h 45.
- Les tirages sont **fictifs** (fichier `docs/demo/data/demo-scelles.json`) et n'ont **aucun lien** avec les vrais tirages de décembre.
- Créneaux disponibles : du **samedi 28 novembre 22 h 10** au **lundi 30 novembre 23 h 50**.
- **Un seul calendrier de démo, identique pour tout le monde** : la case 1 s'ouvre le samedi 28 novembre à 22 h 10, puis une case toutes les 10 minutes. Après la case 24, un nouveau cycle de 24 cases recommence (toutes les 4 heures : 22 h 10, 2 h 10, 6 h 10, 10 h 10…).

---

## 9. Organisation des fichiers

```
grand-tirage-aqm/
├── docs/                           ← LE SITE PUBLIÉ (GitHub Pages, dossier /docs)
│   ├── index.html                  ← page principale
│   ├── demo/                       ← version démo (une case toutes les 10 min, tirages fictifs)
│   ├── qr.html                     ← QR code généré depuis l'adresse réelle
│   ├── data/tirages-scelles.json   ← les 24 tirages officiels, chiffrés — NE PAS MODIFIER
│   ├── css/style.css               ← design
│   ├── js/participants.js          ← la liste des 13 participants (source unique)
│   ├── js/unseal.js                ← ouverture des tirages à 9 h 45 (verrou temporel drand)
│   ├── js/app.js                   ← calendrier, révélation, show de Jérôme, historique, stats
│   ├── js/effects.js               ← confettis et feux d'artifice
│   ├── js/sound.js                 ← sons synthétisés (aucun fichier audio)
│   ├── js/vendor/                  ← bibliothèques compilées (tlock-js, qrcode-generator)
│   └── photos/                     ← vos 13 photos
├── scripts/
│   ├── lib.mjs                     ← tirage (aléatoire cryptographique), fuseau, scellement
│   ├── sceller.mjs                 ← fait et scelle les 24 tirages (une seule fois)
│   └── vendor-src/                 ← sources des bibliothèques compilées
├── tests/                          ← tests automatiques
└── test-env/                       ← environnement de test local, JAMAIS publié
```

**Tests automatiques** (`npm install` puis `npm test`) : liste exacte des 13 participants, 3 gagnants distincts, calendriers 1-2-3, équité statistique sur 130 000 tirages, fuseau et changement d'heure, ouverture de chaque journée à 9 h 45 (jamais avant), scellement réel avec une vraie clé drand, rejet d'une clé falsifiée ou d'un autre jour, absence de résultats en clair et d'outils de test dans le site publié.

Joyeuses fêtes à toute l'équipe AQM ! 🎄✨
