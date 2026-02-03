# Hosting Grand Hotel on GitHub & Deployment Guide

## Part 1: Push to GitHub

### Step 1: Initialize Git Repository

Open your terminal in the project folder:

```bash
cd C:\Users\SILVER\Documents\grand-hotel-booking
git init
```

### Step 2: Create .gitignore File

Create a file named `.gitignore` in your project root with this content:

```
node_modules/
.env
*.log
.DS_Store
Thumbs.db
```

This prevents uploading unnecessary files.

### Step 3: Add and Commit Files

```bash
git add .
git commit -m "Initial commit: Grand Hotel Booking System"
```

### Step 4: Create GitHub Repository

1. Go to https://github.com
2. Click the **"+"** icon (top-right) → **"New repository"**
3. Name it: `grand-hotel-booking`
4. Description: `Full-stack hotel booking system with user auth and admin dashboard`
5. Keep it **Public** (or Private if you prefer)
6. **DO NOT** initialize with README (you already have one)
7. Click **"Create repository"**

### Step 5: Connect & Push to GitHub

GitHub will show you commands. Use these:

```bash
git remote add origin https://github.com/YOUR-USERNAME/grand-hotel-booking.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

---

## Part 2: Environment Variables Setup

### Create .env File

For security, create a `.env` file in your project root:

```env
# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=hotel_booking_system

# Server Configuration
PORT=3000
NODE_ENV=production

# Session Secret (generate a random string)
SESSION_SECRET=your-super-secret-random-string-here-change-this
```

### Update server.js to Use Environment Variables

Add this at the top of `server.js` (after the requires):

```javascript
require('dotenv').config();

const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'hotel_booking_system',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const PORT = process.env.PORT || 3000;
```

### Install dotenv Package

```bash
npm install dotenv
```

### Commit Environment Changes

```bash
git add .
git commit -m "Add environment variables support"
git push
```

---

## Part 3: Deployment Options

### Option A: Deploy to Render (Recommended - Free Tier)

**Render** provides free hosting for Node.js apps with MySQL databases.

#### 3A.1: Prepare for Render

1. Add this to `package.json`:

```json
{
  "scripts": {
    "start": "node server.js",
    "generate-images": "node generate-simple-images.js"
  },
  "engines": {
    "node": ">=18.0.0"
  }
}
```

2. Commit changes:
```bash
git add package.json
git commit -m "Add Node.js engine specification"
git push
```

#### 3A.2: Deploy on Render

1. Go to https://render.com
2. Sign up (can use GitHub account)
3. Click **"New +"** → **"Web Service"**
4. Connect your GitHub repository
5. Configure:
   - **Name:** `grand-hotel-booking`
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Plan:** `Free`
6. Add Environment Variables (in Render dashboard):
   - `DB_HOST` → Your database host
   - `DB_USER` → Database username
   - `DB_PASSWORD` → Database password
   - `DB_NAME` → `hotel_booking_system`
   - `SESSION_SECRET` → Random secret string
7. Click **"Create Web Service"**

#### 3A.3: Setup Database on Render

1. In Render dashboard → **"New +"** → **"MySQL"**
2. Name: `hotel-booking-db`
3. Plan: Free
4. Click **"Create Database"**
5. Copy the **Internal Database URL**
6. Go back to your web service → **"Environment"**
7. Update database environment variables with Render DB credentials
8. Run your `schema.sql` using Render's MySQL connection

---

### Option B: Deploy to Railway (Alternative - Free Tier)

1. Go to https://railway.app
2. Sign up with GitHub
3. Click **"New Project"** → **"Deploy from GitHub repo"**
4. Select your repository
5. Railway auto-detects Node.js
6. Add MySQL database:
   - Click **"New"** → **"Database"** → **"Add MySQL"**
7. Configure environment variables
8. Deploy automatically happens

---

### Option C: Deploy to Heroku (Paid Plans Only)

Heroku removed free tier, but if you have a paid plan:

```bash
# Install Heroku CLI
npm install -g heroku

# Login
heroku login

# Create app
heroku create grand-hotel-booking

# Add MySQL addon (ClearDB)
heroku addons:create cleardb:ignite

# Get database URL
heroku config:get CLEARDB_DATABASE_URL

# Set environment variables
heroku config:set SESSION_SECRET=your-secret-here

# Deploy
git push heroku main

