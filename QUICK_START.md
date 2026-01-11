# Quick Start Guide

## 🚀 Get Your Site Online in 5 Minutes

### Step 1: Install Node.js
Download and install from: https://nodejs.org/ (choose LTS version)

### Step 2: Install Dependencies
Open terminal in the `communication-hub` folder and run:
```bash
npm install
```

### Step 3: Start the Server
```bash
npm start
```

You'll see:
```
🚀 Server running on http://localhost:3000
📝 Admin panel: http://localhost:3000/admin
🔑 Default admin password: admin123
```

### Step 4: Access Your Site
- **Public Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Password**: `admin123` (change in `.env` file!)

## 🌐 Deploy Online (Choose One)

### Easiest: Railway.app (Free)
1. Go to https://railway.app and sign up
2. Click "New Project" → "Deploy from GitHub repo"
3. Connect your repository
4. Add environment variables:
   - `ADMIN_PASSWORD` = your password
   - `JWT_SECRET` = any random string
5. Deploy! Railway gives you a URL automatically

### Alternative: Render.com (Free)
1. Go to https://render.com and sign up
2. Click "New" → "Web Service"
3. Connect GitHub or upload code
4. Set:
   - Build: `npm install`
   - Start: `npm start`
5. Add environment variables (same as above)
6. Deploy!

## 🔐 Change Admin Password

Edit `.env` file:
```
ADMIN_PASSWORD=your-new-secure-password
```

Then restart the server.

## 📝 Edit Content

1. Go to `/admin` on your site
2. Login with your password
3. Edit any content
4. Click "Save Changes"
5. Refresh the main site to see updates!

## ✅ Your URLs

After deployment, you'll get:
- **Public Site**: `https://your-app.railway.app`
- **Admin Panel**: `https://your-app.railway.app/admin`

That's it! Your site is live and editable! 🎉

