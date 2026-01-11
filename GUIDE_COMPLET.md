# Guide Complet : Déployer le CCO Hub - Étape par Étape

## 📍 Où se trouve votre projet ?

Votre projet CCO Hub se trouve dans :
```
C:\Users\fmanneci\Downloads\communication-hub
```

**Note** : Le dossier s'appelle encore "communication-hub" mais le contenu a été modifié pour "CCO Hub". C'est normal !

---

## 🎯 PARTIE 1 : Installation et Configuration Locale

### Étape 1 : Installer Node.js (si ce n'est pas déjà fait)

1. **Vérifier si Node.js est installé** :
   - Ouvrez PowerShell ou l'Invite de commandes
   - Tapez : `node --version`
   - Si vous voyez un numéro de version (ex: v18.17.0), Node.js est installé ✅
   - Si vous voyez une erreur, continuez ci-dessous

2. **Télécharger Node.js** :
   - Allez sur : https://nodejs.org/
   - Cliquez sur le bouton vert "LTS" (Long Term Support)
   - Téléchargez le fichier .msi pour Windows
   - Double-cliquez sur le fichier téléchargé
   - Suivez l'installation (cliquez "Next" partout)
   - **Important** : Cochez la case "Automatically install the necessary tools"
   - Redémarrez votre ordinateur après l'installation

3. **Vérifier l'installation** :
   - Ouvrez un nouveau PowerShell
   - Tapez : `node --version` (devrait afficher une version)
   - Tapez : `npm --version` (devrait afficher une version)
   - Si les deux fonctionnent, vous êtes prêt ! ✅

---

### Étape 2 : Ouvrir le dossier du projet

1. **Ouvrir l'Explorateur de fichiers Windows**
2. **Naviguer vers** : `C:\Users\fmanneci\Downloads\communication-hub`
3. **Ouvrir PowerShell dans ce dossier** :
   - Cliquez dans la barre d'adresse de l'Explorateur
   - Tapez : `powershell`
   - Appuyez sur Entrée
   - Un PowerShell s'ouvre dans le bon dossier

**OU** utilisez cette méthode :
- Dans l'Explorateur, faites un clic droit sur le dossier `communication-hub`
- Sélectionnez "Ouvrir dans le terminal" ou "Ouvrir PowerShell ici"

---

### Étape 3 : Créer le fichier .env

1. **Dans le dossier** `C:\Users\fmanneci\Downloads\communication-hub`
2. **Créer un nouveau fichier** nommé exactement : `.env`
   - **Méthode 1** : Utiliser le Bloc-notes
     - Ouvrez le Bloc-notes
     - Copiez-collez ce contenu :
     ```
     PORT=3000
     JWT_SECRET=cco-hub-secret-key-2024-change-this-in-production
     ADMIN_PASSWORD=admin123
     ```
     - Fichier → Enregistrer sous
     - Nom du fichier : `.env` (avec le point au début !)
     - Type : "Tous les fichiers"
     - Enregistrez dans : `C:\Users\fmanneci\Downloads\communication-hub`
   
   - **Méthode 2** : Utiliser PowerShell
     - Dans PowerShell (dans le dossier du projet), tapez :
     ```powershell
     @"
     PORT=3000
     JWT_SECRET=cco-hub-secret-key-2024-change-this-in-production
     ADMIN_PASSWORD=admin123
     "@ | Out-File -FilePath .env -Encoding utf8
     ```

3. **Vérifier** : Vous devriez voir un fichier `.env` dans le dossier

---

### Étape 4 : Installer les dépendances

1. **Dans PowerShell** (toujours dans le dossier `communication-hub`)
2. **Tapez cette commande** :
   ```powershell
   npm install
   ```
