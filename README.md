# CCO Hub

Une plateforme moderne et éditable avec un panneau d'administration pour gérer le contenu et partager des informations.

## Fonctionnalités

- 🎨 Design moderne et responsive
- ✏️ Panneau d'administration pour éditer facilement le contenu
- 🔐 Authentification sécurisée
- 📱 Compatible mobile
- 🚀 Facile à déployer
- 📋 Sections : Newcomers, Knowledge Base Update, Incidents, General Informations

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Edit the `.env` file and change:
- `ADMIN_PASSWORD` - Set a strong password for admin access
- `JWT_SECRET` - Set a secure random string for JWT tokens
- `PORT` - Server port (default: 3000)

### 3. Start the Server

```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

### 4. Access the Application

- **Public Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Default Password**: `admin123` (change this in `.env`!)

## Deployment

### Option 1: Deploy to Heroku

1. Create a Heroku app:
```bash
heroku create your-app-name
```

2. Set environment variables:
```bash
heroku config:set ADMIN_PASSWORD=your-secure-password
heroku config:set JWT_SECRET=your-secret-key
```

3. Deploy:
```bash
git push heroku main
```

### Option 2: Deploy to Railway

1. Connect your GitHub repository to Railway
2. Add environment variables in Railway dashboard:
   - `ADMIN_PASSWORD`
   - `JWT_SECRET`
   - `PORT` (Railway sets this automatically)
3. Deploy automatically on push

### Option 3: Deploy to Render

1. Create a new Web Service on Render
2. Connect your repository
3. Set environment variables:
   - `ADMIN_PASSWORD`
   - `JWT_SECRET`
4. Deploy

### Option 4: Deploy to VPS (DigitalOcean, AWS, etc.)

1. Install Node.js on your server
2. Clone the repository
3. Install dependencies: `npm install`
4. Set up environment variables
5. Use PM2 to run the server:
```bash
npm install -g pm2
pm2 start server.js --name cco-hub
pm2 save
pm2 startup
```

6. Set up Nginx as reverse proxy (optional but recommended)

## Admin Panel Usage

1. Navigate to `/admin`
2. Enter your admin password
3. Edit content in the admin panel:
   - Change header title and subtitle
   - Edit section titles
   - Modify card titles, descriptions, and items
   - Add/remove cards and items
4. Click "Save Changes" to update the site

## Project Structure

```
cco-hub/
├── public/           # Fichiers frontend
│   ├── index.html   # Page principale
│   ├── styles.css   # Styles
│   ├── script.js    # JavaScript frontend
│   ├── admin.html   # Panneau d'administration
│   ├── admin.css    # Styles admin
│   └── admin.js     # JavaScript admin
├── data/            # Stockage du contenu (créé automatiquement)
│   └── content.json # Données de contenu
├── server.js        # Serveur Express
├── package.json     # Dépendances
└── .env            # Variables d'environnement
```

## Sections disponibles

Le CCO Hub comprend 4 sections principales :

1. **Newcomers** - Informations pour les nouveaux arrivants
2. **Knowledge Base Update** - Mises à jour de la base de connaissances
3. **Incidents** - Suivi et gestion des incidents
4. **General Informations** - Informations générales et annonces

## Security Notes

⚠️ **Important**: Before deploying to production:

1. Change `ADMIN_PASSWORD` in `.env` to a strong password
2. Change `JWT_SECRET` to a long, random string
3. Consider adding rate limiting
4. Use HTTPS in production
5. Consider adding IP whitelisting for admin access

## License

MIT

