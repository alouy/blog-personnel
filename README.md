# 📝 Blog Personnel — React (DSIA / ISI)

Application de blog personnel développée avec **React + Vite**, sans backend (données en mémoire).

## 🗂️ Structure du projet

```
blog-personnel/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── main.jsx              # Point d'entrée
    ├── App.jsx               # Routage principal
    ├── index.css             # Design system complet
    ├── context/
    │   └── AuthContext.jsx   # État global + logique métier
    ├── pages/
    │   ├── Login.jsx         # Page de connexion
    │   ├── Register.jsx      # Page d'inscription
    │   ├── Dashboard.jsx     # Tableau de bord (fil d'actualité)
    │   ├── Articles.jsx      # Gestion de mes articles
    │   └── Friends.jsx       # Gestion des amis
    └── components/
        ├── Navbar.jsx        # Barre de navigation
        ├── ArticleCard.jsx   # Carte d'un article (avec commentaires)
        └── ArticleModal.jsx  # Modal création/modification d'article
```

## 🚀 Démarrage rapide

```bash
# 1. Cloner / copier le projet
cd blog-personnel

# 2. Installer les dépendances
npm install

# 3. Lancer le serveur de développement
npm run dev

# 4. Ouvrir http://localhost:5173
```

## 🔑 Comptes de démo

| Nom complet   | Username | Password  |
|---------------|----------|-----------|
| Alice Martin  | alice    | alice123  |
| Bob Dupont    | bob      | bob123    |

Alice et Bob sont déjà amis, avec des articles publics visibles dans le fil d'actualité.

## ✅ Fonctionnalités implémentées

### 1. Inscription & Connexion
- Inscription avec nom complet, nom d'utilisateur et mot de passe
- Connexion avec nom d'utilisateur + mot de passe
- Gestion des erreurs (identifiants invalides, username déjà pris)

### 2. Tableau de bord
- Fil d'actualité avec les articles propres + ceux des amis
- Filtres : Tout / Mes articles / Mes amis
- Compteurs d'articles et d'amis

### 3. Gestion des amis
- Recherche d'utilisateurs par nom d'utilisateur
- Envoi / annulation de demandes d'invitation
- Acceptation / refus des demandes reçues
- Suppression d'un ami
- Blocage d'un utilisateur (masque ses articles du fil)

### 4. Gestion des articles
- Création avec titre, contenu, visibilité (public/privé), commentaires (autorisés/désactivés)
- Modification et suppression
- Articles privés visibles uniquement par l'auteur
- Articles publics visibles par les amis (sauf si bloqués)
- Système de commentaires

## 🔌 Connexion avec un vrai backend (API REST)

Pour connecter un backend Express/Django/Laravel, remplacez les fonctions dans `AuthContext.jsx` par des appels `fetch` :

```js
// Exemple — connexion
const login = async (username, password) => {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  const data = await res.json();
  if (res.ok) { setUser(data.user); return { success: true }; }
  return { success: false, error: data.message };
};
```

## 🎨 Stack technique
- **React 18** + Vite
- **CSS custom** (Design System sombre, Playfair Display + DM Sans)
- Pas de dépendances UI tierces (tout fait à la main)
