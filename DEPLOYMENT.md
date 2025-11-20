# Deploy to Vercel - Step by Step Guide

## Method 1: Deploy via GitHub (Recommended) ⭐

This is the easiest and most recommended method. Vercel will automatically deploy your site whenever you push changes to GitHub.

### Step 1: Initialize Git Repository

```bash
# Initialize git repository
git init

# Add all files
git add .

# Create your first commit
git commit -m "Initial commit: Portfolio website"
```

### Step 2: Create GitHub Repository

1. Go to [GitHub.com](https://github.com) and sign in
2. Click the **"+"** icon in the top right → **"New repository"**
3. Name your repository (e.g., `portfolio` or `muhammad-danyal-portfolio`)
4. Choose **Public** or **Private**
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **"Create repository"**

### Step 3: Push to GitHub

```bash
# Add GitHub remote (replace YOUR_USERNAME and REPO_NAME with your actual values)
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

**Example:**
```bash
git remote add origin https://github.com/muhammad-danyal/portfolio.git
git branch -M main
git push -u origin main
```

### Step 4: Deploy to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"Sign Up"** or **"Log In"**
   - You can sign up with GitHub (recommended for easy integration)
3. Once logged in, click **"Add New Project"** or **"Import Project"**
4. You'll see your GitHub repositories listed
5. Find and click **"Import"** next to your portfolio repository
6. Vercel will auto-detect Next.js settings:
   - **Framework Preset:** Next.js (auto-detected)
   - **Root Directory:** `./` (leave as is)
   - **Build Command:** `npm run build` (auto-detected)
   - **Output Directory:** `.next` (auto-detected)
   - **Install Command:** `npm install` (auto-detected)
7. Click **"Deploy"**
8. Wait 1-2 minutes for deployment to complete
9. **🎉 Your site is live!** You'll get a URL like: `https://your-project-name.vercel.app`

### Step 5: Custom Domain (Optional)

1. In your Vercel project dashboard, go to **"Settings"** → **"Domains"**
2. Add your custom domain (e.g., `muhammad-danyal.com`)
3. Follow Vercel's instructions to configure DNS

---

## Method 2: Deploy via Vercel CLI (Alternative)

If you prefer using command line or don't want to use GitHub.

### Step 1: Install Vercel CLI

```bash
npm install -g vercel
```

### Step 2: Login to Vercel

```bash
vercel login
```

This will open your browser to authenticate.

### Step 3: Deploy

```bash
# Deploy to production
vercel

# Or deploy to preview
vercel --prod
```

Follow the prompts:
- **Set up and deploy?** → Yes
- **Which scope?** → Select your account
- **Link to existing project?** → No (first time)
- **Project name?** → Press Enter (uses folder name) or type custom name
- **Directory?** → Press Enter (uses current directory)
- **Override settings?** → No

### Step 4: Your site is live!

You'll get a deployment URL immediately.

---

## Automatic Deployments

### With GitHub Integration:
- ✅ Every push to `main` branch = Production deployment
- ✅ Every pull request = Preview deployment
- ✅ Automatic HTTPS
- ✅ Free SSL certificate
- ✅ Global CDN

### Update Your Site:
Just push changes to GitHub:
```bash
git add .
git commit -m "Update portfolio"
git push
```
Vercel will automatically rebuild and deploy! 🚀

---

## Troubleshooting

### Build Errors

If you get build errors:

1. **Test build locally first:**
   ```bash
   npm run build
   ```

2. **Check Vercel build logs:**
   - Go to your project on Vercel
   - Click on the failed deployment
   - Check the build logs for errors

3. **Common fixes:**
   - Make sure all dependencies are in `package.json`
   - Check for TypeScript errors: `npm run lint`
   - Ensure Node.js version is compatible (Vercel uses Node 18+ by default)

### Environment Variables

If you need environment variables:
1. Go to Vercel project → **Settings** → **Environment Variables**
2. Add your variables
3. Redeploy

---

## Quick Checklist

Before deploying, make sure:
- ✅ `package.json` has correct scripts
- ✅ No build errors (`npm run build` works)
- ✅ All files are committed to git
- ✅ `.gitignore` includes `node_modules` and `.next`
- ✅ No sensitive data in code

---

## Your Live URL

After deployment, you'll get:
- **Production URL:** `https://your-project-name.vercel.app`
- **Preview URLs:** For each branch/PR

Share this URL with employers, clients, or add it to your resume! 🎉

---

## Need Help?

- Vercel Docs: https://vercel.com/docs
- Vercel Support: https://vercel.com/support
- Next.js Deployment: https://nextjs.org/docs/deployment

