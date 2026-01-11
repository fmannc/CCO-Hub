# Deployment Guide

## Prerequisites

1. **Node.js** (v14 or higher) - Download from https://nodejs.org/
2. **npm** (comes with Node.js)

## Local Setup & Testing

### Step 1: Install Node.js
If you don't have Node.js installed:
- Visit https://nodejs.org/
- Download and install the LTS version
- Restart your terminal/command prompt

### Step 2: Install Dependencies
```bash
cd communication-hub
npm install
```

### Step 3: Configure Environment
Edit `.env` file:
```
PORT=3000
JWT_SECRET=your-super-secret-jwt-key-change-this
ADMIN_PASSWORD=your-secure-password-here
```

### Step 4: Start Server
```bash
npm start
```

### Step 5: Access Your Site
- **Public Site**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin
- **Password**: Use the password you set in `.env`

## Deploying Online

### Option 1: Railway (Easiest - Recommended)

1. **Sign up** at https://railway.app (free tier available)

2. **Install Railway CLI**:
   ```bash
   npm install -g @railway/cli
   railway login
   ```

3. **Deploy**:
   ```bash
   railway init
   railway up
   ```

4. **Set Environment Variables** in Railway dashboard:
   - `ADMIN_PASSWORD` = your password
   - `JWT_SECRET` = random string
   - `PORT` = Railway sets this automatically

5. **Get your URL**: Railway provides a public URL automatically!

### Option 2: Render (Free Tier Available)

1. **Sign up** at https://render.com

2. **Create New Web Service**:
   - Connect your GitHub repository
   - Or upload the `communication-hub` folder

3. **Configure**:
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Environment: Node

4. **Set Environment Variables**:
   - `ADMIN_PASSWORD`
   - `JWT_SECRET`
   - `PORT` (auto-set by Render)

5. **Deploy**: Click "Create Web Service"

### Option 3: Heroku

1. **Install Heroku CLI**: https://devcenter.heroku.com/articles/heroku-cli

2. **Login**:
   ```bash
   heroku login
   ```

3. **Create App**:
   ```bash
   heroku create your-app-name
   ```

4. **Set Config Vars**:
   ```bash
   heroku config:set ADMIN_PASSWORD=your-password
   heroku config:set JWT_SECRET=your-secret
   ```

5. **Deploy**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   heroku git:remote -a your-app-name
   git push heroku main
   ```

### Option 4: Vercel (Serverless)

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Deploy**:
   ```bash
   vercel
   ```

3. **Set Environment Variables** in Vercel dashboard

### Option 5: DigitalOcean App Platform

1. **Sign up** at https://www.digitalocean.com

2. **Create App**:
   - Connect GitHub or upload code
   - Select Node.js
   - Set start command: `npm start`

3. **Environment Variables**:
   - Add `ADMIN_PASSWORD`
   - Add `JWT_SECRET`

4. **Deploy**: Click "Create Resources"

## Quick Deploy Scripts

### For Railway:
```bash
# After installing Railway CLI
railway login
railway init
railway add
railway up
```

### For Render:
Just push to GitHub and connect the repo in Render dashboard.

## Getting Your Public URL

After deployment, your platform will provide:
- **Public URL**: e.g., `https://your-app.railway.app` or `https://your-app.onrender.com`
- **Admin URL**: `https://your-app.railway.app/admin`

## Security Checklist

Before going live:
- [ ] Changed `ADMIN_PASSWORD` to a strong password
- [ ] Changed `JWT_SECRET` to a random string
- [ ] Using HTTPS (all platforms provide this)
- [ ] Tested admin login
- [ ] Tested content editing
- [ ] Tested saving changes

## Troubleshooting

### Port Issues
- Most platforms set `PORT` automatically
- If errors occur, check platform documentation

### Environment Variables
- Make sure all variables are set in your platform's dashboard
- Restart the app after setting variables

### Build Errors
- Ensure `package.json` is correct
- Check Node.js version (should be 14+)

## Support

If you encounter issues:
1. Check the platform's logs
2. Verify environment variables are set
3. Ensure Node.js version is compatible
4. Check that all files are uploaded correctly