# Run database schema
# (Use Heroku MySQL connection string with your MySQL client)
```

---

### Option D: Deploy to Your Own VPS (DigitalOcean, AWS, etc.)

#### 4D.1: Setup VPS

```bash
# SSH into your server
ssh root@your-server-ip

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install MySQL
sudo apt install mysql-server

# Clone your repository
git clone https://github.com/YOUR-USERNAME/grand-hotel-booking.git
cd grand-hotel-booking

# Install dependencies
npm install

# Setup MySQL database
sudo mysql
# Run your schema.sql commands here

# Setup environment variables
nano .env
# Add your production values

# Install PM2 (process manager)
sudo npm install -g pm2

# Start application
pm2 start server.js --name hotel-booking

# Setup PM2 to start on reboot
pm2 startup
pm2 save
```

#### 4D.2: Setup Nginx Reverse Proxy

```bash
# Install Nginx
sudo apt install nginx

# Create Nginx configuration
sudo nano /etc/nginx/sites-available/hotel-booking

# Add this configuration:
```

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }

    location /images/ {
        alias /path/to/grand-hotel-booking/images/;
    }
}
```

```bash
# Enable site
sudo ln -s /etc/nginx/sites-available/hotel-booking /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx

# Setup SSL with Let's Encrypt (optional but recommended)
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

---

## Part 4: Post-Deployment Setup

### Update Frontend API URL

If deploying to a live server, update `script-api.js`:

```javascript
// Change from:
const API_URL = 'http://localhost:3000/api';

// To:
const API_URL = window.location.origin + '/api';
```

This makes it work on any domain.

### CORS Configuration

Update `server.js` CORS settings for production:

```javascript
const corsOptions = {
    origin: process.env.NODE_ENV === 'production' 
        ? 'https://your-domain.com' 
        : '*',
    credentials: true
};

app.use(cors(corsOptions));
```

---

## Part 5: GitHub Best Practices

### Create Branches for Features

```bash
# Create a new branch
git checkout -b feature/add-payment-integration

# Make changes, then commit
git add .
git commit -m "Add payment gateway integration"

# Push branch
git push origin feature/add-payment-integration

# Create Pull Request on GitHub
# Merge when ready
```

### Add GitHub Actions for CI/CD

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Production

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v2
    
    - name: Setup Node.js
      uses: actions/setup-node@v2
      with:
        node-version: '18'
    
    - name: Install dependencies
      run: npm install
    
    - name: Run tests (if you add them)
      run: npm test
    
    - name: Deploy to Render
      run: |
        curl -X POST ${{ secrets.RENDER_DEPLOY_HOOK }}
```

---

## Part 6: Monitoring & Maintenance

### Setup Logging

Add to `server.js`:

```javascript
const fs = require('fs');
const path = require('path');

// Create logs directory
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir);
}

// Log middleware
app.use((req, res, next) => {
    const log = `${new Date().toISOString()} - ${req.method} ${req.url}\n`;
    fs.appendFileSync(path.join(logDir, 'access.log'), log);
    next();
});
```

### Database Backups

Set up automated backups:

```bash
# Cron job for daily backups
0 2 * * * mysqldump -u root -p hotel_booking_system > /backups/hotel_$(date +\%Y\%m\%d).sql
```

---

## Quick Reference Commands

```bash
# Check status
git status

# Add all changes
git add .

# Commit with message
git commit -m "Your message"

# Push to GitHub
git push

# Pull latest changes
git pull

# View commit history
git log --oneline

# Create branch
git checkout -b branch-name

# Switch branch
git checkout main

# Merge branch
git merge branch-name

# Clone repository
git clone https://github.com/YOUR-USERNAME/grand-hotel-booking.git
```

---

## Recommended: Add to README.md

Add this badge to show it's live:

```markdown
[![Live Demo](https://img.shields.io/badge/demo-live-green.svg)](https://your-app-url.com)
[![GitHub](https://img.shields.io/github/license/YOUR-USERNAME/grand-hotel-booking)](LICENSE)
```

---

## Security Checklist

- [ ] `.env` file in `.gitignore`
- [ ] Strong `SESSION_SECRET`
- [ ] Database password not in code
- [ ] Admin password changed from default
- [ ] HTTPS enabled in production
- [ ] SQL injection protection (using parameterized queries ✓)
- [ ] Rate limiting on API endpoints
- [ ] Input validation on all forms

---

## Need Help?

- **GitHub Issues:** Create issues for bugs
- **GitHub Discussions:** For questions and community help
- **Documentation:** Keep README.md updated

Good luck with your deployment! 🚀
