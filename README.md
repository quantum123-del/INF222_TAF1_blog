##-------------------- TP INF222 ---------------------
README.md
---------

# Blog API - INF222 (TAF1)  
Auteur : AMBA SYLVAIN  
Projet : INF222_Ec1_Taf1_Rapport_AMBA_SYLVAIN  
Date : 23 Mars 2026

Résumé
------
API  simple pour gérer des articles de blog (CRUD + recherche) utilisée dans le cadre du TAF INF222.  
Technologies : Node.js, Express, SQLite, Swagger (swagger-ui-express), Postman.  
Objectif : fournir une API légère, documentée et testable localement / via Swagger ou Postman.

Table des matières
------------------
- Prérequis
- Installation rapide
- Structure du projet
- Scripts npm
- Configuration (env)
- Lancement et tests
- Bonnes pratiques & améliorations possibles
- Déploiement (notes)
- Checklist de soumission
- Contact / Aide

Prérequis
---------
- Node.js >= 14 (recommandé LTS)
- npm (fourni avec Node.js)
- Git
- VS Code (recommandé) + extensions utiles : Prettier, ESLint, Thunder Client (ou REST Client), SQLTools (SQLite)

Installation rapide (local, VS Code)
-----------------------------------
1. Cloner le repo :
   git clone https://github.com/<ton_user>/<ton_repo>.git
   cd <ton_repo>

2. Installer les dépendances :
   npm install

3. Créer le dossier pour la base SQLite (si absent) :
   mkdir data
4. Lancer en mode développement (nodemon) :
   npm run dev

5. Ouvrir Swagger UI pour explorer l’API :
   http://localhost:3000/api-docs

Structure du projet
-------------------
/ (racine)
- package.json
- swagger.json
- .gitignore
- config/
  - app.js                -> point d'entrée (Express, middleware, routes, Swagger)
  - db.js                 -> connexion et initialisation SQLite (data/blog.db)
  - controllers/
    - articleController.js
  - routes/
    - articleRoutes.js
  - middlewares/
    - validateArticle.js
- data/
  - blog.db (généré automatiquement, ignoré par git)

Scripts npm
-----------
- npm start : démarre l'application (node app.js)
- npm run dev : démarre en développement avec nodemon (rechargements automatiques)
- npm run lint : (si ESLint configuré) lance le linting
- npm run format : (si Prettier configuré) formate le code

Configuration (.env)
--------------------
Le projet utilise dotenv pour charger les variables d'environnement si nécessaires. Exemple minimal : créer un fichier .env à la racine si tu veux override le port.

Exemple .env (optionnel) :
PORT=5001
NODE_ENV=development