3. **Attendez** : Cela peut prendre 1-2 minutes
4. **Vous devriez voir** : "added X packages" à la fin
5. **Un nouveau dossier** `node_modules` apparaît (c'est normal, ne le supprimez pas !)

---

### Étape 5 : Démarrer le serveur

1. **Dans PowerShell** (toujours dans le dossier `communication-hub`)
2. **Tapez** :
   ```powershell
   npm start
   ```
3. **Vous devriez voir** :
   ```
   🚀 Server running on http://localhost:3000
   📝 Admin panel: http://localhost:3000/admin
   🔑 Default admin password: admin123
   ```
4. **Le serveur est maintenant en cours d'exécution !** ✅

---

### Étape 6 : Accéder au site

1. **Ouvrez votre navigateur** (Chrome, Firefox, Edge, etc.)
2. **Pour voir le site public** :
   - Allez à : `http://localhost:3000`
   - Vous devriez voir le site "CCO Hub" avec les 4 sections

3. **Pour accéder au panneau d'administration** :
   - Allez à : `http://localhost:3000/admin`
   - Entrez le mot de passe : `admin123`
   - Vous pouvez maintenant modifier le contenu !

---

## 🌐 PARTIE 2 : Déployer en Ligne (Option 1 : Railway - Le Plus Simple)

### Prérequis : Avoir un compte GitHub

1. **Créer un compte GitHub** (si vous n'en avez pas) :
   - Allez sur : https://github.com
   - Cliquez sur "Sign up"
   - Suivez les instructions

---

### Étape 1 : Mettre le projet sur GitHub

1. **Installer Git** (si ce n'est pas déjà fait) :
   - Allez sur : https://git-scm.com/download/win
   - Téléchargez et installez Git
   - Redémarrez PowerShell après l'installation

2. **Initialiser Git dans votre projet** :
   - Dans PowerShell (dans le dossier `communication-hub`), tapez :
   ```powershell
   git init
   git add .
   git commit -m "Initial commit - CCO Hub"
   ```

3. **Créer un nouveau dépôt sur GitHub** :
   - Allez sur : https://github.com/new
   - Nom du dépôt : `cco-hub` (ou un autre nom)
   - Ne cochez PAS "Initialize with README"
   - Cliquez sur "Create repository"

4. **Connecter votre projet à GitHub** :
   - Sur la page GitHub qui s'ouvre, copiez la commande "push an existing repository"
   - Dans PowerShell, tapez (remplacez VOTRE-USERNAME) :
   ```powershell
   git remote add origin https://github.com/VOTRE-USERNAME/cco-hub.git
   git branch -M main
   git push -u origin main
   ```
   - Entrez votre nom d'utilisateur et mot de passe GitHub si demandé

---

### Étape 2 : Déployer sur Railway

1. **Créer un compte Railway** :
   - Allez sur : https://railway.app
   - Cliquez sur "Start a New Project"
   - Connectez-vous avec GitHub

2. **Créer un nouveau projet** :
   - Cliquez sur "New Project"
   - Sélectionnez "Deploy from GitHub repo"
   - Choisissez votre dépôt `cco-hub`
   - Railway commence automatiquement le déploiement

3. **Configurer les variables d'environnement** :
   - Dans Railway, cliquez sur votre projet
   - Allez dans "Variables"
   - Ajoutez ces 3 variables :
     - **Nom** : `ADMIN_PASSWORD` | **Valeur** : `votre-mot-de-passe-securise`
     - **Nom** : `JWT_SECRET` | **Valeur** : `cco-hub-secret-key-2024-change-this`
     - **Nom** : `PORT` | **Valeur** : `3000` (ou laissez Railway le gérer automatiquement)

4. **Obtenir l'URL de votre site** :
   - Dans Railway, cliquez sur "Settings"
   - Cliquez sur "Generate Domain"
   - Railway vous donne une URL comme : `https://votre-projet.railway.app`
   - Votre site est maintenant en ligne ! 🎉

---

## 🌐 PARTIE 2 : Déployer en Ligne (Option 2 : Render - Alternative Gratuite)

### Étape 1 : Mettre le projet sur GitHub
(Same as Railway - voir ci-dessus)

### Étape 2 : Déployer sur Render

1. **Créer un compte Render** :
   - Allez sur : https://render.com
   - Cliquez sur "Get Started for Free"
   - Connectez-vous avec GitHub

2. **Créer un nouveau Web Service** :
   - Cliquez sur "New +"
   - Sélectionnez "Web Service"
   - Connectez votre dépôt GitHub `cco-hub`

3. **Configurer le service** :
   - **Name** : `cco-hub` (ou autre nom)
   - **Environment** : `Node`
   - **Build Command** : `npm install`
   - **Start Command** : `npm start`
   - Cliquez sur "Advanced"
   - Ajoutez les variables d'environnement :
     - `ADMIN_PASSWORD` = `votre-mot-de-passe-securise`
     - `JWT_SECRET` = `cco-hub-secret-key-2024-change-this`
     - `PORT` = `3000`

4. **Déployer** :
   - Cliquez sur "Create Web Service"
   - Render commence le déploiement (5-10 minutes)
   - Une fois terminé, vous obtenez une URL comme : `https://cco-hub.onrender.com`
   - Votre site est en ligne ! 🎉

---

## 🔧 PARTIE 3 : Utiliser le Panneau d'Administration

1. **Accéder au panneau admin** :
   - Sur votre site (local ou en ligne), allez à : `/admin`
   - Exemple : `http://localhost:3000/admin` (local)
   - Exemple : `https://votre-site.railway.app/admin` (en ligne)

2. **Se connecter** :
   - Entrez le mot de passe que vous avez configuré dans `.env` (ou sur Railway/Render)

3. **Modifier le contenu** :
   - Changez le titre et sous-titre du site
   - Modifiez les sections (Newcomers, Knowledge Base Update, Incidents, General Informations)
   - Ajoutez/supprimez des cartes dans chaque section
   - Modifiez les titres, descriptions et éléments de chaque carte

4. **Sauvegarder** :
   - Cliquez sur "Save Changes"
   - Le message "✓ Changes saved successfully!" apparaît
   - Rafraîchissez la page principale pour voir les changements

---

## ❓ Problèmes Courants et Solutions

### Problème : "npm n'est pas reconnu"
**Solution** : Node.js n'est pas installé ou pas dans le PATH. Réinstallez Node.js et redémarrez.

### Problème : "Port 3000 already in use"
**Solution** : Un autre programme utilise le port 3000. Changez le port dans `.env` :
```
PORT=3001
```
Puis accédez à `http://localhost:3001`

### Problème : "Cannot find module"
**Solution** : Les dépendances ne sont pas installées. Tapez `npm install` dans le dossier du projet.

### Problème : Le fichier .env n'est pas reconnu
**Solution** : Assurez-vous que le fichier s'appelle exactement `.env` (avec le point) et qu'il est dans le dossier racine du projet.

### Problème : Le site ne se charge pas après le déploiement
**Solution** : 
- Vérifiez que toutes les variables d'environnement sont configurées sur Railway/Render
- Vérifiez les logs de déploiement pour voir les erreurs
- Assurez-vous que le fichier `package.json` contient bien `"start": "node server.js"`

---

## 📝 Résumé Rapide

**Pour tester en local :**
1. Installer Node.js
2. Créer le fichier `.env`
3. `npm install`
4. `npm start`
5. Ouvrir `http://localhost:3000`

**Pour déployer en ligne :**
1. Mettre le projet sur GitHub
2. Créer un compte Railway ou Render
3. Connecter le dépôt GitHub
4. Configurer les variables d'environnement
5. Déployer !

---

## 📞 Besoin d'aide ?

Si vous rencontrez un problème :
1. Vérifiez que vous êtes dans le bon dossier (`communication-hub`)
2. Vérifiez que Node.js est installé (`node --version`)
3. Vérifiez que le fichier `.env` existe
4. Regardez les messages d'erreur dans PowerShell

Bon courage ! 🚀


