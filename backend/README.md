# Express.js MySQL JWT API

API RESTful Express.js avec MySQL et JWT (JSON Web Tokens) pour l'authentification. Gestion des admins et étudiants via des endpoints API sécurisés.

---

## Table des matières

1. [Prérequis](#prérequis)
2. [Installation](#installation)
3. [Configuration de la base de données](#configuration-de-la-base-de-données)
4. [Configuration JWT](#configuration-jwt)
5. [Lancer l'application](#lancer-lapplication)
6. [Comment utiliser](#comment-utiliser)
7. [Routes et Endpoints](#routes-et-endpoints)
8. [Instructions de test](#instructions-de-test)
9. [Tests avec cURL](#tests-avec-curl)
10. [Structure du projet](#structure-du-projet)
11. [Technologies utilisées](#technologies-utilisées)
12. [Notes de sécurité](#notes-de-sécurité)
13. [Dépannage](#dépannage)

---

## Prérequis

### Logiciels requis

| Logiciel | Version | Lien de téléchargement |
|----------|---------|----------------------|
| Node.js | 18+ | https://nodejs.org/en/download |
| MySQL | 8.0+ | https://dev.mysql.com/downloads/installer |
| Git | Dernière version | https://git-scm.com/downloads |
| Postman (optionnel) | Dernière version | https://www.postman.com/downloads |
| Navigateur web | Chrome/Firefox/Edge | - |

### Vérification des installations

```bash
node --version    # Doit afficher v18.x.x ou supérieur
npm --version     # Doit afficher 9.x.x ou supérieur
mysql --version   # Doit afficher 8.0.x
```

---

## Installation

### 1. Cloner le projet

Ouvrez **CMD** ou **PowerShell** :

```bash
cd d:\ToZero\express
git clone <url-du-repo> express-mysql-jwt-workench-api
cd express-mysql-jwt-workench-api/backend
```

### 2. Installer les dépendances

```bash
npm install
```

---

## Configuration de la base de données

### Option A : MySQL local

#### Étape 1 : Créer la base de données

1. Ouvrez **MySQL Workbench** ou terminal MySQL
2. Exécutez le script `tables.sql` :

```sql
-- Dans MySQL Workbench
SOURCE D:/ToZero/express/express-mysql-jwt-workench-api/backend/tables.sql;
```

#### Étape 2 : Configurer le fichier .env

Créez un fichier `.env` dans le dossier `backend/` :

```env
# Configuration de la base de données
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=votre_mot_de_passe_mysql
DB_NAME=students

# Clé secrète JWT (doit être longue et aléatoire)
JWT_SECRET_KEY=votre_cle_jwt_tres_longue_et_aleatoire_min_32_caracteres

# URL du frontend pour CORS
FRONTEND_URL=http://localhost:3000

# Port de l'API
PORT=3000
```

**Important** : 
- La `JWT_SECRET_KEY` doit être une chaîne de **au moins 32 caractères**
- En production, utilisez une clé générée aléatoirement
- Ne partagez jamais cette clé

### Option B : Docker

Créez un fichier `docker-compose.yml` :

```yaml
version: '3.8'

services:
  mysql:
    image: mysql:8.0
    container_name: express_mysql_jwt
    environment:
      MYSQL_ROOT_PASSWORD: password
      MYSQL_DATABASE: students
    ports:
      - "3306:3306"
    volumes:
      - mysql_data:/var/lib/mysql

volumes:
  mysql_data:
```

Lancez avec :
```bash
docker-compose up -d
```

---

## Configuration JWT

### Comment fonctionne JWT dans ce projet

1. **Connexion** : L'admin reçoit un token JWT stocké dans un cookie HttpOnly
2. **Requêtes suivantes** : Le token est automatiquement envoyé dans le cookie
3. **Vérification** : Le middleware vérifie le token à chaque requête protégée
4. **Expiration** : Le token expire après 1 heure

### Sécurité des cookies

- **HttpOnly** : Le cookie n'est pas accessible via JavaScript
- **Secure** : En production, le cookie n'est envoyé que via HTTPS
- **SameSite=Lax** : Protection CSRF basique

---

## Lancer l'application

### Mode développement

```bash
npm run dev
```

### Mode production

```bash
node app.js
```

Vous devriez voir :
```
Serveur API démarré sur le port http://localhost:3000
```

---

## Comment utiliser

### 1. Créer le premier administrateur

**Endpoint** : `POST http://localhost:3000/api/admins/signup`

Le premier admin peut être créé sans authentification. Les suivants nécessitent un token JWT valide.

### 2. Se connecter

**Endpoint** : `POST http://localhost:3000/api/admins/signin`

Le token JWT est automatiquement stocké dans un cookie.

### 3. Tester les endpoints protégés

Utilisez le cookie automatiquement envoyé par le navigateur ou Postman.

---

## Routes et Endpoints

### 🔓 Routes publiques (sans authentification)

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | http://localhost:3000/ | Message de bienvenue |
| POST | http://localhost:3000/api/admins/signup | Créer un admin (premier uniquement sans auth) |
| POST | http://localhost:3000/api/admins/signin | Connexion et réception du JWT |

### 🔒 Routes protégées (nécessite JWT valide dans le cookie)

#### Authentification

| Méthode | URL | Description |
|---------|-----|-------------|
| POST | http://localhost:3000/api/admins/logout | Déconnexion (supprime le cookie JWT) |

#### Gestion des administrateurs

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | http://localhost:3000/api/admins/ | Liste tous les admins (sans passwords) |
| GET | http://localhost:3000/api/admins/:id | Détails d'un admin par ID |
| PUT | http://localhost:3000/api/admins/:id | Modifier un admin |
| DELETE | http://localhost:3000/api/admins/:id | Supprimer un admin |

#### Gestion des étudiants

| Méthode | URL | Description |
|---------|-----|-------------|
| GET | http://localhost:3000/api/students/ | Liste tous les étudiants |
| POST | http://localhost:3000/api/students/ | Créer un étudiant |
| GET | http://localhost:3000/api/students/:id | Détails d'un étudiant |
| PUT | http://localhost:3000/api/students/:id | Modifier un étudiant |
| DELETE | http://localhost:3000/api/students/:id | Supprimer un étudiant |

---

## Instructions de test

### Test 1 : Vérifier le serveur

**URL** : http://localhost:3000/

**Résultat attendu** :
```json
{
  "message": "Bienvenue sur l'API de gestion des admins et étudiants!"
}
```

### Test 2 : Créer le premier admin

**URL** : http://localhost:3000/api/admins/signup

**Méthode** : POST

**Body (JSON)** :
```json
{
  "nom": "Admin Principal",
  "email": "admin@test.com",
  "pass": "password123"
}
```

**Résultat attendu** :
```json
{
  "message": "Admin créé avec succès",
  "adminId": 1
}
```

### Test 3 : Se connecter

**URL** : http://localhost:3000/api/admins/signin

**Méthode** : POST

**Body (JSON)** :
```json
{
  "email": "admin@test.com",
  "pass": "password123"
}
```

**Résultat attendu** :
```json
{
  "message": "Connexion réussie !"
}
```

**Note** : Le cookie `jwt_token` est automatiquement créé.

### Test 4 : Accès sans authentification

**URL** : http://localhost:3000/api/admins/

**Méthode** : GET

**Résultat attendu** :
```json
{
  "message": "Non autorisé : Token non fourni"
}
```
**Status** : 401 Unauthorized

### Test 5 : Lister les admins (avec authentification)

**URL** : http://localhost:3000/api/admins/

**Méthode** : GET

**Headers** : Cookie avec jwt_token (automatique dans le navigateur)

**Résultat attendu** :
```json
[
  {
    "id": 1,
    "nom": "Admin Principal",
    "email": "admin@test.com",
    "role": "admin"
  }
]
```

### Test 6 : Créer un étudiant

**URL** : http://localhost:3000/api/students/

**Méthode** : POST

**Body (JSON)** :
```json
{
  "nom": "Dupont",
  "prenom": "Marie",
  "email": "marie.dupont@example.com",
  "filiere": "Informatique",
  "annee": 2024
}
```

**Résultat attendu** :
```json
{
  "message": "Étudiant créé avec succès",
  "id": 1
}
```

### Test 7 : Lister les étudiants

**URL** : http://localhost:3000/api/students/

**Méthode** : GET

**Résultat attendu** :
```json
[
  {
    "id": 1,
    "nom": "Dupont",
    "prenom": "Marie",
    "email": "marie.dupont@example.com",
    "filiere": "Informatique",
    "annee": 2024
  }
]
```

### Test 8 : Modifier un étudiant

**URL** : http://localhost:3000/api/students/1

**Méthode** : PUT

**Body (JSON)** :
```json
{
  "filiere": "Mathematics"
}
```

**Résultat attendu** :
```json
{
  "message": "Étudiant mis à jour avec succès"
}
```

### Test 9 : Tester la déconnexion

**URL** : http://localhost:3000/api/admins/logout

**Méthode** : POST

**Résultat attendu** :
```json
{
  "message": "Déconnexion réussie"
}
```

Puis, essayer d'accéder à une route protégée -> doit retourner 401.

### Test 10 : Connexion avec identifiants invalides

**URL** : http://localhost:3000/api/admins/signin

**Méthode** : POST

**Body (JSON)** :
```json
{
  "email": "admin@test.com",
  "pass": "mauvaismotdepasse"
}
```

**Résultat attendu** :
```json
{
  "error": "Mot de passe invalide"
}
```
**Status** : 401 Unauthorized

### Test 11 : Token expiré

Attendez 1 heure (ou modifiez temporairement `expiresIn` dans le code) puis essayez d'accéder à une route protégée.

**Résultat attendu** :
```json
{
  "message": "Accès interdit : Token invalide ou expiré"
}
```
**Status** : 403 Forbidden

---

## Tests avec cURL

### 1. Créer le premier admin

```bash
curl -X POST http://localhost:3000/api/admins/signup \
  -H "Content-Type: application/json" \
  -d '{"nom":"Admin Test","email":"admin@test.com","pass":"password123"}'
```

### 2. Se connecter (stocke le cookie)

```bash
curl -X POST http://localhost:3000/api/admins/signin \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","pass":"password123"}' \
  -c cookies.txt
```

### 3. Lister les admins (avec cookie)

```bash
curl http://localhost:3000/api/admins/ \
  -b cookies.txt
```

### 4. Créer un étudiant

```bash
curl -X POST http://localhost:3000/api/students/ \
  -H "Content-Type: application/json" \
  -d '{"nom":"Dupont","prenom":"Marie","email":"marie@example.com","filiere":"Informatique","annee":2024}' \
  -b cookies.txt
```

### 5. Se déconnecter

```bash
curl -X POST http://localhost:3000/api/admins/logout \
  -b cookies.txt \
  -c cookies.txt
```

---

## Structure du projet

```
backend/
├── .env                    # Variables d'environnement (non versionné)
├── .gitignore             # Fichiers à ignorer par Git
├── app.js                 # Point d'entrée de l'application
├── package.json           # Dépendances et scripts
├── package-lock.json      # Verrouillage des versions
├── tables.sql             # Structure de la base de données
├── config/
│   └── db.js              # Configuration MySQL avec pool
├── controllers/
│   ├── adminController.js # Logique métier des admins
│   └── studentController.js # Logique métier des étudiants
├── models/
│   ├── adminModel.js      # Requêtes SQL + middleware JWT
│   └── studentModel.js    # Requêtes SQL pour les étudiants
├── public/                # Fichiers statiques
├── routes/
│   ├── adminRoutes.js     # Routes des admins
│   └── studentRoutes.js   # Routes des étudiants
└── sql/                   # Scripts SQL additionnels (si présent)
```

---

## Technologies utilisées

| Technologie | Version | Usage |
|-------------|---------|-------|
| Node.js | 18+ | Environnement d'exécution |
| Express.js | 5.1.0 | Framework web |
| MySQL2 | 3.14.1 | Connexion MySQL |
| bcrypt | 6.0.0 | Hachage des mots de passe |
| jsonwebtoken | 9.0.2 | Génération et vérification JWT |
| cookie-parser | 1.4.7 | Parsing des cookies |
| cors | 2.8.5 | Gestion des requêtes cross-origin |
| dotenv | 16.5.0 | Variables d'environnement |
| moment | 2.30.1 | Manipulation des dates |

---

## Notes de sécurité

### Ce projet implémente

- **Authentification JWT** : Tokens signés avec expiration
- **Cookies HttpOnly** : Protection XSS (le token n'est pas accessible en JS)
- **Hachage bcrypt** : Mots de passe hachés avec salt rounds 10
- **CORS configuré** : Origines contrôlées
- **Middleware d'authentification** : Routes protégées systématiquement
- **Vérification des rôles** : Vérification `role === "admin"`
- **Protection de la création d'admins** : Seul le premier admin peut être créé sans connexion

### Points de sécurité JWT

- **JWT_SECRET_KEY** : Doit être longue (min 32 caractères) et aléatoire
- **Expiration** : 1 heure par défaut
- **Algorithme** : HS256 (symétrique)
- **Stockage** : Cookie HttpOnly (pas dans localStorage)

### Configuration production

```env
# Activer HTTPS
secure: true

# CORS restrictif
FRONTEND_URL=https://votredomaine.com

# Clé JWT très longue
JWT_SECRET_KEY=votre_cle_de_plus_de_64_caracteres_aleatoires
```

---

## Dépannage

### Problème : "Cannot connect to MySQL"

**Solution** :
1. Vérifiez que MySQL est lancé
2. Vérifiez votre fichier `.env`
3. Testez avec MySQL Workbench

### Problème : "Non autorisé : Token non fourni"

**Cause** : Le cookie JWT n'est pas envoyé.

**Solution** :
1. Vérifiez que vous êtes connecté (Test 3)
2. Vérifiez que le cookie est bien créé (dans les DevTools > Application > Cookies)
3. Sur Postman : activez le suivi des cookies dans les paramètres

### Problème : "Accès interdit : Token invalide ou expiré"

**Cause** : Token expiré ou clé JWT changée.

**Solution** :
1. Reconnectez-vous pour obtenir un nouveau token
2. Vérifiez que `JWT_SECRET_KEY` n'a pas changé

### Problème : "Le mot de passe est requis"

**Cause** : Champ `pass` manquant dans la requête signup.

**Solution** : Assurez-vous d'envoyer `pass` (et non `password`) dans le JSON.

### Problème : bcrypt ne s'installe pas

```bash
npm install --global windows-build-tools
npm install
```

Ou utilisez `bcryptjs` :
```bash
npm uninstall bcrypt
npm install bcryptjs
```

---

## Support

En cas de problème :
1. Vérifiez les logs dans le terminal
2. Consultez la section Dépannage
3. Vérifiez que tous les prérequis sont installés