Lancement et vérification
-------------------------
1. Dans VS Code -> ouvrir terminal intégré (Ctrl+`) et exécuter :
   npm run dev

2. Vérifier la console : tu dois voir un message du type
   Serveur démarré sur : http://localhost:5001

3. Ouvrir dans le navigateur :
   - API racine : http://localhost:3000/ (retourne un petit JSON de bienvenue)
   - Documentation Swagger : http://localhost:5001/api-docs

Endpoints (liste et exemples)
----------------------------
Base : http://localhost:5001/api/articles

1) Créer un article (POST)
- URL : POST /api/articles
- Body (JSON) requis : titre, contenu, auteur
- Exemple payload :
{
  "titre": "Mon premier article",
  "contenu": "Contenu de démonstration.",
  "auteur": "AMBA SYLVAIN",
  "date": "2026-01-27",
  "categorie": "Tech",
  "tags": "nodejs,api"
}
- Réponse attendue : 201 Created + { message, id }

2) Lister les articles (GET)
- URL : GET /api/articles
- Filtres query optionnels : ?categorie=Tech&?auteur=AMBA&?date=2026-01-27
- Réponse : 200 OK + tableau d'articles

3) Récupérer un article par id (GET)
- URL : GET /api/articles/:id
- Réponse : 200 OK + article ou 404 Not Found

4) Mettre à jour un article (PUT)
- URL : PUT /api/articles/:id
- Body : champs à modifier (titre, contenu, categorie, tags)
- Réponse : 200 OK (mis à jour) ou 404 Not Found

5) Supprimer un article (DELETE)
- URL : DELETE /api/articles/:id
- Réponse : 200 OK (supprimé) ou 404 Not Found

6) Recherche full-text simple (GET)
- URL : GET /api/articles/search?query=mot
- Recherche dans titre et contenu (LIKE %query%)
- Réponse : 200 OK + articles correspondants

Exemples de tests (curl)
------------------------
- Création :
curl -X POST http://localhost:3000/api/articles -H "Content-Type: application/json" -d '{"titre":"Test","contenu":"abc","auteur":"AMBA"}'

- Liste :
curl http://localhost:3000/api/articles

- Recherche :
curl "http://localhost:3000/api/articles/search?query=Test"

- Get par id :
curl http://localhost:3000/api/articles/1

- Update :
curl -X PUT http://localhost:3000/api/articles/1 -H "Content-Type: application/json" -d '{"titre":"Modifié"}'

- Delete :
curl -X DELETE http://localhost:3000/api/articles/1

Swagger / Documentation interactive
----------------------------------
La documentation OpenAPI est disponible via swagger.json et servie par swagger-ui-express à /api-docs. Utilise l’interface pour "Try it out" et tester chaque endpoint directement depuis le navigateur.

Tests & Debugging dans VS Code
------------------------------
- Ouvre le terminal intégré (Ctrl+`) pour lancer npm run dev et visualiser logs.
- Pour tester requêtes sans quitter VS Code, utilise Thunder Client ou REST Client.
- Pour debugger et poser un breakpoint : configure .vscode/launch.json (ex: lancer src/app.js) puis F5.

Bonnes pratiques et améliorations recommandées
----------------------------------------------
- Validation : pour production, remplacer le middleware minimal par express-validator ou Joi.
- Gestion centralisée des erreurs : ajouter un middleware d'erreurs pour uniformiser les réponses.
- Tests automatisés : ajouter tests d’intégration avec jest + supertest ou mocha + chai.
- Logging : ajouter morgan (HTTP logger) et éventuellement winston pour logs d’application.
- Stockage des tags : pour de meilleures recherches, stocker tags en JSON plutôt qu'une chaîne séparée.
- DB pour production : migrer vers PostgreSQL/MySQL si tu veux déployer — SQLite est pratique pour prototypage.
- Sécurité : activer helmet, rate-limiting, CORS strict si exposé publiquement.
- CI/CD : ajouter GitHub Actions pour tests/linters avant merge.

Déploiement (notes rapides)
---------------------------
- SQLite est un fichier local (data/blog.db) : pas idéal pour un service multi-instance. Pour un déploiement réel, configure PostgreSQL/MySQL et adapte db.js.
- Services possibles : Render, Railway, Heroku (legacy), Fly.io. Configure variables d’environnement et script start (npm start).
- Procfile (si nécessaire) : web: npm start



Checklist de soumission (vérifier avant rendre)
-----------------------------------------------
- [ ] Le serveur démarre localement sans erreur (npm run dev)
- [ ] Les endpoints CRUD répondent (testés via curl / Swagger / Thunder Client)
- [ ] swagger.json documente correctement les endpoints (accessible via /api-docs)
- [ ] README.md est complet et présent dans le repo
- [ ] data/blog.db est ignoré dans .gitignore (ne pas committer)
- [ ] Captures d’écran ajoutées au rapport PDF aux emplacements demandés
- [ ] Nom du fichier PDF conforme : INF222_Ec1_Taf1_Rapport_AMBA_SYLVAIN_<Matricule>.pdf

Problèmes fréquents & solutions rapides
---------------------------------------
- Erreur : Cannot open DB file / permission denied
  -> Vérifie que le dossier data existe et que l’utilisateur a les droits d’écriture.
- Erreur : Port déjà utilisé
  -> Change PORT dans .env ou kill le processus qui utilise le port.
- Requêtes renvoient 500 sans détail
  -> Regarder les logs dans le terminal pour l'erreur précise. Ajouter console.error dans les catch.

Contact / Aide
--------------

