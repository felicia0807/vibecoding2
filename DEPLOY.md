# 🚀 Deploying to Netlify

## Quick Deploy (Drag & Drop)

1. Go to [Netlify](https://app.netlify.com/)
2. Sign up or log in
3. Drag the entire `medical-dashboard` folder to the deploy area
4. ✅ Done! Your site is live

## Deploy via CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Navigate to the dashboard folder
cd medical-dashboard

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

## Deploy via Git (Recommended)

### Step 1: Initialize Git Repository

```bash
cd medical-dashboard
git init
git add .
git commit -m "Initial commit: Medical dashboard"
```

### Step 2: Push to GitHub

```bash
# Create a new repo on GitHub first, then:
git remote add origin https://github.com/YOUR_USERNAME/medical-dashboard.git
git branch -M main
git push -u origin main
```

### Step 3: Connect to Netlify

1. Go to [Netlify](https://app.netlify.com/)
2. Click "Add new site" → "Import an existing project"
3. Choose "GitHub" and select your repository
4. Build settings:
   - **Build command**: (leave empty)
   - **Publish directory**: `.` (or leave empty)
5. Click "Deploy site"

## Configuration

The `netlify.toml` file is already configured with:

- ✅ Static file serving
- ✅ Security headers
- ✅ Cache optimization
- ✅ No build process needed

## Custom Domain (Optional)

1. Go to your site's settings in Netlify
2. Click "Domain management"
3. Add your custom domain
4. Follow Netlify's DNS instructions

## Environment

- **Runtime**: Static HTML/CSS/JS
- **Build**: None required
- **Node.js**: Not required
- **Dependencies**: Loaded from CDN

## Why It's So Simple

✅ No build process (no webpack, vite, etc.)
✅ No dependencies to install (D3.js & Anime.js from CDN)
✅ No server-side code
✅ Just static files

Your dashboard will work immediately on Netlify!

## Troubleshooting

**Issue**: CSV not loading

- **Solution**: Make sure the `data/` folder is included in deployment

**Issue**: Charts not rendering

- **Solution**: Check browser console - CDN links should load properly

**Issue**: 404 errors

- **Solution**: Ensure `index.html` is in the root of the publish directory
