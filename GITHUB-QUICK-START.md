# Quick Start: Push to GitHub in 5 Minutes

## 1. Initialize Git (in your project folder)

```bash
cd C:\Users\SILVER\Documents\grand-hotel-booking
git init
git add .
git commit -m "Initial commit: Hotel booking system"
```

## 2. Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `grand-hotel-booking`
3. Description: `Full-stack hotel booking system with auth`
4. Public or Private (your choice)
5. **Don't** check "Initialize with README"
6. Click **Create repository**

## 3. Push to GitHub

```bash
git remote add origin https://github.com/YOUR-USERNAME/grand-hotel-booking.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME` with your actual GitHub username.

## 4. View Your Code on GitHub

Your repository is now live at:
```
https://github.com/YOUR-USERNAME/grand-hotel-booking
```

---

## Next: Deploy to Production (Choose One)

### Option A: Render (Easiest - Free)

1. Go to https://render.com
2. Sign up with GitHub
3. **New +** → **Web Service**
4. Connect your repo
5. Settings:
   - Environment: `Node`
   - Build: `npm install`
   - Start: `npm start`
6. Add environment variables (from `.env.example`)
7. Click **Create**

Your app will be live at `https://your-app-name.onrender.com`

### Option B: Railway (Fast Setup - Free)

1. Go to https://railway.app
2. **New Project** → **Deploy from GitHub**
3. Select your repo
4. Add MySQL database
5. Done! Auto-deploys on every push

### Option C: Vercel (Static Frontend Only)

**Note:** Vercel doesn't support full Node.js backends with databases easily.
Better to use Render or Railway for this project.

---

## Database Setup After Deployment

1. Get database credentials from your hosting provider
2. Connect to the database (use their web interface or MySQL client)
3. Run your `schema.sql` file
4. Test by registering a user

---

## Update Code Later

```bash
# Make changes to your code
git add .
git commit -m "Describe your changes"
git push
```

Most hosting platforms (Render, Railway) auto-deploy on push to `main` branch.

---

## Troubleshooting

**"Permission denied (publickey)"**
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your_email@example.com"

# Add to GitHub: Settings → SSH Keys → New SSH Key
# Then paste the content of: ~/.ssh/id_ed25519.pub
```

**"Remote origin already exists"**
```bash
git remote remove origin
git remote add origin https://github.com/YOUR-USERNAME/grand-hotel-booking.git
```

**"Refusing to merge unrelated histories"**
```bash
git pull origin main --allow-unrelated-histories
git push -u origin main
```

---

## Success! ✅

Your code is now:
- Backed up on GitHub
- Version controlled
- Ready to share
- Easy to deploy

See `DEPLOYMENT.md` for detailed deployment guides.
