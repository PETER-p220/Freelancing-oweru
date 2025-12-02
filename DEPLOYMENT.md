# Deployment Guide

This guide will help you deploy the Oweru Real Estate Freelance Marketplace app to free hosting services.

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Prerequisites
- A GitHub account
- Git installed on your computer

### Steps:

1. **Initialize Git and push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   ```

2. **Create a new repository on GitHub:**
   - Go to https://github.com/new
   - Create a new repository (e.g., `oweru-real-estate-marketplace`)
   - Don't initialize with README

3. **Push your code to GitHub:**
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy to Vercel:**
   - Go to https://vercel.com
   - Sign up/Login with your GitHub account
   - Click "Add New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"
   - Your app will be live in ~2 minutes!

---

## Option 2: Deploy to Netlify

### Steps:

1. **Push to GitHub** (same as steps 1-3 above)

2. **Deploy to Netlify:**
   - Go to https://www.netlify.com
   - Sign up/Login with your GitHub account
   - Click "Add new site" → "Import an existing project"
   - Select your GitHub repository
   - Build settings:
     - Build command: `npm run build`
     - Publish directory: `dist`
   - Click "Deploy site"
   - Your app will be live in ~2 minutes!

---

## Option 3: Deploy using Vercel CLI (Alternative)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```
   - Follow the prompts
   - Your app will be deployed instantly!

---

## Option 4: Deploy using Netlify CLI (Alternative)

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

---

## Testing the Build Locally

Before deploying, test the production build:

```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to preview your production build.

---

## Important Notes

- The app uses React Router, so all routes need to redirect to `index.html` (handled by `vercel.json` and `netlify.toml`)
- Your app will get a free subdomain like: `your-app-name.vercel.app` or `your-app-name.netlify.app`
- Both services offer free SSL certificates automatically
- Both services support custom domains (free tier)

---

## Troubleshooting

If you encounter issues:

1. **Build fails:**
   - Check that all dependencies are in `package.json`
   - Run `npm install` locally to ensure everything works

2. **Routes not working:**
   - Ensure `vercel.json` or `netlify.toml` is in the root directory
   - The redirect rules should handle all routes

3. **Assets not loading:**
   - Check that `vite.config.ts` has `base: "./"` for relative paths

---

## Quick Deploy Commands

**Vercel:**
```bash
npm install -g vercel
vercel
```

**Netlify:**
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

